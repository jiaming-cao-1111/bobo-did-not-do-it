// 游戏规则（不含画面）。页面、提示功能和关卡验证脚本共用这一份。
// 地图字符：# 墙/高家具  . 地板  T 矮桌(高1)  S 高柜(高2)  G 猫窝
//          c 矮桌上的杯子  C 高柜上的杯子  b 纸箱  @ 猫  r l u d 扫地机器人(朝向)
//          v 黄瓜(吓得往后弹两格)  o 猫隧道口(每关正好两个；走进去到另一头，在洞口等一下也会钻过去)
//          k 白色电钢琴  K 琴上的杯子(规则和矮桌完全一样，只是踩上去会响)
//          1 2 3 4 跟着猫走的主人(开局朝右/左/上/下)
//          5 6 7 8 来做客的朋友：不管杯子，走到猫旁边就抱走(高柜上够不着)
{
const DIRS = { right: [1, 0], left: [-1, 0], up: [0, -1], down: [0, 1] };
const BACK = { right: 'left', left: 'right', up: 'down', down: 'up' };

function parse(map) {
  const w = map[0].length, h = map.length, base = [], wall = [], cuke = [], tun = [], piano = [];
  const s = { cat: 0, ride: -1, cups: [], boxes: [], wet: [], card: [], bots: [], own: [] };
  let goal = -1;
  map.forEach((row, y) => [...row].forEach((c, x) => {
    const p = y * w + x;
    wall[p] = c === '#';
    base[p] = 'TckK'.includes(c) ? 1 : 'SC'.includes(c) ? 2 : 0;
    if (c === 'k' || c === 'K') piano.push(p);
    if ('cCK'.includes(c)) s.cups.push(p);
    if (c === 'b') s.boxes.push(p);
    if (c === 'v') cuke.push(p);
    if (c === 'o') tun.push(p);
    if (c === '@') s.cat = p;
    if (c === 'G') goal = p;
    const d = { r: 'right', l: 'left', u: 'up', d: 'down' }[c];
    if (d) s.bots.push({ p, d });
    const o = { 1: 'right', 2: 'left', 3: 'up', 4: 'down' }[c > 4 ? c - 4 : c];
    if (o) s.own.push({ p, d: o, go: false, pal: c > 4, at: -1 });
  }));
  const lv = { w, h, base, wall, cuke, tun, piano, goal, total: s.cups.length };
  for (const o of s.own) if (spot(lv, o, s.cat)) o.at = s.cat;
  return { lv, s };
}

const step = (lv, p, d) => p + DIRS[d][0] + DIRS[d][1] * lv.w;
function height(lv, s, p) {
  if (lv.base[p]) return lv.base[p];
  return s.boxes.includes(p) || s.bots.some(b => b.p === p) ? 1 : 0;
}
const clone = s => ({ cat: s.cat, ride: s.ride, cups: [...s.cups], boxes: [...s.boxes],
  wet: [...s.wet], card: [...s.card], caught: s.caught, bots: s.bots.map(b => ({ ...b })), own: s.own.map(b => ({ ...b })) });
const owner = (s, p) => s.own.some(o => o.p === p);
// 主人的视线：朝前一条直线，被墙边家具挡住；高柜看得见，但看不到柜子后面
function sight(lv, s) {
  const r = [];
  for (const o of s.own) if (!o.pal) for (let p = step(lv, o.p, o.d); !lv.wall[p]; p = step(lv, p, o.d)) { r.push(p); if (lv.base[p] === 2) break; }
  return r;
}
// 主人发现啵啵：上下左右一条直线，中间没有墙和高柜挡着
const spot = (lv, o, cat) => Object.keys(DIRS).some(d => { for (let p = step(lv, o.p, d); !lv.wall[p]; p = step(lv, p, d)) { if (p === cat) return true; if (lv.base[p] === 2) return false; } return false; });
// 朋友伸手够得到的格子：上下左右，高柜除外
const reach = (lv, s) => s.own.filter(o => o.pal).flatMap(o => Object.keys(DIRS).map(d => step(lv, o.p, d))).filter(p => !lv.wall[p] && lv.base[p] < 2);
const ticks = s => s.own.length > 0 || s.bots.length > 0;   // 有东西会自己动，等一下才有意义
const idle = (lv, s) => ticks(s) || lv.tun.includes(s.cat);   // 现在能不能「等一下」：站在隧道口也行，会钻到另一头
const drop = (a, v) => { const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); };

// 第 i 个机器人能不能开进 q
const botFree = (lv, s, i, q) => !lv.wall[q] && !fixed(lv, q) && !owner(s, q) && !lv.base[q] && q !== lv.goal && !s.boxes.includes(q) && !(lv.noclean && s.wet.includes(q))
  && !s.bots.some((o, j) => j !== i && o.p === q) && !(s.cat === q && s.ride !== i);
