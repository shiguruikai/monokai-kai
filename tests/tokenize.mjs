// VS Code と同じライブラリと文法でファイルをトークン化し、1文字ごとの色と書体を求める。
// 言語サーバーのセマンティックハイライトは含まない。
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { parse } from "jsonc-parser";
import oniguruma from "vscode-oniguruma";
import textmate from "vscode-textmate";

const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

// ---- VS Code と拡張機能の場所 ----

/** インストール済みの VS Code の resources/app を返す。環境変数 VSCODE_APP で指定することもできる。 */
function findVSCodeApp() {
  if (process.env.VSCODE_APP) return process.env.VSCODE_APP;
  const command = process.platform === "win32" ? "code.cmd" : "code";
  for (const dir of process.env.PATH.split(path.delimiter)) {
    const file = path.join(dir, command);
    if (!fs.existsSync(file)) continue;
    // product.json の位置は、Windows では <root>/<コミット>/resources/app、Linux では <root>/resources/app、
    // macOS では <root>。Windows では更新の直後に2つあることがあるので、新しいほうを使う。
    const root = path.resolve(fs.realpathSync(file), "../..");
    const apps = fs
      .globSync(["product.json", "resources/app/product.json", "*/resources/app/product.json"], { cwd: root })
      .map((product) => path.join(root, product))
      .sort((a, b) => readJson(b).date.localeCompare(readJson(a).date));
    if (apps.length > 0) return path.dirname(apps[0]);
  }
  throw new Error("VS Code が見つからない。環境変数 VSCODE_APP に resources/app のパスを指定する。");
}

/** インストール済みの拡張機能の ID からフォルダーへの対応を返す。 */
function findInstalledExtensions() {
  const root = process.env.VSCODE_EXTENSIONS ?? path.join(os.homedir(), ".vscode", "extensions");
  const registry = path.join(root, "extensions.json");
  if (!fs.existsSync(registry)) return new Map();
  return new Map(readJson(registry).map((e) => [e.identifier.id.toLowerCase(), path.join(root, e.relativeLocation)]));
}

const app = findVSCodeApp();
const builtinExtensions = fs
  .globSync("extensions/*/package.json", { cwd: app })
  .map((file) => path.dirname(path.join(app, file)));
const installedExtensions = findInstalledExtensions();

// ---- 文法 ----

// 拡張機能の文法を使うファイル。.editorconfig と .properties は VS Code では INI の文法になるが、
// これらの拡張機能があると専用の文法に置き換わる。
const REQUIRED_EXTENSIONS = [
  [/\.component\.html$/, "angular.ng-template"],
  [/\.editorconfig$/, "editorconfig.editorconfig"],
  [/\.(?:gd|gdshader|tscn)$/, "geequlim.godot-tools"],
  [/\.hs$/, "haskell.language-haskell"],
  [/\.kt$/, "jetbrains.kotlin-server"],
  [/\.mojo$/, "modular-mojotools.vscode-mojo"],
  [/\.properties$/, "redhat.java"],
  [/\.svelte$/, "svelte.svelte-vscode"],
  [/\.toml$/, "tombi-toml.tombi"],
  [/\.zig$/, "ziglang.vscode-zig"],
];

// 標準の文法があるが、拡張機能があるとその文法に置き換わるファイル。両方の文法でテストする。
const ALTERNATIVE_EXTENSIONS = [
  [/\.cshtml$/, "ms-dotnettools.csharp"],
  [/\.yaml$/, "redhat.vscode-yaml"],
];

/** テストに使う文法を、拡張機能の ID の配列で返す。VS Code の標準の文法は undefined で表す。 */
export function grammarsOf(file) {
  const find = (table) => table.find(([pattern]) => pattern.test(file))?.[1];
  const required = find(REQUIRED_EXTENSIONS);
  if (required) return [required];
  const alternative = find(ALTERNATIVE_EXTENSIONS);
  return alternative ? [undefined, alternative] : [undefined];
}

export const isInstalled = (id) => installedExtensions.has(id);

