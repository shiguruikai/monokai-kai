# Monokai Kai

VSCode同梱の「Dark (Visual Studio)」をベースにしたMonokai風のテーマ。

[Monokai Kai - Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=shiguruikai.monokai-kai)

## 対応言語

次の言語とファイル形式の配色を、サンプルで確認している。ほかの言語にも、共通の分類に従って色が付く。

- **プログラミング言語**: C、C++、C#、Dart、Go、Groovy、Haskell（※1）、Java、JavaScript、Kotlin（※1）、Lua、Mojo（※1）、PHP、Python、R、Ruby、Rust、Swift、TypeScript、Zig（※1）
- **シェル**: シェルスクリプト、PowerShell、バッチファイル
- **Web**: HTML、CSS、SCSS、Less、JSX、TSX、Angular のテンプレート（※1）、Razor、Svelte（※1）
- **データ、設定ファイル**: JSON、YAML、TOML（※1）、XML、INI、`.env`、`.properties`、`.editorconfig`
- **そのほか**: Markdown、SQL、Diff、Dockerfile（※2）、Makefile、ログ

※1 VSCodeの標準の機能だけでは色分けされないため、その言語の拡張機能が必要。\
※2 Container Tools拡張機能があると、変数やイメージ名も色分けされる。

## スタイル

### 背景色

