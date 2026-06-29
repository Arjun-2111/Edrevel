const LOCATORS = {
  appRoot: '#edrevel-app-root',
  sidebar: '.sidebar',
  topBar: '#top-bar-component',
  landingView: '#landing-view-container',
  activeThread: '#active-chat-thread',
  rightPane: '#right-pane-component',
  closePaneButton: '#close-pane-btn',
  applyFiltersButton: '#apply-filters-action',
  landingInput: '#landInput',
  dockInput: '#dockInput',
  nav: {
    command: '#nav-command',
    options: '#nav-options',
    analytics: '#nav-analytics',
    compliance: '#nav-compliance',
    workforce: '#nav-workforce',
    learning: '#nav-learning',
  },
};

export function get(selector, root) {
  return (root || document).querySelector(selector);
}

export function getAll(selector, root) {
  return Array.from((root || document).querySelectorAll(selector));
}

export function exists(selector, root) {
  return !!get(selector, root);
}

export function waitFor(selector, timeoutMs = 5000) {
  const startedAt = Date.now();

  return new Promise((resolve, reject) => {
    const tick = () => {
      const el = get(selector);
      if (el) {
        resolve(el);
        return;
      }

      if (Date.now() - startedAt >= timeoutMs) {
        reject(new Error(`Locator not found within ${timeoutMs}ms: ${selector}`));
        return;
      }

      window.setTimeout(tick, 50);
    };

    tick();
  });
}

export { LOCATORS };
export default LOCATORS;

if (typeof window !== 'undefined') {
  window.EdrevelLocators = {
    LOCATORS,
    get,
    getAll,
    exists,
    waitFor,
  };
  window.locators = LOCATORS;
}
