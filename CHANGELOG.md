# Change Log

## [Unreleased]

### 修正

- GDScriptの小文字の変数に対する`.new()`の`new`を関数の緑にし、`#region`／`#endregion`をコメントの灰の太字にする。
- Godotのシェーダーの`shader_type`の種類と`render_mode`のモードを橙にする。

## [1.6.0] - 2026-12-18

### 追加

- GDScript、Godotのシェーダーとシーン（`.tscn`など）に対応する（godot-tools拡張機能が必要）。

### 修正

- Godotのシェーダーの型（`vec4`など）をプリミティブ型の赤に、ヒント（`source_color`など）をアノテーションの金に、構造体のフィールドと1文字のスウィズルをプロパティの色にする。
- Godotのシェーダーの組み込みの変数（`COLOR`など）を特殊な変数名の色に、`PI`などを定数の紫にする。
- GDScriptの`&"name"`、`^"path"`の記号を、`$Label`の`$`と同じ赤にする。
- GDScriptの型注釈、`get:`／`set(v):`、関数の宣言の末尾の`:`を赤にする（引数の`p := 1`の`:=`も全体が赤になる）。
- GDScriptの`#region`／`#endregion`をコメントの灰に、セッター`set(v):`の引数をパラメーターの橙にする。
- Godotのシーンとリソース（`.tscn`など）の`=`を、ほかの設定ファイルと同じ赤にする。
- PythonとMojoの型注釈、ブロックの末尾、`lambda`、辞書、スライスの`:`と、戻り値の型の`->`を赤にする。
- JSON（JSONC、JSONLを含む）とYAML（標準・拡張機能の両方）のキーと値の区切りの`:`を赤にする。
- C/C++、C#、Go、Groovy、JS/TS/JSX/TSX、PHP、Swiftの単一の`:`（`case`／`default`、継承、名前付き引数、構造体・マップ、スライス、コンストラクタ初期化子、ラベルなど、文法で区別できる範囲）を赤にする。

## [1.5.0] - 2026-12-16

### 追加

- Haskell、Mojo、Zigに対応する（それぞれの言語の拡張機能が必要）。

### 修正

- Haskellの型名をキーワードの赤から青の太字にし、型クラスの宣言と`deriving`の型クラス名を濃い青にする。
- Haskellのデータ構成子（`Just`など）を列挙型メンバーの紫に、レコードのフィールドをプロパティの色にする。
- Mojoのドキュメント文字列を濃い緑の斜体に、`self.name`などのメンバーをプロパティの色にする。
- Zigの`error.EmptyName`などのエラー名を列挙型メンバーの紫に、ラベルを金にする。
- Zigの言語サーバー（ZLS）があるとき、型名を青の太字に、関数の外で宣言した定数を紫にする。

## [1.4.0] - 2026-12-16

### 追加

- 差分（`.diff`、Markdownの`diff`のコードブロック、Gitのコミットメッセージ）に色を付ける。

### 修正

