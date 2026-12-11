document.documentElement.lang = chrome.i18n.getUILanguage();
document.title = chrome.i18n.getMessage('optionsTitle') || document.title;

// The English text in the HTML stays when the locale files are not loaded.
for (const element of document.querySelectorAll('[data-i18n]')) {
  const text = chrome.i18n.getMessage(element.dataset.i18n);
  if (text) {
    element.textContent = text;
  }
}

const inputs = document.querySelectorAll('input[name]');

function showSettings(settings) {
  for (const input of inputs) {
    if (input.type === 'radio') {
      input.checked = input.value === settings[input.name];
    } else {
      input.checked = settings[input.name];
    }
  }
}

// The new tab's settings panel keeps this page open for as long as the tab, so a change made
// from another tab, the options dialog or another synced device has to be shown here too.
chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && Object.keys(changes).some((key) => key in SETTINGS_DEFAULTS)) {
    loadSettings().then(showSettings);
  }
});

loadSettings().then(showSettings);

for (const input of inputs) {
  input.addEventListener('change', () => {
    const value = input.type === 'radio' ? input.value : input.checked;
    if (input.name === 'theme') {
      cacheTheme(value);
    }
    chrome.storage.sync.set({ [input.name]: value });
  });
}

// In the new tab's settings panel, Escape pressed inside this frame never reaches the
// parent page's popover light dismiss, so the panel is closed from here. frameElement is
// null in Chrome's own options dialog, where the embedding page is cross-origin.
const embeddingPanel = window.frameElement?.closest('[popover]');
if (embeddingPanel) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      embeddingPanel.hidePopover();
    }
  });
}
