// 画面：全部用 canvas 现画，没有图片素材。
{
const U = 96, L = 30, TOP = 128;              // 格子边长、每级高度、后墙高度
const lerp = (a, b, t) => a + (b - a) * t, cl = t => Math.max(0, Math.min(1, t));
const ease = t => t * t * (3 - 2 * t);
let g;
const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
const oval = (x, y, a, b, f, r = 0) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, a, b, r, 0, 7); g.fill(); };
const poly = (f, ...p) => { g.fillStyle = f; g.beginPath(); p.forEach(([x, y]) => g.lineTo(x, y)); g.closePath(); g.fill(); };
const line = (c, w, f) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); f(); g.stroke(); };
const shade = (x, y, a = 28) => oval(x + 4, y + 3, a, a * .42, '#5a2b1a33');

function room(W, H) {
  g.fillStyle = '#1f8f8c'; g.fillRect(0, 0, W, TOP);
  g.fillStyle = '#2a9f9a'; for (let x = 0; x < W; x += 48) g.fillRect(x, 0, 24, TOP);
  // 窗户
  const wx = W * .5 - 75;
  box(wx - 8, 10, 166, 92, 8, '#fff3dc'); 
  const s = g.createLinearGradient(0, 16, 0, 96); s.addColorStop(0, '#6cc7ee'); s.addColorStop(1, '#d6f1ee');
  g.fillStyle = s; g.fillRect(wx, 18, 150, 76);
  oval(wx + 116, 40, 13, 13, '#fff0a3'); oval(wx + 34, 66, 24, 9, '#fff'); oval(wx + 52, 59, 18, 10, '#fff');
  g.fillStyle = '#fff3dc'; g.fillRect(wx + 71, 18, 8, 76);
  box(wx - 16, 98, 182, 9, 4, '#e8cfa4');
  // 鱼的挂画
  box(34, 22, 92, 62, 5, '#f7c23c'); box(42, 30, 76, 46, 2, '#fff8e8');
  oval(76, 53, 20, 10, '#e5432f'); poly('#e5432f', [92, 53], [107, 43], [107, 63]); oval(66, 51, 2.5, 2.5, '#fff');
  // 黑框全身镜
  if (W >= 560) { const mx = 143; box(mx, 12, 42, 108, 3, '#1d1a24'); g.fillStyle = '#cfe6e4'; g.fillRect(mx + 4, 16, 34, 100); poly('#e9f6f4', [mx + 4, 62], [mx + 38, 22], [mx + 38, 44], [mx + 4, 84]); }
  // 挂钟
  oval(W - 72, 54, 33, 33, '#e5432f'); oval(W - 72, 54, 26, 26, '#fff8e8');
  line('#2a2230', 4, () => { g.moveTo(W - 72, 38); g.lineTo(W - 72, 54); g.lineTo(W - 59, 59); });
  g.fillStyle = '#fff3dc'; g.fillRect(0, TOP - 14, W, 14);
  g.fillStyle = '#d9b98a'; g.fillRect(0, TOP - 3, W, 3);
}
function block(x, y, h, k, open, seed) {      // 桌子/高柜，k 为配色
  const c = k === 1 ? ['#ff8d6b', '#e2593f', '#b83f2c', '#ffae90'] : ['#6d8be0', '#3a57b0', '#293f86', '#93abee'];
  const t = y - h;
  if (open.down) {
    g.fillStyle = '#5a2b1a26'; g.fillRect(x, y + U, U, 9);
    g.fillStyle = c[1]; g.fillRect(x, t + U, U, h);
    if (k === 1) { g.fillStyle = c[2]; g.fillRect(x + 10, t + U + 9, U - 20, h - 9); box(x + 41, t + U + 13, 14, 5, 2, '#ffd98a'); }
    else {
      g.fillStyle = c[2]; g.fillRect(x + 7, t + U + 9, U - 14, h - 16);
      const b = ['#ffca3a', '#ff8d6b', '#fff3dc', '#5fc6b5', '#e5432f'];
      for (let i = 0; i < 7; i++) { const bh = 24 + (seed * 7 + i * 5) % 14; g.fillStyle = b[(i + seed) % 5]; g.fillRect(x + 11 + i * 10.5, t + U + h - 7 - bh, 8.5, bh); }
    }
  }
  g.fillStyle = c[0]; g.fillRect(x, t, U, U);
  g.fillStyle = c[3];
  if (open.up) g.fillRect(x, t, U, 5);
  if (open.left) g.fillRect(x, t, 5, U);
  g.fillStyle = c[1];
  if (open.right) g.fillRect(x + U - 4, t, 4, U);
  if (open.down) g.fillRect(x, t + U - 4, U, 4);
}
function piano(x, y, open, on) {               // 白色电钢琴的一格，(x, y) 是格子左上角
  const t = y - L;
  if (open.left) { box(x + 14, t - 24, 46, 32, 4, '#dfe3e6'); box(x + 17, t - 21, 40, 26, 2, '#26323f'); }   // 琴架上的平板
  g.fillStyle = '#5a2b1a26'; g.fillRect(x, y + U, U, 9);
  g.fillStyle = '#2a2230'; g.fillRect(x, t + U + 14, U, 5); g.fillRect(x + 20, t + U + 14, 7, L - 14); g.fillRect(x + U - 27, t + U + 14, 7, L - 14);
  g.fillStyle = '#fbfbf9'; g.fillRect(x, t, U, U); g.fillStyle = '#d5d9dc'; g.fillRect(x, t + U, U, 15);
  g.fillStyle = '#e8ebec'; g.fillRect(x, t + 5, U, 34); g.fillStyle = '#c4cacd'; g.fillRect(x, t + 39, U, 3);
  for (let i = 0; i < 4; i++) { const p = on >= 0 && i === on % 4; box(x + i * 24 + 1, t + 43 + (p ? 3 : 0), 22, 44, 3, p ? '#ffca3a' : '#fff'); g.fillStyle = '#b9c0c4'; g.fillRect(x + i * 24, t + 43, 1.5, 44); }
  for (const i of [1, 2, 3]) box(x + i * 24 - 6, t + 42, 12, 26, 2, '#26222d');
  g.fillStyle = '#e8ebec'; if (open.left) g.fillRect(x, t, 7, U); if (open.right) g.fillRect(x + U - 7, t, 7, U);
  g.fillStyle = '#fbfbf9'; g.fillRect(x, t + U - 8, U, 8);
}
function mic(x, y) {                           // 麦克风支架
  shade(x, y + 18, 30); oval(x, y + 14, 25, 9, '#2a2230');
  line('#2a2230', 5, () => { g.moveTo(x, y + 12); g.lineTo(x, y - 52); }); line('#4b4456', 4, () => { g.moveTo(x - 14, y - 44); g.lineTo(x + 18, y - 66); });
  box(x + 10, y - 92, 20, 34, 10, '#4b4456'); box(x + 10, y - 92, 20, 18, 9, '#8f8a99'); line('#c9c5d1', 1.5, () => { for (const k of [-87, -82]) { g.moveTo(x + 13, y + k); g.lineTo(x + 27, y + k); } });
  oval(x - 6, y - 76, 12, 14, '#2a2230'); oval(x - 6, y - 76, 9, 11, '#5b5468');
}
function plant(x, y, k) {                      // 盆栽/仙人掌/落地灯/吉他，都是走不过去的
  if (k === 3) return guitar(x, y);
  if (k === 4) return mic(x, y);
  shade(x, y + 16, 34);
  if (k === 2) {
    oval(x, y + 14, 26, 10, '#2a2230'); g.fillStyle = '#2a2230'; g.fillRect(x - 3, y - 50, 6, 64);
    poly('#ffca3a', [x - 20, y - 78], [x + 20, y - 78], [x + 33, y - 36], [x - 33, y - 36]); poly('#ffe08a', [x - 20, y - 78], [x - 4, y - 78], [x - 14, y - 36], [x - 33, y - 36]);
    return;
  }
  if (k) {
    box(x - 15, y - 66, 30, 66, 15, '#2f8f5b'); box(x - 34, y - 48, 13, 28, 7, '#2f8f5b'); box(x - 34, y - 28, 24, 12, 6, '#2f8f5b');
    box(x + 21, y - 58, 13, 32, 7, '#2f8f5b'); box(x + 10, y - 36, 24, 12, 6, '#2f8f5b');
    box(x - 9, y - 58, 5, 50, 3, '#63bd80'); oval(x, y - 67, 9, 7, '#ff6f91');
  } else for (const [a, l, c] of [[-1.15, 50, '#237a4c'], [1.15, 50, '#237a4c'], [-.6, 62, '#2f9a5e'], [.6, 62, '#2f9a5e'], [0, 70, '#4db877']]) {
    g.save(); g.translate(x, y - 12); g.rotate(a); oval(0, -l / 2 - 2, 14, l / 2, c); g.restore();
  }
  poly('#fff3dc', [x - 30, y - 14], [x + 30, y - 14], [x + 22, y + 24], [x - 22, y + 24]);
  poly('#e2c79c', [x + 8, y - 14], [x + 30, y - 14], [x + 22, y + 24], [x + 6, y + 24]); box(x - 33, y - 19, 66, 10, 4, '#fffaf0');
}
function bed(x, y) {
  shade(x, y + 8, 44); oval(x, y + 6, 44, 33, '#a92b62'); oval(x, y, 44, 32, '#e0508a'); oval(x, y + 2, 31, 21, '#ffc2d6');
  oval(x, y + 7, 10, 7.5, '#e0508a'); for (const [a, b] of [[-13, -1], [-5, -7], [5, -7], [13, -1]]) oval(x + a, y + b, 4, 5, '#e0508a');
}
function puddle(x, y, k) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k);
  oval(0, 2, 43, 33, '#4aa9d8'); oval(-27, 22, 16, 13, '#4aa9d8'); oval(29, -22, 15, 12, '#4aa9d8');
  oval(0, 0, 38, 28, '#86d3f3'); oval(-14, -14, 14, 5, '#e2f7ff', -.4);
  poly('#fff', [10, 4], [22, -2], [20, 11]); poly('#e5432f', [-14, 10], [-4, 7], [-5, 17]); poly('#fff', [-2, -6], [6, -12], [7, -3]);
  g.restore();
}
function card(x, y) {
  g.save(); g.translate(x, y); g.rotate(-.05); box(-43, -34, 86, 68, 3, '#b98549'); box(-41, -34, 82, 62, 3, '#d9a566');
  g.fillStyle = '#b98549'; g.fillRect(-41, -5, 82, 3); g.fillStyle = '#ecd2a0'; g.fillRect(-8, -34, 16, 62); oval(24, 14, 13, 8, '#a8743c55'); g.restore();
}
function carton(x, y) {
  const a = 38; g.fillStyle = '#5a2b1a26'; g.fillRect(x - a + 5, y + 32, a * 2, 9);
  g.fillStyle = '#a16a32'; g.fillRect(x - a, y + 6, a * 2, L); g.fillStyle = '#cf9350'; g.fillRect(x - a, y - 62, a * 2, 68);
  g.fillStyle = '#e8b678'; g.fillRect(x - a, y - 62, a * 2, 4); g.fillStyle = '#a9743c'; g.fillRect(x - 8, y - 62, 16, 68); g.fillStyle = '#7f5226'; g.fillRect(x - 8, y + 6, 16, 12);
  line('#5f3b17', 3, () => { g.moveTo(x + 16, y + 29); g.lineTo(x + 16, y + 17); g.moveTo(x + 11, y + 21); g.lineTo(x + 16, y + 15); g.lineTo(x + 21, y + 21); });
}
function cup(x, y, r = 0) {
  g.save(); g.translate(x, y - 8); g.rotate(r); if (!r) oval(4, 17, 21, 8, '#5a2b1a44');
  line('#fff', 6, () => g.arc(19, 0, 9, -1.4, 1.5)); poly('#fff', [-19, -18], [19, -18], [15, 16], [-15, 16]); oval(0, 16, 15, 5, '#fff');
  poly('#d9dfe8', [9, -18], [19, -18], [15, 16], [8, 18]); poly('#e5432f', [-18, -6], [18, -6], [17, 3], [-17, 3]);
  oval(0, -18, 19, 7, '#fff'); oval(0, -17, 15, 5, '#7a4525'); g.restore();
}
function robot(x, y, d, t) {
  shade(x, y + 10, 42); oval(x, y + 6, 41, 31, '#1f2530'); oval(x, y - 10, 41, 31, '#4a5568'); oval(x, y - 14, 37, 27, '#eef2f5'); oval(x, y - 14, 16, 11, '#cfd8e0');
  const [a, b] = Engine.DIRS[d]; oval(x + a * 27, y - 14 + b * 19, 6, 5, Math.sin(t / 300) > 0 ? '#ff4d3a' : '#a92b1f');
  line('#4a5568', 3, () => { g.moveTo(x - 5, y - 16); g.lineTo(x - 5, y - 14); g.moveTo(x + 5, y - 16); g.lineTo(x + 5, y - 14); });
}
function cuke(x, y) {
  oval(x + 3, y + 12, 38, 11, '#5a2b1a33'); g.save(); g.translate(x, y); g.rotate(-.22);
  line('#1f6b3a', 24, () => { g.moveTo(-25, 4); g.quadraticCurveTo(0, -7, 25, 4); });
  line('#3f9d55', 15, () => { g.moveTo(-25, 1); g.quadraticCurveTo(0, -10, 25, 1); });
  line('#8fd08a', 3, () => { g.moveTo(-24, -3); g.quadraticCurveTo(0, -14, 20, -4); });
  for (const [a, b] of [[-17, 5], [-6, 0], [5, 3], [16, 5], [-27, 1], [26, 1]]) oval(a, b, 2, 2, '#c9ecb4');
  line('#1f6b3a', 5, () => { g.moveTo(36, 5); g.lineTo(42, 2); }); g.restore();
}
function yarn(x, y, r = 0) {
  oval(x + 4, y + 16, 25, 9, '#5a2b1a33');
  line('#8d49b8', 3.5, () => { g.moveTo(x + 14, y + 15); g.bezierCurveTo(x + 30, y + 26, x + 32, y + 8, x + 42, y + 18); });
  oval(x, y - 6, 25, 25, '#8d49b8'); oval(x - 2, y - 8, 22, 22, '#b06bd8');
  g.save(); g.translate(x, y - 6); g.rotate(r);
  line('#d9a9f2', 2.5, () => { for (const k of [-9, 0, 9]) { g.moveTo(-18, k - 4); g.quadraticCurveTo(0, k + 9, 18, k - 4); } });
  line('#7a3aa5', 2.5, () => { for (const k of [-7, 3]) { g.moveTo(k, -20); g.quadraticCurveTo(k + 12, 0, k, 20); } }); g.restore();
}
function tangled(x, y) {
  line('#b06bd8', 4, () => { for (const k of [-16, -3, 10]) { g.moveTo(x - 38, y - 14 + k * .5); g.quadraticCurveTo(x, y + 6 + k, x + 38, y - 16 + k * .4); } });
  line('#8d49b8', 4, () => { g.moveTo(x - 24, y - 34); g.quadraticCurveTo(x + 6, y - 14, x + 20, y + 10); g.moveTo(x + 24, y - 34); g.quadraticCurveTo(x - 4, y - 12, x - 18, y + 12); g.moveTo(x + 30, y + 6); g.bezierCurveTo(x + 44, y + 22, x + 30, y + 26, x + 44, y + 30); });
}
function tunnel(x, y) {
  oval(x + 4, y + 24, 44, 12, '#5a2b1a33');
  for (const [a, c] of [[43, '#0d6d74'], [38, '#ffca3a'], [32, '#17959b']]) { g.fillStyle = c; g.beginPath(); g.ellipse(x, y - 2, a, a * .98, 0, Math.PI, 0); g.lineTo(x + a, y + 26); g.lineTo(x - a, y + 26); g.closePath(); g.fill(); }
  g.fillStyle = '#132a33'; g.beginPath(); g.ellipse(x, y, 25, 25, 0, Math.PI, 0); g.lineTo(x + 25, y + 26); g.lineTo(x - 25, y + 26); g.closePath(); g.fill();
}
function guitar(x, y) {                        // 立在架子上的木吉他
  shade(x, y + 18, 32);
  line('#2a2230', 5, () => { g.moveTo(x, y + 2); g.lineTo(x - 24, y + 26); g.moveTo(x, y + 2); g.lineTo(x + 24, y + 26); });
  oval(x + 3, y + 2, 28, 24, '#7c3f1d'); oval(x, y, 28, 24, '#c4702f'); oval(x + 2, y - 26, 21, 17, '#7c3f1d'); oval(x, y - 27, 21, 17, '#c4702f'); box(x - 17, y - 24, 34, 18, 4, '#c4702f');
  oval(x - 9, y - 31, 7, 5, '#de9450'); oval(x, y - 14, 9, 8, '#3a1d10'); box(x - 10, y + 6, 20, 5, 2, '#3a1d10');
  box(x - 4, y - 82, 8, 64, 2, '#5b2c17'); box(x - 7, y - 98, 14, 20, 3, '#7c3f1d');
  for (const k of [-94, -88, -82]) { oval(x - 10, y + k, 3, 2.5, '#f3ead8'); oval(x + 10, y + k, 3, 2.5, '#f3ead8'); }
  line('#f3e3c0', 1, () => { for (const k of [-2, 0, 2]) { g.moveTo(x + k, y - 80); g.lineTo(x + k, y + 7); } });
}
// 主人：黑色蕾丝长裙、喇叭袖、流苏围巾、挑染碎发
function owner(x, y, d, t, walk = 0) {
  const K = '#1f1b25', K2 = '#37313f', K3 = '#544c5e', SK = '#f3d0b5', H = '#7d6f60', HL = '#d9c9a6', SC = '#75604a', SC2 = '#5c4a38';
  const back = d === 'up', side = d === 'left' || d === 'right', sx = d === 'left' ? -1 : 1, f = side ? 5 : 0, sw = Math.sin(t / 420) * 1.5 + walk;
  const lace = (y0, w, n, c) => { for (let i = 0; i < n; i++) oval(-w + (i + .5) * 2 * w / n + sw * .4, y0, w / n + 1, 4.5, c); };
  g.save(); g.translate(x, y + 20); g.scale(sx, 1);
  oval(4, 2, 40, 13, '#5a2b1a44'); oval(-10, 0, 9, 5, '#4a4048'); oval(10, 0, 9, 5, '#4a4048');
  // 裙子：三层荷叶边
  g.fillStyle = K; g.beginPath(); g.moveTo(-12, -66); g.bezierCurveTo(-18, -46, -34, -24, -36 + sw, -7); g.lineTo(36 + sw, -7); g.bezierCurveTo(34, -24, 18, -46, 12, -66); g.closePath(); g.fill();
  lace(-6, 36, 9, K2); lace(-24, 28, 8, K2); lace(-42, 19, 6, K2);
  line(K3, 1.5, () => { for (const k of [-16, 0, 16]) { g.moveTo(k * .5, -56); g.quadraticCurveTo(k * .9, -34, k * 1.3 + sw, -11); } });
  // 上身与腰封
  poly(K, [-15, -95], [15, -95], [12, -62], [-12, -62]); poly(K2, [-12, -77], [12, -77], [13, -62], [-13, -62]);
  if (!back) { box(f - 1.5, -76, 3, 13, 1, '#d9b04c'); box(f - 5, -73, 10, 3, 1, '#d9b04c'); }
  else line(K3, 1.5, () => { for (const k of [-74, -70, -66]) { g.moveTo(-5, k); g.lineTo(5, k + 3); g.moveTo(5, k); g.lineTo(-5, k + 3); } });
  if (!back) { lace(-88, 11, 4, K2); oval(f * .6, -84, 2.6, 3, '#e23a52'); }
  // 喇叭袖
  const sleeve = s => {
    poly(K, [s * 11, -95], [s * 19, -90], [s * 37, -52], [s * 17, -48]);
    for (let i = 0; i < 4; i++) oval(s * (20 + i * 5), -48 - i, 4, 4, K2);
    oval(s * 27, -45, 4.5, 5, SK);
  };
  sleeve(-1); sleeve(1);
  // 头发和脸
  if (back) { oval(0, -113, 18, 19, H); line(HL, 2.5, () => { for (const k of [-10, -3, 5, 11]) { g.moveTo(k * .5, -131); g.quadraticCurveTo(k * 1.3, -118, k * .5, -103); } }); oval(0, -101, 7, 8, H); oval(-2, -102, 2, 5, HL); }
  else {
    oval(0, -114, 19, 19, H); box(-5, -101, 10, 9, 3, '#dfb397');
    g.fillStyle = SK; g.beginPath(); g.moveTo(f - 14, -117); g.bezierCurveTo(f - 14, -104, f - 7, -96, f, -96); g.bezierCurveTo(f + 7, -96, f + 14, -104, f + 14, -117); g.bezierCurveTo(f + 12, -129, f - 12, -129, f - 14, -117); g.fill();
    const blink = t % 4100 < 130;
    for (const e of [-6, 6]) { line('#2a2230', 2, () => { g.moveTo(f + e - 3.6, -112); g.quadraticCurveTo(f + e, -115, f + e + 3.6, -112); }); if (!blink) oval(f + e + (side ? 1 : 0), -110.6, 2, 2.5, '#2a2230'); line('#6b5b4d', 1.5, () => { g.moveTo(f + e - 3.5, -118); g.lineTo(f + e + 3.5, -118.5); }); }
    line('#b5615c', 2, () => { g.moveTo(f - 3, -101.5); g.quadraticCurveTo(f, -100, f + 3.5, -102); });
    // 中分，两侧垂下的碎发
    g.fillStyle = H; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(f * .5, -132); g.bezierCurveTo(s * 13 + f * .5, -133, s * 20, -123, s * 18, -108); g.bezierCurveTo(s * 18, -101, s * 15, -96, s * 13, -93); g.bezierCurveTo(s * 15, -106, s * 13 + f * .4, -120, f * .5, -128); g.fill(); }
    line(HL, 2.2, () => { for (const s of [-1, 1]) { g.moveTo(f * .5 + s, -130); g.bezierCurveTo(s * 13 + f * .4, -125, s * 17, -112, s * 14, -96); g.moveTo(s * 6 + f * .4, -131); g.quadraticCurveTo(s * 17, -127, s * 18, -112); } });
    if (!side) oval(-16, -101, 2.6, 2.6, '#fffaf0'); oval(side ? -13 : 16, -101, 2.6, 2.6, '#fffaf0');
  }
  // 围巾
  box(-13, -97, 26, 7, 3.5, SC); box(-14, -95, 9, 58 + sw, 2, SC); box(-7, -95, 2, 58 + sw, 1, SC2);
  line(SC2, 1.5, () => { for (const k of [-13, -10.5, -8, -5.5]) { g.moveTo(k, -37 + sw); g.lineTo(k - .5, -31 + sw); } });
  g.restore();
}
// 对话气泡：(x, y) 是头顶，长句自动分两行
function bubble(text, x, y, W) {
  g.font = '30px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center';
  const cut = text.length > 9 ? (text.search(/[，！？。]/) + 1 || 0) : 0, c = cut > 2 && cut < text.length ? cut : text.length > 9 ? Math.ceil(text.length / 2) : text.length;
  const rows = [text.slice(0, c), text.slice(c)].filter(Boolean), w = Math.max(...rows.map(r => g.measureText(r).width)) + 32, h = rows.length * 35 + 16;
  const bx = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, x + 30)), top = Math.max(6, y - h - 12), tx = Math.max(bx - w / 2 + 18, Math.min(bx + w / 2 - 18, x + 6));
  box(bx - w / 2 + 3, top + 4, w, h, 16, '#5a2b1a33'); poly('#fff', [tx - 9, top + h - 2], [tx + 11, top + h - 2], [x + 2, top + h + 15]); box(bx - w / 2, top, w, h, 16, '#fff');
  g.fillStyle = '#2a2230'; rows.forEach((r, i) => g.fillText(r, bx, top + 35 + i * 35));
}
function cat(x, y, d, t, sq, happy) {           // 纯黑德文卷毛猫：大蝙蝠耳、尖脸、细脖子、长腿、卷毛
  const K = '#1d1a24', K2 = '#393442', K3 = '#544d61', EAR = '#6d5666', EYE = '#e8d24a';
  const back = d === 'up', side = d === 'left' || d === 'right', sx = d === 'left' ? -1 : 1, wag = Math.sin(t / 380) * 9;
  const curl = (c, ...p) => line(c, 2, () => p.forEach(([a, b]) => { g.moveTo(a - 6, b); g.quadraticCurveTo(a - 3, b - 4, a, b); g.quadraticCurveTo(a + 3, b + 4, a + 6, b); }));
  g.save(); g.translate(x, y + 16); g.scale(sx * (1 + sq), 1 - sq);
  const tail = () => line(K, 7, () => { g.moveTo(-12, -6); g.bezierCurveTo(-46, 2, -44, -30, -36 + wag * .5, -50 + Math.abs(wag) * .3); });
  if (!back) tail();
  // 身体：窄肩、圆臀、细长前腿
  oval(-10, -8, 13, 11, K); oval(10, -8, 13, 11, K);
  poly(K, [-9, -38], [9, -38], [17, -8], [-17, -8]);
  if (!back) {
    box(-10, -24, 9, 27, 4, K2); box(1, -24, 9, 27, 4, K2);
    oval(-6, 2, 7, 4.5, K2); oval(6, 2, 7, 4.5, K2);
    curl(K3, [-5, -27], [5, -24]);
  } else { oval(-10, 1, 8, 4.5, K2); oval(10, 1, 8, 4.5, K2); curl(K3, [-5, -26], [6, -20], [-6, -13]); }
  const f = side ? 5 : 0;
  // 耳朵：又大又宽，位置偏低
  for (const s of [-1, 1]) {
    const ear = (c, k) => { g.fillStyle = c; g.beginPath(); g.moveTo(s * (6 + k), -60 + k * .3); g.quadraticCurveTo(s * (20 + k * .3), -84 + k * 1.6, s * (39 - k * .9), -82 + k * 1.5); g.quadraticCurveTo(s * (41 - k * 1.3), -58, s * (24 - k * .4), -43 - k * .7); g.closePath(); g.fill(); };
    ear(K, 0); if (!back) ear(EAR, 6);
  }
  // 头：宽颧骨、短尖下巴
  g.fillStyle = K; g.beginPath(); g.moveTo(0, -67); g.bezierCurveTo(19, -68, 28, -56, 27, -46); g.bezierCurveTo(26, -37, 14, -34, 9, -28); g.quadraticCurveTo(0, -22, -9, -28); g.bezierCurveTo(-14, -34, -26, -37, -27, -46); g.bezierCurveTo(-28, -56, -19, -68, 0, -67); g.fill();
  curl(K3, [-6, -61], [7, -62]);
  if (!back) {
    oval(f, -33, 10, 7, K2);
    const blink = happy || t % 3400 < 130;
    for (const e of [-12, 12]) if (blink) line(EYE, 3.5, () => g.arc(f + e, -46, 6, 3.4, 6));
    else { oval(f + e, -47, 9, 9, EYE, e > 0 ? -.35 : .35); oval(f + e + (side ? 3 : 0), -47, 3.6, 7, '#0c0a10'); oval(f + e - 2.5, -50.5, 2.3, 2.3, '#fff'); }
    poly('#8a7484', [f - 3.5, -38], [f + 3.5, -38], [f, -34.5]);
    line('#8a7484', 1.8, () => { g.moveTo(f - 5, -31); g.quadraticCurveTo(f - 2, -28.5, f, -33); g.quadraticCurveTo(f + 2, -28.5, f + 5, -31); });
    line('#8a7f94', 1.4, () => { for (const s of [-1, 1]) for (const k of [0, 5]) { g.moveTo(f + s * 10, -34 + k); g.quadraticCurveTo(f + s * 17, -39 + k * 1.6, f + s * 21, -34 + k * 1.4); } });
  } else { curl(K3, [-9, -49], [8, -47], [0, -39]); tail(); }
  g.restore();
}

