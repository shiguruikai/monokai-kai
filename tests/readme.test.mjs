// README の配色表のとおりに、サンプルに色が付くことを確かめる。
// 期待する色と書体は README から読むので、README とテーマの食い違いも検出する。
import { test } from "node:test";
import { examples, fail, readme } from "./examples.mjs";

// ---- README の表 ----

const FONT_STYLES = { 斜体: "italic", 太字: "bold", 下線: "underline" };

/** 見出しの直後にある表を、{ 列名: 値 } の配列にする。 */
function readTable(heading) {
  const section = readme.split(/^#+ /m).find((text) => text.startsWith(`${heading}\n`));
  const [header, , ...rows] = section
    .split("\n")
    .filter((line) => line.startsWith("|"))
    .map((line) =>
      line
        .split("|")
        .slice(1, -1)
        .map((cell) => cell.trim()),
    );
  return rows.map((cells) => Object.fromEntries(cells.map((cell, i) => [header[i], cell])));
}

// 「文字色」の表は適用箇所、「言語ごとの配色」の表は「対象: 要素」、「ログレベルの色」の表は「ログレベル: レベル」で引く。
// （）の補足は除く。
const readmeStyles = [
  ...readTable("文字色").flatMap((row) =>
    row["主な適用箇所"]
      .replace(/（.*?）/g, "")
      .split("、")
      .map((place) => [place, row]),
  ),
  ...readTable("言語ごとの配色").map((row) => [`${row["対象"].replace(/（.*?）/g, "")}: ${row["要素"]}`, row]),
  ...readTable("ログレベルの色").map((row) => [`ログレベル: ${row["レベル"]}`, row]),
];

/** README で、指定した名前で始まる行の色と書体を返す。 */
function readmeStyle(name) {
  const row = readmeStyles.find(([place]) => place.startsWith(name))?.[1];
  if (!row) fail(`README の配色表に「${name}」がない。`);
  const fontStyle = row["書体"]
    .split(" ")
    .filter(Boolean)
    .map((style) => FONT_STYLES[style])
    .join(" ");
  return `${row["色コード"].replaceAll("`", "")} ${fontStyle}`.trim();
}

// ---- 検査の内容 ----

const PROGRAMS = "cpp cs go groovy java js kt php py rs ts";

// [README での名前, 対象の拡張子, 対象の語, 例外の拡張子]
// 例外は、言語サーバーがないと README の色にならない言語。多くは、文法がその役割を区別しないことによる。
// 例外の言語が README の色になったときも失敗するので、そのときは例外から外す。
// prettier-ignore
const CHECKS = [
  // 文字色
  ['デフォルト', 'cshtml', /(?<=Model|User)\.(?=User|Id|Status|Count)/],
  ['ローカル変数名', 'cs dart gd go groovy java kt lua php py rb rs swift', /\$?\blabel(?= :?=)/],
  ['ローカル変数名', 'gdshader', /\bcolor(?= =)/],
  ['ローカル変数名', 'dart', /(?<=\$)(?:_name|label)\b|(?<=\$\{)value\b/],
  ['ローカル変数名', 'R', /\blabel(?= <-)/],
  ['ローカル変数名', 'hs mojo zig', /\blabel(?= =)/],
  ['ローカル変数名', 'less scss', /[@$](?:accent|radius|width|style)\b/],
  ['ローカル変数名', 'mk', /(?<=\$\()(?:CC|CFLAGS)\b/],
  ['名前空間', 'cpp cs go php', /(?<=^(?:namespace|package) )\w+/],
  ['名前空間', 'swift', /(?<=^import )Foundation/],
  ['名前空間', 'hs', /(?<=^import (?:qualified )?)Data[\w.]+/],
  ['特殊な変数名', 'ps1', /\$\?/],
  ['特殊な変数名', 'rb', /\$0/],
  ['特殊な変数名', 'mk', /\bCURDIR\b/],
  ['特殊な変数名', 'gdshader tscn', /\b(?:COLOR|UV|TIME|TEXTURE|VERTEX|MODEL_MATRIX)\b/],
  ['タグの山括弧', 'html tsx xml', /<(?=h2|p>|tags>)|(?<=<\/(?:h2|p|tags))>/],
  ['タグの山括弧', 'svelte', /<(?=label|li|p)|(?<=<\/(?:label|li|p))>/],
  ['キーワード', `c dart lua rb swift ${PROGRAMS}`, /(?<!from |')\b(?:return|if|for|foreach|class|struct|enum|interface|import|const|static)\b/],
  ['キーワード', 'R', /\b(?:function|if|else|for|next)\b/],
  ['キーワード', 'hs', /\b(?:module|where|import|qualified|data|newtype|type|class|instance|deriving|infixl|case|let|do)\b/],
  ['キーワード', 'mojo', /(?<!comptime )\b(?:from|import|comptime|trait|struct|def|raises|var|return|if|for|raise|try|except)\b/],
  ['キーワード', 'gd', /\b(?:class_name|extends|signal|enum|const|static|var|func|class|return|if|else|for|in|match|when|await|pass)\b/],
  ['キーワード', 'gdshader', /\b(?:shader_type|render_mode|const|struct|uniform|varying|return|for|if|discard)\b/],
  ['キーワード', 'tscn', /(?<=^\[)(?:gd_scene|ext_resource|sub_resource|node|connection)\b|\b(?:ExtResource|SubResource)(?=\()/],
  ['キーワード', 'zig', /\b(?:pub|const|fn|struct|enum|union|comptime|return|if|for|while|try|catch|defer|orelse|break|test)\b/],
  ['キーワード', 'cshtml', /(?<=@)(?:page|model|using|inject|if|foreach|functions|section)\b|\belse\b/],
  ['キーワード', 'less', /!important|@(?:import|media)\b|\bwhen\b/],
  ['キーワード', 'mk', /^(?:ifeq|else ifdef|endif|define|endef|include|export)\b/],
  ['キーワード', 'svelte', /[#:/@](?:if|else if|else|each|await|then|catch|key|snippet|render|html|const)\b|(?<=users )as\b/],
  ['演算子', `c dart lua rb swift ${PROGRAMS}`, /(?<= )(?:=|:=|!=|!==|%)(?= )/],
  ['演算子', 'R', /(?<= )(?:<-|<<-|%in%|%%|!=|~)(?= )|\$(?=\w)/],
  ['演算子', 'hs', /(?<= )(?:=|::|->|<-|=>|==|<>|\+\+|\|>|\.)(?= )/],
  ['演算子', 'mojo zig', /(?<= )(?:=|%|==|!=)(?= )/],
  ['演算子', 'mojo py', /(?<=[\w"]):(?= )|(?<=\[):(?=\d)|:$|(?<= )->(?= )/],
  ['演算子', 'c', /(?<=STATUS_ACTIVE|default):(?= )/],
  ['演算子', 'cpp', /(?<= ):(?= )|(?<=public|private):$|(?<=Active|default|done):(?= )/],
  ['演算子', 'cs', /(?<= ):(?= )/],
  ['演算子', 'go', /(?<=\b(?:ID|Name|Status|name)):(?= )/],
  ['演算子', 'groovy', /(?<=\b(?:id|name|status|ACTIVE)):(?= )/],
  ['演算子', 'php', /(?<=\b(?:name|status)):(?= )/],
  ['演算子', 'js ts', /(?<=\bloop|Active|default):(?= )/],
  ['演算子', 'swift', /(?<=enum Status|Example<T>):(?= )|(?<=\b(?:id|name|status|fileURLWithPath)):(?= (?:1|"Kai"|\.|id\b|user\.|URL\(|path\)))/],
  ['演算子', 'gd gdshader', /(?<= )(?:=|:=|%|!=|<|->|:)(?= )|(?<=\w)(?<!\bfor \w+):(?= (?:[A-Z]\w*|int|bool)\b)|(?<=\) -> \w+|set\(\w+\)|var level := 1):$/],
  ['演算子', 'tscn', /(?<!^(?:code|script\/source) )(?<= )=(?= )|(?<=\w)=(?=["\d])/],
  ['演算子', 'json', /(?<="):(?= )/],
  ['演算子', 'yaml', /(?<=[\w<]):(?= |$)/],
  ['演算子', 'bat sh', /&&|\|\||(?<= )&(?= ver|$)/],
  ['演算子', 'ps1', /-(?:and|or|not|gt|notlike)\b|\?\?|&&|\|\|/],
  ['プリミティブ型', 'c cpp cs dart go groovy java php rs ts', /\b(?:int|bool|void|number|u32)\b/, 'dart'],
  ['プリミティブ型', 'zig', /\b(?:u8|u32|i64|usize|bool|void|type)\b/],
  ['プリミティブ型', 'gdshader', /\b(?:int|float|bool|void|vec[24]|sampler2D)\b/],
  ['言語定数', `c dart gd lua rb swift ${PROGRAMS} json toml yaml`, /\b(?:true|True|null|nil|nullptr|undefined)\b/],
  ['言語定数', 'gdshader tscn', /\b(?:true|false)\b/],
  ['言語定数', 'tscn', /\bnull\b/, 'tscn'],
  ['言語定数', 'R', /\b(?:NULL|TRUE|FALSE|NA|Inf)\b/],
  ['言語定数', 'hs', /(?<=pure )\(\)/],
  ['言語定数', 'mojo', /\b(?:True|None)\b/],
  ['言語定数', 'zig', /\b(?:null|undefined|false)\b/],
  ['this／self', 'cpp cs dart gd java js lua php py rb rs swift ts', /\b(?:this|self)(?=\.|->)/, 'rb'],
  ['this／self', 'groovy', /(?<!\{)\bthis(?=\.)/],
  ['this／self', 'mojo', /(?<!\{)\bself(?=\.)/],
  ['パラメーター名', `c dart lua rb swift ${PROGRAMS}`, /(?<=\bT |T& |mixed )\$?value(?=\)(?!.*= 0))|\bvalue(?=: T| T\)|\) \{)|(?<=(?::|def )print\()value(?=\)$)/, 'dart kt rs'],
  ['パラメーター名', 'R', /(?<=\bfunction\()\w+|(?<=\bnew_user\()id\b/],
  ['パラメーター名', 'mojo', /\b(?:name|value)(?=: [\w.]+[,)])/],
  ['パラメーター名', 'gd', /\b(?:p_id|p_name|p_status|value|n)(?=: | :=)|(?<=\()text(?=: )|(?<=\bset\()value(?=\))/],
  ['アノテーション', 'cpp cs dart groovy kt py rs ts', /(?<=@|\[)(?:Override|[Dd]eprecated|dataclass|Obsolete|sealed)\b/, 'cs kt'],
  ['アノテーション', 'java php', /(?<=@|#\[\\)Override\b/],
  ['アノテーション', 'swift', /@available/],
  ['アノテーション', 'mojo', /@(?:fieldwise_init|deprecated)\b/],
  ['アノテーション', 'gd', /@(?:tool|export_range|onready)\b/],
  ['アノテーション', 'gdshader tscn', /\b(?:source_color|hint_range|filter_linear_mipmap|repeat_enable)\b/],
  ['文字列', `c dart gd lua R rb swift ${PROGRAMS} toml`, /(["'])1\.2\.3\1/],
  ['文字列', 'env properties', /(?<== ?)1\.2\.3/],
  ['文字列', 'hs mojo tscn zig', /"1\.2\.3"/],
  ['文字列', 'cshtml', /"1\.2\.3"/],
  ['文字列', 'log', /"Kai"|'text\/html'/],
  ['文字列', 'svelte', /"(?:badge|Name|button)"/],
  ['関数名', `c dart gd lua R rb swift ${PROGRAMS}`, /\b(?:legacy_?print|create)(?=[(<])/i, 'kt'],
  ['関数名', 'gd', /\bnew(?=\()/],
  ['関数名', 'gdshader tscn', /\b(?:wave|vertex|fragment|sin|texture)(?=\()/],
  ['関数名', 'bat', /(?<=^ *)(?:echo|set|type|shift)\b/],
  ['関数名', 'R', /\b(?:new_user|format_value|list|median|new)(?=\()/],
  ['関数名', 'hs', /(?<=^ *)\w+(?= ::)/],
  ['関数名', 'mojo zig', /(?<!Use )\b(?:create|print|main|\w*format|isActive)(?=\()/],
  ['関数名', 'cshtml', /\bFormat(?=\()/],
  ['関数名', 'less', /\b(?:rgba|darken|isnumber)(?=\()/],
  ['関数名', 'mk', /^(?:all|build|clean)(?=:)|\b(?:wildcard|call)\b/],
  ['関数名', 'svelte', /\b(?:badge|load|focus)(?=\()/],
  ['CSSのクラス名', 'css less scss', /(?<=\.)card(?:__title)?\b/],
  ['CSSのクラス名', 'svelte', /(?<=class:)active\b|(?<=\.)(?:badge|active|dark)\b/],
  ['ID名', 'css less', /(?<=#)app\b/],
  ['プロパティ名', 'cpp cs dart gd groovy java js kt lua php py rs swift ts', /(?<=\b(?:this|self)(?:\.|->))#?_?name_?\b/, 'dart groovy kt py rs'],
  ['プロパティ名', 'c', /(?<=\b(?:user|example)(?:\.|->))(?:id|name|status)\b/],
  ['プロパティ名', 'rb', /@name\b|@@count\b|\b(?:id|name|status)(?=: )/],
  ['プロパティ名', 'gd', /(?<=\b(?:user|_label)\.)(?:name|status|text)\b/],
  ['プロパティ名', 'gdshader', /(?<=\.)(?:speed|a|rgb|xy)\b|\b(?:speed|offset)(?=;)/],
  ['プロパティ名', 'hs', /\b(?:userId|userName|userStatus|runExample)(?= (?:=|::))/],
  ['プロパティ名', 'mojo', /(?<=(?<!\{)\b(?:self|user|entry)\.)(?:name|value|key)\b/],
  ['プロパティ名', 'R', /(?<=\$)(?:name|status|count)\b/, 'R'],
  ['プロパティ名', 'cshtml', /(?<=Model\.)(?:User|Count)\b/],
  ['プロパティ名', 'ps1', /(?<=\$file)\.\w+/],
  ['属性名', 'html xml', /(?<= )(?:class|id|version)(?==)/],
  ['属性名', 'cshtml', /(?<=<h2 |" )(?:id|class)(?==)/],
  ['属性名', 'svelte', /(?<= )(?:class|type|placeholder|onclick|title)(?==["{])|(?<=style:)color\b/],
  ['設定ファイルのキー', 'editorconfig env ini json properties toml yaml', /\b(?:maxCount|MAX_COUNT|indent_size)\b/],
  ['設定ファイルのキー', 'tscn', /^[\w/]+(?= = )|(?<= )\w+(?==)/],
  ['クラス名', 'cpp cs dart groovy java js kt php py rb rs swift ts', /(?<=\b(?:class|struct) )(?:Example|Base|User)\b/, 'kt'],
  ['クラス名', 'go', /(?<=^type )(?:Example|Base|User)\b/],
  ['クラス名', 'lua', /(?<=^function )Example(?=:)/],
  ['クラス名', 'swift', /(?<=: )(?:Int|String)$/],
  ['クラス名', 'hs', /(?<=^(?:data|newtype|type|instance Printable) )\w+|(?<=:: )Int$|(?<=:: IO )\(\)/],
  ['クラス名', 'mojo', /(?<=^struct )User\b/],
  ['クラス名', 'gd', /(?<=^(?:class_name|extends|class) )\w+|(?<=: )(?:Label|String|int|Variant)\b|(?<=-> )\w+/],
  ['クラス名', 'gdshader', /\bWave\b/],
  ['クラス名', 'tscn', /(?<=type=)"\w+"|\b(?:Color|Vector2|PackedStringArray)(?=\()|(?<="extends )Label\b/],
  ['クラス名', 'svelte', /(?<=<)Example\b/],
  ['列挙型', 'cpp cs dart gd groovy java kt php rs swift ts', /(?<=\benum (?:class )?)Status\b/, 'dart gd groovy kt'],
  ['インターフェース名', 'cs groovy java kt php ts', /(?<=\binterface )I?Printable\b/, 'groovy java kt'],
  ['インターフェース名', 'swift', /(?<=^protocol )Printable\b/],
  ['インターフェース名', 'hs', /(?<=^class )Printable\b|(?<=deriving stock \(.*)\w+/],
  ['インターフェース名', 'svelte', /(?<=\binterface )Props\b/],
  ['組み込み型の型ヒント', 'py', /(?<=: |-> )(?:int|str)\b/],
  ['型エイリアス', 'ts', /(?<=\btype )User\b/],
  ['型パラメーター', 'cs dart swift', /(?<=(?:interface IPrintable|class Example)<)T\b/, 'dart'],
  ['タグ名', 'html tsx xml', /(?<=<\/?)(?:h2|p|tags)\b/],
  ['タグ名', 'cshtml', /(?<=<\/?)(?:h2|p)\b/],
  ['タグ名', 'less scss', /&(?=[:[_-])/],
  ['タグ名', 'svelte', /(?<=<\/?)(?:label|li|p)\b|(?<=svelte:)(?:head|window|self)\b/],
  ['ハイパーリンク', 'css md', /(?<=\()https:[^ )]+/],
  ['数字', `c dart lua R rb swift ${PROGRAMS} env sh`, /\b(?:0xff|255)\b/],
  ['数字', 'c cpp dart go java js json lua php py R rb rs swift toml ts yaml', /\b1\.5e-3/],
  ['数字', 'bat', /\b255\b/],
  ['数字', 'gd gdshader hs zig', /\b0xff\b|\b1\.5e-3/],
  ['数字', 'tscn', /\b(?:255|1\.5e-3)\b/],
  ['数字', 'mojo', /\b0xFF\b|\b4\.0\b/],
  ['数字', 'less', /(?<=#)(?:ff6188|a9dc76|858585)\b/],
  ['定数', `c lua rb ${PROGRAMS} sh`, /\b(?:MAX_COUNT|MaxCount)(?=(?:: \w+| <const>)? ?=)|(?<=#define )MAX_COUNT/, 'c cpp cs groovy java kt lua sh'],
  ['定数', 'dart swift', /(?<=^(?:let|const int) )maxCount/, 'dart swift'],
  ['定数', 'R', /^MAX_COUNT/, 'R'],
  ['定数', 'gd', /\b(?:MAX_COUNT|VERSION)\b/],
  ['定数', 'gdshader', /\bPI\b/],
  ['定数', 'gdshader', /\bMAX_COUNT\b/, 'gdshader'],
  ['列挙型メンバー', 'cpp cs groovy java kt php rs ts', /(?<=^ +(?:case )?)(?:ACTIVE|Active)\b/, 'kt rs'],
  ['列挙型メンバー', 'swift', /(?<=case )(?:active|legacy)\b/],
  ['列挙型メンバー', 'dart', /(?<=^  )(?:active|legacy)\b/, 'dart'],
  ['列挙型メンバー', 'hs', /\b(?:Active|Legacy|Just|Left|Right|True)\b|(?<== )(?:User|Example)\b/],
  ['列挙型メンバー', 'zig', /(?<=\berror\.)\w+/],
  ['列挙型メンバー', 'gd', /(?<=^\t|Status\.)(?:ACTIVE|LEGACY)\b/, 'gd'],
  ['コメント', `c dart lua R rb swift ${PROGRAMS}`, /(?:\/\/|#|--) Line comment.*/],
  ['コメント', 'bat', /rem Line comment.*/],
  ['コメント', 'gd gdshader hs mojo zig', /(?:\/\/|#|--) Line comment.*/],
  ['コメント', 'tscn', /; Scene for the sample.*/],
  ['コメント', 'cshtml', /\/\/ Line comment.*/],
  ['コメント', 'less', /\/\/ Line comment.*/],
  ['コメント', 'mk', /# Line comment.*/],
  ['コメント', 'svelte', /\/\/ Line comment.*/],
  ['ブロックコメント', 'c cpp cs dart gdshader go groovy hs java js kt less lua php rb rs swift ts', /Block comment.*/],
  ['ブロックコメント', 'cshtml', /@\* Block comment.*\*@|<!-- Comment.*-->/],
  ['ブロックコメント', 'svelte', /<!-- .*-->/],
  ['ドキュメントコメント', 'dart swift', /\/\/\/ An immutable user record\./],
  ['ドキュメントコメント', 'R', /(?<=#' )Creates a user record\./],
  ['ドキュメントコメント', 'gd hs mojo zig', /An immutable user record\./, 'gd'],
  ['ドキュメントコメント', 'mojo', /"""|```(?:mojo)?/],
  ['ドキュメントコメントのタグ', 'c cpp groovy java js lua php R rb ts', /@(?:param|deprecated)\b/, 'groovy'],
  ['ドキュメントコメント内の型名', 'c cpp groovy java js lua php R rb ts', /(?<=@param (?:T |\{T\} )?)\$?value\b/, 'groovy php'],
  ['ドキュメントコメント内の型名', 'dart', /\[(?:User|value)\]/],

  // 言語ごとの配色
  ['文字列: 埋め込み式の記号', 'cs groovy js php py rb ts', /\{(?=\$?(?:this|self)\b|@)/],
  ['文字列: 埋め込み式の記号', 'dart swift', /\\\((?=self)|\$(?=_name)|\$\{(?=value)/],
  ['文字列: 埋め込み式の記号', 'cshtml', /@(?=label|Model)/],
  ['文字列: 埋め込み式の記号', 'less', /@\{|(?<=@\{\w+)\}/],
  ['文字列: 埋め込み式の記号', 'svelte', /(?<=<(?:label|input|Example) )\{|(?<=\{(?:users|\.\.\.rest|\.\.\.\$\$restProps))\}|(?<=[>=])\{(?![#:/@])/],
  ['文字列: エスケープ', 'c cpp cs dart gd go groovy hs java js kt lua mojo php py R rb rs swift ts zig', /\\n/],
  ['文字列: エスケープ', 'sh', /\\(?:["$]|$)/],
  ['文字列: エスケープ', 'bat', /\^(?=$|\|)/],
  ['文字列: エスケープ', 'ps1', /`["$]/],
  ['文字列: プレースホルダー', 'c gd go lua', /%[svdg]/, 'lua'],
  ['正規表現: 区切り', 'js ts', /\/(?=\^v)|(?<=\$)\/i/],
  ['正規表現: 文字クラス', 'js py swift ts', /(?<=v\?\()\\d/],
  ['正規表現: アンカー', 'js py swift ts', /\^(?=v\?)|(?<=z\]\+)\$/],
  ['正規表現: 量指定子', 'js py swift ts', /(?<=\^v)\?|(?<=\\d|z\])\+/],
  ['正規表現: 文字のエスケープ', 'js py swift ts', /\\\.(?=\[)/],
  ['正規表現: グループと文字集合の括弧', 'js py swift ts', /(?<=v\?)\(|(?<=\\d\+)\)|\[(?=0-9a-z)|(?<=0-9a-z)\]/],
  ['CSS: 疑似クラス', 'css less scss', /\b(?:hover|before)\b/],
  ['CSS: 値のキーワード', 'css less scss', /\b(?:solid|screen)\b/],
  ['CSS: 値のキーワード', 'less', /\bmonospace\b/],
  ['Markdown: 見出し', 'md', /(?<=^## ).+/],
  ['Markdown: 記号', 'md', /^#+|^-(?= )/],
  ['Markdown: インラインコード', 'md', /inline code|Homepage(?=\])/],
  ['Markdown: コードブロックの言語名', 'md', /(?<=^```)ts/],
  ['設定ファイル: セクション名', 'editorconfig ini toml', /(?<=^\[+\*?)[\w.]+/],
  ['YAML: アンカー', 'yaml', /[&*]defaults/],
  ['Diff: 追加した行', 'diff', /^\+(?!\+\+).*/],
  ['Diff: 削除した行', 'diff', /^-(?!--).*/],
  ['Diff: 変更した行', 'diff', /^!.*/],
  ['Diff: ヘッダー', 'diff', /^(?:diff|index|---|\+\+\+|\*\*\*) (?!\d).*/],
  ['Diff: 変更箇所の範囲', 'diff', /^@@ .+? @@|^(?:---|\*\*\*) \d.*/],
  ['Lua: `goto` のラベル', 'lua', /(?<=goto )continue|::continue::/],
  ['Ruby: シンボル', 'rb', /(?<!:):(?:active|legacy|id|name|status)\b/i],
  ['Ruby: 正規表現の区切り', 'rb', /\/(?=\^v)|(?<=\$)\/i/],
  ['shell: 位置パラメーター', 'sh', /\$[01?#@]/],
  ['バッチファイル: ラベル', 'bat', /(?<=:)(?:start|stop|backup|done|print_message)\b/],
  ['バッチファイル: 引数', 'bat', /%~1|%%T/],
  ['バッチファイル: 変数を囲む', 'bat', /[%!](?=\w+[%!])|(?<=[%!]\w+)[%!]/],
  ['Makefile: 自動変数', 'mk', /\$[@<^]/],
  ['Makefile: 変数と関数を囲む', 'mk', /\$\(|(?<=\$\(\w+)\)/],
  ['Makefile: 特殊なターゲット', 'mk', /^\.PHONY/],
  ['ログ: 例外の型名', 'log', /\bSystem\.InvalidOperationException\b/],
  ['ログ: スタックトレース', 'log', /^ +at .*/],
  ['ログ: 数字', 'log', /\b(?:255|0xff|true|null|1a9c1b9|01234567-[\w-]+)\b|https:\S+/],
  ['Svelte: ディレクティブ', 'svelte', /\b(?:on|bind|use|class|style|transition|in|out|animate|let):(?=\w)/],
  ['Svelte: イベント名とバインド名', 'svelte', /(?<=\bon:)\w+|(?<=\bbind:)\w+/],
  ['Svelte: `use:`、`transition:` などの関数名', 'svelte', /(?<=\b(?:use|transition|in|out|animate):)\w+/],
  ['Svelte: リアクティブ宣言', 'svelte', /\$:/],
  ['Zig: ラベル', 'zig', /\bouter\b/],
  ['GDScript: ノードの参照', 'gd', /\$(?=Label)|[&^](?=")/],
  ['GDScript: ノードのパス', 'gd', /(?<=\$)Label\b|(?<=&)"ui_accept"|(?<=\^)"Label"/],
  ['GDScript: `#region`', 'gd', /^#(?:end)?region.*/],
  ['Godot のシェーダー: `shader_type`', 'gdshader tscn', /\b(?:canvas_item|unshaded|blend_mix)\b/],
  ['Godot のシーン: ノードの名前とパス', 'tscn', /(?<=(?:name|parent)=)"[\w.]+"/],
  ['Godot のシーン: リソースのパス', 'tscn', /"res:\/\/[\w.]+"/],
  // ログレベルの色
  ['ログレベル: エラー', 'log', /\[ERROR\]|\berror:|\bFATAL\b/],
  ['ログレベル: 警告', 'log', /\[WARNING\]|\bwarning:/],
  ['ログレベル: 情報', 'log', /\[INFO\]|\binfo:/],
  ['ログレベル: デバッグ', 'log', /\[DEBUG\]|\bdebug:/],
  ['ログレベル: トレース', 'log', /\bTRACE\b/],
];

// ---- テスト ----

// ログの文法は、コメントではない日時やトレースにも comment を付ける。
// Mojo の文法はドキュメント文字列に docstring を付けない。
const isComment = ({ scopes }) =>
  scopes[0] !== "text.log" &&
  (scopes.some((scope) => /^comment|^string\.quoted\.docstring/.test(scope)) ||
    (scopes[0] === "source.mojo" && scopes[1] === "string.quoted.multi.python"));

/** 語に当たる部分の色と書体を調べ、期待と異なるものを返す。 */
function inspect({ name, lines }, pattern, expected, inComment) {
  const mismatches = [];
  let count = 0;
  lines.forEach(({ text, tokens }, i) => {
    for (const { index, 0: word } of text.matchAll(new RegExp(pattern, `${pattern.flags}g`))) {
      const overlaps = tokens.filter((token) => token.start < index + word.length && index < token.end);
      if (overlaps.some(isComment) !== inComment) continue;
      count++;
      const styles = new Set(overlaps.map((token) => `${token.color} ${token.fontStyle}`.trim()));
      if (styles.size === 1 && styles.has(expected)) continue;
      mismatches.push(`${name}:${i + 1}  ${word}  期待: ${expected}  実際: ${[...styles].join(", ")}`);
    }
  });
  return { count, mismatches };
}

for (const [place, targets, pattern, exceptions = ""] of CHECKS) {
  test(`README: ${place}`, () => {
    const expected = readmeStyle(place);
    const inComment = /コメント/.test(place);
    const problems = [];
    for (const extension of targets.split(" ")) {
      const sources = examples.filter((example) => !example.skip && example.extension === `.${extension}`);
      const results = sources.map((source) => inspect(source, pattern, expected, inComment));
      const mismatches = results.flatMap((result) => result.mismatches);
      if (sources.length > 0 && results.every(({ count }) => count === 0)) {
        problems.push(`.${extension} のサンプルに、検査の対象の語がない。`);
      } else if (!exceptions.split(" ").includes(extension)) {
        problems.push(...mismatches);
      } else if (sources.length > 0 && mismatches.length === 0) {
        problems.push(`.${extension} は README の色になったので、例外から外す。`);
      }
    }
    if (problems.length > 0) fail(problems.join("\n"));
  });
}

test("README: 配色表に重複がない", () => {
  const seen = new Set();
  const duplicates = [];
  for (const [place] of readmeStyles) {
    if (seen.has(place)) duplicates.push(place);
    seen.add(place);
  }
  if (duplicates.length > 0) fail(`README の配色表に重複がある: ${duplicates.join("、")}`);
});
