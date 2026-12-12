# Paper Dream Production 公式サイト

運営元：鴻鵠企画（Koukoku Kikaku）

HTML / CSS / JavaScript だけで作った1ページのサイトです。GitHub Pages で無料公開できます。

## ファイル構成

```
index.html     … サイト本体（全セクション）
css/style.css  … デザイン（色・書体は先頭の :root で一括変更）
js/main.js     … メニュー開閉、お問い合わせフォーム、メールアドレス設定
favicon.svg    … タブのアイコン
404.html       … ページが見つからないときの画面
robots.txt / sitemap.xml … 検索エンジン向け
```

画像ファイルは使っていません。メインビジュアルとアイコンはすべてコード（SVG）で描いたオリジナルなので、素材のライセンスの心配はありません。書体は Google Fonts（Shippori Mincho B1、Zen Kaku Gothic New、Cormorant Garamond。いずれも SIL Open Font License）を読み込んでいます。

## GitHub Pages で公開する手順

1. GitHub で新しいリポジトリを作る（Public）
   - `ユーザー名.github.io` という名前にすると `https://ユーザー名.github.io/` で公開されます
   - それ以外の名前なら `https://ユーザー名.github.io/リポジトリ名/` になります
2. 「Add file」→「Upload files」で、このフォルダの中身をまるごとドラッグ＆ドロップ（`css` と `js` フォルダごと）→「Commit changes」
3. リポジトリの「Settings」→「Pages」→ Source を「Deploy from a branch」、Branch を `main` / `/(root)` にして Save
4. 1〜2分待つと、同じ画面に公開URLが表示されます

独自ドメインを使う場合は、Settings → Pages の「Custom domain」にドメインを入力し、ドメイン会社側で DNS を設定します。

## 公開前に書き換えるところ

| 場所 | 内容 |
|---|---|
| `index.html` の `https://example.com/`（4か所） | 公開URLに置き換え |
| `robots.txt` / `sitemap.xml` の `https://example.com/` | 同上 |

## お問い合わせフォームについて

今のフォームはどこにも送信されません。入力チェックのあと「現在、フォームからのお問い合わせは受け付けておりません。」と表示するだけです（`js/main.js` の最後の部分）。受け付けを始めるときは、Formspree などの外部フォームサービスに登録し、`<form>` に `action="発行されたURL" method="POST"` を付けて、`js/main.js` のフォーム処理を外します。
