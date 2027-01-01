// The part of the download that never changes: finds the newest good copy of the game on this machine and starts it.
// Updates land in the data folder, next to the settings. If one won't start, the last one that worked does.
const { app } = require('electron'), fs = require('fs'), path = require('path'), { createHash } = require('crypto');
const BOOT = 1, TEST = process.env.WRECK_TEST === '1', sw = app.commandLine;
for (const s of ['ignore-gpu-blocklist', 'enable-gpu-rasterization', 'disable-component-update', 'disable-background-networking']) sw.appendSwitch(s);
sw.appendSwitch('autoplay-policy', 'no-user-gesture-required'); sw.appendSwitch('disable-features', 'WebRtcHideLocalIpsWithMdns,HardwareMediaKeyHandling,Translate'); if (process.platform === 'linux') sw.appendSwitch('ozone-platform', 'x11');
if (TEST && process.env.WRECK_DATA) app.setPath('userData', process.env.WRECK_DATA);
const own = { dir: __dirname, version: require('./package.json').version }, home = path.join(app.getPath('userData'), 'updates');
const newer = (a, b) => { a = a.split('.').map(Number); b = b.split('.').map(Number); for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i]; return false; };
const read = f => { try { return fs.readFileSync(f, 'utf8'); } catch { return ''; } }, at = (v, f = '') => path.join(home, v, f), log = (...a) => { if (TEST) console.log('[boot]', ...a); };
const have = () => { try { return fs.readdirSync(home).filter(v => /^\d+\.\d+\.\d+$/.test(v)).sort((a, b) => newer(a, b) ? -1 : 1); } catch { return []; } };
// every file there, and every byte what the list says
const good = v => { try { const l = JSON.parse(read(at(v, 'files.json'))); return l.version === v && l.boot <= BOOT && !fs.existsSync(at(v, 'bad')) && +read(at(v, 'tries')) < 3 && Object.entries(l.files).every(([n, h]) => createHash('sha256').update(fs.readFileSync(at(v, n))).digest('hex') === h); } catch { return false; } };
const pick = () => { const v = have().find(v => newer(v, own.version) && good(v)); return v ? { dir: at(v), version: v } : own; };
let live, leaving = false; const all = new Set(); app.on('before-quit', () => { leaving = true; });
function run(c) {
  const up = c !== own; log('starting', c.version, up ? 'from an update' : 'from the download'); if (up) try { fs.writeFileSync(at(c.version, 'tries'), String(+read(at(c.version, 'tries')) + 1)); } catch { /* read-only folder: nothing to count */ }
  const fail = why => { if (me.done || leaving) return; me.done = me.failed = true; log(c.version, "didn't start:", why); if (!up) return; try { fs.writeFileSync(at(c.version, 'bad'), String(why)); } catch { /* same */ } run(pick()); };
  const me = { done: false, stop() { all.delete(this); this.game?.stop(); } }; live = me; all.add(me);
  const ctx = { boot: BOOT, version: c.version, dir: c.dir, own: own.version, home, test: TEST, newer, good, swap: () => { const n = pick(); if (n.version === c.version) return false; run(n); return true; }, shown: () => { if (!me.failed) for (const x of all) if (x !== me) x.stop(); }, fail,
    ready: () => { if (me.done) return; me.done = true; log(c.version, 'is up'); if (up) fs.rmSync(at(c.version, 'tries'), { force: true }); for (const v of have()) if (v !== c.version && !newer(v, c.version)) fs.rmSync(at(v), { recursive: true, force: true }); } };
  try { me.game = require(path.join(c.dir, 'main.cjs')).start(ctx); } catch (e) { fail(e.stack); }
}
app.on('second-instance', () => live?.game?.focus()); app.on('window-all-closed', () => app.quit());
if (!TEST && !app.requestSingleInstanceLock()) app.quit(); else app.whenReady().then(() => run(pick()));
