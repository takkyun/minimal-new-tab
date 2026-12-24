# Microsoft Edge アドオン掲載情報

[Partner Center](https://partner.microsoft.com/dashboard/microsoftedge/overview) の各入力欄に貼り付ける文面です。Chrome ウェブストア用は [listing.md](listing.md) にあります。

Edge のポリシーは掲載情報で他のブラウザに触れることを禁じているため、listing.md の文面は流用せず、このファイルの文面を使います。

## パッケージ

Chrome ウェブストアと同じ ZIP をアップロードします。次のコマンドで `dist/minimal-new-tab-<version>.zip` が作られます。

```bash
./package.sh
```

## 公開範囲（Availability）

- Visibility: Public
- Markets: すべての地域（既定）

## プロパティ（Properties）

- Category: 仕事効率化（Productivity）
- Website（任意）: `https://github.com/takkyun/minimal-new-tab`
- Support contact detail（任意）: `https://github.com/takkyun/minimal-new-tab/issues`
- Mature content: チェックしない

## プライバシー（Privacy）

### 単一用途（Single purpose）

```text
Replaces the new tab page with a minimal page that shows the favorites bar and a clock with the date and time zone.
```

### 権限が必要な理由（Permission justification）

`bookmarks`:

```text
Used to read the favorites bar so it can be shown on the new tab page, and to redraw it when favorites change. Favorites are never modified or sent anywhere.
```

`favicon`:

```text
Used to show each favorite's site icon in the favorites bar, through the browser's built-in favicon cache. No network requests are made.
```

`storage`:

```text
Used to save the options that show or hide the clock and the favorites bar and choose light, dark or system mode, synced through the user's browser profile. Nothing else is stored.
```

### リモートコード（Remote code）

「No, I am not using remote code」を選びます。

### データの使用（Data usage）

収集するデータの種類は、どれにもチェックを入れません。宣誓の項目は、内容を確認したうえですべてチェックします。

### プライバシー ポリシーの URL

必ず入力します。Edge のポリシーは、個人情報を送信しなくても、アクセスするだけでプライバシー ポリシーを求めています。この拡張機能が読み取るお気に入りのタイトルと URL には、個人を特定できる情報が含まれることがあります。

公開リポジトリの `main` にある [privacy-policy.md](privacy-policy.md) の URL を使います。ポリシーを変更したときは、`main` に反映してから提出します。

```text
https://github.com/takkyun/minimal-new-tab/blob/main/store/privacy-policy.md
```

## ストアの掲載情報（Store listings）

英語と日本語の両方に登録します。名前と短い説明（Short description）は manifest から取り込まれます。

### 説明（Description）— English

```text
Minimal New Tab replaces the new tab page in Microsoft Edge with a quiet one that shows only what you need:

• Your favorites bar, with folders that open as menus
• A large clock, with the date above it and your time zone below
• A soft reflection under the clock that gently ripples like water

It follows your system's light or dark mode by default, and the clock and date use your browser's language and format.

From the gear button in the bottom-left corner, or from the extension's options, the page can be kept in light or dark mode regardless of the system, and the clock and the favorites bar (labelled "bookmarks bar" in the options) can each be hidden. With both hidden, the new tab is as plain as a blank page: just a light or dark background and a faint gear button.

There are no accounts, no background scripts and no network requests. Your favorites are read only to draw the bar and never leave your browser.
```

### 説明（Description）— 日本語

```text
Minimal New Tab は、Microsoft Edge の新しいタブを、必要なものだけを表示する静かなページに置き換えます。

• お気に入りバー（フォルダーはクリックでメニューとして開きます）
• 大きな時計と、その上に日付、下にタイムゾーン
• 時計の下に、水面のようにゆっくり揺れる控えめな映り込み

ライト／ダークモードは、初期設定ではシステムの設定に合わせて自動で切り替わります。時計と日付はブラウザーの言語に合わせた書式で表示されます。

左下の歯車ボタン、または拡張機能のオプションから、システムの設定にかかわらずライトまたはダークに固定できるほか、時計とお気に入りバー（オプションでの表記は「ブックマークバー」）をそれぞれ非表示にできます。両方とも非表示にすると、ライトまたはダークの背景と控えめな歯車ボタンだけの、空白ページとほぼ同じシンプルな新しいタブになります。

アカウント、バックグラウンド処理、外部との通信はありません。お気に入りはバーの表示にだけ使い、ブラウザーの外に送信することはありません。
```

### 検索語句（Search terms）

最大 7 個、1 個につき 30 文字以内、全体で 21 語以内です。

| English | 日本語 |
|---|---|
| new tab | 新しいタブ |
| minimal | シンプル |
| clock | 時計 |
| favorites bar | お気に入りバー |
| dark mode | ダークモード |

### 画像

| 項目 | ファイル | サイズ |
|---|---|---|
| ロゴ（Extension logo） | `store/edge-logo-300.png` | 300×300 |
| スクリーンショット（ライト） | `store/screenshot-light.png` | 1280×800 |
| スクリーンショット（ダーク） | `store/screenshot-dark.png` | 1280×800 |
| 小さいプロモーション タイル（任意） | `store/promo-small.png` | 440×280 |

## 審査担当者へのメモ（Notes for certification）

```text
No account or setup is required.

1. Install the extension and open a new tab. If the browser asks whether to keep the changed new tab page, choose to keep it.
2. The page shows a clock with the date and time zone. The row at the top mirrors the browser's favorites bar, so add a favorite and a folder to the favorites bar to see them there. Clicking a folder opens it as a menu.
3. Click the gear button in the bottom-left corner to hide the clock or the favorites bar (labelled "Show the bookmarks bar"), or to switch between light, dark and system mode.
```