- INI、`.properties`、`.editorconfig`、`.env`のキーをプロパティの色にし、セクション名をTOMLと同じ青の太字にする。
- `.env`の引用符のない値を文字列の色にする。
- 言語サーバーがなくても、Cの構造体のメンバーへのアクセス（`user->name`など）をプロパティの色にする。
- 言語サーバーがなくても、PHPの引数の宣言をパラメーターの橙にする。
- Luaのドキュメントコメント（`---`）と注釈の配色をほかの言語とそろえ、`self.name`などのフィールドをプロパティの色にする。
- Luaの`goto`のラベルを金に、`user:print()`の`user`などの変数を白にする。
- Rubyのインスタンス変数、クラス変数、ハッシュのキーをプロパティの色に、ブロック引数とキーワード引数をパラメーターの橙にする。
- Rubyのシンボル（`:name`）を定数の紫にし、`#{}`に埋め込んだ式を文字列の色で表示しないようにする。
- RubyのYARDのタグと型名を、ほかの言語のドキュメントコメントとそろえる。
- バッチファイルのコマンドを関数の緑に、ラベルを白の太字に、`rem`をコメントの灰にする。
- バッチファイルの変数を囲む`%`と`!`を赤に、`%1`や`%%i`を記号も含めて橙にする。
- Swiftのドキュメントコメント（`///`）を濃い緑の斜体に、`@available`などの属性をアノテーションの金にする。
- Swiftの組み込み型（`Int`など）をクラス名の青に、プロトコルと型パラメーターを濃い青にする。
- Swiftの引数ラベルと`$0`をパラメーターの橙に、`user.name`などのメンバーをプロパティの色にする。
- Swiftの`\()`に埋め込んだ式を文字列の色で表示しないようにする。
- Dartの`$name`と`${}`の記号を赤に、埋め込んだ変数を白にし、ドキュメントコメント内の`[User]`を茶の斜体にする。
- Dartの`@Deprecated`や`@override`を、Dartの拡張機能があるときもアノテーションの金にする。
- Rのドキュメントコメント（`#'`）と`@param`などのタグを、ほかの言語のドキュメントコメントとそろえる。
- Rの組み込み以外の関数の呼び出しと`list()`などを関数の緑にする。
- PowerShellの`$user.Name`などのメンバーをプロパティの色にする。
- YAMLのアンカー（`&name`）とエイリアス（`*name`）を金にし、拡張機能があるときも`:`を白にする。
- Razorのコメントの記号（`@*`と`*@`）を濃い緑にし、属性値に埋め込んだ`@Model.Name`の`.`を文字列の色で表示しないようにする。
- RazorのHTMLの属性値とタグの山括弧を、C#の拡張機能があるときもHTMLのファイルと同じ色にする。
- Lessの`&`、`@{name}`の記号、`!important`の`!`、`#ff6188`の`#`、総称フォント名（`monospace`など）をSCSSと同じ色にする。
- Makefileの`$()`と`.PHONY`などの特殊なターゲットを赤に、自動変数（`$@`など）を橙に、組み込みの変数（`CURDIR`など）を特殊な変数名の色にする。
- ログ（`.log`と出力パネルのログ）のレベルを、エラーは赤、警告は黄、情報は薄い青、デバッグは紫にし、数字やURLなどを白にする。
- Svelteの`on:click`や`bind:value`の名前を橙に、`transition:fade`の`fade`を関数の緑に、`class:`と`style:`、`$:`、`{...rest}`の括弧を赤にする。
- DockerfileのパスやコマンドなどをContainer Toolsの拡張機能があるときも白にし、変数（`${NAME}`）を橙にする。
- shellの`&&`とバックグラウンド実行の`&`、PowerShellの`&&`と`||`を、ほかの演算子と同じ赤にする。PowerShellの`;`も赤になる。

## [1.3.0] - 2026-12-12

### 修正

- CSSのフォント名やPHPの組み込み定数を、クラス名の色ではなく定数の紫にする。
- shellの配色が効いていなかった問題を修正し、位置パラメーターと特殊パラメーター（`$1`、`$?`など）を橙にする。
- HTMLのカスタム要素を、Angularのテンプレート以外でもクラス名の色にする。
- 文字列に埋め込んだ式を文字列の色で表示しないようにし、`${}`などの記号を赤に統一する。
- YAMLとTOMLのキーをプロパティの色にする。
- 数値リテラルの接頭辞（`0x`など）と指数を数値の色に、型の接尾辞（`f`、`n`など）をキーワードの色にする。
- 通常のメンバーアクセスの`.`と名前空間の区切りの`::`を白にする。`?.`などは赤のままにする。
- Pythonの正規表現の配色をJS/TSと同じにする。
- 文字リテラルの引用符を文字列の色に、Rustのライフタイムを型パラメーターの色にする。
- ドキュメントコメントのタグと型、アノテーションと属性の配色を言語間で統一する。
- SQLの識別子と記号を白にし、`別名.列名`の列名をプロパティの色にする。
- 言語サーバーがなくても、C#、Java、PHP、Pythonなどの引数、フィールド、列挙子、定数、関数呼び出しに色が付くようにする。
- Javaのジェネリクスの型パラメーターと型引数を、クラス名と同じ太字にする。
- rust-analyzerの使用時に、ドキュメントコメントが灰色になる問題を修正する。ドキュメントコメント内のリンクは茶色の斜体にする。
- 言語サーバーの起動前後で、列挙子、名前空間、C#の型パラメーターの色や書体が変わらないようにする。
- rust-analyzerの組み込み型、C#の定数、Rustの`static`が意図しない色になる問題を修正する。

