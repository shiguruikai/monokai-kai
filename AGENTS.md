# Monokai Kai - Agent Guide

このプロジェクトは、VSCode用のカスタムカラーテーマ「Monokai Kai」です。
VSCode同梱の「Dark (Visual Studio)」をベースにしつつ、Monokai風の配色を適用しています。

## プロジェクト構造

- `package.json`: 拡張機能のメタデータとテーマの登録。
- `themes/Monokai_Kai-color-theme.json`: テーマの本体。色定義とトークンごとのスタイル設定が含まれます。
- `examples/`: 各言語のサンプルファイル。テーマの表示確認用。
- `README.md`: ユーザー向けのドキュメント。配色の一覧が含まれています。
- `tests/`: 配色の自動テスト。拡張機能のパッケージには含まれません。

## 主要な配色方針

`README.md`に基づき、以下の色が主要な役割を持っています：

- **背景色**: `#1e1e1e`（黒）
- **文字色（デフォルト）**: `#dfdfdf`（白）
- **キーワード**: `#ff6188`（赤）
- **関数／メソッド**: `#a9dc76`（緑）
- **クラス**: `#78dce8` （青／太字）
- **インターフェース／タグ**: `#30c0ff`（濃い青／太字）
- **プロパティ／属性**: `#ace8ff`（薄い青）
- **パラメーター**: `#fc9867`（橙）
- **定数／数値**: `#ab9df2`（紫）
- **コメント**: `#858585`（灰）
- **ドキュメントコメント**: `#629755`（濃い緑）

## 開発とテスト

開発時のテーマの確認方法:

1. `themes/Monokai_Kai-color-theme.json` を編集する。
2. VSCodeの「デバッグ開始」（F5）を実行して、拡張機能開発ホストを立ち上げる。
3. 開発ホスト内で `examples/` フォルダ内のファイルを開き、シンタックスハイライトを確認する。

### 配色の自動テスト

`examples/` のファイルを、インストール済みの VSCode の文法とこのテーマでトークン化し、色と書体を調べます。言語サーバーのセマンティックハイライトは対象外です。

```sh
cd tests
pnpm ci         # 初回のみ
pnpm test       # テスト
pnpm run update # スナップショットの更新
```

- `readme.test.mjs`: `README.md` の配色表のとおりに色が付くことを確かめます。検査する語と、言語ごとの例外は `CHECKS` に書きます。
- `snapshot.test.mjs`: サンプルの全文字の色を `snapshots/` の記録と比べ、変わった語と色を表示します。

スナップショットのテストが失敗したときは、表示された変化が意図したものかを確認します。意図したものであれば `pnpm run update` で更新し、テーマやサンプルの変更と同じコミットに含めます。
テーマもサンプルも変えていないのに失敗したときは、VSCode か拡張機能の更新で文法が変わっています。

次のファイルは、拡張機能の文法でテストします。拡張機能がインストールされていなければ、そのファイルのテストは省略されます。

- Haskell: `haskell.language-haskell`
- Kotlin: `jetbrains.kotlin-server`
- Mojo: `modular-mojotools.vscode-mojo`
- TOML: `tombi-toml.tombi`
- `.properties`: `redhat.java`
- Svelte: `svelte.svelte-vscode`
- `.editorconfig`: `editorconfig.editorconfig`
- Angular のテンプレート: `angular.ng-template`
- Zig: `ziglang.vscode-zig`
- GDScript、Godot のシェーダーとシーン: `geequlim.godot-tools`

次のファイルは、VSCode の標準の文法と拡張機能の文法の両方でテストします。拡張機能がインストールされていなければ、標準の文法だけでテストします。

- YAML: `redhat.vscode-yaml`
- Razor: `ms-dotnettools.csharp`

## リリース手順

パッケージは、リリース用のコミットと内容が一致する状態で作成し、動作を確認したファイルをそのまま公開する。

1. **バージョンの更新**: `package.json` の `version` フィールドを更新する。
2. **変更履歴の更新**: `CHANGELOG.md` の `[Unreleased]` を `[X.X.X] - YYYY-MM-DD` に変え、新しい空の `[Unreleased]` を先頭に加える。末尾の比較リンクも更新する。
3. **コミット**: `release: vX.X.X` というメッセージでコミットを作成する。
4. **パッケージの作成**:
   - `git status --porcelain` の出力が空であることを確認する。
   - `pnpm dlx @vscode/vsce package` で `monokai-kai-X.X.X.vsix` を作成する。
5. **動作確認**: `code --install-extension monokai-kai-X.X.X.vsix` でインストールし、配色が意図どおりであることを確認する。
   - 問題が見つかった場合は、修正をコミットしてから手順4に戻る。
6. **タグ付けと push**:
   - `git tag -a vX.X.X -m "vX.X.X"` で、パッケージを作成したコミットに注釈付きタグを付ける。
   - `git push origin master` と `git push origin vX.X.X` でリモートに反映する。
7. **マーケットプレイスへの公開**: [Marketplace の管理ページ](https://marketplace.visualstudio.com/manage)で拡張機能の「Update」を選び、手順5で確認した `monokai-kai-X.X.X.vsix` をアップロードする。
   - 公開されたことは、`pnpm dlx @vscode/vsce show shiguruikai.monokai-kai` で確認できる。反映には数分かかることがある。

## 注意事項

- このテーマは `semanticHighlighting: true` を有効にしています。
- 配色の変更を行う際は、`README.md` のカラーテーブルも合わせて更新することを検討してください。
