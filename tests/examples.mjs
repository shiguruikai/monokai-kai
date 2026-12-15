// テストの対象にするサンプルとテーマ
import fs from "node:fs";
import path from "node:path";
import { loadTheme, missingExtension, tokenizeFile } from "./tokenize.mjs";

const root = path.join(import.meta.dirname, "..");
const themeFile = process.env.THEME ?? path.join(root, "themes", "Monokai_Kai-color-theme.json");

export const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");

/** サンプルのファイルの一覧 */
const files = fs
  .globSync("examples/{,*/}{example,Example}.*", { cwd: root, exclude: ["**/*.csproj"] })
  .sort((a, b) => path.basename(a).localeCompare(path.basename(b), "en"));

const theme = loadTheme(fs.readFileSync(themeFile, "utf8"));

/** すべてのサンプルをトークン化した結果。拡張機能がなくトークン化できないものは、skip に理由が入る。 */
export const examples = await Promise.all(
  files.map(async (file) => {
    const name = path.basename(file);
    const missing = missingExtension(file);
    if (missing) return { name, skip: `拡張機能 ${missing} がインストールされていない`, lines: [] };
    return { name, skip: false, lines: await tokenizeFile(path.join(root, file), theme) };
  }),
);

/** スタックトレースを付けずに、メッセージだけでテストを失敗させる。 */
export function fail(message) {
  const error = new Error(message);
  error.stack = message;
  throw error;
}
