const SETTINGS_DEFAULTS = { showClock: true, showBookmarks: true };

function loadSettings() {
  return chrome.storage.sync.get(SETTINGS_DEFAULTS);
}
