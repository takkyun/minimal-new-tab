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

loadSettings().then((settings) => {
  for (const input of inputs) {
    if (input.type === 'radio') {
      input.checked = input.value === settings[input.name];
    } else {
      input.checked = settings[input.name];
    }
  }
});

for (const input of inputs) {
  input.addEventListener('change', () => {
    const value = input.type === 'radio' ? input.value : input.checked;
    if (input.name === 'theme') {
      cacheTheme(value);
    }
    chrome.storage.sync.set({ [input.name]: value });
  });
}
