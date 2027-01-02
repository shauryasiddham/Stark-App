// Uses the installed app on an emulator: node scripts/phone.mjs <debug apk> <out dir> [release apk]
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const { _android } = createRequire(import.meta.url)('playwright-core');
const [apk, out, release] = process.argv.slice(2), PKG = 'app.stark.debug', bad = [];
mkdirSync(out, { recursive: true });
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 64e6 }), sh = (c) => adb('shell', c).toString().trim();
const nap = (ms) => new Promise((r) => setTimeout(r, ms));
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) bad.push(what); };
let n = 0;
const shot = async (name, wait = 1200) => { await nap(wait); writeFileSync(`${out}/${String(++n).padStart(2, '0')}-${name}.png`, adb('exec-out', 'screencap', '-p')); };
const until = async (f, s = 30) => { for (let i = 0; i < s; i++) { if (await f()) return true; await nap(1000); } return false; };
const front = () => sh('dumpsys activity activities | grep -m1 topResumedActivity || true');
const notes = () => sh('dumpsys notification --noredact');
const open = async () => { sh(`am start -W -n ${PKG}/app.stark.MainActivity`); const [d] = await _android.devices(); const v = await d.webView({ pkg: PKG }, { timeout: 60000 }); const p = await v.page(); p.setDefaultTimeout(40000); p.on('pageerror', (e) => bad.push(`page: ${e.message}`)); return p; };
/** A real touch, so the keyboard opens as it would for you. */
const touch = async (p, q) => { const [x, y] = await p.evaluate((q) => { const r = document.querySelector(q).getBoundingClientRect(); return [(r.x + r.width / 2) * devicePixelRatio, (r.y + r.height / 2) * devicePixelRatio].map(Math.round); }, q); sh(`input tap ${x} ${y}`); };
const tap = (p, name) => p.getByRole('button', { name }).first().click();

adb('logcat', '-c');
adb('install', '-r', '-g', apk); // -g: notifications allowed, as if you'd tapped Allow
let p = await open();
await p.waitForSelector('canvas'); await shot('welcome', 3000);
const px = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--top'));
check(parseFloat(px) > 10, `text stays clear of the status bar (${px})`);
check(await p.evaluate(() => fetch('https://example.com').then(() => false, () => true)), 'the app itself has no internet');
await tap(p, 'Sounds fair'); await shot('reminders');
await p.getByRole('button', { name: 'Start' }).click(); await p.waitForSelector('canvas'); await shot('today', 3000);

await tap(p, 'Start, about'); await p.getByRole('radio', { name: /^6/ }).click(); await tap(p, 'Prove it');
await p.waitForTimeout(700); await touch(p, '#explain'); await p.locator('#explain').fill('The slider pushes the sides together so the teeth lock.'); await shot('explain', 2500);
const fits = await p.evaluate(() => { const b = document.querySelector('.foot .btn').getBoundingClientRect(); return b.bottom <= innerHeight + 1; });
check(fits, 'the keyboard doesn’t cover the button');
check(/mInputShown=true/.test(sh('dumpsys input_method | grep mInputShown')), 'the keyboard opens');
await tap(p, 'Show me how'); await p.waitForSelector('canvas'); await shot('explore', 4000);
await touch(p, '.lines button'); await shot('line', 2500); check(await p.locator('.lines .on').count() === 1 && await p.locator('.stage .at').count() === 1, 'tapping a line points at its part');
const size = () => p.evaluate(() => { const d = devicePixelRatio, g = document.querySelector('.grip').getBoundingClientRect(); return [g.x + g.width / 2, g.y + g.height / 2, document.querySelector('.stage').clientHeight].map((n) => Math.round(n * d)); });
const [gx, gy, tall] = await size(); sh(`input swipe ${gx} ${gy} ${gx} ${gy + 350} 500`); await nap(700); check((await size())[2] > tall + 200, 'dragging the handle makes the model bigger'); await shot('bigger');
for (let i = 0; i < 3; i++) await p.getByRole('button', { name: 'Next', exact: true }).click();
await shot('explore-last', 4000);
sh('input swipe 300 800 800 900 400'); await nap(800); check(await p.getByRole('button', { name: 'Reset the view' }).count() === 1, 'a finger turns the model'); await touch(p, '.stage canvas'); await shot('part');
await tap(p, 'Compare'); await p.getByRole('checkbox').first().click(); await shot('compare');
await tap(p, 'I had 1'); await p.getByRole('radio', { name: /^2/ }).click(); await tap(p, 'Be honest');
// stop the app dead halfway: the work must survive
await nap(1500); sh(`am force-stop ${PKG}`); await nap(1500);
p = await open(); await tap(p, 'Carry on'); await p.locator('.opt').first().waitFor(); check(true, 'killed halfway, nothing lost');
sh('input keyevent BACK'); await nap(800); check(await p.getByRole('radio').count() === 7, 'back goes one step back'); await tap(p, 'Be honest');

