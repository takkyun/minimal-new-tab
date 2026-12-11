const SETTINGS_DEFAULTS = { showClock: true, showBookmarks: true, theme: 'system' };

function loadSettings() {
  return chrome.storage.sync.get(SETTINGS_DEFAULTS);
}