// 机器人接下来的路线：照现在的局面，先沿 d 走完 ahead，再掉头走到 back 的尽头
function route(lv, s, i) {
  const b = s.bots[i], run = d => { const r = []; for (let q = step(lv, b.p, d); botFree(lv, s, i, q); q = step(lv, q, d)) r.push(q); return r; };
  const ahead = run(b.d), back = run(BACK[b.d]);
  return ahead.length ? { d: b.d, ahead, back } : { d: BACK[b.d], ahead: back, back: [] };
}

// 走一步。成功返回 {s, ev}，走不了返回 {no: 原因}
function move(lv, s0, dir) {
  if (s0.caught) return { no: 'caught' };
  const s = clone(s0), ev = [];
  if (dir !== 'wait') {
    const no = catMove(lv, s, dir, ev);
    if (no) return { no };
    if (lv.piano.includes(s.cat)) ev.push({ t: 'note', p: s.cat });
  } else if (lv.tun.includes(s.cat)) {             // 在隧道口停一下，就钻到另一头
    const from = s.cat; s.cat = lv.tun.find(x => x !== from); ev.push({ t: 'tunnel', from, p: s.cat });
  }
  if (won(lv, s)) return { s, ev };
  const fresh = ev.find(e => e.t === 'smash' && s.wet.includes(e.p))?.p;
  s.bots.forEach((b, i) => {
    const free = q => botFree(lv, s, i, q);
    let q = step(lv, b.p, b.d);
    if (!free(q)) { b.d = BACK[b.d]; q = step(lv, b.p, b.d); if (!free(q)) return; }
    if (fresh === q) return;                       // 杯子刚砸在它面前，愣一下，下一步再去吸
    b.p = q;
    if (s.ride === i) { s.cat = q; ev.push({ t: 'ride' }); }
    if (s.wet.includes(q)) { drop(s.wet, q); ev.push({ t: 'clean', p: q }); }
  });
  walk(lv, s, ev);
  return { s, ev };
}

function walk(lv, s, ev) {
  // 猫走两步，人才走一格(go 表示下一步会动)。朋友总能闻到猫在哪，而且不管轮没轮到她走，猫一挨着她就被抱走；
  // 主人看得见才追，看不见就走到最后看见猫的地方(at)，到了还没找到就停下来，at 变回 -1
  for (const o of s.own) {
    if (o.pal || spot(lv, o, s.cat)) o.at = s.cat;
    if (grab(lv, s, o, ev)) continue;
    o.go = !o.go;
    if (o.go) continue;
    const free = q => !lv.wall[q] && !lv.base[q] && q !== lv.goal && !fixed(lv, q) && !s.boxes.includes(q)
      && !s.wet.includes(q) && !s.bots.some(b => b.p === q) && s.cat !== q;
    if (o.at === o.p) o.at = -1;
    if (o.at < 0) continue;
    const dx = o.at % lv.w - o.p % lv.w, dy = Math.floor(o.at / lv.w) - Math.floor(o.p / lv.w);
    const hor = dx > 0 ? 'right' : dx < 0 ? 'left' : '', ver = dy > 0 ? 'down' : dy < 0 ? 'up' : '';
    const [a, b] = Math.abs(dx) >= Math.abs(dy) ? [hor, ver] : [ver, hor];   // 先走离得远的方向
    o.d = a;
    if (step(lv, o.p, a) === s.cat) continue;                               // 已经到猫跟前，站着盯
    if (free(step(lv, o.p, a))) o.p = step(lv, o.p, a);
    else if (b && free(step(lv, o.p, b))) { o.d = b; o.p = step(lv, o.p, b); }
    else if (o.at !== s.cat) o.at = -1;                                     // 过不去，放弃
    if (o.at === o.p) o.at = -1;
    if (!o.pal && spot(lv, o, s.cat)) o.at = s.cat;
    grab(lv, s, o, ev);
  }
}
// 朋友伸手抱猫：猫在她上下左右、又不在高柜上，就抱走
function grab(lv, s, o, ev) {
  const d = o.pal && !s.caught && height(lv, s, s.cat) < 2 && Object.keys(DIRS).find(d => step(lv, o.p, d) === s.cat);
  if (!d) return false;
  o.d = d; s.caught = true; ev.push({ t: 'caught', p: o.p }); return true;
}
// 朋友下一步要走的时候，走完就能够到的格子：猫下一步停在这里也会被抱走
function loom(lv, s) {
  const near = reach(lv, s), r = [];
  if (s.own.some(o => o.pal && o.go)) for (let p = 0; p < lv.w * lv.h; p++) {
    if (lv.wall[p] || height(lv, s, p) > 1 || near.includes(p) || owner(s, p)) continue;
    const t = clone(s); t.cat = p; t.bots = []; t.own = t.own.filter(o => o.pal); walk(lv, t, []); if (t.caught) r.push(p);
  }
  return r;
}

const fixed = (lv, p) => lv.cuke.includes(p) || lv.tun.includes(p);   // 占着地板、不能压上去的东西

