/* Keeps the marks, notes and progress of the reader the same on every device. They stand in one file, notes.json, in a private
   repository of the reader's own GitHub account. Every device keeps a key in its browser that opens only this repository.
   reader.js loads this file when sync is set up, or about to be.

   A device reads the file, joins it with what it has, and writes the result back. GitHub does not let it write over a version it
   has not seen, so nothing is lost when two devices write at once: the slower one reads again and joins again. To tell what is new
   here from what was deleted elsewhere, a device remembers what both had the last time, the base, as a short print of every thing. */
window.notesSync = (() => {
  const { el, aria, button, toast, hash, take, clean, both, date, clock, close, gear } = window.reader;
  const ROOT = new URL('../', document.currentScript.src).href, API = 'https://api.github.com', NAME = 'notes-sync', FILE = 'notes.json';
  const FORMAT = 2; // raise it when the file holds something new: a page that was loaded before then stops, and asks to be loaded again

  // ---------- what this browser remembers ----------
  // key, repo, me (this device); sha: the version of the file both had last, with its devices, my turn in it, and the base;
  // sent: what was written without an answer, because the page was closed or the connection broke; trouble: why it stopped;
  // meant: the reader took back a whole backup, so it is right that much is gone
  const KEY = 'notes-sync', SYNCED = 'notes-synced';
  const state = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };
  const keep = (news) => { const s = { ...state(), ...news }; localStorage.setItem(KEY, JSON.stringify(s)); return s; };
  const token = () => [...crypto.getRandomValues(new Uint8Array(6))].map((b) => (b % 36).toString(36)).join('');
  const device = () => { const ua = navigator.userAgent; return /iPhone/.test(ua) ? 'iPhone' : /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(ua) ? 'Android' : /Macintosh/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'Chromebook' : 'Linux'; };

  // ---------- three versions become one: the base, what is here, and what is there ----------
  const sorted = (x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().map((k) => [k, sorted(x[k])])) : x);
  const flat = (x) => JSON.stringify(sorted(x));
  const print = (x) => (x === undefined ? undefined : hash(flat(x)));
  /** What changed on one side only is right. If both sides changed it, `clash` decides, but a change always wins over a deletion. */
  const pick = (was, here, there, clash) => {
    const a = print(here), b = print(there);
    if (a === b || b === was) return here;
    if (a === was) return there;
    return here === undefined ? there : there === undefined ? here : clash(here, there);
  };
  const later = (a, b) => (b.at > a.at ? b : a);
  /** A connection or a point of the map: the newer one, with what was written on both sides. */
  const newer = (a, b) => { const [old, young] = (a.u ?? 0) < (b.u ?? 0) ? [a, b] : [b, a], n = both(old.n, young.n); return { ...young, ...(n && { n }) }; };
  /** A mark: its star, color, note and highlighted words are separate things, so each device may have changed another one. */
  const words = (p) => hash(`${p.k} ${p.q}`), ink = (x, id) => x.h?.find((p) => words(p) === id)?.c;
  const mark = (was = {}, a = {}, b = {}) => {
    const [old, young] = (a.u ?? 0) < (b.u ?? 0) ? [a, b] : [b, a];
    const s = pick(was.s, a.s, b.s), c = pick(was.c, a.c, b.c, () => young.c), n = pick(was.n, a.n, b.n, () => both(old.n, young.n));
    const h = [...new Map([...(a.h ?? []), ...(b.h ?? [])].map((p) => [words(p), p]))]
      .map(([id, p]) => ({ q: p.q, k: p.k, c: pick(was.h?.[id], ink(a, id), ink(b, id), () => ink(young, id)) })).filter((p) => p.c);
    return s || c || n || h.length ? { t: young.t ?? old.t, ...(young.u && { u: young.u }), ...(s && { s }), ...(c && { c }), ...(n && { n }), ...(h.length && { h }) } : undefined;
  };
  const markPrint = (x) => ({ s: print(x.s), c: print(x.c), n: print(x.n), ...(x.h && { h: Object.fromEntries(x.h.map((p) => [words(p), print(p.c)])) }) });
  const PARTS = { titles: 1, icons: 1, covers: 1, places: 1, days: 1, done: 2, tries: 2, marks: 2, links: 1, points: 1 }; // and how deep the things lie in them
  /** Goes through the same part of several versions at once. What is empty is left out. */
  const walk = (deep, all, leaf) => {
    const out = {};
    for (const k of new Set(all.flatMap((x) => Object.keys(x ?? {})))) {
      const next = all.map((x) => x?.[k]), x = deep > 1 ? walk(deep - 1, next, leaf) : leaf(...next);
      if (x !== undefined && (deep === 1 || Object.keys(x).length)) out[k] = x;
    }
    return out;
  };
  const digest = (m) => Object.fromEntries(Object.entries(PARTS).map(([part, deep]) => [part, walk(deep, [m[part]], part === 'marks' ? markPrint : print)]));
  /** Without a base, which is so the first time, everything of both sides stays. Titles, icons and colors then come from the other devices. */
  const merge = (base, here, there) => {
    const CLASH = { tries: later, places: later, days: Math.max, links: newer, points: newer }, first = (a, b) => (base ? a : b);
    return sorted(Object.fromEntries(Object.entries(PARTS).map(([part, deep]) => [part, walk(deep, [base?.[part], here[part], there[part]], part === 'marks' ? mark : (was, a, b) => pick(was, a, b, CLASH[part] ?? first))])));
  };
  /** Nobody deletes nearly everything between two rounds. If it is gone, this browser has lost it, and then nothing counts as deleted. */
  const count = (x) => (x && typeof x === 'object' ? Object.values(x).reduce((n, y) => n + count(y), 0) : +(x !== undefined));
  const lost = (s, now) => !s.meant && count(s.base) >= 10 && count(now) < count(s.base) / 5;

  // ---------- GitHub ----------
  const trouble = (kind, more) => Object.assign(new Error(kind), { kind, ...more });
  const rest = (ms) => new Promise((ok) => setTimeout(ok, ms));
  /** Asks GitHub. It lets a page of another site send only these headers. */
  const letter = (s, path, { method = 'GET', raw, body } = {}) => [API + path, { method, body, cache: 'no-store', headers: {
    Authorization: `Bearer ${s.key}`, Accept: `application/vnd.github${raw ? '.raw' : ''}+json`, ...(raw && s.sha && { 'If-None-Match': `"${s.sha}"` }), ...(body && { 'Content-Type': 'application/json' }) } }];
  const ask = async (...what) => {
    const [url, how] = letter(...what), r = await fetch(url, { ...how, signal: AbortSignal.timeout?.(30000) }).catch(() => { throw trouble('offline'); });
    if (r.ok || [304, 404, 409, 422].includes(r.status)) return r;
    const { message = '' } = await r.json().catch(() => ({})), head = (name) => +r.headers.get(name) || 0;
    if (r.status === 401) throw trouble('key');
    const wait = head('retry-after') * 1000 || (r.headers.get('x-ratelimit-remaining') === '0' && head('x-ratelimit-reset') * 1000 - Date.now());
    if (r.status === 429 || (r.status === 403 && (wait || /rate limit/i.test(message)))) throw trouble('limit', { wait: Math.max(wait || 0, 60000) });
    throw r.status === 403 ? trouble('write') : trouble('server', { words: `${r.status} ${message}` });
  };
  /** The name that Git gives to a file with this content. Whoever writes a file has to say which version it takes the place of. */
  const version = async (bytes) => {
    const head = new TextEncoder().encode(`blob ${bytes.length}\0`), all = new Uint8Array(head.length + bytes.length);
    all.set(head);
    all.set(bytes, head.length);
    return [...new Uint8Array(await crypto.subtle.digest('SHA-1', all))].map((b) => b.toString(16).padStart(2, '0')).join('');
  };
  /** The file as it is now, or nothing if this device knows it already. */
  const read = async (s) => {
    const r = await ask(s, `/repos/${s.repo}/contents/${FILE}`, { raw: true });
    if (r.status === 304) return null;
    if (r.status === 404) {
      await look(s, s.repo);
      return { devices: {}, mine: clean({}) }; // the repository is there, only the file is not
    }
    const bytes = new Uint8Array(await r.arrayBuffer());
    let file = {};
    try { file = JSON.parse(new TextDecoder().decode(bytes)); } catch { /* somebody has edited it */ }
    if (!(file?.format <= FORMAT)) throw trouble(file?.format > FORMAT ? 'older' : 'damaged');
    return { sha: await version(bytes), devices: Object.fromEntries(Object.entries(file.devices ?? {}).filter(([, d]) => d?.n > 0)), mine: clean(file.mine ?? {}) };
  };
  /** Everything that is here, with one more turn of this device. The turn tells later whether a write without an answer has arrived. */
  const page = (s, mine) => {
    const turn = token(), old = Date.now() - 400 * 864e5, devices = Object.fromEntries(Object.entries(s.devices ?? {}).filter(([, d]) => d.at > old));
    devices[s.me] = { name: s.name, n: (devices[s.me]?.n ?? 0) + 1, turn, at: Date.now() };
    const about = `The marks, notes and progress of the reader of ${ROOT}. The site writes this file. Older versions are in the history of this repository.`;
    const bytes = new TextEncoder().encode(JSON.stringify({ about, format: FORMAT, devices, mine }, null, 1) + '\n');
    let text = '';
    for (let i = 0; i < bytes.length; i += 8192) text += String.fromCharCode(...bytes.subarray(i, i + 8192));
    return { turn, devices, bytes, body: { message: `Sync from ${s.name}`, content: btoa(text) } };
  };
  const sending = (sent, news) => keep({ sent: [{ ...news, at: Date.now() }, ...(sent ?? [])].slice(0, 5) });

  /** One round: read, join, write. */
  let wrote = 0, still = false; // still: nothing has changed here since the last round
  async function exchange() {
    let said = '', got;
    if (!state().key) return;
    if (still) {
      got = await read(state());
      if (!got) return; // and nothing there: most rounds end here
    }
    still = true;
    for (let go = 0; go < 7; go++) {
      let s = state(), bare = false;
      if (!s.key) return;
      if (!got) {
        take((m, gone) => { bare = gone || lost(s, digest(clean(m))); });
        got = await read(bare ? { ...s, sha: undefined } : s);
      }
      s = state(); // the reader may have disconnected in the meantime, or closed another page with something unsent
      if (!s.key) return;
      let { base = null, turn } = s, sent = (s.sent ?? []).filter((x) => Date.now() - x.at < 3e5); // an older one never arrived
      if (got) {
        const behind = Object.entries(s.devices ?? {}).some(([id, d]) => d.n > (got.devices[id]?.n ?? 0) && d.at > Date.now() - 300 * 864e5);
        if (behind && go < 3) { got = null; await rest(1500 * (go + 1)); continue; } // for a moment after a write, GitHub may still show the version before
        turn = got.devices[s.me]?.turn;
        const mine = (s.sent ?? []).find((x) => x.turn === turn);
        if (mine) { base = mine.base; sent = sent.filter((x) => x.at > mine.at); } else if (turn !== s.turn) base = null;
        if (behind || bare) base = null;
      }
      let mine;
      take((m, gone) => { // from here to keep() nothing waits, so no change can slip in between
        const here = clean(m);
        mine = got ? merge(gone ? null : base, here, got.mine) : sorted(here);
        return got && flat(digest(mine)) !== flat(digest(here)) ? mine : null;
      });
      if (got) s = keep({ sha: got.sha, devices: got.devices, turn, base: digest(got.mine), sent });
      const now = digest(mine);
      if (s.turn && flat(now) === flat(s.base)) { if (s.meant || sent.length !== (s.sent ?? []).length) keep({ sent, meant: undefined }); return; }
      const calm = (x) => flat({ ...x, places: 0, days: 0 }); // the place of the reader changes all the time, so it can wait a minute
      if (s.turn && Date.now() - wrote < 60000 && calm(now) === calm(s.base)) { still = false; return; }
      const { turn: next, devices, bytes, body } = page(s, mine);
      sending(sent, { turn: next, base: now, sha: await version(bytes) });
      wrote = Date.now();
      const r = await ask(s, `/repos/${s.repo}/contents/${FILE}`, { method: 'PUT', body: JSON.stringify({ ...body, sha: s.sha }) });
      if (r.ok) { keep({ sha: (await r.json()).content.sha, devices, turn: next, base: now, sent: undefined, meant: undefined }); return; }
      if (r.status === 404) throw trouble('gone');
      said = (await r.json().catch(() => ({}))).message ?? r.status;
      got = null;
      await rest(400 * (go + 1) * (1 + Math.random())); // another device was faster
    }
    throw trouble('server', { words: said });
  }
  /** The page is being left: what is new goes out at once, in place of the version this device knows, or of the one it has just sent.
      If another device was faster, GitHub refuses it, and it goes out next time. The service worker can finish when the page is gone. */
  const quick = () => {
    const s = state();
    if (!s.key || !s.sha || s.trouble) return;
    let mine;
    take((m, gone) => { mine = !gone && sorted(clean(m)); });
    if (!mine) return;
    const now = digest(mine), all = flat(now), last = s.sent?.[0];
    if (all === flat(s.base) || lost(s, now) || (last && Date.now() - last.at < 3e4 && flat(last.base) === all)) return;
    const { turn, bytes, body } = page(s, mine), [url, how] = letter(s, `/repos/${s.repo}/contents/${FILE}`, { method: 'PUT', body: ' ' });
    const recent = (s.sent ?? []).filter((x) => x.sha && Date.now() - x.at < 60000).map((x) => x.sha), versions = [...recent, s.sha, ...recent.slice(0, 1)];
    sending(s.sent, { turn, base: now });
    version(bytes).then((sha) => keep({ sent: state().sent?.map((x) => (x.turn === turn ? { ...x, sha } : x)) })).catch(() => { /* the page is gone */ });
    const worker = navigator.serviceWorker?.controller;
    if (worker) return worker.postMessage({ send: { url, how, body, versions } });
    const text = JSON.stringify({ ...body, sha: versions[0] });
    fetch(url, { ...how, body: text, keepalive: text.length < 60000 }).catch(() => { /* next time */ });
  };

  // ---------- when: at once after opening a page or coming back to it, soon after a change, and now and then ----------
  const LASTING = ['key', 'write', 'gone', 'public', 'damaged', 'older', 'full'];
  let timer = 0, due = Infinity, round = null, again = false, fails = 0, awake = Date.now(), came = awake, hindered = null;
  const soon = (ms) => { if (Date.now() + ms >= due) return; clearTimeout(timer); due = Date.now() + ms; timer = setTimeout(() => { due = Infinity; run(); }, ms); };
  /** One page at a time. A phone may put a page to sleep in the middle of a round, so another one does not wait for long. */
  const alone = (job) => (navigator.locks ? navigator.locks.request(KEY, { signal: AbortSignal.timeout?.(20000) }, job).catch((e) => { if (e.name !== 'TimeoutError') throw e; return job(); }) : job());
  function run() {
    if (round) { again = true; return round; }
    clearTimeout(timer);
    due = Infinity;
    if (!state().key) return Promise.resolve();
    again = false;
    round = alone(exchange).then(() => {
      fails = 0;
      hindered = null;
      if (!state().key) return;
      if (state().trouble) keep({ trouble: undefined });
      localStorage.setItem(SYNCED, Date.now());
      dispatchEvent(new Event('insync')); // the reminder to make a backup can rest
    }).catch((e) => {
      still = false;
      const kind = e.kind ?? (e.name === 'QuotaExceededError' ? 'full' : 'server'), first = LASTING.includes(kind) && state().trouble?.kind !== kind;
      if (!e.kind) console.error(e);
      hindered = { kind, words: e.words ?? e.message, until: Date.now() + (e.wait ?? Math.min(30000 * 2 ** fails++, 6e5)) };
      if (first && state().key) { try { keep({ trouble: { kind } }); } catch { /* it is full */ } if (!box?.open) toast(stopped(kind), [[say('Open the settings'), () => gear.click()]], true); }
    }).finally(() => {
      round = null;
      paint();
      const s = state();
      if (!s.key || s.trouble?.kind === 'key') return; // a refused key is not tried again before the next page
      if (s.trouble) soon(3e5);
      else if (hindered) soon(Math.max(1000, hindered.until - Date.now()));
      else if (again) soon(1000);
      else if (!document.hidden) soon(Date.now() - came < 5000 ? 5000 : Date.now() - awake < 3e5 ? 30000 : 3e5); // the last words of the other device may still be on their way
    });
    paint();
    return round;
  }
  addEventListener('mine', (e) => { still = false; if (e.detail === 'undo' && linked) keep({ meant: true }); if (linked) soon(Math.max(e.detail === 'place' ? 45000 : 4000, wrote + 10000 - Date.now())); });
  const back = () => { came = Date.now(); run(); };
  document.addEventListener('visibilitychange', () => { if (document.hidden) quick(); else back(); });
  addEventListener('pagehide', quick);
  addEventListener('online', run);
  addEventListener('pageshow', (e) => e.persisted && back());
  addEventListener('storage', (e) => { if (e.key !== SYNCED) still = false; if (e.key === KEY || e.key === SYNCED) paint(); }); // another page
  for (const move of ['pointerdown', 'keydown', 'wheel', 'touchstart']) addEventListener(move, () => { const was = awake; awake = Date.now(); if (awake - was > 3e5) run(); }, { capture: true, passive: true });

  // ---------- connecting ----------
  /** Asks whether a repository is there and private. */
  const look = async (s, repo) => {
    const r = await ask(s, `/repos/${repo}`);
    if (!r.ok) throw trouble('gone', { repo });
    const x = await r.json();
    if (!x.private) throw trouble('public', { repo });
    return x;
  };
  /** The repository with our name that a key opens. */
  const find = async (s) => {
    const r = await ask(s, '/user/repos?affiliation=owner&sort=created&per_page=100'), hit = r.ok && (await r.json()).find((x) => x.name === NAME);
    if (hit) return hit.full_name;
    const me = await ask(s, '/user'), name = me.ok && `${(await me.json()).login}/${NAME}`; // in case the list does not show it
    if (!name || !(await ask(s, `/repos/${name}`)).ok) throw trouble('none');
    return name;
  };
  /** Takes a key, or the link of another device. */
  const connect = async (text) => {
    const [, from, key = text.trim()] = /#sync=([\w.-]+\/[\w.-]+)\/(\w+)/.exec(text) ?? [];
    if (!/^\w{20,}$/.test(key)) throw trouble('odd');
    const repo = from ?? await find({ key }), s = state();
    await look({ key }, repo);
    keep({ ...(s.repo !== repo && { sha: undefined, devices: undefined, turn: undefined, base: undefined, sent: undefined }), key, repo, me: s.me ?? token(), name: device(), trouble: undefined });
    hindered = null;
    await round;
    await run();
    const bad = state().trouble ?? hindered;
    if (bad) throw trouble(bad.kind, bad);
  };
  const disconnect = () => { keep({ key: undefined, trouble: undefined }); localStorage.removeItem(SYNCED); dispatchEvent(new Event('insync')); paint(); }; // it can take up the thread later

  // ---------- what it says ----------
  const why = (kind, { repo = state().repo ?? NAME, words = '' } = {}) => ({
    odd: say('This does not look like a key. It is a long word that starts with github_pat_.'),
    key: say('GitHub does not accept the key. It may have been deleted, or part of it is missing.'),
    write: say('The key may not write. Under “Permissions”, “Contents” has to say “Read and write”.'),
    none: say('This key does not open a repository called notes-sync. Under “Repository access”, choose “Only select repositories” and then notes-sync.'),
    public: say('The repository {repo} is public, so everyone could read your notes. Make it private on GitHub first.', { repo }),
    gone: say('The repository {repo} was not found. Perhaps it was deleted, or the key does not open it.', { repo }),
    damaged: say('The file notes.json in {repo} cannot be read. If you delete it there, this device writes it again.', { repo }),
    older: say('Another device has a newer version of this site. Load this page again.'),
    full: say('This browser has no room for more notes.'),
    offline: say('No connection. What you add is kept here and goes out later.'),
    limit: say('GitHub asks for a short break. It goes on by itself.'),
    server: say('GitHub gave an answer that does not help: {words}. It tries again by itself.', { words }),
  })[kind];
  const stopped = (kind) => say('Sync has stopped.') + say(' ') + why(kind);
  const link = () => { const s = state(); return `${ROOT}#sync=${s.repo}/${s.key}`; };
  let panel = null, linked = !!state().key;
  /** The lines in the settings. */
  function paint() {
    const s = state(), bad = s.trouble ?? hindered;
    linked = !!s.key;
    gear.classList.toggle('wants', !!(linked && s.trouble));
    if (!panel) return;
    if (!linked) return panel.replaceChildren(el('p', {}, say('They are kept in this browser only. With sync, they are the same on all your devices.')), el('div', { className: 'choices' }, button(say('Set up sync'), () => setup(), 'main')));
    const at = +localStorage.getItem(SYNCED), others = Object.entries(s.devices ?? {}).filter(([id, d]) => id !== s.me && d.at > Date.now() - 90 * 864e5).map(([, d]) => d.name);
    const how = s.trouble ? stopped(s.trouble.kind) : bad ? why(bad.kind, bad) : !at ? say('Syncing…') : new Date(at).toDateString() === new Date().toDateString() ? say('Sync is on. Last time: {time}.', { time: clock(at) }) : say('Sync is on. Last time: {day}.', { day: date(at) });
    const line = aria(el('p', { className: s.trouble ? 'wrong' : '' }, how, others.length && !bad ? [say(' '), say('Other devices: {devices}.', { devices: others.join(say(', ')) })].join('') : ''), { role: 'status' });
    const now = (label, look) => button(label, () => { run(); line.textContent = say('Syncing…'); }, look);
    panel.replaceChildren(line, el('div', { className: 'choices' }, ...(!s.trouble ? [button(say('Connect another device'), () => pair(), 'main'), now(say('Sync now'))]
      : s.trouble.kind === 'older' ? [button(say('Load again'), () => location.reload(), 'main')]
        : ['key', 'write', 'gone'].includes(s.trouble.kind) ? [button(say('Enter a new key'), () => setup(s.trouble.kind), 'main'), now(say('Try again'))] : [now(say('Try again'), 'main')]),
      button(say('Disconnect'), () => { close(); toast(say('Stop syncing on this device? What is here stays here.'), [[say('Disconnect'), () => { disconnect(); toast(say('This device no longer syncs.')); }]], true); })));
  }
  const show = (node) => { panel = node; paint(); };

  // ---------- windows ----------
  let box = null;
  const sheet = (name, ...inside) => {
    close();
    box?.remove();
    const shut = button(say('Close'), () => box.close(), 'plain');
    box = aria(el('dialog', { className: 'kit syncing' }, el('div', { className: 'kit-head' }, el('h2', {}, name), shut), ...inside), { label: name });
    document.body.append(box);
    box.showModal();
    return box;
  };
  const out = (words, href) => el('div', { className: 'choices' }, el('a', { className: 'plain', href, target: '_blank', rel: 'noopener' }, `${words} ↗`));
  const named = (words) => words.split(NAME).flatMap((part, i) => (i ? [el('b', {}, NAME), part] : [part])); // the name of the repository stands out
  const step = (name, words, ...more) => el('li', {}, el('div', {}, el('b', {}, name), el('p', {}, ...named(words)), ...more));
  const query = (address, fields) => `${address}?${new URLSearchParams(fields)}`;
  /** A form for the key, or for the link of another device. While it works, the button waits. */
  const form = (label, then) => {
    const field = aria(el('input', { type: 'text', autocomplete: 'off', spellcheck: false, autocapitalize: 'off', placeholder: 'github_pat_…' }), { label }), go = el('button', { type: 'submit', className: 'main' }, say('Connect')), wrong = aria(el('p', { className: 'wrong' }), { role: 'alert' });
    return el('form', { className: 'key', onsubmit: async (e) => {
      e.preventDefault();
      if (go.disabled) return;
      go.disabled = true;
      go.textContent = say('Connecting…');
      wrong.textContent = '';
      try { await connect(field.value); then(); } catch (x) { if (!x.kind) console.error(x); wrong.textContent = why(x.kind ?? 'server', { words: x.message, ...x }); } finally { go.disabled = false; go.textContent = say('Connect'); }
    } }, field, go, wrong);
  };
  function setup(bad = '') {
    const about = 'Lets my study notes keep my marks and progress in the repository notes-sync, and nothing else.';
    const paste = step(say('Paste the key here'), say('It stays in this browser and opens nothing but this repository.'), form(say('The key'), () => pair(say('It works. Now connect your phone or another computer.'))));
    sheet(say('Sync between devices'), el('p', {}, bad ? why(bad) : say('Your marks, notes and progress go into a private repository of your own GitHub account. Only you can see it. You set this up once, in about two minutes.')), el('ol', { className: 'steps' },
      bad && bad !== 'gone' ? '' : step(say('Make a private repository'), say('Its name, notes-sync, and “Private” are filled in already. Press “Create repository”.'), out(say('Open GitHub'), query('https://github.com/new', { name: NAME, visibility: 'private', description: 'Marks, notes and progress from my study notes' }))),
      step(say('Make a key for it'), say('Under “Repository access”, choose “Only select repositories” and then notes-sync. Press “Generate token” at the bottom, confirm, and copy the key.'), out(say('Open GitHub'), query('https://github.com/settings/personal-access-tokens/new', { name: 'Notes sync', description: about, expires_in: 'none', contents: 'write' }))),
      paste), el('p', { className: 'kit-tip' }, say('Is another device connected already? Then you need no new key: open the settings there, choose “Connect another device”, and scan the code with this one, or paste its link above.')));
  }
  /** On a connected device: a code for the camera of a phone, and the same as a link. */
  function pair(first = '') {
    const [path, n] = code(link()), copy = button(say('Copy the link'), async () => {
      try { await navigator.clipboard.writeText(link()); } catch { prompt(say('Copy this link:'), link()); return; } // the browser did not allow it
      copy.textContent = say('Copied');
      setTimeout(() => { copy.textContent = say('Copy the link'); }, 2000);
    }, 'main');
    const drawn = aria(el('div', { className: 'qr', innerHTML: `<svg viewBox="-4 -4 ${n + 8} ${n + 8}" aria-hidden="true"><path fill="#fff" d="M-4-4h${n + 8}v${n + 8}h-${n + 8}z"/><path fill="#000" d="${path}"/></svg>` }), { role: 'img', label: say('A code with the link for another device') });
    sheet(say('Connect another device'), first ? el('p', { className: 'good' }, first) : '', el('div', { className: 'pair' }, drawn, el('div', {},
      el('p', {}, say('Point the camera of your phone or tablet at this code, and open the link it shows.')), el('p', {}, say('On a computer, open the link itself, or paste it into the settings there.')), el('div', { className: 'choices' }, copy))),
    el('p', { className: 'kit-tip' }, say('Whoever has this code can read and change your notes, so show it only to your own devices.')), el('p', { className: 'kit-tip' }, say('Everything is in your repository, with all earlier versions:'), say(' '), el('a', { href: `https://github.com/${state().repo}`, target: '_blank', rel: 'noopener' }, state().repo)));
  }
  /** On the new device, after opening the link: nothing happens before the reader agrees. */
  function invite(words) {
    const repo = /#sync=([\w.-]+\/[\w.-]+)\/\w+/.exec(words)?.[1];
    if (!repo) return toast(say('Part of this link is missing. Copy it again on the other device.'), [], true);
    const wrong = aria(el('p', { className: 'wrong' }), { role: 'alert' });
    const go = button(say('Connect'), async () => {
      go.disabled = true;
      go.textContent = say('Connecting…');
      wrong.textContent = '';
      try { await connect(words); box.close(); toast(say('Connected. This device now has the same marks, notes and progress as the others.')); } catch (x) { if (!x.kind) console.error(x); wrong.textContent = why(x.kind ?? 'server', { words: x.message, ...x }); go.disabled = false; go.textContent = say('Try again'); }
    }, 'main');
    sheet(say('Connect this device?'), el('p', {}, say('It will have the same marks, notes and progress as your other devices. What is here already is kept and added to them.')), el('p', { className: 'kit-tip' }, say('They are in the private repository {repo}.', { repo })), wrong, el('div', { className: 'choices' }, go, button(say('Not now'), () => box.close(), 'plain')));
    go.focus();
  }

  // ---------- a QR code: bytes, with error correction M ----------
  const SIZES = [[26, 10, 1], [44, 16, 1], [70, 26, 1], [100, 18, 2], [134, 24, 2], [172, 16, 4], [196, 18, 4], [242, 22, 4], [292, 22, 5], [346, 26, 5], [404, 30, 5], [466, 22, 8], [532, 22, 9]]; // of the versions: codewords, those for correction in a block, blocks
  /** The dark squares as the path of an SVG, and how many squares it is wide. */
  const code = (text) => {
    const bytes = new TextEncoder().encode(text), v = SIZES.findIndex(([all, fix, blocks], i) => all - fix * blocks >= bytes.length + (i < 9 ? 2 : 3)) + 1;
    const [all, fix, blocks] = SIZES[v - 1], room = all - fix * blocks, bits = [], put = (x, n) => { for (let i = n - 1; i >= 0; i--) bits.push((x >> i) & 1); };
    put(4, 4);
    put(bytes.length, v < 10 ? 8 : 16);
    bytes.forEach((b) => put(b, 8));
    put(0, Math.min(4, room * 8 - bits.length));
    while (bits.length % 8) bits.push(0);
    const data = Array.from({ length: bits.length / 8 }, (_, i) => parseInt(bits.slice(i * 8, i * 8 + 8).join(''), 2));
    for (let pad = 0xec; data.length < room; pad ^= 0xfd) data.push(pad);
    // correction: what is left when each block is divided by a polynomial over 256 numbers
    const times = (a, b) => { let r = 0; for (let i = 7; i >= 0; i--) r = (r << 1) ^ ((r >> 7) * 0x11d) ^ (((b >> i) & 1) * a); return r; };
    const by = Array.from({ length: fix }, (_, i) => +(i === fix - 1));
    for (let i = 0, root = 1; i < fix; i++, root = times(root, 2)) for (let j = 0; j < fix; j++) by[j] = times(by[j], root) ^ (by[j + 1] ?? 0);
    const left = (block) => block.reduce((r, b) => { const f = b ^ r[0]; return by.map((g, i) => (r[i + 1] ?? 0) ^ times(g, f)); }, Array(fix).fill(0));
    const short = Math.floor(room / blocks), parts = [];
    for (let i = 0, at = 0; i < blocks; i++) parts.push(data.slice(at, at += short + (i >= blocks - (room % blocks) ? 1 : 0)));
    const fixes = parts.map(left), stream = [];
    for (let i = 0; i <= short; i++) for (const p of parts) if (i < p.length) stream.push(p[i]);
    for (let i = 0; i < fix; i++) for (const p of fixes) stream.push(p[i]);
    // the fixed squares: lines that count, three corners, small marks, and what kind of code it is
    const n = 17 + 4 * v, dark = Array.from({ length: n }, () => Array(n).fill(null)), set = (x, y, on) => { if (dark[y]?.[x] !== undefined) dark[y][x] = !!on; };
    const ring = (cx, cy, r, light) => { for (let x = -r; x <= r; x++) for (let y = -r; y <= r; y++) set(cx + x, cy + y, !light.includes(Math.max(Math.abs(x), Math.abs(y)))); };
    for (let i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    for (const [x, y] of [[3, 3], [n - 4, 3], [3, n - 4]]) ring(x, y, 4, [2, 4]);
    const many = v > 1 ? Math.floor(v / 7) + 2 : 0, gap = Math.ceil((n - 13) / (many * 2 - 2)) * 2, spots = Array.from({ length: many }, (_, i) => (i ? n - 7 - (many - 1 - i) * gap : 6));
    spots.forEach((x, i) => spots.forEach((y, j) => { if (!((!i && (!j || j === many - 1)) || (i === many - 1 && !j))) ring(x, y, 2, [1]); }));
    for (let i = 0; i < 15; i++) { // level M and mask 0 give 0x5412
      const on = (0x5412 >> i) & 1;
      set(...(i < 8 ? [8, i + (i > 5)] : [i === 8 ? 7 : 14 - i, 8]), on);
      set(...(i < 8 ? [n - 1 - i, 8] : [8, n - 15 + i]), on);
    }
    set(8, n - 8, true);
    if (v > 6) { let r = v; for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >> 11) * 0x1f25); for (let i = 0; i < 18; i++) { const on = ((v << 12 | r) >> i) & 1, a = n - 11 + (i % 3), b = Math.floor(i / 3); set(a, b, on); set(b, a, on); } }
    // the data, up and down in pairs of columns, every second square turned around
    let i = 0;
    for (let right = n - 1; right > 0; right -= 2) {
      if (right === 6) right = 5;
      for (let k = 0; k < n; k++) for (const x of [right, right - 1]) {
        const y = (right + 1) & 2 ? k : n - 1 - k;
        if (dark[y][x] !== null) continue;
        dark[y][x] = !!(((stream[i >> 3] ?? 0) >> (7 - (i & 7))) & 1) !== ((x + y) % 2 === 0);
        i++;
      }
    }
    return [dark.flatMap((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : ''))).join(''), n];
  };

  if (linked) run();
  return { show, setup, pair, invite, run, quick, merge, digest, code };
})();