// v: {lv, prev, s, ev, mid, dir, t(毫秒), hint, bump, still}
globalThis.Draw = {
  // 字条旁和过关画面用的小头像；withCat 时啵啵在旁边装睡
  portrait(cv, withCat) {
    const r = 2, w = withCat ? 190 : 84, h = withCat ? 120 : 92; cv.width = w * r; cv.height = h * r; g = cv.getContext('2d'); g.setTransform(r, 0, 0, r, 0, 0);
    if (withCat) { g.scale(.78, .78); owner(76, 126, 'right', 1000); cat(172, 128, 'down', 1000, .06, true); }
    else { box(0, 0, w, h, 12, '#1f8f8c'); g.scale(1.5, 1.5); owner(28, 122, 'down', 1000); }
  },
  size: lv => [(lv.w - 2) * U, (lv.h - 2) * U + TOP + 12], U, TOP,
  pos: (lv, p) => [(p % lv.w - .5) * U, (Math.floor(p / lv.w) - .5) * U + TOP],
  frame(ctx, v, now) {
    g = ctx; const { lv, s, prev, ev } = v, [W, H] = this.size(lv), P = p => this.pos(lv, p);
    const slow = ev.some(e => e.t === 'startle' || e.t === 'tunnel');
    const a = ease(cl(v.t / (slow ? 280 : 130))), b = ease(cl((v.t - 70) / 150)), fall = cl(v.t / 300), done = fall >= 1;
    const get = t => ev.find(e => e.t === t), sm = get('smash'), so = get('soak');
    const st = get('startle'), tn = get('tunnel'), ki = get('kick'), jm = get('jam'), roll = ease(cl(v.t / 280));
    const mv = get('push') || get('slide');
    g.save(); g.clearRect(0, 0, W, H);
    if (sm && done && v.t < 480 && !v.still) g.translate(Math.sin(v.t) * 4, Math.cos(v.t * 1.3) * 3);
    room(W, H);
    for (let y = 1; y < lv.h - 1; y++) for (let x = 1; x < lv.w - 1; x++) { g.fillStyle = (x + y) % 2 ? '#fff0d2' : '#f8d9ac'; g.fillRect((x - 1) * U, (y - 1) * U + TOP, U, U); }
    g.fillStyle = '#c99a66'; g.fillRect(0, H - 12, W, 12);
    g.fillStyle = '#5a2b1a22'; g.fillRect(0, TOP, W, 9);
    bed(...P(lv.goal));
    s.card.forEach(p => { if (!(so && so.p === p && a < 1) && !(sm && sm.box && sm.p === p && !done)) card(...P(p)); });
    const wet = p => { const [x, y] = P(p), h = lv.base[p] * L; puddle(x, y - h, sm && sm.p === p && !prev.wet.includes(p) ? cl((v.t - 280) / 160) : 1); };
    const wets = [...s.wet]; for (const e of ev) if ((e.t === 'clean' && b < 1 && prev.wet.includes(e.p)) || (e.t === 'soak' && a < 1)) wets.push(e.p);
    wets.filter(p => !lv.base[p]).forEach(wet);
    // 主人的视线范围
    const see = Engine.sight(lv, s), mark = p => { const [x, y] = P(p); box(x - 42, y - 42 - lv.base[p] * L, 84, 84, 10, '#e5432f30'); };
    if (b >= 1) see.filter(p => !lv.base[p]).forEach(mark);
    // 立体物按前后顺序画
    const it = [], add = (y, z, f) => it.push([y + z / 1000, f]);
    for (let p = 0; p < lv.w * lv.h; p++) {
      const x = p % lv.w, y = Math.floor(p / lv.w); if (!x || !y || x === lv.w - 1 || y === lv.h - 1) continue;
      const [cx, cy] = P(p), h = lv.base[p];
      if (lv.wall[p]) add(cy, 0, () => plant(cx, cy, (x * 3 + y * 2) % 5));
      if (h) {
        const open = {}; for (const d in Engine.DIRS) open[d] = lv.base[Engine.step(lv, p, d)] !== h || lv.piano.includes(Engine.step(lv, p, d)) !== lv.piano.includes(p);
        add(cy, 0, () => { if (lv.piano.includes(p)) piano(cx - U / 2, cy - U / 2, open, s.cat === p ? v.notes || 0 : -1); else block(cx - U / 2, cy - U / 2, h * L, h, open, p); if (wets.includes(p)) wet(p); if (b >= 1 && see.includes(p)) mark(p); });
      }
    }
    lv.cuke.forEach(p => { const [x, y] = P(p); add(y, 1, () => cuke(x, y)); });
    lv.tun.forEach(p => { const [x, y] = P(p); add(y, 1, () => tunnel(x, y)); });
    s.yarn.forEach(p => { if (!(ki && ki.p === p)) { const [x, y] = P(p); add(y, 1, () => yarn(x, y)); } });
    if (ki && !(ki.jam && roll >= 1)) { const [x, y] = P(ki.p), [u, w] = P(ki.from), X = lerp(u, x, roll), Y = lerp(w, y, roll); add(Y, 4, () => yarn(X, Y, (X - u + Y - w) / 25)); }
    if (jm && !ki && b < 1) { const [x, y] = P(jm.p); add(y, 0, () => yarn(x, y)); }
    const from = (p, k = a) => { const [x, y] = P(p); if (!mv || mv.p !== p) return [x, y]; const [u, w] = P(mv.from); return [lerp(u, x, k), lerp(w, y, k)]; };
    const hb = (st, p) => lv.base[p] || (st.boxes.includes(p) || st.bots.some(o => o.p === p) ? 1 : 0);
    s.boxes.forEach(p => { const [x, y] = mv && mv.t === 'push' ? from(p) : P(p); add(y, 1, () => carton(x, y)); });
    if (so && a < 1) { const [x, y] = P(so.p), [u, w] = P(so.from); add(lerp(w, y, a), 1, () => carton(lerp(u, x, a), lerp(w, y, a))); }
    if (sm && sm.box && !done) { const [x, y] = P(sm.p); add(y, 1, () => carton(x, y)); }
    s.cups.forEach(p => { const [x, y] = from(p), h = hb(s, p) * L; add(y, 3, () => cup(x, y - h)); });
    if (sm && !done) {
      const [x, y] = P(sm.p), [u, w] = P(sm.from), h0 = hb(prev, sm.from) * L, h1 = sm.box || sm.bot ? L : lv.base[sm.p] * L, k = fall;
      add(Math.max(y, w), 6, () => cup(lerp(u, x, Math.min(1, k * 1.3)), lerp(w, y, Math.min(1, k * 1.3)) - lerp(h0, h1, k * k) - Math.sin(k * 3.14) * 10, k * 2.4));
    }
    s.own.forEach((o, i) => {
      const [x, y] = P(o.p), [u, w] = P(prev.own[i].p), X = lerp(u, x, b), Y = lerp(w, y, b);
      add(Math.max(Y, b < 1 ? Math.max(w, y) : 0), 2, () => owner(X, Y - (b < 1 ? Math.abs(Math.sin(b * 3.14)) * 4 : 0), o.d, v.still ? 1000 : now, b < 1 ? Math.sin(b * 6.28) * 3 : 0));
      if (o.go && b >= 1) add(Y, 3, () => {          // 脚印：下一步 cjm 会动
        oval(X - 36, Y - 92, 17, 17, '#fff'); oval(X - 36, Y - 92, 14, 14, '#e5432f');
        for (const [i, j] of [[-5, 3], [5, -3]]) { oval(X - 36 + i, Y - 94 + j, 3.2, 4.6, '#fff'); oval(X - 36 + i, Y - 87 + j, 2.4, 2.2, '#fff'); }
      });
      const text = v.bump?.no === 'seen' && now - v.bump.at < 1100 ? '嗯？' : v.talk;
      if (text) add(9999, 1, () => bubble(text, X, Y - 122, W));
    });
    s.bots.forEach((o, i) => { const [x, y] = P(o.p), [u, w] = P(prev.bots[i].p), X = lerp(u, x, b), Y = lerp(w, y, b); add(Y, 1, () => { robot(X, Y, o.d, o.jam ? 1500 : now); if (o.jam && (prev.bots[i].jam || (ki ? roll : b) >= 1)) tangled(X, Y); }); });
    {
      const [x0, y0] = P(prev.cat), [x1, y1] = P(v.mid), [x2, y2] = P(s.cat);
      const h0 = hb(prev, prev.cat) * L, h1 = (s.ride >= 0 ? 1 : hb(s, s.cat)) * L;
      let x = lerp(x0, x1, a) + (x2 - x1) * b, y = lerp(y0, y1, a) + (y2 - y1) * b, z = lerp(h0, h1, a), sq = 0;
      if (tn) {                                // 钻隧道：先走进入口，再从出口冒出来
        const [ix, iy] = P(tn.from); if (a < .5) { x = lerp(x0, ix, a * 2); y = lerp(y0, iy, a * 2); z = lerp(h0, 0, a * 2); sq = a * .5; } else { x = x2; y = y2; z = 0; sq = (1 - a) * .5; }
      }
      else if (st) { z += Math.sin(a * 3.14) * 80; if (a < 1) sq = -.14; }
      else if (h0 !== h1) z += Math.sin(a * 3.14) * 26; else if (a < 1) z += Math.sin(a * 3.14) * 6;
      if (a >= 1 && v.t < 260 && h0 !== h1) sq = .1;
      const order = Math.max(y, a < 1 ? Math.max(y0, y1) : 0); // 先定前后顺序，撞墙晃动不能影响它
      if (v.bump) { const k = Math.sin(cl((now - v.bump.at) / 180) * Math.PI) * 12, [i, j] = Engine.DIRS[v.bump.d] || [0, 0]; x += i * k; y += j * k; }
      add(order, 5, () => { if (s.ride < 0) shade(x, y - z + 16, 24); cat(x, y - z, v.dir, v.still ? 1000 : now, sq, v.happy); });
      if (st && v.t < 700) add(9999, 0, () => { g.font = '54px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.fillStyle = '#e5432f'; const ty = Math.max(50, y - z - 74); g.strokeText('！', x + 14, ty); g.fillText('！', x + 14, ty); });
    }
    it.sort((p, q) => p[0] - q[0]).forEach(i => i[1]());
    if (sm && done && v.t < 1100 && !v.still) {
      const [x, y0] = P(sm.p), y = y0 - lv.base[sm.p] * L, k = (v.t - 300) / 800;
      for (let i = 0; i < 12; i++) { const an = i * .53 + sm.p, r = 40 + i * 13 % 50; g.globalAlpha = 1 - k; g.save(); g.translate(x + Math.cos(an) * r * k * 1.6, y - Math.abs(Math.sin(an)) * r * 2 * k + 130 * k * k); g.rotate(i + k * 9); poly(i % 3 ? '#fff' : i % 2 ? '#e5432f' : '#86d3f3', [-6, 4], [6, 3], [0, -7]); g.restore(); }
      g.globalAlpha = 1 - k ** 3; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.fillStyle = '#e5432f';
      const tx = Math.max(75, Math.min(W - 75, x)), ty = Math.max(60, y - 50 - k * 24); g.strokeText('哐当！', tx, ty); g.fillText('哐当！', tx, ty); g.globalAlpha = 1;
    }
    if (get('note') && v.t < 1500 && !v.still) {      // 琴键上飘出的音符
      const [x, y] = P(s.cat);
      for (let i = 0; i < 3; i++) {
        const k = (v.t - i * 170) / 1100; if (k <= 0 || k >= 1) continue;
        const nx = x + (i - 1) * 34 + Math.sin(k * 6 + i) * 9, ny = y - 74 - k * 62, c = ['#e5432f', '#8d49b8', '#2a2230'][i];
        g.globalAlpha = Math.min(1, (1 - k) * 2.5); line('#fff', 9, () => { g.moveTo(nx + 7, ny); g.lineTo(nx + 7, ny - 25); g.lineTo(nx + 17, ny - 17); }); oval(nx, ny, 12, 9.5, '#fff', -.3);
        line(c, 4, () => { g.moveTo(nx + 7, ny); g.lineTo(nx + 7, ny - 25); g.lineTo(nx + 17, ny - 17); }); oval(nx, ny, 9, 6.5, c, -.3); g.globalAlpha = 1;
      }
    }
    if (v.hint) {
      const [x, y0] = P(s.cat), y = y0 - (s.ride >= 0 ? 1 : hb(s, s.cat)) * L - 14, [i, j] = Engine.DIRS[v.hint] || [0, 0];
      if (i || j) { g.save(); g.translate(x + i * 72, y + j * 78); g.rotate(Math.atan2(j, i)); g.lineWidth = 8; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.beginPath(); [[-24, -9], [2, -9], [2, -23], [28, 0], [2, 23], [2, 9], [-24, 9]].forEach(q => g.lineTo(...q)); g.closePath(); g.stroke(); g.fillStyle = '#e5432f'; g.fill(); g.restore(); }
    }
    g.restore();
  }
};
}
