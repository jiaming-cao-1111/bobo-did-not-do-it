// 每章的片头：先出章名，再用几秒钟的小剧情带出这一章的新东西。
{
const CARD = 1.7, FLOOR = 100;                   // 章名停留的时间；站在地上的人和猫的 y
// 客厅的一角：左边沙发，右边一矮一高两个柜子
function stage(ctx, W, H, T, calm, title, play, z = Math.min(W / 470, H / 264), cx = 20) {
  const K = Draw.kit(ctx, calm ? 1000 : T * 1000), g = ctx, { box, oval, poly, line, bed, wrap, ease, cl, lerp } = K, t = T - CARD;
  const text = (s, x, y, size, c, max) => { s = tr(s); g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; const w = max && g.measureText(s).width; if (w > max) g.font = g.font.replace(/[\d.]+px/, size * max / w + 'px'); g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, x, y); };
  const seg = (a, b) => ease(cl((t - a) / (b - a))), on = (a, b) => t >= a && t < b, now = calm ? 1000 : T * 1000;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#c3bab0'; g.fillRect(0, 0, W, H);
  g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -8);
  if (K.den) K.den(); else {
  g.fillStyle = '#c3bab0'; g.fillRect(-700, -800, 1400, 870); g.fillStyle = '#f7f4ee'; g.fillRect(-700, 62, 1400, 9);
  g.fillStyle = '#c9a98d'; g.fillRect(-700, 71, 1400, 800); g.fillStyle = '#b08d6d'; for (let n = 0; n < 16; n++) g.fillRect(-700, 71 + n * 26 + n * n, 1400, 2);
  box(-196, -190, 226, 150, 3, '#ebe6df'); const s = g.createLinearGradient(0, -184, 0, -46); s.addColorStop(0, '#bfe0ee'); s.addColorStop(1, '#f4f8ee'); g.fillStyle = s; g.fillRect(-190, -184, 214, 138); g.save(); g.beginPath(); g.rect(-190, -184, 214, 138); g.clip();
  oval(-140, -80, 46, 26, '#dfeccb'); oval(-70, -66, 60, 30, '#cfe2b6'); oval(0, -76, 40, 30, '#dfeccb'); g.restore(); g.fillStyle = '#ebe6df'; g.fillRect(-86, -184, 5, 138); g.fillRect(24, -190, 6, 150); box(-206, -200, 246, 22, 3, '#f7f4ee'); box(-206, -46, 246, 8, 2, '#f7f4ee');
  oval(-20, 122, 210, 30, '#e9ddcb'); poly('#fff7d61f', [-180, 72], [10, 72], [90, 180], [-140, 180]);
  bed(-160, 66);
  g.fillStyle = '#5a2b1a2b'; g.fillRect(62, 82, 226, 9);
  g.fillStyle = '#80472f'; g.fillRect(66, 6, 112, 30); g.fillStyle = '#a86b4e'; g.fillRect(66, 6, 112, 3); g.fillStyle = '#5c301f'; g.fillRect(66, 36, 112, 48); g.fillStyle = '#3c1e13'; g.fillRect(76, 44, 92, 34); box(110, 44, 24, 5, 2, '#2b1810');
  g.fillStyle = '#9aa1ad'; g.fillRect(178, -78, 108, 30); g.fillStyle = '#bcc2cb'; g.fillRect(178, -78, 108, 3); g.fillStyle = '#6b727e'; g.fillRect(178, -48, 108, 132);
  for (const y of [-40, 22]) { g.fillStyle = '#454b56'; g.fillRect(186, y, 92, 54); for (let i = 0; i < 8; i++) { const h = 30 + (i * 7 + y) % 13; g.fillStyle = ['#e3b04b', '#c96a4a', '#f3ead8', '#5f9ea0', '#a8433a'][(i + (y > 0 ? 2 : 0)) % 5]; g.fillRect(190 + i * 10.6, y + 54 - h, 8.6, h); } }
  }
  const bubbles = [];
  const say = (s, X, Y, a, b, size = 20) => { if (on(a, b)) bubbles.push(() => {
    const p = calm ? 1 : Math.min(1, (t - a) / .16); g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; const rows = wrap(tr(s), 250), w = Math.max(...rows.map(r => g.measureText(r).width)) + 24, h = rows.length * (size + 3) + 14, bx = Math.max(-208 + w / 2, Math.min(248 - w / 2, X));
    g.save(); g.translate(X, Y); g.scale(.7 + .3 * p, .7 + .3 * p); box(bx - X - w / 2, -h - 9, w, h, 13, '#fff'); poly('#fff', [-7, -11], [7, -11], [0, 1]); rows.forEach((r, i) => text(r, bx - X, -19 - (rows.length - 1 - i) * (size + 3), size, '#2a2230')); g.restore(); }); };
  // 走路：返回 [x, 迈步幅度, 颠一下的高度]
  const walk = (a, b, from, to) => { const k = seg(a, b), x = lerp(from, to, k), go = k > 0 && k < 1; return [x, go ? Math.sin(x / 9) * 3 : 0, go ? Math.abs(Math.sin(x / 9)) * 3 : 0]; };
  const jump = (a, b, x0, y0, x1, y1, up = 46) => { const k = cl((t - a) / (b - a)); return [lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * up]; };
  play({ ...K, g, t, now, calm, seg, on, say, walk, jump, text }); bubbles.forEach(f => f());
  // 章名和圆形转场
  const r = calm ? (t > 0 ? 9 : 0) : ease(cl((T - CARD + .25) / .6)) * 1.2, R = Math.hypot(W, H) / 2;
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (title && r < 1.2) {
    g.fillStyle = '#ffca3a'; g.beginPath(); g.rect(0, 0, W, H); g.moveTo(W / 2 + r * R, H / 2); g.arc(W / 2, H / 2, r * R, 0, 7); g.fill('evenodd');
    if (T < CARD - .1) { const u = Math.min(W / 420, H / 236), p = calm ? 1 : ease(cl(T / .35)); g.translate(W / 2, H / 2); g.scale(u, u); g.globalAlpha = p; text(title[0], 0, -34, 24, '#6b4a12'); text(title[1], 0, 34 + (1 - p) * 14, 62, '#2a2230', 380); g.globalAlpha = 1; }
  }
}
const SOFA = [-160, 58];
// 标题画面：一直循环，啵啵把杯子推下去，然后装作没事
const LOOP = 7;
const tease = ({ cat, paw, cup, puddle, line, oval, poly, g, seg, on, now, t, lerp }) => {
  const push = seg(1.6, 2.3), fall = Math.min(1, Math.max(0, (t - 2.3) / .4)) ** 2, back = 1 - seg(2.5, 2.8), arm = seg(1.2, 1.6) * back;
  if (t >= 2.7) { g.globalAlpha = 1 - seg(6, 6.5); puddle(38, 106, .9, .42); for (const [x, y] of [[12, 98], [30, 110], [52, 96], [64, 108]]) poly('#fff', [x, y], [x + 9, y - 5], [x + 7, y + 5]); g.globalAlpha = 1; }
  if (t < 2.7) { const x = lerp(88, 58, push) - fall * 18; g.save(); g.translate(x, lerp(20, 100, fall)); g.rotate(-fall * 1.6); cup(0, 0); g.restore(); }
  else if (t > 6.4) { g.globalAlpha = seg(6.4, 6.9); cup(88, 20); g.globalAlpha = 1; }
  g.save(); g.translate(268, 0); g.scale(-1, 1);                                                // 左右翻过来画，爪子朝左伸
  const go = push * 30 * (1 - seg(6.05, 6.6)), hop = Math.abs(Math.sin(go / 30 * Math.PI)) * 3, cx = 130 + go;      // 身子跟着往前挪，爪子不用伸长
  cat(cx, 10 - hop, 'down', now, 0, t > 3.6 && t < 6, { reach: arm > 0, wide: on(2.3, 3.6) ? 1.5 : .6, x: t < 2.9 ? 4 : 0, y: on(2.3, 2.9) ? 2 : 0 });
  if (arm > 0) paw(cx, 10 - hop, arm);
  g.restore();
};
Story.title = (ctx, W, H, t, calm) => stage(ctx, W, H, 100 * LOOP + CARD + t % LOOP, calm, null, k => tease({ ...k, t: t % LOOP, on: (a, b) => t % LOOP >= a && t % LOOP < b, seg: (a, b) => k.ease(k.cl((t % LOOP - a) / (b - a))) }), W < H ? W / 280 : Math.min(W / 440, H / 330), W < H ? 112 : 20);
const S = {
  // 一：CJM 放下杯子就走了
  1: { len: 9.4, marks: [1.9, 3.9, 5.7, 7.2], pic: 8.2, play({ g, text, calm, cat, owner, cup, arm, seg, say, walk, now, t, lerp }) {
    const inn = walk(.1, 1.6, -280, 46), out = walk(5.8, 7.2, 46, -290), a = t < 5.7 ? inn : out, put = seg(1.7, 2.1), down = seg(2.3, 2.7);
    const see = t >= 7.4, pop = calm ? 1 : Math.min(1, Math.max(0, (t - 7.4) / .18)), hop = see && !calm ? Math.sin(Math.min(1, (t - 7.4) / .3) * Math.PI) * 9 : 0;
    cat(SOFA[0], SOFA[1] - hop, 'down', now, 0, t < 7, t < 7 ? {} : { x: 4.6, y: -1, wide: see ? 2 : .5 });
    if (see) { g.save(); g.translate(SOFA[0] + 4, -34); g.scale(.4 + pop * .6, .4 + pop * .6); g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.strokeText('！', 14, 0); text('！', 14, 0, 46, '#e5432f'); g.restore(); }   // 注意到杯子了
    if (put >= 1) cup(100, 20);
    owner(a[0], FLOOR - a[2], t < 5.7 ? 'right' : 'left', now, a[1], { reach: t < 2.7, mouth: 'smile' });
    if (t < 2.7) {                               // 端着杯子走过来，放到桌上，再把手收回来
      const cx = lerp(a[0] + 44, 100, put), cy = lerp(48 - a[2], 20, put); if (put < 1) cup(cx, cy);
      arm(a[0] + 13, 32 - a[2], lerp(cx - 19, a[0] + 27, down), lerp(cy - 6, 74, down));
    }
    say('咖啡放桌上了，应该没事吧？', a[0], -20, 2.2, 3.9); say('我回去继续工作了。', a[0], -20, 4.1, 5.7);
  }, sound: ({ note, noise }) => [[2.1, () => noise(.05, 1500, .15)], ...[[.2, 72], [.6, 76], [1, 79], [7.4, 84], [7.5, 88]].map(([t, m]) => [t, () => note(m)])] },
  // 二：快递到了
  2: { len: 7.6, marks: [1.9, 4.2], pic: 6.6, play({ cat, owner, carton, cup, arm, g, seg, on, say, walk, jump, now, t, lerp }) {
    const inn = walk(.1, 1.6, -280, -30), out = walk(4.3, 5.4, -30, -290), a = t < 4.2 ? inn : out, put = seg(1.7, 2.3), up = seg(2.4, 2.9), bow = put * (1 - up), bx = a[0] + lerp(40, 52, put), by = lerp(62 - a[2], 92, put);
    const pack = (x, y) => { g.save(); g.translate(x, y); g.scale(.72, .72); carton(0, 0); g.restore(); };
    cup(232, -64);
    const c = t < 5.5 ? SOFA : jump(5.5, 6.1, ...SOFA, 22, 58, 60); if (t < 5.5) cat(...c, 'down', now, 0, t < 1, { x: 3.5, wide: 1 });
    g.save(); g.translate(a[0], FLOOR + 20 - a[2]); g.rotate(bow * .42); g.scale(1, 1 - bow * .12); g.translate(-a[0], -FLOOR - 20 + a[2]);
    owner(a[0], FLOOR - a[2], t < 4.2 ? 'right' : 'left', now, a[1], { reach: t < 2.9 ? 2 : 0, mouth: 'smile' });
    g.restore();
    // 弯腰放箱子：上身往前倾，两只手一直扶着箱子，放稳了才松开
    const sh = k => { const c = Math.cos(bow * .42), s = Math.sin(bow * .42), y = -88 * (1 - bow * .12); return [a[0] + k * c - y * s, FLOOR + 20 - a[2] + k * s + y * c]; };
    if (t < 2.9) arm(...sh(-12), lerp(bx - 8, a[0] - 27, up), lerp(by - 44, 74, up), { bend: up > .5 ? -1 : 1 });
    pack(t < 4.2 ? bx : 22, t < 4.2 ? by : 92);
    if (t < 2.9) arm(...sh(13), lerp(bx - 20, a[0] + 27, up), lerp(by - 4, 74, up));
    if (t >= 5.5) cat(...c, t < 6.1 ? 'right' : 'down', now, on(6.1, 6.25) ? .1 : 0, false, { x: t < 6.1 ? 0 : 4.6, y: t < 6.1 ? 0 : -2.5, wide: 1.5 });
    say('快递先放这儿，加完班再拆。', a[0], -20, 2.9, 4.4);
  }, sound: ({ note, noise, meow }) => [[2.2, () => noise(.18, 200, .3)], [6.1, () => noise(.08, 300, .15)], [6.6, () => meow(.35, .14)], ...[[.2, 67], [.6, 72], [1, 76], [6.4, 79]].map(([t, m]) => [t, () => note(m)])] },
  // 三：居家办公
  3: { len: 7.8, marks: [1.7, 3.7], pic: 4.6, play({ cat, paw, owner, cup, arm, box, oval, g, seg, say, walk, now, t, lerp }) {
    const a = walk(.3, 1.6, -280, -48), r = 1 - seg(1.5, 1.8);
    cup(152 + (1 - r) * 0, 20); const away = t > 5.4;
    cat(104, 10, 'down', now, 0, t > 6.4, { reach: true, wide: 1.2, x: away ? 3.5 : t > 1.2 ? -4.6 : 4.6, y: away ? -3 : 0 });
    paw(104, 10, r);
    owner(a[0], FLOOR - a[2], 'right', now, a[1], { reach: true, brow: t > 1.7 ? 2 : 0, x: 1.4, y: -1, mouth: t > 3.6 ? 'smile' : '' });
    g.save(); g.translate(a[0] + 29, 60 - a[2]); g.rotate(-.12); box(-21, -15, 42, 30, 3, '#aeb5ba'); box(-21, -15, 42, 27, 3, '#d3d8db'); oval(0, -2, 3.5, 3, '#9aa1a7'); g.restore();   // 电脑夹在胳膊下面
    arm(a[0] + 13, 32 - a[2], a[0] + 29, 74 - a[2]);
    say('这周我居家办公。', a[0], -20, 1.8, 3.6); say('我就跟着你，看你怎么推。', a[0], -20, 3.8, 5.8);
  }, sound: ({ note, noise }) => [[1.5, () => note(50, .6, .2)], [1.62, () => note(51, .9, .2)], ...[[.2, 69], [3.8, 64], [4.2, 65], [6.4, 72]].map(([t, m]) => [t, () => note(m)])] },
  // 四：买了扫地机器人
  4: { len: 8.4, marks: [1.2, 3.3, 5], pic: 6.3, play({ cat, owner, robot, seg, on, say, jump, now, t, lerp }) {
    const rx = t < 5.2 ? 10 + Math.sin(Math.max(0, t) * 1.5) * 34 * (1 - seg(4.4, 5.1)) : lerp(10, 330, seg(5.4, 8.2)), dir = t < 5.2 ? (Math.cos(t * 1.5) > 0 ? 'right' : 'left') : 'right';
    owner(-78, FLOOR - 6, 'right', now, 0, { x: 1, y: t > 5 ? .8 : .2, brow: t > 5 ? 3 : 0, mouth: t > 5 ? 'o' : 'smile' });
    const c = jump(4.7, 5.2, 104, 10, 10, 84, 40); if (t < 4.7) cat(104, 10, 'down', now, 0, false, { x: -4, y: 1.5, wide: 1.5 });
    robot(rx, 112, dir, now);
    if (t >= 4.7) cat(t < 5.2 ? c[0] : rx, t < 5.2 ? c[1] : 84, t < 5.2 ? 'left' : 'down', now, on(5.2, 5.35) ? .1 : 0, t > 5.8, { wide: 1 });
    say('我买了扫地机器人！', -78, -26, .6, 2.6); say('家里终于干净了。', -78, -26, 2.8, 4.6); say('……？', -78, -26, 6, 8.2);
  }, sound: ({ note, noise, meow }) => [[5.2, () => noise(.08, 300, .15)], [5.9, () => meow(.4, .14)], ...[0, .9, 1.8, 2.7, 3.6, 4.5, 5.4, 6.3, 7.2].map(t => [t + .1, () => noise(.8, 3500, .025)]), ...[[.2, 72], [.5, 76], [.8, 79], [5.6, 67], [5.9, 72], [6.2, 76], [6.5, 79]].map(([t, m]) => [t, () => note(m)])] },
  // 五：CMY 来了，带的菜里掉出一根黄瓜
  5: { len: 10.2, marks: [1.4, 3.3, 5.2, 7.5], pic: 2.6, play({ cat, owner, friend, cuke, line, poly, oval, box, g, seg, say, walk, text, now, t, lerp, calm }) {
    const f = walk(.7, 1.7, 330, 104), fall = Math.min(1, Math.max(0, (t - 7) / .35)), roll = seg(7.35, 8), up = t > 8.1 ? Math.min(1, (t - 8.1) / .5) : 0;
    owner(-62, FLOOR - 8, 'down', now, 0, { x: t < 5.2 ? 1.2 : -1.2, mouth: t > 8.1 ? 'o' : '', brow: t > 8.1 ? 3 : 0 });
    const cy = SOFA[1] - Math.sin(up * Math.PI) * 96; cat(SOFA[0], cy, 'down', now, up > 0 && up < 1 ? -.14 : 0, t < .4, { x: 4.4, wide: t > 1.2 ? 2 : 0 });
    friend(f[0], FLOOR - f[2], 'left', now, f[1]);
    // 手里的塑料袋：先晃，歪到一边，黄瓜就从袋口滑出来，掉到地上往沙发滚
    const hx = f[0] - 14 - f[1], hy = FLOOR + 20 - 43 - f[2], tip = seg(6.6, 7) * (1 - seg(7.6, 8));
    g.save(); g.translate(hx, hy); g.rotate(f[1] * .03 - tip * .55 + (t > 5.2 && t < 6.6 ? Math.sin(t * 14) * .06 : 0)); g.scale(.78, .78);
    if (t < 7) { g.save(); g.translate(-9, 17); g.rotate(1.25); g.scale(.62, .62); cuke(0, 0); g.restore(); }
    for (const [x, y, r] of [[4, 11, -.3], [12, 13, .35], [8, 7, .05]]) oval(x, y, 5, 11, '#6fb35a', r);          // 青菜叶子
    line('#e8edf0', 3, () => { g.moveTo(-12, 20); g.quadraticCurveTo(-9, 2, 0, 0); g.quadraticCurveTo(9, 2, 12, 20); });
    poly('#f5f8fae6', [-17, 17], [-8, 21], [0, 18], [8, 21], [17, 17], [20, 50], [13, 56], [-13, 56], [-20, 50]);
    line('#cfd8dd', 1.5, () => { g.moveTo(-10, 25); g.lineTo(-13, 50); g.moveTo(11, 26); g.lineTo(14, 48); }); oval(0, 39, 7, 7, '#e5432f'); g.restore();
    if (t >= 7) { const x = lerp(lerp(hx - 24, hx - 40, fall), -112, roll), y = lerp(hy + 11, 117, fall * fall) - Math.abs(Math.sin(roll * Math.PI * 2)) * 12 * (1 - roll), k = lerp(.62, 1, fall); g.save(); g.translate(x, y); g.rotate(1.25 * (1 - fall) - Math.sin(roll * Math.PI * 2) * .25); g.scale(k, k); cuke(0, 0); g.restore(); }
    if (t > 8.1 && t < 9.1) { g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.strokeText('！', -112, -30); text('！', -112, -30, 46, '#e5432f'); }
    say('嘿嘿，啵啵——', f[0], -18, 1.6, 3.2); say('啵啵，CMY 来看你了。', -62, -28, 3.4, 5.1); say('我还带了菜，今天晚上吃！', f[0], -18, 5.3, 7.3);
  }, sound: ({ note, noise, meow }) => [[.1, () => note(76, 1, .2)], [.5, () => note(72, 1.4, .2)], [5.4, () => noise(.12, 3200, .05)], [6.7, () => noise(.18, 3200, .07)], [7.35, () => noise(.1, 400, .2)], [8.15, () => meow(.5, .24)], ...[[1.8, 55], [2.2, 58], [3.4, 60], [5.3, 64]].map(([t, m]) => [t, () => note(m)])] },
  // 六：隧道没管住它，CJM 决定装监控
  6: { len: 9, marks: [1.1, 3.9, 6], pic: 6.9, play({ g, cat, owner, tunnel, cup, seg, on, say, jump, now, t, lerp }) {
    cup(154, 20); owner(-22, FLOOR - 14, 'down', now, 0, { x: t > 5.2 ? 1.4 : t > 3.8 ? -1.2 : 0, brow: t > 5.2 ? 2.5 : 0, mouth: t > 5.2 ? '' : 'smile' });
    const go = seg(3.9, 4.7);
    const at = (x, y, k, dir, mood) => { if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k); cat(0, 0, dir, now, 0, false, mood); g.restore(); };   // k：钻进洞口时缩小，冒出来时变大
    tunnel(-86, 106); tunnel(34, 106);
    if (t < 4.8) at(lerp(SOFA[0], -86, go), lerp(SOFA[1], 104, go), 1 - seg(4.4, 4.75), go > 0 ? 'right' : 'down', { x: go ? 0 : 3.5 });
    else if (t < 5.4) at(34, 104, seg(4.95, 5.25), 'right', {});
    else { const c = jump(5.4, 5.9, 34, 104, 106, 10, 40); cat(...c, t < 5.9 ? 'right' : 'down', now, on(5.9, 6.05) ? .1 : 0, false, { x: t < 5.9 ? 0 : 4.6, wide: 1.5 }); }
    say('小蓝书上说，多给猫准备点玩具，', -22, -34, .2, 2.2); say('猫就不会摔杯子了。', -22, -34, 2.3, 3.9); say('……我还是装个监控吧。', -22, -34, 6.3, 8.8);
  }, sound: ({ note, noise }) => [[4.7, () => noise(.15, 600, .12)], [4.95, () => noise(.12, 900, .12)], [5.9, () => noise(.06, 300, .15)], ...[[.2, 72], [.6, 74], [1, 76], [6.3, 57], [6.8, 60], [7.3, 64], [7.8, 69]].map(([t, m]) => [t, () => note(m)])] },
  // 番外：旧杯子全碎了，CJM 又买了一箱，一只只摆到最高的地方
  7: { len: 11.6, marks: [1.5, 2.6, 3.8, 5.4, 7.7], pic: 10.6, play({ g, text, calm, cat, owner, carton, cup, arm, seg, on, say, walk, now, t, lerp }) {
    const a = walk(4.4, 5.3, 150, -30), PUT = [[236, -64], [198, -64], [96, 20]], see = t > 9.9, hop = see && !calm ? Math.sin(Math.min(1, (t - 9.9) / .3) * Math.PI) * 9 : 0;
    cat(SOFA[0], SOFA[1] - hop, 'down', now, 0, t < 3, { x: t < 5.4 ? 4.6 : 3.4, y: t < 9.9 ? -1.2 : -2.4, lid: on(5.4, 9.6) ? .35 : 0, wide: see ? 2.4 : .6 });
    g.save(); g.translate(92, 108); g.scale(.72, .72); carton(0, 0); g.restore();
    const from = [104, 72]; let hand = null, held = false;
    PUT.forEach(([x, y], i) => { const s = .5 + i * 1.15, up = seg(s, s + .55), back = seg(s + .7, s + 1.1); if (up >= 1) cup(x, y); if (t >= s && t < s + 1.15) { hand = [lerp(from[0], x - 14, up * (1 - back)), lerp(from[1], y + 2, up * (1 - back))]; held = up < 1; } });
    owner(a[0], FLOOR - 4 - a[2], t < 4.2 ? 'right' : t < 5.3 ? 'left' : 'down', now, a[1], { reach: t < 4, mouth: 'smile', x: t > 5.3 ? -1.4 : 1, y: t < 4 ? -1.4 : .4 });
    if (t < 4) { const h = hand || from; if (held) cup(h[0] + 14, h[1]); arm(a[0] + 13, 28 - a[2], ...h); }
    if (see) { g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.strokeText('！', SOFA[0] + 18, -34); text('！', SOFA[0] + 18, -34, 46, '#e5432f'); }
    say('旧的全碎了，我又买了一箱。', a[0], -26, 5.4, 7.4); say('这次放在哪儿，我想了一晚上。', a[0], -26, 7.7, 9.9);
  }, sound: ({ note, noise, meow }) => [...[1.05, 2.2, 3.35].map(t => [t, () => noise(.05, 1500, .15)]), [10.1, () => meow(.35, .14)], ...[[.3, 60], [1.05, 64], [2.2, 67], [3.35, 72], [5.5, 69], [7.8, 65], [9.9, 84], [10, 88]].map(([t, m]) => [t, () => note(m)])] },
};
// titles：[['第一章', '初犯'], …]，由 main.js 的章节表给出
// 结局的前半段：CJM 问啵啵为什么总摔杯子，想起监控，在手机上翻到第一晚，点开以后接上回忆（story.js 的 end）
const PRE = 22, SKIP = 1, ROWS = ['今天 18:40', '今天 15:12', '今天 09:26', '昨天 21:03', '上周六', '上周三', '上个月'], LAST_ROW = '第一晚 23:00';
const mess = ({ g, puddle, poly }) => {          // 地上的碎杯子
  puddle(40, 108, .8, .42); for (const [u, v, r, k] of [[2, 100, .3, 1], [80, 96, 2, 1.1], [14, 118, 4, .8], [68, 118, 1, 1]]) { g.save(); g.translate(u, v); g.rotate(r); g.scale(k, k); poly('#d9d2c8', [-7, 7], [8, 5], [1, -6]); poly('#fff', [-7, 5], [7, 3], [0, -8]); g.restore(); }
};
const hold = ({ g, box, arm, lerp }, x, Y, k) => { const hx = lerp(x + 26, x + 30, k), hy = lerp(Y - 20, Y - 50, k); g.save(); g.translate(hx + 2, hy - 12); g.rotate(.12); box(-9, -16, 18, 32, 4, '#26222d'); box(-7, -13, 14, 26, 2, '#9fd0ff'); g.restore(); arm(x + 12, Y - 68, hx, hy); };   // 举着手机看
const dusk = g => { g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = 'rgb(246,212,186)'; g.fillRect(-700, -800, 1400, 1700); g.restore(); };
const ask = ({ g, cat, owner, arm, puddle, poly, box, seg, on, say, walk, now, t, lerp }) => {
  const a = walk(.5, 2, 340, 120), b = walk(4.2, 5.4, 0, -178), x = a[0] + b[0], hop = a[2] + b[2], Y = FLOOR - 12 - hop, phone = seg(13.6, 14.2);
  const peek = seg(8.5, 8.8) * (1 - seg(9.7, 9.9));                                                     // 睁眼偷看一下，又闭上
  mess({ g, puddle, poly });
  cat(...SOFA, 'down', now, 0, peek < .1, { x: 4, y: -2, wide: peek * 1.2 });
  owner(x, Y, t < 5.4 ? 'left' : phone > 0 ? 'down' : t < 11 ? 'left' : 'down', now, a[1] + b[1], phone > 0 ? { reach: true, y: 1.4, x: .8, mouth: t < 13.6 ? '' : 'smile' } : { brow: on(1.9, 5.6) ? 3 : on(5.6, 11) ? 1.5 : 0, mouth: on(1.9, 4) ? 'o' : '', lid: on(4, 5.6) || on(11.1, 13.2) ? .3 : 0, x: t < 5.6 ? 0 : -1, y: .6 });
  if (phone > 0) hold({ g, box, arm, lerp }, x, Y, phone);
  dusk(g);
  say('最后一只也碎了……', x, -26, 2.1, 4); say('啵啵，为什么你一直要摔我的杯子啊？', x, -26, 5.6, 8.3);
  say('呼……呼……', SOFA[0] + 6, -22, 9.9, 11.1); say('算了，问你你也不说。', x, -26, 11.2, 13.2); say('对了，我不是装了监控吗？', x, -26, 13.7, 15.5);
};
// 结局的后半段：看完录像回到客厅。t = 0 对应回忆的第 31 秒
const BACK = 31, TITLE = 54.6;
const after = ({ g, cat, owner, friend, arm, puddle, poly, box, heart, seg, on, say, walk, now, calm, t, lerp }) => {
  const x = -100, Y = FLOOR - 12, phone = 1 - seg(2.2, 2.7), pat = seg(4.2, 4.9) * (1 - seg(9.4, 10)), f = walk(8.4, 10.2, 330, 118), happy = on(5.4, 9.3) || t > 19.8, nervous = on(12.6, 17);
  mess({ g, puddle, poly });
  cat(...SOFA, 'down', now, 0, happy, { x: t < 3 ? 3 : nervous ? (t < 15 ? 4.6 : 3) : 4, y: nervous && t < 15 ? 0 : -2.2, wide: nervous ? 2.4 : 1.3 });
  owner(x, Y, phone > 0 ? 'down' : t < 10.2 ? 'left' : 'right', now, 0, phone > 0 ? { reach: true, y: 1.4, x: .8 } : { reach: pat > 0, mouth: t > 3 ? 'smile' : '', brow: on(10.4, 14.8) ? 2 : 0, y: t < 10 ? .8 : 0 });
  if (phone > 0) hold({ g, box, arm, lerp }, x, Y, phone);
  if (pat > 0) { const s = calm || pat < 1 ? 0 : Math.sin(now / 230) * 3; g.save(); g.scale(-1, 1); arm(-x + 12, Y - 68, lerp(-x + 28, -SOFA[0] - 8 + s, pat), lerp(Y - 28, SOFA[1] - 62, Math.min(1, pat * 1.4)), { pat: pat > .5 ? 1 : 0 }); g.restore(); }
  friend(f[0], FLOOR - 4 - f[2], 'left', now, f[1]);
  if (on(7.4, 9.6) || t > 21.8) for (let n = 0; n < 3; n++) { const q = calm ? .4 : (t / 2 + n / 3) % 1; g.globalAlpha = 1 - q; heart(SOFA[0] - 14 + n * 14, -30 - q * 26, 6 + n % 2 * 2, '#e5432f'); } g.globalAlpha = 1;
  dusk(g);
  say('原来你摔杯子，', x, -26, 3, 4.7); say('是想让我陪你玩啊。', x, -26, 4.9, 7.4);
  say('为什么你家的杯子全没了？', f[0], -18, 10.4, 12.4); say('是不是啵啵干的？', f[0], -18, 12.6, 14.6);
  say('不是啵啵干的。', x, -26, 14.9, 16.7); say('是我不小心摔碎的。', x, -26, 16.9, 18.7); say('我以后会小心翼翼的，不会再摔碎了。', x, -26, 18.9, 21.8);
  say('……行吧。', f[0], -18, 22, 23.5);
};
let thumb;                                       // 第一晚录像的封面：就是回忆的第一个画面
const veil = (g, W, H, a) => { if (a > 0) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(11,10,18,${a})`; g.fillRect(0, 0, W, H); } };
function epilogue(ctx, W, H, t, calm) { stage(ctx, W, H, t + CARD, calm, null, after); veil(ctx, W, H, 1 - t / .7); }
function prologue(ctx, W, H, T, calm, first) {
  const g = ctx, { box, ease, cl, lerp, cat, cup, oval } = Draw.kit(ctx), seg = (a, b) => ease(cl((T - a) / (b - a))), u = Math.min(W / 420, H / 236);
  stage(ctx, W, H, T + CARD, calm, null, ask);
  veil(g, W, H, 1 - seg(0, .9));
  const up = seg(15.6, 16.3); if (!up) return;
  const text = (s, x, y, size, c, al = 'left') => { s = tr(s); g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; g.textAlign = al; g.fillStyle = c; g.fillText(s, x, y); };
  if (!thumb || thumb.art !== Draw.art || thumb.width !== W || thumb.height !== H) { thumb = document.createElement('canvas'); thumb.art = Draw.art; thumb.width = W; thumb.height = H; first(thumb.getContext('2d'), W, H, calm); Draw.kit(ctx); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(20,16,28,${up * .62})`; g.fillRect(0, 0, W, H);
  // 手机从下面举上来，录像一条条往回翻
  const oy = (1 - up) * 260, th = 44, tw = th * W / H, RH = 56, n = ROWS.length, y0 = -58, off = seg(16.6, 19.2) * (n * RH - 62), ty = y0 + n * RH - off, tx = -112;
  g.translate(W / 2, H / 2 + oy * u); g.scale(u, u);
  box(-134, -112, 268, 400, 24, '#26222d'); box(-126, -104, 252, 390, 17, '#f7f4ee'); text('监控录像', 0, -78, 18, '#2a2230', 'center');
  g.save(); g.beginPath(); g.rect(-126, -68, 252, 360); g.clip();
  for (let i = 0; i <= n; i++) {
    const y = y0 + i * RH - off; if (y < -130 || y > 130) continue; const old = i === n;
    if (old) { const hot = seg(19.3, 19.7); if (hot) { g.globalAlpha = hot; box(-120, y - 6, 240, RH, 10, '#ffe08a'); g.globalAlpha = 1; } }
    if (old) g.drawImage(thumb, tx, y, tw, th);
    else { g.save(); g.beginPath(); g.rect(tx, y, tw, th); g.clip(); g.fillStyle = '#c3bab0'; g.fillRect(tx, y, tw, th); g.fillStyle = '#b98f70'; g.fillRect(tx, y + 30, tw, 14); const k = i * 5 % 3; g.translate(tx + tw * (.3 + k * .06), y + 31); g.scale(.36, .36); cat(0, 0, 'down', 1000, 0, false, { x: 4 }); g.translate(58 + k * 6, k === 1 ? 14 : 0); if (k === 1) g.rotate(1.5); cup(0, 0); g.restore(); }
    text(old ? '书桌' : '客厅', tx + tw + 12, y + 18, 16, '#2a2230'); text(old ? LAST_ROW : ROWS[i], tx + tw + 12, y + 38, 14, '#7a6f66');
  }
  g.restore();
  const tap = cl((T - 20.5) / .5); if (tap > 0 && tap < 1) { g.globalAlpha = 1 - tap; oval(tx + tw / 2, ty + th / 2, 8 + tap * 22, 8 + tap * 22, '#ffffffcc'); g.globalAlpha = 1; }
  const q = seg(21, 21.9); if (q) { g.setTransform(1, 0, 0, 1, 0, 0); const X = W / 2 + tx * u, Y = H / 2 + ty * u; g.drawImage(thumb, lerp(X, 0, q), lerp(Y, 0, q), lerp(tw * u, W, q), lerp(th * u, H, q)); }   // 点开，铺满画面
}
{
  const R = Story.reels.end, d = PRE - SKIP, { draw, sound } = R;
  Story.reels.end = {
    ...R, end: R.end + d, marks: [2, 5.6, 8.5, 11.2, 13.7, 16.4, 19.3, PRE, ...R.marks.filter(m => m > SKIP).map(m => m + d)],
    caps: [[16.5, 19.1, 'CJM 一段一段往回翻。'], [19.3, 21.6, '最早的一段，是书桌上的摄像头拍的。'], ...R.caps.map(([a, b, s]) => [Math.max(a + d, PRE), b + d, s])],
    draw: (c, W, H, T, calm) => T < PRE ? prologue(c, W, H, T, calm, (x, w, h) => draw(x, w, h, SKIP, calm)) : T - d >= BACK && T - d < TITLE ? epilogue(c, W, H, T - d - BACK, calm) : draw(c, W, H, T - d, calm),
    sound: k => [[4, () => k.noise(.5, 500, .05)], [8.6, () => k.note(79, .5, .06)], [20.5, () => k.noise(.04, 2500, .15)], ...[16.7, 17.1, 17.5, 17.9, 18.3, 18.8].map(t => [t, () => k.noise(.02, 3000, .07)]),
      ...[[.6, 64], [1.4, 62], [2.2, 57], [5.7, 60], [6.6, 64], [7.5, 62], [11.3, 57], [12.2, 60], [13.8, 67], [14.3, 72], [19.4, 60], [20, 64], [20.6, 69]].map(([t, m]) => [t, () => k.note(m, 2)]), ...sound(k).map(([t, f]) => [t + d, f])],
  };
}
Story.addIntros = titles => titles.forEach((title, i) => {
  const s = S[i + 1]; if (!s) return;
  Story.reels[i + 1] = { name: title, end: s.len + CARD, marks: [CARD + .4, ...s.marks.map(m => m + CARD)], caps: [], pic: s.pic + CARD,
    draw: (ctx, W, H, T, calm) => stage(ctx, W, H, T, calm, title, s.play), sound: au => [[.1, () => { au.note(60, 1); au.note(67, 1); }], ...s.sound(au).map(([t, f]) => [t + CARD, f])] };
});
}