// leave it unfinished and wait for a real reminder
const due = sh("date -d @$(( $(date +%s) + 130 )) +%H:%M");
await tap(p, 'Close'); await tap(p, 'You'); await tap(p, 'Settings'); await p.getByLabel('Ride home time').fill(due); await shot('settings');
await nap(1200); check(new RegExp(`${PKG}`).test(sh('dumpsys alarm | grep -A3 "RTC_WAKEUP.*stark"')), 'the alarm is set');
sh('input keyevent HOME'); await nap(500); sh(`am kill ${PKG}`);
check(await until(() => /Do you know how a zip works/.test(notes()), 220), `the ${due} reminder arrived with Stark closed`);
sh('cmd statusbar expand-notifications'); await shot('reminder', 2000); sh('cmd statusbar collapse');

// alarms come back after a restart
adb('root'); await nap(3000); adb('wait-for-device');
sh(`am force-stop ${PKG}`); await nap(1000);
const alarms = () => Number(sh(`dumpsys alarm | grep -c 'Alarm{.*${PKG}' || true`));
const before = alarms();
sh(`am broadcast --include-stopped-packages -a android.intent.action.BOOT_COMPLETED -n ${PKG}/app.stark.WakeReceiver`); await nap(3000);
check(before === 0 && alarms() >= 2, `reminders come back after a restart (${before} alarms, then ${alarms()})`);

// finish, and today’s reminders must go quiet
p = await open(); await tap(p, 'Carry on'); await p.locator('.opt').nth(1).click(); await tap(p, 'Continue'); await p.locator('#idea').fill('An idea'); await tap(p, 'Save it'); await shot('done', 2000);
sh('input keyevent BACK'); await p.waitForSelector('canvas'); await shot('today-done', 3000);
sh(`am broadcast -n ${PKG}/app.stark.ReminderReceiver --es kind slot`); await nap(2500);
check(!/Do you know how/.test(sh(`dumpsys notification --noredact | grep "android.title"`) || ''), 'no reminder once today is done');

sh(`am force-stop ${PKG}`); sh('cmd uimode night yes'); await nap(3000); p = await open(); await p.waitForSelector('.tabs'); await shot('dark', 3500);
check(await p.evaluate(() => document.documentElement.hasAttribute('data-dark')), 'Auto follows the phone into dark mode');

await tap(p, 'You'); await tap(p, 'Settings'); await tap(p, 'Open your tutor');
check(await until(() => !front().includes(`${PKG}/app.stark.MainActivity`), 15) && front().includes('chrome'), `the tutor opens outside Stark (${front().slice(-70)})`); await shot('tutor', 4000);
sh('input keyevent BACK'); await nap(1500);
// the shrunk release build, which is what gets installed for real
if (release) {
  adb('install', '-r', '-g', release); sh('am start -W -n app.stark/.MainActivity'); await shot('release-9s', 9000); await shot('release-24s', 15000);
  sh('am force-stop app.stark'); await nap(1000); console.log(sh('am start -W -n app.stark/.MainActivity')); await shot('release-again-4s', 4000); await shot('release-again-10s', 6000);
  console.log(adb('logcat', '-d').toString().split('\n').filter((l) => /chromium|cr_|AndroidRuntime/.test(l)).slice(-25).join('\n'));
  check(Number(sh("dumpsys alarm | grep -c 'Alarm{.*app.stark}' || true")) >= 2, 'the release build runs and sets its reminders');
}
const log = adb('logcat', '-d', '-b', 'crash').toString();
check(!log.includes('app.stark'), 'no crashes');
check(!/Uncaught.*appassets/.test(adb('logcat', '-d', '-s', 'chromium:I') || ''), 'no errors inside the app'); if (log.includes('app.stark')) console.log(log.slice(0, 4000));
console.log(bad.length ? `\nPROBLEMS\n${bad.join('\n')}` : '\nall good');
process.exit(bad.length ? 1 : 0);
