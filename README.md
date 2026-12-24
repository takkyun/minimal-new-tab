# Minimal New Tab

English | [日本語](README.ja.md)

A Chrome and Microsoft Edge extension that replaces the new tab page with a quiet one: your bookmarks bar and a large clock, nothing else.

![Minimal New Tab in dark mode](store/screenshot-dark.png)

## Features

- The bookmarks bar, with folders that open as menus
- A large clock with the date above it and your time zone below, formatted for your browser's language
- A soft reflection under the clock that ripples like water
- Light or dark mode, following the system by default or fixed from the options
- The clock and the bookmarks bar can each be hidden from the gear button in the bottom-left corner

There are no accounts, no background scripts and no network requests. Bookmarks are read only to draw the bar and never leave the browser.

## Install from source

1. Open `chrome://extensions` (`edge://extensions` in Edge) and turn on **Developer mode**.
2. Click **Load unpacked** and choose this directory.
3. Open a new tab.

To build the ZIP uploaded to both the Chrome Web Store and Microsoft Edge Add-ons, run `./package.sh`; it writes `dist/minimal-new-tab-<version>.zip`.

## License

[MIT](LICENSE)