### 変更

- VS Codeの「Dark (Visual Studio)」に追加されたUIの色を反映する。
- `README.md`の色見本がマーケットプレイスで表示されない問題を修正し、配色の一覧に不足していた項目を追加する。
- `package.json`にマーケットプレイス向けの情報を追加する。

### 削除

- 使われなくなったAngular拡張機能向けのルールと、重複したルールを削除する。

## [1.2.2] - 2026-05-14

### 修正

- Kotlinにおいて、ブロックコメント中の`//`以降が行コメントの色になる問題（例: `/* http://example.com */`の`//example.com`部分）を修正する。
- Pythonにおいて、メンバ変数を通常の白ではなく、他の言語のメンバ変数およびプロパティと同様の水色にする。

## [1.2.1] - 2026-05-09

1.2.0として公開したパッケージには、このバージョンの変更がすでに含まれている。

### 変更

- 名前空間を太字にする。
- Rustの`///`とPythonのdocstringを、ブロックコメントと同じ色にする。
- アノテーションの色を、PHP、Rust、C++の属性にも適用する。
- 型エイリアスを、インターフェース名と同じ濃い青にする。
- Rustの大文字の定数、PHPのクラス定数、CSSの色の値、文字参照を紫にする。

## [1.2.0] - 2026-05-09

### 変更

- セマンティックハイライトの配色を追加する（名前空間、モジュール、組み込みの変数、Pythonの組み込み型の型ヒント、読み取り専用のプロパティ、数値リテラルなど）。
- 列挙型と列挙型メンバーを斜体・太字にする。
- 正規表現、shell、Markdown、SQL、PHP、Angularのテンプレートの配色を調整する。
- インデントガイドなどのUIの色を調整する。
- `README.md`の配色の表を整理し、コントラスト比を記載する。

詳細は[#7](https://github.com/shiguruikai/monokai-kai/pull/7)を参照。

## [1.1.2] - 2022-03-05

### 修正

- punctuation.separator.typesを赤くする。 [#6](https://github.com/shiguruikai/monokai-kai/pull/6)
- jsdocの書体を修正 [#4](https://github.com/shiguruikai/monokai-kai/pull/4)
- namespaceの書体を修正 [#2](https://github.com/shiguruikai/monokai-kai/pull/2)

## [1.1.1] - 2022-02-21

### 修正

- `README.md`の内容を更新

## [1.1.0] - 2022-02-20

### 変更

- cssの16進数RGB値のシャープ(`#`)を赤色にする。
- `punctuation.section.embedded.begin`（埋め込みの`{}`など）を赤色にする。
- `punctuation.separator.key-value`（`{ key: value }`の`:`など）を赤色にする。
- `entity.other.inherited-class`をクラス名と同じ青色にする。
- `punctuation.access.module`（sass、scssの`.`）を赤色にする。
- タグ山括弧の色をhtml、xml以外にも適用する。

## [1.0.0] - 2022-02-20

### 追加

- 最初のリリース

[Unreleased]: https://github.com/shiguruikai/monokai-kai/compare/v1.6.0...HEAD
[1.6.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.5.0...v1.6.0
[1.5.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.2.2...v1.3.0
[1.2.2]: https://github.com/shiguruikai/monokai-kai/compare/v1.2.1...v1.2.2
[1.2.1]: https://github.com/shiguruikai/monokai-kai/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.1.2...v1.2.0
[1.1.2]: https://github.com/shiguruikai/monokai-kai/compare/57bb28a...v1.1.2
[1.1.1]: https://github.com/shiguruikai/monokai-kai/compare/v1.1.0...57bb28a
[1.1.0]: https://github.com/shiguruikai/monokai-kai/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/shiguruikai/monokai-kai/releases/tag/v1.0.0