/** 拡張機能の package.json から、ファイルの種類と文法の対応を集める。 */
function collectGrammars(extensionDirs) {
  const languages = new Map(); // 拡張子 → 言語 ID
  const scopes = new Map(); // 言語 ID → スコープ名
  const files = new Map(); // スコープ名 → 文法ファイル
  const injections = new Map(); // スコープ名 → 注入する文法のスコープ名
  for (const dir of extensionDirs) {
    const { contributes = {} } = readJson(path.join(dir, "package.json"));
    for (const { id, extensions = [] } of contributes.languages ?? []) {
      for (const extension of extensions) languages.set(extension.toLowerCase(), id);
    }
    for (const grammar of contributes.grammars ?? []) {
      if (grammar.language) scopes.set(grammar.language, grammar.scopeName);
      files.set(grammar.scopeName, path.join(dir, grammar.path));
      for (const target of grammar.injectTo ?? []) {
        injections.set(target, [...(injections.get(target) ?? []), grammar.scopeName]);
      }
    }
  }
  return { languages, scopes, files, injections };
}

const require = createRequire(import.meta.url);
await oniguruma.loadWASM(fs.readFileSync(require.resolve("vscode-oniguruma/release/onig.wasm")));
const onigLib = Promise.resolve({
  createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
  createOnigString: (text) => new oniguruma.OnigString(text),
});

// ---- テーマ ----

/** テーマファイルを vscode-textmate の形式で読み込む。 */
export function loadTheme(text) {
  const errors = [];
  const { colors, tokenColors } = parse(text, errors, { allowTrailingComma: true });
  if (errors.length > 0) throw new Error(`テーマを解析できない: ${JSON.stringify(errors)}`);
  const base = { foreground: colors["editor.foreground"], background: colors["editor.background"] };
  return { settings: [{ settings: base }, ...tokenColors] };
}

// ---- トークン化 ----

const FONT_STYLES = [
  [1, "italic"],
  [2, "bold"],
  [4, "underline"],
  [8, "strikethrough"],
];

/**
 * ファイルをトークン化し、行ごとに { text, tokens: [{ start, end, color, fontStyle, scopes }] } を返す。
 * fontStyle はテーマの表記と同じく、'italic bold' のように空白で区切る。
 * id には、文法を使う拡張機能の ID を指定する。
 */
export async function tokenizeFile(file, theme, id = grammarsOf(file)[0]) {
  const dirs = id ? [...builtinExtensions, installedExtensions.get(id)] : builtinExtensions;
  const { languages, scopes, files, injections } = collectGrammars(dirs);
  const registry = new textmate.Registry({
    onigLib,
    theme,
    loadGrammar: async (scopeName) => {
      const grammar = files.get(scopeName);
      return grammar ? textmate.parseRawGrammar(fs.readFileSync(grammar, "utf8"), grammar) : null;
    },
    getInjections: (scopeName) => injections.get(scopeName),
  });

  const extension = path.extname(file).toLowerCase();
  const scopeName = scopes.get(languages.get(extension));
  const grammar = scopeName && (await registry.loadGrammar(scopeName));
  if (!grammar) throw new Error(`文法が見つからない: ${file}`);
  const colorMap = registry.getColorMap();

  let stack = textmate.INITIAL;
  let styledStack = textmate.INITIAL;
  const lines = fs.readFileSync(file, "utf8").replace(/\n$/, "").split(/\r?\n/);
  return lines.map((text) => {
    // tokenizeLine はスコープを、tokenizeLine2 はテーマを適用した色と書体を返す。
    const plain = grammar.tokenizeLine(text, stack);
    const styled = grammar.tokenizeLine2(text, styledStack);
    stack = plain.ruleStack;
    styledStack = styled.ruleStack;
    const tokens = plain.tokens.map(({ startIndex, endIndex, scopes }) => {
      let metadata = 0;
      for (let i = 0; i < styled.tokens.length && styled.tokens[i] <= startIndex; i += 2) {
        metadata = styled.tokens[i + 1];
      }
      const fontBits = (metadata >>> 11) & 0b1111;
      return {
        start: startIndex,
        end: Math.min(endIndex, text.length),
        color: colorMap[(metadata >>> 15) & 0b111111111].toLowerCase(),
        fontStyle: FONT_STYLES.filter(([bit]) => fontBits & bit)
          .map(([, name]) => name)
          .join(" "),
        scopes,
      };
    });
    return { text, tokens };
  });
}
