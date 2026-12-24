// The launcher's own page, running in a browser. This file answers in place of the program:
// nothing is started, downloaded, saved on the PC or sent anywhere, and the friends are made up.
(() => {
  const R = window.BASIM_ANSWERS, wait = (ms) => new Promise((r) => setTimeout(r, ms)), copy = (x) => JSON.parse(JSON.stringify(x));
  try { localStorage.setItem('vodka.setupSeen', '1'); localStorage.setItem('basim.onlineSeen', '1'); localStorage.setItem('basim.linkLater', '1'); } catch {}
  const listeners = {}, emit = (event, payload) => (listeners[event] || []).forEach((f) => f({ event, id: 0, payload }));
  let settings = copy(R.settings), bindings = copy(R.bindings), street = '', profiles = {}, playing = 0, room = null, gone = { online: true, cars: true };
  let mods = ['BASIM-Graphics', 'BasimMenu.asi', 'BasimSnow.asi', 'HudMeters.asi', 'ViceHook.dll'].map((file) => ({ file, enabled: true, conflict: false }));
  const size = { cars: 37418389, online: 8879534 };
  const ago = (m) => Date.now() - m * 6e4;
  const talks = { Sultan: [{ n: 1, mine: false, at: ago(9), text: 'تلعب الحين؟' }, { n: 2, mine: true, at: ago(8), text: 'إيه، أسوي غرفة وأدعيك' }], Faisal_7: [], Nawaf: [] };
  let me = 'Player_1', n = 10, friends = [{ name: 'Sultan', state: 'ok', on: true, unread: 0, invite: 0 }, { name: 'Faisal_7', state: 'ok', on: true, unread: 0, invite: 0 }, { name: 'Nawaf', state: 'got', on: false, unread: 0, invite: 0 }], blocked = [];
  const process = (active, message, failed = false) => emit('process-status', { kind: 'play', active, message, done: null, total: null, failed });
  const log = (...text) => emit('process-log', text.map((t) => ({ source: 'stdout', text: t })));
  async function play() {
    const id = ++playing; process(true, 'Starting…'); await wait(700); if (id !== playing) return;
    log('BASIM Launcher: demo on the website, no game is started', 'mods: ' + mods.filter((m) => m.enabled).map((m) => m.file).join(', ')); process(true, 'Running');
    for (let i = 0; id === playing; i++) { const fps = 138 + (i * 7) % 6; log(fps + '.0 fps, ' + (1000 / fps).toFixed(2) + ' ms/frame'); await wait(1500); }
  }
  const stop = () => { playing++; process(false, 'The game was closed.'); };
  const code = () => Array.from({ length: 8 }, () => '23456789ABCDEFGHJKMNPQRSTUVWXYZ'[Math.random() * 31 | 0]).join('');
  const view = () => ({ here: !gone.online, saved: false, room: room && { ...room } });
  const enter = (after) => { const mine = room; setTimeout(() => { if (room === mine && mine) { mine.friend = true; mine.direct = true; mine.ms = 24; emit('coop', { ...mine }); } }, after); };
  const friendsView = (chat, more) => ({ me, friends: copy(friends), blocked: [...blocked], every: 60, chat: chat && talks[chat] ? { name: chat, list: copy(talks[chat]) } : null, ...more });
  function ask(b) {
    const f = friends.find((x) => x.name === b.name), chat = b.chat || '';
    if (b.op === 'name') { if (!/^[A-Za-z0-9_.]{3,20}$/.test(b.name || '')) throw 'الاسم من 3 إلى 20 خانة: حروف إنجليزية وأرقام ونقطة وشرطة سفلية'; me = b.name; }
    else if (b.op === 'find') { const q = (b.name || '').trim().toLowerCase(); if (q.length < 3) throw 'اكتب 3 حروف إنجليزية أو أكثر من اسم صاحبك'; return friendsView(chat, { found: ['Sultan', 'Faisal_7', 'Nawaf', 'Khalid', 'Majed_11'].filter((x) => x.toLowerCase().startsWith(q)) }); }
    else if (b.op === 'add') { if (f) f.state = 'ok', f.on = true; else friends.push({ name: b.name, state: 'sent', on: false, unread: 0, invite: 0 }); talks[b.name] ||= []; }
    else if (b.op === 'drop' || b.op === 'block') { friends = friends.filter((x) => x !== f); if (b.op === 'block') blocked.push(b.name); }
    else if (b.op === 'unblock') blocked = blocked.filter((x) => x !== b.name);
    else if (b.op === 'say') { talks[b.name].push({ n: ++n, mine: true, at: Date.now(), text: b.text }); setTimeout(() => talks[b.name].push({ n: ++n, mine: false, at: Date.now(), text: 'تمام، ادعُني وأدخل معك' }), 1500); }
    else if (b.op === 'invite') { talks[b.name].push({ n: ++n, mine: true, at: Date.now(), invite: true, live: true }); enter(2500); }
    else if (b.op === 'uninvite') Object.values(talks).flat().forEach((m) => { if (m.invite) m.live = false; });
    return friendsView(chat);
  }
  const answers = {
    bootstrap: () => copy(R.bootstrap), hardware_info: () => R.hardware, load_settings: () => settings,
    save_settings: (a) => { for (const [k, v] of Object.entries(a.changes || {})) v == null ? delete settings[k] : settings[k] = v; return settings; },
    runtime_status: () => R.runtimes, install_runtimes: () => R.runtimes, import_runtime: () => R.runtimes, pc_checks: () => R.checks, pc_fix: () => 'ok', neural_ready: () => false,
    load_bindings: () => bindings, save_bindings: (a) => (a.bindings && (bindings.bindings = a.bindings), bindings), reset_bindings: () => (bindings = copy(R.bindings)),
    online_sync: () => ({ on: true, reached: true, version: '0.5.5.50', code: '000000', stop: null, mustJoin: false, closeGame: false, notice: '', discord: true, discordText: '', account: '', modsOff: [], update: null, updateNotes: '', fix: false, every: 3600 }),
    online_update: () => null, check_update: () => null, install_update: () => null, check_path: () => null, save_config: () => null,
    find_saves: () => [], import_saves: () => null, saves_list: () => [], saves_copy: () => [], saves_back: () => [], profiles_load: () => profiles, profiles_save: (a) => { profiles = a.profiles || profiles; return null; },
    read_street_lights: () => street, save_street_lights: (a) => { street = a.value ?? street; return street; },
    fix_local: (a) => ({ config: a.config, steps: [] }), fix_files: () => ({ steps: [], restart: false }), fix_report: () => null, fix_reopen: () => null,
    mods_list: () => copy(mods), mods_open: () => null, mods_set: (a) => { const m = mods.find((x) => x.file === a.file); if (m) m.enabled = !!a.enabled; return copy(mods); }, mods_remove: (a) => { mods = mods.filter((x) => x.file !== a.file); return copy(mods); },
    extras_list: () => Object.keys(size).filter((k) => gone[k]).map((kind) => ({ kind, size: size[kind], state: 'missing' })),
    extras_get: async (a) => { for (let i = 0; i <= 100; i += 10) { emit('extras-progress', { kind: a.kind, stage: 'down', percent: i }); await wait(160); } if (a.kind === 'cars') { emit('extras-progress', { kind: 'cars', stage: 'build', percent: 50 }); await wait(900); mods.push({ file: 'BasimLogos.dll', enabled: true, conflict: false }); } gone[a.kind] = false; return copy(mods); },
    friends: (a) => ask(a.what || {}), coop_state: view, coop_play: () => { play(); return null; }, coop_close: () => { room = null; return view(); },
    coop_open: async (a) => { const typed = (a.code || '').replace(/[^0-9A-Za-z]/g, '').toUpperCase(); if (a.code !== null && typed.length !== 8) throw 'الرقم 8 خانات، مثل M8Q8-QU4M'; await wait(900); room = { code: typed || code(), host: a.code === null, ready: true, friend: a.code !== null, direct: true, ms: 24, ended: '' }; if (room.host) enter(7000); return view(); },
    start_process: (a) => { if (a.kind === 'play') play(); else { emit('process-status', { kind: a.kind, active: true, message: 'Working…', done: 0, total: 100, failed: false }); setTimeout(() => emit('process-status', { kind: a.kind, active: false, message: 'Done (demo).', done: 100, total: 100, failed: false }), 2500); } return null; },
    stop_process: () => { setTimeout(stop, 300); return null; }, open_logs: () => null, join_check: () => null, discord_account: () => null,
    open_discord: () => { open('https://discord.gg/54WHn76MN', '_blank', 'noopener'); return null; }, open_link: () => { open('https://discord.gg/54WHn76MN', '_blank', 'noopener'); return null; },
  };
  window.__TAURI_INTERNALS__ = {
    metadata: { currentWindow: { label: 'main' }, currentWebview: { label: 'main', windowLabel: 'main' } }, transformCallback: (f) => f, convertFileSrc: (x) => x,
    invoke: async (name, args) => {
      if (name === 'plugin:event|listen') { (listeners[args.event] ||= []).push(args.handler); return 1; }
      if (name === 'plugin:window|inner_size') return { width: 1240, height: 760 }; if (name === 'plugin:window|scale_factor') return 1; if (name === 'plugin:window|is_maximized') return false;
      if (name.startsWith('plugin:dialog')) return null; if (name.startsWith('plugin:')) return 1;
      if (answers[name]) return answers[name](args || {}); console.warn('no answer for', name); return null;
    },
  };
  window.__TAURI_EVENT_PLUGIN_INTERNALS__ = { unregisterListener() {} };
})();
