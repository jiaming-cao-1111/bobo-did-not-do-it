// 按「非用不可」的条件找关卡： node tools/find.js <名字> <种子> [秒数]
// 每个条件都是「把这个玩法拿掉」，拿掉以后必须无解，才算这一关真的在用它
require('../game/engine.js'); const E = globalThis.Engine;
let seed = +process.argv[3] || 1; const R = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; }, ri = n => Math.floor(R() * n);
const DIR = ['right', 'left', 'up', 'down', 'wait'], num = (a, b) => a - b;
const key = s => s.cat + '|' + [...s.cups].sort(num) + '|' + [...s.boxes].sort(num) + '|' + [...s.wet].sort(num) + '|' + s.bots.map(b => b.p + b.d) + '|' + s.own.map(o => o.p + o.d + o.go + (o.pal ? '' : o.at));
// 最短步数；no(结果, lv, 走之前的局面, 方向) 为真的那一步不许走。无解 Infinity，太大 -1
let CAP = 9000;
function len(m, set, no, cap = CAP) {
  const { lv, s } = E.parse(m); if (set) set(lv, s); let q = [s], n = 0; const seen = new Set([key(s)]);
  while (q.length) { const next = []; n++; for (const c of q) for (const d of DIR) { const r = E.move(lv, c, d); if (r.no || r.s.caught || (no && no(r, lv, c, d))) continue; if (E.won(lv, r.s)) return n; const k = key(r.s); if (!seen.has(k)) { seen.add(k); next.push(r.s); } } if (seen.size > cap) return -1; q = next; }
  return Infinity;
}
const ev = (t, f) => r => r.ev.some(e => e.t === t && (!f || f(e))), sub = (m, re, c = '.') => m.map(r => r.replace(re, c));
const moved = f => (lv, s) => { const b = [...s.boxes]; lv[f] = p => !b.includes(p); };
// 踩上被 CJM 顶住的箱子；far 给了就只算离 CJM 起点(绕着家具走)至少 far 步的那几格，也就是得先把人引过去
const brace = far => { let D; return (r, l, c, d) => { if (!r.ev.some(e => e.t === 'climb')) return false; const p = E.step(l, E.step(l, c.cat, d), d); if (!c.own.some(o => !o.pal && o.p === p)) return false; return !far || (D ||= walk(l))[p] >= far; }; };
function walk(l) { const D = { [l.from]: 0 }, q = [l.from]; for (const p of q) for (const d of DIR.slice(0, 4)) { const n = E.step(l, p, d); if (l.wall[n] || l.base[n] || n === l.goal || n in D) continue; D[n] = D[p] + 1; q.push(n); } return D; }
const start = (l, s) => { l.from = s.own.find(o => !o.pal).p; };
const C = {                                        // 条件：返回拿掉之后的最短步数
  连环碎: m => len(m, l => l.nohit = true), 踩箱: m => len(m, 0, ev('climb')), 滑: m => len(m, 0, ev('slide')), 砸扁箱: m => len(m, 0, ev('smash', e => e.box)),
  箱拦人: m => len(m, moved('ghost')), 咖啡拦人: m => len(m, l => l.wade = true), 机器人拦人: m => len(m, l => l.slip = true),
  等: m => len(m, 0, (r, l, c, d) => d === 'wait'), 甩掉: m => len(m, 0, (r, l, c) => r.s.own.some((o, i) => !o.pal && o.at < 0 && c.own[i].at >= 0)),
  撑: m => len(m, start, brace(), 20000), 引开: m => len(m, start, brace(2), 20000), 引远: m => len(m, start, brace(3), 20000), 引过去: m => len(m, start, brace(4), 20000),
  机器人: m => len(sub(m, /[rlud]/g)), 骑: m => len(m, 0, ev('ride')), 吸: m => len(m, 0, ev('clean')), 弹: m => len(m, 0, ev('startle')), 钻: m => len(m, 0, ev('tunnel')),
  机器人甲: m => len(sub(m, /[rlud]/)), 机器人乙: m => { let k = 0; return len(m.map(r => r.replace(/[rlud]/g, c => k++ === 1 ? '.' : c))); },
};
// 连环碎有没有得选：高处那只能不能推错(碎了却没砸到矮的)，拿掉矮的那只能省几步
function choice(m, L, cap = 9000) {
  const { lv, s } = E.parse(m), st = [s], seen = new Set([key(s)]), wrong = new Set(), hit = new Set();
  for (const c of st) { if (st.length > cap) break; for (const d of DIR) { const r = E.move(lv, c, d); if (r.no || r.s.caught) continue; const e = r.ev.find(e => e.t === 'smash'); if (e && c.cups.length > 1) { if (e.hit) hit.add(e.p + d); else if (lv.base[e.from] === 2) wrong.add(e.p + d); continue; } const k = key(r.s); if (!seen.has(k)) { seen.add(k); st.push(r.s); } } }
  return { wrong: wrong.size, hit: hit.size, gain: L - len(sub(m, /c/g, 'T')) };
}
if (process.argv[2] === 'check') { require('../game/levels.js'); LEVELS.forEach((l, i) => { if (C.连环碎(l.map) !== l.best) console.log(i + 1, l.name, l.best, JSON.stringify(choice(l.map, l.best))); }); for (const f of process.argv.slice(3)) { const L = require('fs').readFileSync(f, 'utf8').split('\n'); L.forEach((x, i) => { if (!/^hit/.test(x)) return; const m = []; for (let j = i + 1; L[j]?.startsWith('#'); j++) m.push(L[j]); if (m.length) console.log(x, JSON.stringify(choice(m, len(m))), m.slice(1, -1).join(' ')); }); } process.exit(); }
const F = { w: 6, h: 4, S: 1, lo: 12, hi: 22 };
// has：要放的东西；req：非用不可；free：没有这个人时，禁掉那一招必须过得去(说明是为了对付人才用的)；gap：拿掉 re 至少短几步；dead：死局比例的目标
const spec = {
  order: { h: 4, has: 'Cc', req: [], dead: .35, wet: 2, lo: 9, hi: 14, nohit: 1 },
  hitbox: { h: 5, has: 'Ccb', req: ['连环碎', '踩箱'], pick: 1, lo: 18, hi: 28 },
  squash: { h: 5, has: 'Ccb', req: ['砸扁箱', '踩箱'], lo: 18, hi: 26 },
  wait: { has: 'C1', req: ['等'], gap: [/[1-4]/g, 3], lo: 9, hi: 15 },
  cjmwet: { h: 5, has: 'CC1', req: ['咖啡拦人'], lo: 12, hi: 24, w: 5, from: [['G@.T.','..#cS','TSC.3','....#','..#.#'], ['G@.T.','..#cS','TSC.1','.S.##','.....']] },
  cjmbox: { h: 4, has: 'C1b', req: ['箱拦人'], skip: 'climb', lo: 11, hi: 22, from: [['.4...G','S..#T.','.bCST.','@..S.S'], ['.b..#.', '@.S1..', '.TSC.G', '...S..']] },
  hitcjm: { h: 5, has: 'Cc1', req: ['连环碎', '甩掉'], pick: 1, gap: [/[1-4]/g, 5], lo: 17, hi: 24 },
  boxcjm: { h: 5, has: 'C1b', req: ['踩箱', '甩掉'], gap: [/[1-4]/g, 5], lo: 14, hi: 22 },
  lure: { h: 5, has: 'C1b', req: ['撑', '引开', '引远', '引过去'], step: 1, cap: 14000, lo: 18, hi: 28, from: [['......', '.G....', '..CS..', 'S..SS2', '.b..@.'], ['@4#..G', '....S.', '#bCS.T', 'T..S..', '......'], ['.....@', 'TT.Sb.', '.CS..T', 'G.....', '4.S.SS']] },
  lure7: { h: 5, w: 7, has: 'C1b', req: ['撑', '引开', '引远', '引过去'], step: 1, cap: 14000, lo: 18, hi: 28, from: [['G...T.#', '.SS..b.', 'SSC...S', '@..4T..', '....SS.'], ['@......', 'G.S..SS', '##..#CS', '...S..S', 'T...b1.'], ['..CS#..', '.3b....', 'T..S..S', 'T#..SSS', 'GSST@T.']] },
  cjmbot: { h: 5, has: 'C1r', req: ['机器人拦人'], solid: /[rlud]/, lo: 13, hi: 24 },
  cjmbot2: { h: 5, has: 'C1r', req: ['机器人', '甩掉'], gap: [/[1-4]/g, 5], solid: /[rlud]/, lo: 14, hi: 24 },
  cukepal: { h: 5, has: 'C5v', req: ['弹'], free: [/[5-8]/g, '弹'], lo: 13, hi: 20 },
  cukebox: { h: 5, has: 'Cbv', req: ['弹', '踩箱'], lo: 14, hi: 20 },
  tunpal: { h: 5, w: 7, has: 'C5oo', req: ['钻'], free: [/[5-8]/g, '钻'], lo: 13, hi: 21 },
  tunbot: { h: 5, w: 7, has: 'Croo', req: ['钻', '机器人'], lo: 14, hi: 22 },
  bots: { h: 5, w: 7, has: 'Crr', req: ['机器人甲', '机器人乙'], solid: /[rlud]/, lo: 14, hi: 22 },
  hittun: { h: 5, w: 7, has: 'Ccoo', req: ['连环碎', '钻'], pick: 1, lo: 16, hi: 26 },
  hitpal: { h: 5, w: 7, has: 'Cc5', req: ['连环碎'], gap: [/[5-8]/g, 4], pick: 1, lo: 16, hi: 25 },
  cjmbox2: { h: 5, w: 7, has: 'Cc1b', req: ['箱拦人'], skip: 'climb', lo: 14, hi: 26 },
  // 番外：几种技法扣在一起，去掉哪个都无解
  x1: { h: 5, has: 'Cc1b', req: ['撑', '连环碎', '引开'], pick: 1, step: 1, cap: 25000, lo: 26, hi: 40, from: [['.....G', '2.....', '.cCS..', '...S..', '.@..b.'], ['.....G', '2..c..', '..SC..', '...S..', '.b..@.'], ['..c..G', '2..S..', '..CS..', '...S..', '.b..@.']] },
  x2: { h: 5, has: 'CC5b', req: ['箱拦人', '踩箱'], step: 1, cap: 25000, lo: 26, hi: 40 },
  x3: { h: 5, w: 7, has: 'C15b', req: ['撑', '引开', '引远'], step: 1, gap: [/[5-8]/g, 4], cap: 25000, lo: 24, hi: 40, from: [['.....G.', '2......', '..CS...', '...S...', '.b..@.6'], ['..S#.SG', '4TS#...', '.6S.S..', '.@C....', '#.b....'], ['.....G.', '2......', '..CS...', '..SS...', '.b..@.7']] },
  x4: { h: 5, w: 7, has: 'CC5r', req: ['咖啡拦人', '骑', '吸'], step: 1, solid: /[rlud]/, cap: 25000, lo: 24, hi: 40, from: [['TG.ST..', '.7.C...', 'S..CS.S', '..T.rS.', '..#.@.S']] },
  x5: { h: 5, w: 7, has: 'C1boo', req: ['撑', '钻', '引开'], step: 1, cap: 25000, lo: 24, hi: 40, from: [['.....G.', '2.....o', '..CS...', 'o..S...', '.b..@..']] },
  x6: { h: 5, w: 7, has: 'C5bv', req: ['箱拦人', '弹'], step: 1, cap: 25000, lo: 22, hi: 40 },
  hitcuke: { h: 5, has: 'Ccv', req: ['连环碎', '弹'], lo: 14, hi: 20 },
};
const name = process.argv[2], sp = { ...F, ...spec[name] }, SET = '@G' + sp.has; CAP = sp.cap || CAP;
const rnd = () => { if (sp.from && R() < .8) return sp.from[ri(sp.from.length)].map(r => [...r]); const g = Array.from({ length: sp.h }, () => Array.from({ length: sp.w }, () => { const r = R(); return r < .08 ? '#' : r < .24 ? 'T' : r < .36 ? 'S' : '.'; })); const at = [...Array(sp.w * sp.h).keys()]; for (const c of SET) { const p = at.splice(ri(at.length), 1)[0]; g[p / sp.w | 0][p % sp.w] = c === '1' ? '1234'[ri(4)] : c === '5' ? '5678'[ri(4)] : c === 'r' ? 'rlud'[ri(4)] : c; } return g; };
const mut = g0 => { const g = g0.map(r => [...r]); for (let k = 1 + ri(3); k--;) { const a = [ri(sp.h), ri(sp.w)], b = [ri(sp.h), ri(sp.w)], A = g[a[0]][a[1]]; if (R() < .5 || !'.T#S'.includes(A)) { g[a[0]][a[1]] = g[b[0]][b[1]]; g[b[0]][b[1]] = A; } else g[a[0]][a[1]] = '..T#S'[ri(5)]; } return g; };
const wrap = g => ['#'.repeat(sp.w + 2), ...g.map(r => '#' + r.join('') + '#'), '#'.repeat(sp.w + 2)];
function deadRate(m, cap = 5000) {
  const { lv, s } = E.parse(m), st = [s], id = new Map([[key(s), 0]]), rev = [[]], q = [];
  for (let a = 0; a < st.length; a++) { if (E.won(lv, st[a])) { q.push(a); continue; } if (st.length > cap) return -1; for (const d of DIR) { const r = E.move(lv, st[a], d); if (r.no || r.s.caught) continue; const k = key(r.s); let b = id.get(k); if (b === undefined) { b = st.length; id.set(k, b); st.push(r.s); rev.push([]); } rev[b].push(a); } }
  const ok = new Set(q); while (q.length) for (const a of rev[q.pop()]) if (!ok.has(a)) { ok.add(a); q.push(a); } return 1 - ok.size / st.length;
}
function score(g) {
  const m = wrap(g), L = len(m, 0, 0, sp.cap); if (!(L > 0 && L < 1e9)) return { v: -99 };
  let v = Math.min(L, sp.hi) - 2 * Math.max(0, sp.lo - L) - Math.max(0, L - sp.hi), ok = true; const not = [];
  const need = (n, x, w = 40) => { if (x === Infinity) v += w; else { ok = false; not.push(n + (x < 0 ? '?' : '+' + (x - L))); if (x > 0) v += 2 * Math.min(10, x - L); } };
  for (const n of sp.req) { need(n, C[n](m)); if (sp.step && !ok) break; }   // step：前一条没成就不必试后一条
  if (sp.skip) { const x = len(m, 0, ev(sp.skip)); if (x > 0 && x < 1e9) v += x === L ? 30 : 15; else { ok = false; not.push('离不开' + sp.skip); } }
  if (sp.pick && !not.length) { const c = choice(m, L); v += 12 * Math.min(2, c.wrong) + 3 * Math.min(8, c.gain); if (!c.wrong || c.gain < 4) { ok = false; not.push('没得选'); } }
  if (sp.free) { const x = C[sp.free[1]](sub(m, sp.free[0])); if (x > 0 && x < 1e9) v += 25; else { ok = false; not.push('没人也要'); } }
  if (sp.gap) { const x = L - len(sub(m, sp.gap[0])); v += 3 * Math.min(sp.gap[1] + 3, x); if (x < sp.gap[1]) { ok = false; not.push('差' + x); } }
  if (sp.nohit && C.连环碎(m) !== L) { v -= 30; ok = false; }
  if (sp.wet) { const x = L - len(m, l => l.nowet = true); v += 4 * Math.min(4, x); if (x < sp.wet) ok = false; }
  if (sp.dead && ok) { const e = deadRate(m); v += 80 * Math.min(sp.dead, e); if (e < .2 || e > .7) ok = false; }
  // 换成普通家具也不行，才算真的用上了它(机器人有几个就逐个换)
  if (sp.solid) { const j = m.join('|'), W = m[0].length + 1; for (const x of j.matchAll(new RegExp(sp.solid, 'g'))) for (const c of 'TS#') { const k = len((j.slice(0, x.index) + c + j.slice(x.index + 1)).split('|')); if (k !== Infinity) { ok = false; not.push('换' + c); v += k > 0 ? Math.min(8, Math.max(-6, k - L)) - 8 : -8; } } }
  if (/v/.test(m.join(''))) for (const c of 'TS#') { const x = len(sub(m, /v/g, c)); if (x !== Infinity) { ok = false; v -= 10; } }
  // 好不好看：家具别太多，别把要紧的东西藏在高柜后面
  for (let y = 1; y <= sp.h; y++) for (let x = 1; x <= sp.w; x++) { const c = m[y][x]; if (c === '#') v -= .6; else if ('TS'.includes(c)) v -= .4; if (m[y + 1][x] !== '#' && 'SC'.includes(m[y + 1][x]) && '@Gcbvorlud12345678'.includes(c)) v -= 3; }
  if (/o/.test(m.join(''))) { const [a, b] = E.parse(m).lv.tun, W = sp.w + 2, d = Math.abs(a % W - b % W) + Math.abs((a / W | 0) - (b / W | 0)); if (d < 4) v -= 8 * (4 - d); }
  if (ok && sp.ban) { const { lv, s } = E.parse(m); let q = s; for (const d of E.solve(lv, s).path) { const r = E.move(lv, q, d); q = r.s; if (r.ev.some(e => sp.ban.includes(e.t))) { v -= 12; break; } } }
  if (ok) v += 30;
  return { v, L, m, ok, not };
}
const stop = Date.now() + (+process.argv[4] || 40) * 1000, good = new Map(); let near = { v: -99 };
while (Date.now() < stop) { let g = rnd(), b = score(g), T = 0; const end = Math.min(stop, Date.now() + 5000);
  while (Date.now() < end && T < 500) { const n = mut(g), c = score(n); T++; if (c.v >= b.v) { if (c.v > b.v) T = 0; g = n; b = c; } }
  if (b.ok) good.set(b.m.join('\n'), b); else if (b.v > near.v) near = b; }
const out = [...good.values()].sort((a, b) => b.v - a.v).slice(0, 4);
if (!out.length) console.log(name, '没找到；最接近', near.L, near.not?.join(' ') + '\n' + near.m?.join('\n'));
for (const b of out) console.log(`${name} ${b.L} 步 分${b.v.toFixed(0)} 死局${Math.round(deadRate(b.m, 20000) * 100)}%\n${b.m.join('\n')}`);
