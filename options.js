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
    input.checked = settings[input.name];
  }
});

for (const input of inputs) {
  input.addEventListener('change', () => {
    chrome.storage.sync.set({ [input.name]: input.checked });
  });
}