function catMove(lv, s, dir, ev) {
  const h = height(lv, s, s.cat), p = step(lv, s.cat, dir), q = step(lv, p, dir);
  if (lv.wall[p]) return 'wall';
  if (s.wet.includes(p) && !s.bots.some(b => b.p === p)) return 'wet';   // 站在机器人背上就不怕底下有水
  if (owner(s, p)) return 'owner';
  const go = () => { s.cat = p; s.ride = s.bots.findIndex(b => b.p === p); };
  if (lv.cuke.includes(p)) {                       // 被黄瓜吓到：往反方向弹两格，不行就弹一格
    const a = step(lv, s.cat, BACK[dir]);
    if (lv.wall[a]) return 'trap';
    const ok = x => !lv.wall[x] && !fixed(lv, x) && !s.wet.includes(x) && !s.cups.includes(x) && !owner(s, x);
    const to = [step(lv, a, BACK[dir]), a].find(ok);
    if (to === undefined) return 'trap';
    ev.push({ t: 'startle', p: to, up: height(lv, s, to) - h });
    s.cat = to; s.ride = s.bots.findIndex(b => b.p === to); return;
  }
  if (lv.tun.includes(p)) {
    const out = lv.tun.find(x => x !== p);
    if (out === s.cat) return 'wall';
    ev.push({ t: 'tunnel', from: p, p: out }); s.cat = out; s.ride = -1; return;
  }
  if (h === 0 && s.boxes.includes(p)) {
    const cup = s.cups.includes(p);
    const can = !lv.wall[q] && !lv.base[q] && q !== lv.goal && !s.boxes.includes(q)
      && !fixed(lv, q) && !owner(s, q) && !s.bots.some(b => b.p === q) && !(cup && s.wet.includes(q));
    if (can) {
      const i = s.boxes.indexOf(p);
      if (s.wet.includes(q)) {
        s.boxes.splice(i, 1); drop(s.wet, q); s.card.push(q); ev.push({ t: 'soak', from: p, p: q });
      } else {
        s.boxes[i] = q; ev.push({ t: 'push', from: p, p: q });
        if (cup) s.cups[s.cups.indexOf(p)] = q;
      }
      go(); return;
    }
    if (cup) return 'cup';
    ev.push({ t: 'climb' }); go(); return;
  }
  const nh = height(lv, s, p);
  if (nh - h > 1) return 'high';
  if (s.cups.includes(p)) {
    if (nh !== h) return 'cup';
    const hit = s.cups.includes(q);                       // 下一格也有杯子：从高处掉下去才砸得碎
    if (lv.wall[q] || (hit && (height(lv, s, q) >= h || lv.nohit)) || fixed(lv, q) || owner(s, q)) return 'stuck';
    if (q === lv.goal) return 'soft';
    const hq = height(lv, s, q), bot = s.bots.some(b => b.p === q), i = s.cups.indexOf(p);
    if (hq > h || (hq === h && s.wet.includes(q))) return 'stuck';
    if (!lv.blind) { const see = sight(lv, s); if (see.includes(s.cat) || see.includes(p)) return 'seen'; }
    if (hq === h && !bot) { s.cups[i] = q; ev.push({ t: 'slide', from: p, p: q }); }
    else {
      s.cups.splice(i, 1); if (hit) drop(s.cups, q);        // 两只一起碎
      const box = s.boxes.includes(q);
      ev.push({ t: 'smash', from: p, p: q, bot, box, hit });
      if (box) { drop(s.boxes, q); s.card.push(q); }   // 纸箱被砸扁，同时吸干水，变成能走的纸板
      else if (!lv.nowet && !s.wet.includes(q)) s.wet.push(q);        // 砸在机器人身上，水也会洒在它那一格
    }
  }
  if (nh > h) ev.push({ t: 'jump', to: nh });
  go();
}

const won = (lv, s) => !s.cups.length && s.cat === lv.goal;
const num = (a, b) => a - b;
const key = s => s.cat + '|' + [...s.cups].sort(num) + '|' + [...s.boxes].sort(num) + '|'
  + [...s.wet].sort(num) + '|' + s.bots.map(b => b.p + b.d) + '|' + s.own.map(o => o.p + o.d + o.go + (o.pal ? '' : o.at));

// 广度优先搜索：返回最短解 {path, seen}；无解 path 为 null；超过上限 capped 为 true
function solve(lv, s0, cap = 200000) {
  const seen = new Set([key(s0)]), dirs = ['right', 'left', 'up', 'down'];
  if (ticks(s0) || lv.tun.length) dirs.push('wait');
  let q = [{ s: s0 }];
  const back = n => { const r = []; while (n.d) { r.push(n.d); n = n.up; } return r.reverse(); };
  while (q.length) {
    const next = [];
    for (const n of q) for (const d of dirs) {
      const r = move(lv, n.s, d);
      if (r.no || r.s.caught) continue;
      const k = key(r.s);
      if (seen.has(k)) continue;
      const m = { s: r.s, d, up: n };
      if (won(lv, r.s)) return { path: back(m), seen: seen.size };
      seen.add(k); next.push(m);
      if (seen.size > cap) return { path: null, seen: seen.size, capped: true };
    }
    q = next;
  }
  return { path: null, seen: seen.size };
}
globalThis.Engine = { DIRS, parse, move, solve, won, height, step, sight, reach, loom, ticks, idle, route };
}
