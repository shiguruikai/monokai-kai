// サンプルの全文字の色と書体を snapshots/ に記録し、変化がないことを確かめる。
// 意図した変化であれば、pnpm run update で記録を更新し、git diff で内容を確認する。
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { examples, fail } from "./examples.mjs";

const update = process.argv.includes("--update");

// 色 → [記録に使う記号, 表示名]
const COLORS = {
  "#dfdfdf": [".", "白"],
  "#cfcfcf": ["W", "白（特殊な変数名）"],
  "#afafaf": ["<", "白（タグの山括弧）"],
  "#ff6188": ["R", "赤"],
  "#fc9867": ["O", "橙"],
  "#e6b422": ["A", "金"],
  "#ffd866": ["Y", "黄"],
  "#a9dc76": ["G", "緑"],
  "#ace8ff": ["b", "薄い青"],
  "#78dce8": ["B", "青"],
  "#30c0ff": ["I", "濃い青"],
  "#3794ff": ["L", "明るい青"],
  "#ab9df2": ["P", "紫"],
  "#858585": ["C", "灰"],
  "#629755": ["D", "濃い緑"],
  "#aa8257": ["T", "茶"],
};

const FONT_STYLES = {
  "": [" ", ""],
  italic: ["i", "斜体"],
  bold: ["b", "太字"],
  underline: ["u", "下線"],
  strikethrough: ["s", "取り消し線"],
  "italic bold": ["B", "斜体 太字"],
  "italic bold underline": ["U", "斜体 太字 下線"],
};

/** 各文字を、色または書体の記号に置き換える。 */
function annotate({ text, tokens }, table, key) {
  const marks = tokens.map((token) => {
    const entry = table[token[key]];
    if (!entry) fail(`記号が決まっていない色または書体: ${token[key]}（${text.slice(token.start, token.end)}）`);
    return text.slice(token.start, token.end).replace(/\S/g, entry[0]);
  });
  return marks.join("").trimEnd();
}

/** 1行を、コード、色、書体（標準の書体だけの行では省く）の順に並べる。 */
const format = ({ text, colors, fontStyles }) =>
  [`> ${text}`.trimEnd(), colors && `  ${colors}`, fontStyles && `~ ${fontStyles}`].filter(Boolean).join("\n");

function parse(snapshot) {
  const lines = [];
  for (const row of snapshot.trimEnd().split("\n")) {
    if (row.startsWith(">")) lines.push({ text: row.slice(2), colors: "", fontStyles: "" });
    else if (row.startsWith("~")) lines.at(-1).fontStyles = row.slice(2);
    else lines.at(-1).colors = row.slice(2);
  }
  return lines;
}

/** 記号から「青（太字）」のような表示名を作る。 */
function styleName(line, index) {
  const nameOf = (table, mark) => Object.values(table).find(([m]) => m === mark)[1];
  const fontStyle = nameOf(FONT_STYLES, line.fontStyles[index] ?? " ");
  return nameOf(COLORS, line.colors[index]) + (fontStyle && `（${fontStyle}）`);
}

/** 色か書体が変わった部分を「ファイル:行  語  変更前 → 変更後」の形で並べる。 */
function describeChanges(name, before, after) {
  const changes = [];
  after.forEach((line, i) => {
    let last;
    for (const { index, 0: char } of line.text.matchAll(/\S/g)) {
      const style = `${styleName(before[i], index)} → ${styleName(line, index)}`;
      const [from, to] = style.split(" → ");
      if (from === to) continue;
      if (last?.end === index && last.style === style) {
        last.text += char;
        last.end++;
      } else {
        last = { row: i + 1, text: char, style, end: index + 1 };
        changes.push(last);
      }
    }
  });
  return changes.map(({ row, text, style }) => `${name}:${row}  ${text}  ${style}`);
}

for (const { name, skip, lines } of examples) {
  test(`スナップショット: ${name}`, { skip }, () => {
    const file = path.join(import.meta.dirname, "snapshots", `${name}.txt`);
    const actual = lines.map((line) => ({
      text: line.text,
      colors: annotate(line, COLORS, "color"),
      fontStyles: annotate(line, FONT_STYLES, "fontStyle"),
    }));
    if (update) {
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, `${actual.map(format).join("\n")}\n`);
      return;
    }
    if (!fs.existsSync(file)) fail("記録がない。pnpm run update で作成する。");
    const expected = parse(fs.readFileSync(file, "utf8"));
    const code = (all) => all.map((line) => line.text.trimEnd()).join("\n");
    if (code(expected) !== code(actual)) fail("サンプルの内容が記録と異なる。pnpm run update で更新する。");
    const changes = describeChanges(name, expected, actual);
    if (changes.length > 0) fail(changes.join("\n"));
  });
}
