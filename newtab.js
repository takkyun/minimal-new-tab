const BOOKMARKS_BAR_ID = '1';

const clockElement = document.getElementById('clock');
const timeElement = document.getElementById('time');
const timeReflectionElement = document.getElementById('time-reflection');
const dateElement = document.getElementById('date');
const zoneElement = document.getElementById('zone');
const bar = document.getElementById('bookmarks-bar');
const menuContainer = document.getElementById('bookmark-menus');
const settingsButton = document.getElementById('settings-button');
const settingsPanel = document.getElementById('settings-panel');

// getMessage() returns '' when the locale files are not loaded, e.g. after _locales
// changed without reloading the extension; an empty title makes Chrome show the URL.
function message(key, fallback) {
  return chrome.i18n.getMessage(key) || fallback;
}

// __MSG_*__ placeholders are only substituted in manifest.json and CSS, not in HTML,
// so the page's text and lang are filled in here.
document.documentElement.lang = chrome.i18n.getUILanguage();
document.title = message('newTabTitle', 'New Tab');
bar.setAttribute('aria-label', message('bookmarksBar', 'Bookmarks bar'));
settingsButton.setAttribute('aria-label', message('settings', 'Settings'));
settingsButton.title = settingsButton.getAttribute('aria-label');

const timeFormat = new Intl.DateTimeFormat(undefined, { timeStyle: 'short' });
const dateFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'full' });
const offsetFormat = new Intl.DateTimeFormat(undefined, { timeZoneName: 'shortOffset' });
const timeZone = timeFormat.resolvedOptions().timeZone;

function setText(element, text) {
  if (element.textContent !== text) {
    element.textContent = text;
  }
}

let clockTimer = 0;
function renderClock() {
  const now = new Date();
  const offset = offsetFormat.formatToParts(now).find((part) => part.type === 'timeZoneName')?.value;
  const time = timeFormat.format(now);
  setText(timeElement, time);
  setText(timeReflectionElement, time);
  setText(dateElement, dateFormat.format(now));
  setText(zoneElement, offset ? `${timeZone} (${offset})` : timeZone);
  clockTimer = setTimeout(renderClock, 1000 - now.getMilliseconds());
}

// The reflection reaches away from the pointer, like a shadow cast by it: higher up
// lengthens the reflection and lower down shortens it; off to one side leans it the other
// way. The resting values are the static design.
const REFLECTION_REST = { length: 1, tilt: 0 };
const REFLECTION_LENGTH_SWING = 0.3;
const REFLECTION_TILT_MAX_DEG = 6;
const REFLECTION_EASE_MS = 150;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let reflectionCurrent = { ...REFLECTION_REST };
let reflectionTarget = { ...REFLECTION_REST };
let reflectionFrame = 0;
let reflectionLastTime = 0;

function applyReflection({ length, tilt }) {
  timeReflectionElement.style.setProperty('--reflection-length', length.toFixed(4));
  timeReflectionElement.style.setProperty('--reflection-tilt', `${tilt.toFixed(3)}deg`);
}

// Exponential easing keyed to elapsed time, so the follow speed does not depend on the
// display's refresh rate.
function stepReflection(time) {
  const elapsed = reflectionLastTime ? time - reflectionLastTime : 16;
  reflectionLastTime = time;
  const t = 1 - Math.exp(-elapsed / REFLECTION_EASE_MS);
  reflectionCurrent = {
    length: reflectionCurrent.length + (reflectionTarget.length - reflectionCurrent.length) * t,
    tilt: reflectionCurrent.tilt + (reflectionTarget.tilt - reflectionCurrent.tilt) * t,
  };
  const settled = Math.abs(reflectionTarget.length - reflectionCurrent.length) < 0.0005
    && Math.abs(reflectionTarget.tilt - reflectionCurrent.tilt) < 0.01;
  if (settled) {
    reflectionCurrent = { ...reflectionTarget };
    reflectionFrame = 0;
    reflectionLastTime = 0;
  } else {
    reflectionFrame = requestAnimationFrame(stepReflection);
  }
  applyReflection(reflectionCurrent);
}

function aimReflection(target) {
  reflectionTarget = target;
  if (!reflectionFrame) {
    reflectionFrame = requestAnimationFrame(stepReflection);
  }
}

function resetReflection() {
  cancelAnimationFrame(reflectionFrame);
  reflectionFrame = 0;
  reflectionLastTime = 0;
  reflectionCurrent = { ...REFLECTION_REST };
  reflectionTarget = { ...REFLECTION_REST };
  applyReflection(REFLECTION_REST);
}

document.addEventListener('pointermove', (event) => {
  if (reducedMotion.matches || clockElement.hidden) {
    return;
  }
  const x = (event.clientX / window.innerWidth) * 2 - 1;
  const y = (event.clientY / window.innerHeight) * 2 - 1;
  aimReflection({
    length: REFLECTION_REST.length - y * REFLECTION_LENGTH_SWING,
    tilt: -x * REFLECTION_TILT_MAX_DEG,
  });
});
document.documentElement.addEventListener('pointerleave', () => aimReflection({ ...REFLECTION_REST }));
reducedMotion.addEventListener('change', resetReflection);

