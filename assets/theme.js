/* Dark mode. Pages follow the device until the switch is used, then remember the choice in this browser.
   Load this in <head> without defer, before the stylesheet, so a page never flashes in the wrong colors. */
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'notes-theme';
  let choice = null; // 'dark', 'light', or null to follow the device
  const recall = () => { try { choice = localStorage.getItem(key); } catch { /* storage is blocked: keep the choice for this page only */ } };

  const apply = () => {
    const dark = choice ? choice === 'dark' : system.matches;
    root.dataset.theme = dark ? 'dark' : 'light';
    document.querySelectorAll('.theme').forEach((button) => button.setAttribute('aria-checked', dark));
  };
  const flip = () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    choice = next === (system.matches ? 'dark' : 'light') ? null : next;
    try { choice ? localStorage.setItem(key, choice) : localStorage.removeItem(key); } catch { /* as above */ }
    apply();
  };

  recall();
  apply();
  system.addEventListener('change', apply);
  // keep up with a change made in another tab, or on a page the Back button leaves behind
  addEventListener('storage', (e) => { if (e.key === key || e.key === null) { choice = e.newValue; apply(); } });
  addEventListener('pageshow', (e) => { if (e.persisted) { recall(); apply(); } });

  /** A labelled on/off switch. Pages can place as many as they need; all of them stay in step. */
  window.themeSwitch = () => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'theme';
    button.setAttribute('role', 'switch');
    button.setAttribute('aria-checked', root.dataset.theme === 'dark');
    button.append('Dark mode', document.createElement('i'));
    button.addEventListener('click', flip);
    return button;
  };
})();
