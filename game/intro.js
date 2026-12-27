// 每章的片头：先出章名，再用几秒钟的小剧情带出这一章的新东西。
{
const CARD = 1.7, FLOOR = 100;                   // 章名停留的时间；站在地上的人和猫的 y
// 客厅的一角：左边沙发，右边一矮一高两个柜子
function stage(ctx, W, H, T, calm, title, play, z = Math.min(W / 470, H / 264), cx = 20) {
  const K = Draw.kit(ctx), g = ctx, { box, oval, poly, line, bed, ease, cl, lerp } = K, t = T - CARD;
  const text = (s, x, y, size, c) => { g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; g.textAlign = 'center'; g.fillStyle = c; g.fillText(s, x, y); };
  const seg = (a, b) => ease(cl((t - a) / (b - a))), on = (a, b) => t >= a && t < b, now = calm ? 1000 : T * 1000;
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#c3bab0'; g.fillRect(0, 0, W, H);
  g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -8);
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
  const bubbles = [];
  const say = (s, X, Y, a, b, size = 20) => { if (on(a, b)) bubbles.push(() => {
    const p = calm ? 1 : Math.min(1, (t - a) / .16); g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; const w = g.measureText(s).width + 24, h = size + 17, bx = Math.max(-208 + w / 2, Math.min(248 - w / 2, X));
    g.save(); g.translate(X, Y); g.scale(.7 + .3 * p, .7 + .3 * p); box(bx - X - w / 2, -h - 9, w, h, 13, '#fff'); poly('#fff', [-7, -11], [7, -11], [0, 1]); text(s, bx - X, -19, size, '#2a2230'); g.restore(); }); };
  // 走路：返回 [x, 迈步幅度, 颠一下的高度]
  const walk = (a, b, from, to) => { const k = seg(a, b), x = lerp(from, to, k), go = k > 0 && k < 1; return [x, go ? Math.sin(x / 9) * 3 : 0, go ? Math.abs(Math.sin(x / 9)) * 3 : 0]; };
  const jump = (a, b, x0, y0, x1, y1, up = 46) => { const k = cl((t - a) / (b - a)); return [lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * up]; };
  play({ ...K, g, t, now, calm, seg, on, say, walk, jump, text }); bubbles.forEach(f => f());
  // 章名和圆形转场
  const r = calm ? (t > 0 ? 9 : 0) : ease(cl((T - CARD + .25) / .6)) * 1.2, R = Math.hypot(W, H) / 2;
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (r < 1.2) {
    g.fillStyle = '#ffca3a'; g.beginPath(); g.rect(0, 0, W, H); g.arc(W / 2, H / 2, r * R, 0, 7, true); g.fill('evenodd');
    if (T < CARD - .1) { const u = Math.min(W / 420, H / 236), p = calm ? 1 : ease(cl(T / .35)); g.translate(W / 2, H / 2); g.scale(u, u); g.globalAlpha = p; text(title[0], 0, -34, 24, '#6b4a12'); text(title[1], 0, 34 + (1 - p) * 14, 62, '#2a2230'); g.globalAlpha = 1; }
  }
}
const SOFA = [-160, 58];
// 标题画面：一直循环，啵啵把杯子推下去，然后装作没事
const LOOP = 7;
const tease = ({ cat, cup, puddle, line, oval, poly, g, seg, on, now, t, lerp }) => {
  const push = seg(1.6, 2.3), fall = Math.min(1, Math.max(0, (t - 2.3) / .4)) ** 2, back = 1 - seg(2.5, 2.8), arm = seg(1.2, 1.6) * back;
  if (t >= 2.7) { g.globalAlpha = 1 - seg(6, 6.5); puddle(38, 104, .8); for (const [x, y] of [[12, 98], [30, 110], [52, 96], [64, 108]]) poly('#fff', [x, y], [x + 9, y - 5], [x + 7, y + 5]); g.globalAlpha = 1; }
  if (t < 2.7) { const x = lerp(88, 58, push) - fall * 18; g.save(); g.translate(x, lerp(20, 100, fall)); g.rotate(-fall * 1.6); cup(0, 0); g.restore(); }
  else if (t > 6.4) { g.globalAlpha = seg(6.4, 6.9); cup(88, 20); g.globalAlpha = 1; }
  g.save(); g.translate(268, 0); g.scale(-1, 1);                                                // 左右翻过来画，爪子朝左伸
  cat(134, 10, 'down', now, 0, t > 3.6 && t < 6, { reach: arm > 0, wide: on(2.3, 3.6) ? 1.5 : .6, x: t < 2.9 ? 4 : 0, y: on(2.3, 2.9) ? 2 : 0 });
  if (arm > 0) { const h = lerp(146, 168 + push * 30, arm); line('#393442', 9, () => { g.moveTo(139.5, 6); g.quadraticCurveTo(150, -2, h, 10); }); oval(h, 12, 7, 5, '#393442'); }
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
    say('杯子放桌上了，应该没事吧？', a[0], -20, 2.2, 3.9); say('我回去继续工作了。', a[0], -20, 4.1, 5.7);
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
  3: { len: 7.8, marks: [1.7, 3.7], pic: 4.6, play({ cat, owner, cup, arm, box, line, oval, g, seg, say, walk, now, t, lerp }) {
    const a = walk(.3, 1.6, -280, -48), r = 1 - seg(1.5, 1.8);
    cup(152 + (1 - r) * 0, 20); const away = t > 5.4;
    cat(104, 10, 'down', now, 0, t > 6.4, { reach: true, wide: 1.2, x: away ? 3.5 : t > 1.2 ? -4.6 : 4.6, y: away ? -3 : 0 });
    line('#393442', 9, () => { g.moveTo(109.5, 6); g.quadraticCurveTo(lerp(109.5, 122, r), lerp(16, -4, r), lerp(110, 131, r), lerp(25, 13, r)); }); oval(lerp(110, 131, r), lerp(27, 13, r), 7, 5, '#393442');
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
    const hx = f[0] - 42, hy = FLOOR + 20 - 63 - f[2] - Math.sin(now / 260) * 2, tip = seg(6.6, 7) * (1 - seg(7.6, 8));
    g.save(); g.translate(hx, hy); g.rotate(f[1] * .03 - tip * .55 + (t > 5.2 && t < 6.6 ? Math.sin(t * 14) * .06 : 0));
    if (t < 7) { g.save(); g.translate(-9, 17); g.rotate(1.25); g.scale(.62, .62); cuke(0, 0); g.restore(); }
    for (const [x, y, r] of [[4, 11, -.3], [12, 13, .35], [8, 7, .05]]) oval(x, y, 5, 11, '#6fb35a', r);          // 青菜叶子
    line('#e8edf0', 3, () => { g.moveTo(-12, 20); g.quadraticCurveTo(-9, 2, 0, 0); g.quadraticCurveTo(9, 2, 12, 20); });
    poly('#f5f8fae6', [-17, 17], [-8, 21], [0, 18], [8, 21], [17, 17], [20, 50], [13, 56], [-13, 56], [-20, 50]);
    line('#cfd8dd', 1.5, () => { g.moveTo(-10, 25); g.lineTo(-13, 50); g.moveTo(11, 26); g.lineTo(14, 48); }); oval(0, 39, 7, 7, '#e5432f'); g.restore();
    if (t >= 7) { const x = lerp(lerp(hx - 24, hx - 40, fall), -112, roll), y = lerp(hy + 14, 117, fall * fall) - Math.abs(Math.sin(roll * Math.PI * 2)) * 12 * (1 - roll), k = lerp(.62, 1, fall); g.save(); g.translate(x, y); g.rotate(1.25 * (1 - fall) - Math.sin(roll * Math.PI * 2) * .25); g.scale(k, k); cuke(0, 0); g.restore(); }
    if (t > 8.1 && t < 9.1) { g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.strokeText('！', -112, -30); text('！', -112, -30, 46, '#e5432f'); }
    say('嘿嘿，啵啵——', f[0], -18, 1.6, 3.2); say('CMY 来玩，你自求多福。', -62, -28, 3.4, 5.1); say('我还带了菜，今天晚上吃！', f[0], -18, 5.3, 7.3);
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
};
// titles：[['第一章', '初犯'], …]，由 main.js 的章节表给出
Story.addIntros = titles => titles.forEach((title, i) => {
  const s = S[i + 1]; if (!s) return;
  Story.reels[i + 1] = { name: title.join(' '), end: s.len + CARD, marks: [CARD + .4, ...s.marks.map(m => m + CARD)], caps: [], pic: s.pic + CARD,
    draw: (ctx, W, H, T, calm) => stage(ctx, W, H, T, calm, title, s.play), sound: au => [[.1, () => { au.note(60, 1); au.note(67, 1); }], ...s.sound(au).map(([t, f]) => [t + CARD, f])] };
});
}
