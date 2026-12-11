# Chrome ウェブストア掲載情報

デベロッパー ダッシュボードの各入力欄に貼り付ける文面です。掲載情報は英語を既定にし、日本語を追加の言語として登録します。

## ストアの掲載情報（Store listing）

### 概要（Summary）

manifest の `description`（`_locales/*/messages.json` の `extDescription`）がそのまま使われます。

### 説明（Description）— English

```text
Minimal New Tab replaces Chrome's new tab page with a quiet one that shows only what you need:

• Your bookmarks bar, with folders that open as menus
• A large clock, with the date above it and your time zone below
• A soft reflection under the clock that gently ripples like water

It follows your system's light or dark mode by default, and the clock and date use your browser's language and format.

From the gear button in the bottom-left corner, or from the extension's options, the page can be kept in light or dark mode regardless of the system, and the clock and the bookmarks bar can each be hidden. With both hidden, the new tab is as plain as a blank page: just a light or dark background and a faint gear button.

There are no accounts, no background scripts and no network requests. Your bookmarks are read only to draw the bar and never leave your browser.
```

### 説明（Description）— 日本語

```text
Minimal New Tab は、Chrome の新しいタブを、必要なものだけを表示する静かなページに置き換えます。

• ブックマークバー（フォルダはクリックでメニューとして開きます）
• 大きな時計と、その上に日付、下にタイムゾーン
• 時計の下に、水面のようにゆっくり揺れる控えめな映り込み

ライト／ダークモードは、初期設定ではシステムの設定に合わせて自動で切り替わります。時計と日付はブラウザの言語に合わせた書式で表示されます。

左下の歯車ボタン、または拡張機能のオプションから、システムの設定にかかわらずライトまたはダークに固定できるほか、時計とブックマークバーをそれぞれ非表示にできます。両方とも非表示にすると、ライトまたはダークの背景と控えめな歯車ボタンだけの、空白ページとほぼ同じシンプルな新しいタブになります。

アカウント、バックグラウンド処理、外部との通信はありません。ブックマークはバーの表示にだけ使い、ブラウザの外に送信することはありません。
```

### カテゴリ

仕事効率化（Productivity）系のカテゴリを選びます。現在のカテゴリ名はダッシュボードで確認してください。

### 画像

| 項目 | ファイル | サイズ |
|---|---|---|
| ストアアイコン | `icons/icon-128.png` | 128×128 |
| スクリーンショット（ライト） | `store/screenshot-light.png` | 1280×800 |
| スクリーンショット（ダーク） | `store/screenshot-dark.png` | 1280×800 |
| 小さいプロモーション タイル | `store/promo-small.png` | 440×280 |

## プライバシーへの取り組み（Privacy practices）

### 単一用途（Single purpose）

```text
Replaces the new tab page with a minimal page that shows the bookmarks bar and a clock with the date and time zone.
```

### 権限が必要な理由（Permission justification）

`bookmarks`:

```text
Used to read the bookmarks bar so it can be shown on the new tab page, and to redraw it when bookmarks change. Bookmarks are never modified or sent anywhere.
```

`favicon`:

```text
Used to show each bookmark's site icon in the bookmarks bar, through Chrome's built-in favicon cache. No network requests are made.
```

`storage`:

```text
Used to save the options that show or hide the clock and the bookmarks bar and choose light, dark or system mode, synced through the user's Chrome profile. Nothing else is stored.
```

### リモートコード（Remote code）

「いいえ、リモートコードは使用していません」を選びます。すべてのスクリプトはパッケージに含まれています。

### データの使用（Data usage）

収集するデータの種類は、どれにもチェックを入れません。そのうえで、次の 3 つの宣誓すべてにチェックを入れます。

- 承認されている用途以外で、ユーザーデータを第三者に販売、譲渡しない
- 単一用途と関係のない目的で、ユーザーデータを使用、譲渡しない
- 信用力の判断や融資の目的で、ユーザーデータを使用、譲渡しない

### プライバシー ポリシー

データを収集しないため原則として不要です。審査で求められた場合は、[privacy-policy.md](privacy-policy.md) を Web 上に公開し、その URL を登録します。

## 配布（Distribution）

- 公開範囲: 公開、または限定公開（URL を知っている人だけ）
- 地域: すべての地域
- 掲載情報の言語: 英語（既定）、日本語

## パッケージ

次のコマンドで `dist/minimal-new-tab-<version>.zip` が作られます。再提出するときは、先に `manifest.json` の `version` を上げます。

```bash
./package.sh
```