// A frame's prefers-color-scheme follows the system, not the color-scheme of the page around
// it, so a light or dark theme chosen for this page is handed to the options page directly.
function matchSettingsFrameTheme() {
  const frameRoot = settingsPanel.querySelector('iframe')?.contentDocument?.documentElement;
  if (frameRoot) {
    frameRoot.style.colorScheme = getComputedStyle(document.documentElement).colorScheme;
  }
}

// The panel shows the extension's own options page, so the controls exist only once. The
// frame is created on first open rather than with every new tab, which mostly goes unused.
settingsPanel.addEventListener('beforetoggle', (event) => {
  if (event.newState !== 'open' || settingsPanel.firstChild) {
    return;
  }
  const frame = document.createElement('iframe');
  frame.src = 'options.html';
  frame.title = settingsButton.getAttribute('aria-label');
  frame.addEventListener('load', () => {
    matchSettingsFrameTheme();
    frame.style.height = `${frame.contentDocument.documentElement.scrollHeight}px`;
  });
  settingsPanel.append(frame);
});

function faviconUrl(pageUrl) {
  const url = new URL(chrome.runtime.getURL('/_favicon/'));
  url.searchParams.set('pageUrl', pageUrl);
  url.searchParams.set('size', '32');
  return url.href;
}

function createTitle(text) {
  const span = document.createElement('span');
  span.className = 'bm-title';
  span.textContent = text;
  return span;
}

function createLink(node, inMenu) {
  const link = document.createElement('a');
  link.className = 'bm-item';
  link.href = node.url;
  link.title = node.title ? `${node.title}\n${node.url}` : node.url;

  const icon = document.createElement('img');
  icon.className = 'bm-icon';
  icon.src = faviconUrl(node.url);
  icon.alt = '';
  link.append(icon);

  // An untitled bookmark on the bar is icon-only, as in Chrome's own bar; a menu has room for the URL.
  const label = node.title || (inMenu ? node.url : '');
  if (label) {
    link.append(createTitle(label));
  }
  return link;
}

function createFolder(node, inMenu) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'bm-item';
  button.title = node.title;

  const icon = document.createElement('span');
  icon.className = 'bm-icon bm-folder-icon';
  button.append(icon, createTitle(node.title));

  const menu = document.createElement('div');
  menu.className = inMenu ? 'bm-menu bm-submenu' : 'bm-menu';
  menu.popover = 'auto';
  const anchorName = `--bm-${node.id}`;
  button.style.setProperty('anchor-name', anchorName);
  menu.style.setProperty('position-anchor', anchorName);
  button.popoverTargetElement = menu;
  menu.addEventListener('toggle', (event) => {
    button.classList.toggle('is-open', event.newState === 'open');
  });

  const children = node.children ?? [];
  if (children.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'bm-empty';
    empty.textContent = message('emptyFolder', '(empty)');
    menu.append(empty);
  } else {
    menu.append(...children.map((child) => createItem(child, true)));
  }
  menuContainer.append(menu);
  return button;
}

function createItem(node, inMenu) {
  return node.url ? createLink(node, inMenu) : createFolder(node, inMenu);
}

async function renderBookmarksBar() {
  const [root] = await chrome.bookmarks.getSubTree(BOOKMARKS_BAR_ID);
  // The bar may have been switched off while the tree was being read.
  if (bar.hidden) {
    return;
  }
  menuContainer.replaceChildren();
  bar.replaceChildren(...(root.children ?? []).map((node) => createItem(node, false)));
}

let renderTimer;
function scheduleBookmarksRender() {
  if (bar.hidden) {
    return;
  }
  clearTimeout(renderTimer);
  renderTimer = setTimeout(renderBookmarksBar, 50);
}

// Renderer-initiated navigation from an extension page to chrome://, file:// and similar
// schemes is blocked, so those bookmarks are opened through the tabs API instead.
document.addEventListener('click', (event) => {
  const link = event.target.closest('a.bm-item');
  if (!link || /^https?:/.test(link.href)) {
    return;
  }
  event.preventDefault();
  const url = link.href;
  const opening = event.metaKey || event.ctrlKey
    ? chrome.tabs.create({ url, active: false })
    : chrome.tabs.update({ url });
  opening.catch((error) => console.warn(`Cannot open ${url}:`, error));
});

for (const event of [
  chrome.bookmarks.onCreated,
  chrome.bookmarks.onRemoved,
  chrome.bookmarks.onChanged,
  chrome.bookmarks.onMoved,
  chrome.bookmarks.onChildrenReordered,
  chrome.bookmarks.onImportEnded,
]) {
  event.addListener(scheduleBookmarksRender);
}

// Nothing is drawn until the settings are read, so a hidden part never flashes on screen:
// before that the clock's text is still empty and the empty bar is not displayed.
function applySettings({ showClock, showBookmarks, theme }) {
  applyTheme(theme);
  cacheTheme(theme);
  matchSettingsFrameTheme();

  clockElement.hidden = !showClock;
  clearTimeout(clockTimer);
  if (showClock) {
    renderClock();
  } else {
    resetReflection();
  }

  bar.hidden = !showBookmarks;
  clearTimeout(renderTimer);
  if (showBookmarks) {
    renderBookmarksBar();
  } else {
    bar.replaceChildren();
    menuContainer.replaceChildren();
  }
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName === 'sync' && Object.keys(changes).some((key) => key in SETTINGS_DEFAULTS)) {
    loadSettings().then(applySettings);
  }
});

loadSettings().then(applySettings);
