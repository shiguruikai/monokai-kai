// テストの対象にするサンプルとテーマ
import fs from "node:fs";
import path from "node:path";
import { grammarsOf, isInstalled, loadTheme, tokenizeFile } from "./tokenize.mjs";

const root = path.join(import.meta.dirname, "..");
const themeFile = process.env.THEME ?? path.join(root, "themes", "Monokai_Kai-color-theme.json");

export const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

/** サンプルのファイルの一覧 */
const files = fs
  .globSync("examples/{,*/}{example,Example}.*", { cwd: root, exclude: ["**/*.csproj"] })
  .sort((a, b) => path.basename(a).localeCompare(path.basename(b), "en"));

const theme = loadTheme(fs.readFileSync(themeFile, "utf8"));

/**
 * すべてのサンプルをトークン化した結果。拡張機能がなくトークン化できないものは、skip に理由が入る。
 * 2つめの文法の結果は、example.yaml.redhat.vscode-yaml のように拡張機能の ID を付けた名前にする。
 */
export const examples = await Promise.all(
  files.flatMap((file) =>
    grammarsOf(file).map(async (id, i) => {
      const name = path.basename(file) + (i === 0 ? "" : `.${id}`);
      const example = { name, extension: path.extname(file), skip: false, lines: [] };
      if (id && !isInstalled(id)) return { ...example, skip: `拡張機能 ${id} がインストールされていない` };
      return { ...example, lines: await tokenizeFile(path.join(root, file), theme, id) };
    }),
  ),
);

/** スタックトレースを付けずに、メッセージだけでテストを失敗させる。 */
export function fail(message) {
  const error = new Error(message);
  error.stack = message;
  throw error;
}