| 色名 | 色                                   | 色コード  | 適用箇所   |
| ---- | ------------------------------------ | --------- | ---------- |
| 黒   | ![#1e1e1e](assets/colors/1e1e1e.png) | `#1e1e1e` | エディター |

### 文字色

| 色名     | 色                                   | 色コード  | 書体           | 主な適用箇所                                                                           | コントラスト比 |
| -------- | ------------------------------------ | --------- | -------------- | -------------------------------------------------------------------------------------- | -------------: |
| 白       | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` |                | デフォルト、ローカル変数名                                                             |          12.51 |
| 白       | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` | 太字           | 名前空間、パッケージ名                                                                 |          12.51 |
| 白       | ![#cfcfcf](assets/colors/cfcfcf.png) | `#cfcfcf` | 太字           | 特殊な変数名（組み込みの変数、PowerShell の自動変数）                                  |          10.70 |
| 白       | ![#afafaf](assets/colors/afafaf.png) | `#afafaf` |                | タグの山括弧 <>                                                                        |           7.60 |
| 赤       | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |                | キーワード、演算子、プリミティブ型、言語定数（true、null）、this／self                 |           5.81 |
| 橙       | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |                | パラメーター名                                                                         |           7.80 |
| 金       | ![#e6b422](assets/colors/e6b422.png) | `#e6b422` |                | アノテーション、デコレータ                                                             |           8.67 |
| 黄       | ![#ffd866](assets/colors/ffd866.png) | `#ffd866` |                | 文字列                                                                                 |          12.12 |
| 緑       | ![#a9dc76](assets/colors/a9dc76.png) | `#a9dc76` |                | 関数名、メソッド名                                                                     |          10.47 |
| 緑       | ![#a9dc76](assets/colors/a9dc76.png) | `#a9dc76` | 太字           | コンストラクタ宣言（Java）、CSSのクラス名、ID名                                        |          10.47 |
| 薄い青   | ![#ace8ff](assets/colors/ace8ff.png) | `#ace8ff` |                | プロパティ名、メンバ変数名、属性名、設定ファイルのキー                                 |          12.50 |
| 青       | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 太字           | クラス名                                                                               |          10.48 |
| 青       | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 斜体           | 組み込み型の型ヒント（Python）                                                         |          10.48 |
| 青       | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 斜体 太字      | 列挙型                                                                                 |          10.48 |
| 濃い青   | ![#30c0ff](assets/colors/30c0ff.png) | `#30c0ff` | 太字           | インターフェース名、型エイリアス、型パラメーター、型ヒントのクラス名（Python）、タグ名 |           8.03 |
| 明るい青 | ![#3794ff](assets/colors/3794ff.png) | `#3794ff` | 下線           | ハイパーリンク（Markdown のリンク先、CSS の url()）                                    |           5.43 |
| 紫       | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |                | 数字、定数、読み取り専用                                                               |           7.02 |
| 紫       | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` | 斜体 太字      | 列挙型メンバー                                                                         |           7.02 |
| 灰       | ![#858585](assets/colors/858585.png) | `#858585` |                | コメント                                                                               |           4.52 |
| 濃い緑   | ![#629755](assets/colors/629755.png) | `#629755` | 斜体           | ブロックコメント、ドキュメントコメント                                                 |           4.82 |
| 濃い緑   | ![#629755](assets/colors/629755.png) | `#629755` | 斜体 太字 下線 | ドキュメントコメントのタグ（@param など）                                              |           4.82 |
| 茶       | ![#aa8257](assets/colors/aa8257.png) | `#aa8257` | 斜体           | ドキュメントコメント内の型名、引数名                                                   |           4.79 |

コントラスト比は背景色 `#1e1e1e` に対する値で、小数第3位を四捨五入した。すべての色が WCAG 2 の AA 基準（4.5 以上）を満たす。

### 言語ごとの配色

| 対象                             | 要素                                            | 色名 | 色                                   | 色コード  | 書体 |
| -------------------------------- | ----------------------------------------------- | ---- | ------------------------------------ | --------- | ---- |
| 文字列                           | 埋め込み式の記号 `${ }`、`{ }`（Kotlin を除く） | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| 文字列                           | エスケープ `\n`                                 | 紫   | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |      |
| 文字列                           | プレースホルダー `%s`（C/C++、Go、Python）      | 紫   | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |      |
| 正規表現（JS/TS、Python、Swift） | 区切りの `/` とフラグ（JS/TS）、後方参照 `\1`   | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| 正規表現（JS/TS、Python、Swift） | 文字クラス `\d`、`.`                            | 紫   | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |      |
| 正規表現（JS/TS、Python、Swift） | アンカー `^`、`$`                               | 青   | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` |      |
| 正規表現（JS/TS、Python、Swift） | 量指定子 `?`、`+`、`{2,}`                       | 緑   | ![#a9dc76](assets/colors/a9dc76.png) | `#a9dc76` |      |
| 正規表現（JS/TS、Python、Swift） | 文字のエスケープ `\.`                           | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| 正規表現（JS/TS、Python、Swift） | グループと文字集合の括弧 `( )`、`[ ]`           | 白   | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` |      |
| CSS                              | 疑似クラス・疑似要素の名前 `hover`、`before`    | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| CSS                              | 値のキーワード `bold`、メディアタイプ `screen`  | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| Markdown                         | 見出し                                          | 青   | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 太字 |
| Markdown                         | 記号 `#`、`-`、リンクの括弧 `[ ]( )`            | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Markdown                         | インラインコード、リンクのテキスト              | 黄   | ![#ffd866](assets/colors/ffd866.png) | `#ffd866` |      |
| Markdown                         | コードブロックの言語名                          | 金   | ![#e6b422](assets/colors/e6b422.png) | `#e6b422` |      |
| 設定ファイル（INI、TOML）        | セクション名 `[name]`                           | 青   | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 太字 |
| YAML                             | アンカー `&name`、エイリアス `*name`            | 金   | ![#e6b422](assets/colors/e6b422.png) | `#e6b422` |      |
| YAML                             | マージキー `<<`（拡張機能がある場合のみ）       | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Diff                             | 追加した行                                      | 緑   | ![#a9dc76](assets/colors/a9dc76.png) | `#a9dc76` |      |
| Diff                             | 削除した行                                      | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Diff                             | 変更した行 `!`、Git の `modified:`              | 黄   | ![#ffd866](assets/colors/ffd866.png) | `#ffd866` |      |
| Diff                             | ヘッダー `diff`、`index`、`---`、`+++`          | 白   | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` | 太字 |
| Diff                             | 変更箇所の範囲 `@@ -1,6 +1,6 @@`                | 青   | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` |      |
| Lua                              | `goto` のラベル `::name::`                      | 金   | ![#e6b422](assets/colors/e6b422.png) | `#e6b422` |      |
| Ruby                             | シンボル `:name`                                | 紫   | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |      |
| Ruby                             | 正規表現の区切りの `/` とフラグ                 | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| shell                            | 位置パラメーター、特殊パラメーター `$1`、`$?`   | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| バッチファイル                   | ラベル `:name`                                  | 白   | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` | 太字 |
| バッチファイル                   | 引数 `%1`、`for` の変数 `%%i`                   | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| バッチファイル                   | 変数を囲む `%`、`!`                             | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Makefile                         | 自動変数 `$@`、`$<`                             | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| Makefile                         | 変数と関数を囲む `$( )`                         | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Makefile                         | 特殊なターゲット `.PHONY`                       | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| ログ                             | 例外の型名                                      | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| ログ                             | スタックトレース                                | 白   | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` |      |
| ログ                             | 数字、`true`、URL、ハッシュ値                   | 白   | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` |      |
| Svelte                           | ディレクティブ `on:`、`bind:`、`class:` など    | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Svelte                           | イベント名とバインド名 `on:click`、`bind:value` | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| Svelte                           | `use:`、`transition:` などの関数名              | 緑   | ![#a9dc76](assets/colors/a9dc76.png) | `#a9dc76` |      |
| Svelte                           | リアクティブ宣言 `$:`                           | 赤   | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| Dockerfile                       | 変数 `${NAME}`（拡張機能がある場合のみ）        | 橙   | ![#fc9867](assets/colors/fc9867.png) | `#fc9867` |      |
| Dockerfile                       | イメージ名（拡張機能がある場合のみ）            | 青   | ![#78dce8](assets/colors/78dce8.png) | `#78dce8` | 太字 |
| Zig                              | ラベル `outer:`                                 | 金   | ![#e6b422](assets/colors/e6b422.png) | `#e6b422` |      |

### ログレベルの色

`.log`ファイルと出力パネルのログで、レベルの表示に使う色。

| レベル                     | 色名   | 色                                   | 色コード  | 書体 |
| -------------------------- | ------ | ------------------------------------ | --------- | ---- |
| エラー（error、fatal）     | 赤     | ![#ff6188](assets/colors/ff6188.png) | `#ff6188` |      |
| 警告（warning）            | 黄     | ![#ffd866](assets/colors/ffd866.png) | `#ffd866` |      |
| 情報（info）               | 薄い青 | ![#ace8ff](assets/colors/ace8ff.png) | `#ace8ff` |      |
| デバッグ（debug）          | 紫     | ![#ab9df2](assets/colors/ab9df2.png) | `#ab9df2` |      |
| トレース（trace、verbose） | 白     | ![#dfdfdf](assets/colors/dfdfdf.png) | `#dfdfdf` |      |

### 書体

| 種類       | 書体       |
| ---------- | ---------- |
| static     | 斜体       |
| deprecated | 取り消し線 |

どちらも言語サーバーのセマンティックハイライトで付く。クラス名とインターフェース名は、static でも斜体にしない。
