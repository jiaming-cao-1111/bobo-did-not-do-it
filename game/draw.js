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

function room(W, H) {                          // 后墙：卷帘大窗、空调、书桌、落地灯、斜靠的镜子
  g.fillStyle = '#c3bab0'; g.fillRect(0, 0, W, TOP);
  const a = 74, b = W - 96, m = a + (b - a) * .42;
  box(a - 5, 3, b - a + 10, 87, 2, '#ebe6df');
  for (const [x, w] of [[a, m - a - 2], [m + 2, b - m - 2]]) {
    const s = g.createLinearGradient(x, 0, x + w, 0); s.addColorStop(0, '#d3d6d6'); s.addColorStop(1, x > a ? '#f8fbfb' : '#dee1e0');
    g.fillStyle = '#50565c'; g.fillRect(x, 8, w, 78); g.fillStyle = s; g.fillRect(x, 8, w, 70); g.fillStyle = '#bfc3c3'; g.fillRect(x, 75, w, 3);
  }
  box(a - 12, 86, b - a + 24, 8, 2, '#f7f4ee'); g.fillStyle = '#a79d92'; g.fillRect(a - 8, 94, b - a + 16, 2);
  // 窗台上的小音箱和摄像头
  box(b - 52, 66, 13, 20, 2, '#26222d'); oval(m - 30, 76, 7, 7, '#fff'); oval(m - 28, 76, 3.5, 3.5, '#2a2230'); box(m - 35, 82, 10, 4, 1, '#e3e3e0');
  // 窗下空调
  const ax = W / 2 - 52; box(ax, 97, 112, 26, 3, '#f4f0e6'); box(ax + 5, 100, 72, 7, 1, '#5b5a58'); g.fillStyle = '#d3cdbf'; for (const y of [110, 114, 118]) g.fillRect(ax + 4, y, 104, 1.5);
  // 书桌：显示器、笔记本、折臂台灯
  box(26, 48, 40, 32, 2, '#26222d'); box(29, 51, 34, 26, 1, '#33506e'); g.fillStyle = '#26222d'; g.fillRect(43, 80, 6, 14);
  box(56, 70, 38, 24, 2, '#c9ced2'); box(58, 72, 34, 20, 1, '#2f7fc4'); poly('#174f86', [58, 92], [58, 84], [70, 78], [80, 86], [92, 80], [92, 92]); box(52, 93, 46, 3, 1, '#dfe3e6');
  box(4, 95, 100, 6, 1, '#2a2730'); g.fillStyle = '#2a2730'; g.fillRect(10, 100, 5, 26); g.fillRect(93, 100, 5, 26);
  line('#26222d', 3, () => { g.moveTo(14, 94); g.lineTo(8, 58); g.lineTo(34, 30); }); poly('#26222d', [28, 27], [40, 24], [48, 40], [28, 44]); oval(38, 42, 9, 3, '#fff3c4');
  // 落地灯的光晕和灯
  const lx = W - 112, s = g.createRadialGradient(lx, 22, 4, lx, 22, 80); s.addColorStop(0, '#ffffffcc'); s.addColorStop(1, '#ffffff00'); g.fillStyle = s; g.fillRect(lx - 80, 0, 160, 100);
  g.fillStyle = '#33303a'; g.fillRect(lx - 1.5, 32, 3, 92); oval(lx, 123, 14, 4, '#33303a'); poly('#33303a', [lx - 6, 32], [lx + 6, 32], [lx + 3, 42], [lx - 3, 42]);
  g.fillStyle = '#fffdf2'; g.beginPath(); g.ellipse(lx, 23, 20, 11, 0, 0, Math.PI); g.fill(); oval(lx, 23, 20, 3.5, '#fff');
  // 斜靠在墙角的黑框镜
  poly('#1d1a24', [W - 54, 8], [W - 14, 3], [W - 32, 126], [W - 78, 122]); poly('#b9c6c8', [W - 51, 12], [W - 20, 8], [W - 37, 121], [W - 73, 118]); poly('#e4ecec', [W - 56, 32], [W - 23, 16], [W - 27, 42], [W - 62, 62]);
  g.fillStyle = '#f7f4ee'; g.fillRect(0, TOP - 7, W, 7);
  g.fillStyle = '#8a6a50'; g.fillRect(0, TOP - 1, W, 1);
}
function floor(lv) {                           // 木地板，中间铺一块米色地毯
  const c = lv.w - 2, r = lv.h - 2;
  for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) {
    const X = x * U, Y = y * U + TOP, o = (x + y) % 2; g.fillStyle = o ? '#c9a98d' : '#bb9878'; g.fillRect(X, Y, U, U);
    g.fillStyle = o ? '#b99879' : '#ab8868'; g.fillRect(X, Y + 31, U, 1.5); g.fillRect(X, Y + 63, U, 1.5); g.fillRect(X + (y * 37 + x * 53) % 80, Y, 1.5, 31); g.fillRect(X + (y * 61 + x * 29 + 40) % 80, Y + 32, 1.5, 31); g.fillRect(X + (y * 23 + x * 71 + 15) % 80, Y + 64, 1.5, 32);
  }
  const x0 = U, y0 = U + TOP, w = (c - 2) * U, h = (r - 2) * U;
  box(x0 + 4, y0 + 5, w, h, 3, '#5a2b1a33');
  for (let y = 1; y < r - 1; y++) for (let x = 1; x < c - 1; x++) {
    const X = x * U, Y = y * U + TOP, o = (x + y) % 2; g.fillStyle = o ? '#f1e8da' : '#e5d8c5'; g.fillRect(X, Y, U, U);
    g.fillStyle = o ? '#e3d5c1' : '#d6c6b0'; for (let i = 0; i < 9; i++) g.fillRect(X + (i * 41 + x * 17 + y * 29) % 74 + 4, Y + i * 10 + 6, 10 + i * 7 % 9, 2);
  }
  g.strokeStyle = '#c9b59c'; g.lineWidth = 2; g.strokeRect(x0 + 8, y0 + 8, w - 16, h - 16);
}
function block(x, y, h, k, open, seed) {      // 桌子/高柜，k 为配色
  const c = k === 1 ? ['#80472f', '#5c301f', '#3c1e13', '#a86b4e'] : ['#9aa1ad', '#6b727e', '#454b56', '#bcc2cb'];
  const t = y - h;
  if (open.down) {
    g.fillStyle = '#5a2b1a26'; g.fillRect(x, y + U, U, 9);
    g.fillStyle = c[1]; g.fillRect(x, t + U, U, h);
    if (k === 1) { g.fillStyle = c[2]; g.fillRect(x + 10, t + U + 9, U - 20, h - 9); box(x + 36, t + U + 9, 24, 5, 2, '#2b1810'); }
    else {
      g.fillStyle = c[2]; g.fillRect(x + 7, t + U + 9, U - 14, h - 16);
      const b = ['#e3b04b', '#c96a4a', '#f3ead8', '#5f9ea0', '#a8433a'];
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
function electric(x, y) {                     // 红色电吉他和音箱
  shade(x, y + 18, 38); box(x - 38, y - 36, 38, 52, 3, '#26222d'); box(x - 34, y - 26, 30, 36, 2, '#3f3a48'); oval(x - 19, y - 8, 11, 12, '#2a2730'); for (const k of [-31, -24, -17, -10]) oval(x + k, y - 31, 1.8, 1.8, '#d9d3c5');
  line('#1d1a24', 4, () => { g.moveTo(x + 14, y + 2); g.lineTo(x - 2, y + 24); g.moveTo(x + 14, y + 2); g.lineTo(x + 34, y + 24); });
  g.save(); g.translate(x + 14, y - 6); g.rotate(.2);
  g.fillStyle = '#a81f22'; g.beginPath(); g.moveTo(-17, -20); g.quadraticCurveTo(-8, -10, 0, -10); g.quadraticCurveTo(9, -12, 15, -24); g.quadraticCurveTo(22, -8, 14, 2); g.quadraticCurveTo(24, 24, 3, 25); g.quadraticCurveTo(-24, 25, -15, 2); g.quadraticCurveTo(-23, -8, -17, -20); g.fill();
  g.fillStyle = '#e23237'; g.beginPath(); g.moveTo(-18, -20); g.quadraticCurveTo(-8, -11, -1, -11); g.quadraticCurveTo(7, -12, 13, -23); g.quadraticCurveTo(19, -8, 11, 2); g.quadraticCurveTo(20, 21, 1, 22); g.quadraticCurveTo(-23, 23, -15, 2); g.quadraticCurveTo(-23, -8, -18, -20); g.fill();
  box(-8, -6, 14, 22, 4, '#f3efe6'); for (const k of [-3, 4, 11]) box(-6, k, 10, 3, 1, '#2a2230');
  box(-4, -68, 7, 62, 1, '#e3b566'); poly('#e3b566', [-5, -66], [4, -66], [8, -86], [-3, -88]); for (const k of [-82, -76, -70]) oval(-6, k, 2.4, 2, '#d9d9d9'); g.restore();
}
function torch(x, y) {                         // 白灯罩的黑色落地灯
  shade(x, y + 16, 28); oval(x, y + 14, 22, 8, '#2a2730'); g.fillStyle = '#33303a'; g.fillRect(x - 2.5, y - 66, 5, 80); poly('#33303a', [x - 8, y - 72], [x + 8, y - 72], [x + 4, y - 58], [x - 4, y - 58]);
  oval(x, y - 84, 40, 16, '#fffbe066'); g.fillStyle = '#fffbe8'; g.beginPath(); g.ellipse(x, y - 86, 28, 16, 0, 0, Math.PI); g.fill(); oval(x, y - 86, 28, 5, '#fff');
}
function chair(x, y) {                         // 黑色办公椅
  shade(x, y + 20, 32); line('#33303a', 5, () => { for (const k of [-24, -10, 10, 24]) { g.moveTo(x, y + 6); g.lineTo(x + k, y + (Math.abs(k) > 12 ? 14 : 22)); } g.moveTo(x, y + 6); g.lineTo(x, y - 12); });
  for (const [a, b] of [[-24, 16], [-10, 24], [10, 24], [24, 16]]) oval(x + a, y + b, 4, 4, '#17141c');
  box(x - 24, y - 78, 48, 56, 12, '#26222d'); box(x - 19, y - 73, 38, 46, 9, '#3d4452'); line('#535c6d', 2, () => { for (const k of [-64, -54, -44, -34]) { g.moveTo(x - 14, y + k); g.lineTo(x + 14, y + k); } });
  box(x - 28, y - 24, 56, 16, 8, '#2f2b38'); box(x - 25, y - 23, 50, 6, 4, '#4a4456'); box(x - 36, y - 44, 11, 7, 3, '#17141c'); box(x + 25, y - 44, 11, 7, 3, '#17141c'); g.fillStyle = '#17141c'; g.fillRect(x - 32, y - 40, 4, 22); g.fillRect(x + 28, y - 40, 4, 22);
}
const obstacle = (x, y, k) => [torch, chair, electric, guitar, mic][k](x, y);   // 都是走不过去的
function bed(x, y) {                          // 终点：双人小灰沙发，坐垫中间印着爪印
  shade(x, y + 30, 47);
  for (const k of [-36, 28]) box(x + k, y + 32, 8, 10, 2, '#4b2c1e');                            // 木脚
  box(x - 40, y - 40, 80, 58, 11, '#5d6068');                                                     // 靠背和两个靠垫
  for (const k of [-34, 1]) { box(x + k, y - 34, 33, 34, 7, '#7d828b'); box(x + k + 3, y - 32, 27, 5, 2.5, '#949aa3'); }
  box(x - 34, y + 16, 68, 18, 4, '#54575f');                                                      // 底座和两个坐垫
  for (const k of [-33, .5]) { box(x + k, y - 4, 32.5, 25, 6, '#989da6'); box(x + k + 3, y - 2, 26.5, 5, 2.5, '#adb2ba'); }
  for (const k of [-47, 31]) { box(x + k, y - 20, 16, 55, 7.5, '#6b6f78'); box(x + k + 2, y - 18, 12, 8, 4, '#8b909a'); }   // 扶手
  oval(x, y + 13, 7, 5.5, '#e0508a'); for (const [a, b] of [[-9, 6], [-3.5, 2], [3.5, 2], [9, 6]]) oval(x + a, y + b, 2.8, 3.6, '#e0508a');
}
function puddle(x, y, k, flat = 1) {             // 打翻的咖啡和碎杯子；flat 压扁，给过场里平视的地面用
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(k, k * flat);
  const blob = (c, d) => { g.fillStyle = c; g.beginPath(); g.moveTo(-40 + d, 2); g.bezierCurveTo(-42 + d, -18 + d, -24, -30 + d, -8, -24 + d); g.bezierCurveTo(4, -34 + d, 30 - d, -30 + d, 32 - d, -14 + d * .6); g.bezierCurveTo(44 - d, -8, 44 - d, 16 - d * .4, 28 - d * .5, 20 - d * .5); g.bezierCurveTo(20, 32 - d, -4, 30 - d, -12, 23 - d * .7); g.bezierCurveTo(-28, 28 - d, -42 + d, 18 - d * .5, -40 + d, 2); g.fill(); };
  blob('#7a4a26', 0); blob('#a06a3c', 2.5); blob('#8f5a30', 7);
  for (const [a, b, r] of [[-37, -25, 4], [40, 27, 4.5], [-30, 33, 2.8], [39, -29, 2.8]]) oval(a, b, r, r, '#8f5a30');
  g.globalAlpha *= .55; line('#fff1dc', 3, () => { g.moveTo(-29, -3); g.quadraticCurveTo(-27, -15, -13, -17); g.moveTo(16, 17); g.quadraticCurveTo(26, 13, 29, 5); }); g.globalAlpha /= .55;
  line('#fff', 5, () => g.arc(-13, 9, 8, .6, 3.9));                                                    // 断掉的杯把
  for (const [a, c] of [[[8, 6, 25, -5, 24, 14], '#fff'], [[-6, -5, 8, -17, 11, -3], '#fff'], [[-4.5, -6.2, 0, -10, 10, -6, 10.7, -3.6], '#e5432f']]) poly(c, ...Array.from({ length: a.length / 2 }, (_, k) => [a[k * 2], a[k * 2 + 1]]));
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
function tunnel(x, y) {                        // 布做的猫隧道：正面一个圆洞口，一圈圈的布筒往后伸，洞口挂着毛球
  oval(x + 7, y + 29, 43, 10, '#5a2b1a3a');
  for (let i = 7; i > 0; i--) {                // 布筒：从最远那圈画到最近，青黄相间，中间一道钢圈的褶
    const X = x + i * 2.6, Y = y - 5 - i * 5.6, r = 38 - i * 1.3;
    oval(X, Y, r, r * .95, i % 2 ? '#1a9aa0' : '#f2b93a'); g.strokeStyle = i % 2 ? '#0f747a' : '#cf9322'; g.lineWidth = 2; g.beginPath(); g.ellipse(X, Y, r - 1, r * .95 - 1, 0, 3.3, 6.2); g.stroke();
  }
  oval(x, y - 5, 40, 38, '#0d6d74'); oval(x, y - 5, 37.5, 35.5, '#ffca3a'); oval(x, y - 5, 32, 30, '#0f747a');   // 洞口的包边
  g.save(); g.beginPath(); g.ellipse(x, y - 5, 30, 28, 0, 0, 7); g.clip();                          // 往里看：一圈比一圈暗
  [['#12636b', 30], ['#0f4f58', 25], ['#0d3c46', 20], ['#0a2a34', 15], ['#071a22', 10]].forEach(([c, r], i) => oval(x + i * 1.8, y - 5 - i * 2.6, r, r * .93, c)); g.restore();
  g.strokeStyle = '#fff3c4'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.ellipse(x, y - 5, 35, 33, 0, 3.6, 4.5); g.stroke();
  line('#fff6e0', 1.6, () => { g.moveTo(x + 9, y - 33); g.lineTo(x + 11, y - 17); }); oval(x + 11, y - 12, 5.5, 5.5, '#e5432f'); oval(x + 9.4, y - 13.8, 1.8, 1.6, '#ff8a70');
}
function guitar(x, y) {                        // 立在架子上的木吉他
  shade(x, y + 18, 32);
  line('#2a2230', 5, () => { g.moveTo(x, y + 2); g.lineTo(x - 24, y + 26); g.moveTo(x, y + 2); g.lineTo(x + 24, y + 26); });
  oval(x + 3, y + 2, 28, 24, '#8f5a2b'); oval(x, y, 28, 24, '#dca65c'); oval(x + 2, y - 26, 21, 17, '#8f5a2b'); oval(x, y - 27, 21, 17, '#dca65c'); box(x - 17, y - 24, 34, 18, 4, '#dca65c');
  oval(x - 9, y - 31, 7, 5, '#efc684'); oval(x + 11, y - 6, 9, 11, '#26222d', -.4); oval(x, y - 14, 9, 8, '#3a1d10'); box(x - 10, y + 6, 20, 5, 2, '#3a1d10');
  box(x - 4, y - 82, 8, 64, 2, '#5b2c17'); box(x - 7, y - 98, 14, 20, 3, '#8f5a2b');
  for (const k of [-94, -88, -82]) { oval(x - 10, y + k, 3, 2.5, '#f3ead8'); oval(x + 10, y + k, 3, 2.5, '#f3ead8'); }
  line('#f3e3c0', 1, () => { for (const k of [-2, 0, 2]) { g.moveTo(x + k, y - 80); g.lineTo(x + k, y + 7); } });
}
// CJM 伸出去的一条手臂：肩、肘、手三个点，上臂和前臂长度固定，手肘自己弯；够不着就只伸到最远。返回手真正的位置
function arm(sx, sy, hx, hy, { bend = 1, pat = 0 } = {}) {
  const A = 25, B = 27, K = '#1f1b25', K2 = '#37313f', K3 = '#544c5e', SK = '#f3d0b5';
  const D = Math.max(6, Math.min(A + B - 1.5, Math.hypot(hx - sx, hy - sy))), an = Math.atan2(hy - sy, hx - sx), ux = Math.cos(an), uy = Math.sin(an);
  const q = (A * A - B * B + D * D) / (2 * D), h = Math.sqrt(Math.max(0, A * A - q * q)) * bend;
  hx = sx + ux * D; hy = sy + uy * D; const ex = sx + ux * q - uy * h, ey = sy + uy * q + ux * h;
  const fa = Math.atan2(hy - ey, hx - ex), c = Math.cos(fa), s = Math.sin(fa), at = (l, w) => [ex + c * l - s * w, ey + s * l + c * w];
  line(SK, 7, () => { g.moveTo(...at(14, 0)); g.lineTo(...at(B - 3, 0)); });
  g.save(); g.translate(hx, hy); g.rotate(pat ? .12 : fa);                                      // 手掌和手指；pat 是平着摸
  if (pat) { oval(-1, 0, 8, 5, SK); for (const k of [-1, 0, 1]) line(SK, 4, () => { g.moveTo(3, k * 2.4); g.quadraticCurveTo(9, k * 2.4 - 1, 11.5, k * 2.6 + 2.5); }); }
  else { oval(0, 0, 6, 5.2, SK); for (const k of [-1, 0, 1]) line(SK, 3.4, () => { g.moveTo(2, k * 3); g.lineTo(8, k * 3); }); line(SK, 3.4, () => { g.moveTo(-1, -3); g.lineTo(3, -7.5); }); }
  g.restore();
  line(K, 13, () => { g.moveTo(sx, sy); g.lineTo(ex, ey); }); oval(ex, ey, 6.5, 6.5, K);        // 上臂和手肘
  poly(K, at(-3, -6), at(17, -10), at(19, 10), at(-3, 6));                                        // 喇叭袖口
  for (const k of [-7.5, -2.5, 2.5, 7.5]) oval(...at(18, k), 3.4, 3.4, K2);
  line(K3, 1.5, () => { g.moveTo(...at(1, -1)); g.lineTo(...at(13, -5)); g.moveTo(...at(1, 2)); g.lineTo(...at(13, 4)); });
  return [hx, hy];
}
// 主人：黑色蕾丝长裙、喇叭袖、流苏围巾、挑染碎发
// m 是过场用的表情：x/y 视线，lid 眼皮(0~1)，brow 抬眉，mouth 嘴型 'o' / 'smile'
function owner(x, y, d, t, walk = 0, m = {}) {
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
  if (m.reach !== 2) sleeve(-1); if (!m.reach) sleeve(1);                                      // reach：这条手臂由过场自己画（2 是两条都自己画）
  // 头发和脸
  if (back) { oval(0, -113, 18, 19, H); line(HL, 2.5, () => { for (const k of [-10, -3, 5, 11]) { g.moveTo(k * .5, -131); g.quadraticCurveTo(k * 1.3, -118, k * .5, -103); } }); oval(0, -101, 7, 8, H); oval(-2, -102, 2, 5, HL); }
  else {
    oval(0, -114, 19, 19, H); box(-5, -101, 10, 9, 3, '#dfb397');
    g.fillStyle = SK; g.beginPath(); g.moveTo(f - 14, -117); g.bezierCurveTo(f - 14, -104, f - 7, -96, f, -96); g.bezierCurveTo(f + 7, -96, f + 14, -104, f + 14, -117); g.bezierCurveTo(f + 12, -129, f - 12, -129, f - 14, -117); g.fill();
    const blink = t % 4100 < 130;
    for (const e of [-6, 6]) { line('#2a2230', 2, () => { g.moveTo(f + e - 3.6, -112); g.quadraticCurveTo(f + e, -115, f + e + 3.6, -112); }); if (!blink) oval(f + e + (side ? 1 : 0) + (m.x || 0), -110.6 + (m.y || 0), 2, 2.5 * (1 - (m.lid || 0)), '#2a2230'); line('#6b5b4d', 1.5, () => { g.moveTo(f + e - 3.5, -118 - (m.brow || 0)); g.lineTo(f + e + 3.5, -118.5 - (m.brow || 0)); }); }
    if (m.mouth === 'o') oval(f, -101, 2.6, 3.2, '#8f3f3d'); else if (m.mouth === 'smile') line('#b5615c', 2, () => { g.moveTo(f - 4, -102.5); g.quadraticCurveTo(f, -98.5, f + 4.5, -103); });
    else line('#b5615c', 2, () => { g.moveTo(f - 3, -101.5); g.quadraticCurveTo(f, -100, f + 3.5, -102); });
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
// 来做客的朋友：齐下巴黑短发、黑框眼镜、金项链、黑色长袖和喇叭裤，总是伸着手
function friend(x, y, d, t, walk = 0, hug = false, up = false) {   // up：伸出两只手要抱猫；平时手垂着
  const HD = '#30333f', HD2 = '#454a59', J = '#272a35', J2 = '#3b3f4d', SK = '#f3cdb0', H = '#17151c', H2 = '#3d3946';
  const back = d === 'up' && !hug, side = !hug && (d === 'left' || d === 'right'), sx = d === 'left' ? -1 : 1, f = side ? 5 : 0, bob = Math.sin(t / 260) * 2;
  g.save(); g.translate(x, y + 20); g.scale(sx, 1); oval(4, 2, 34, 11, '#5a2b1a44');
  // 米白袜子和喇叭裤
  oval(-13 + walk, 0, 10, 5, '#f1ead9'); oval(13 - walk, 0, 10, 5, '#f1ead9');
  for (const s of [-1, 1]) { const w = walk * -s * .5; poly(J, [s * 1, -46], [s * 16, -46], [s * 14 + w, -22], [s * 23 + w, -3], [s * 4 + w, -3], [s * 5 + w, -22]); line(J2, 1.5, () => { g.moveTo(s * 10, -40); g.lineTo(s * 10 + w, -22); g.lineTo(s * 14 + w, -6); }); }
  if (!up && !hug && !side) for (const s of [-1, 1]) { const w = walk * s * .5; line(HD2, 9, () => { g.moveTo(s * 15, -78); g.quadraticCurveTo(s * 22, -64, s * 20 + w, -49); }); oval(s * 20 + w, -43, 5, 5.5, SK); }
  if (!up && side) { line(HD2, 9, () => { g.moveTo(-9, -78); g.quadraticCurveTo(-14, -64, -11 - walk, -50); }); oval(-11 - walk, -44, 5, 5.5, SK); }   // 另一侧的手，在身后
  if (back && up) for (const s of [-1, 1]) { line(HD2, 9, () => { g.moveTo(s * 14, -78); g.lineTo(s * 31, -80 + bob * s); }); oval(s * 37, -80 + bob * s, 5, 5, SK); }
  // 上衣
  g.fillStyle = HD; g.beginPath(); g.moveTo(-17, -85); g.quadraticCurveTo(0, -90, 17, -85); g.lineTo(14, -62); g.lineTo(16, -45); g.lineTo(-16, -45); g.lineTo(-14, -62); g.closePath(); g.fill();
  box(-16, -49, 32, 5, 2, J2);
  if (!back) {
    box(f * .5 - 5, -92, 10, 9, 3, '#dfb397'); g.fillStyle = SK; g.beginPath(); g.moveTo(f * .5 - 9, -87); g.quadraticCurveTo(f * .5, -76, f * .5 + 9, -87); g.fill();
    line('#e0b34e', 1.5, () => { g.moveTo(f * .5 - 7, -86); g.quadraticCurveTo(f * .5, -76, f * .5 + 7, -86); }); oval(f * .5, -79, 1.8, 2.4, '#e0b34e');
    if (!hug && up) { const k = side ? [[8, 34], [2, 36]] : [[-14, -32], [14, 32]]; k.forEach(([a, b], n) => { const q = -72 + (side ? n * 9 : 0) + bob * (n ? 1 : -1); line(HD2, 9, () => { g.moveTo(a, -78 + (side ? n * 7 : 0)); g.lineTo(b, q); }); oval(b + (b > 0 ? 6 : -6), q, 5.5, 5.5, SK); }); }
  }
  if (!up && !hug && side) { line(HD2, 9, () => { g.moveTo(5, -77); g.quadraticCurveTo(7, -63, 13 + walk, -51); }); oval(14 + walk, -45, 5, 5.5, SK); }
  // 齐下巴短发
  if (back) { oval(0, -108, 23, 21, H); box(-23, -109, 46, 24, 7, H); line(H2, 2.2, () => { for (const k of [-10, 0, 10]) { g.moveTo(k * .5, -125); g.quadraticCurveTo(k * 1.3, -110, k * 1.2, -89); } }); }
  else {
    oval(0, -108, 23, 21, H); box(-23, -109, 13, 27, 5, H); box(10, -109, 13, 27, 5, H);
    g.fillStyle = SK; g.beginPath(); g.moveTo(f - 15, -108); g.bezierCurveTo(f - 15, -94, f - 7, -86, f, -86); g.bezierCurveTo(f + 7, -86, f + 15, -94, f + 15, -108); g.bezierCurveTo(f + 12, -119, f - 12, -119, f - 15, -108); g.fill();
    // 偏分刘海
    g.fillStyle = H; g.beginPath(); g.moveTo(f + 5, -125); g.bezierCurveTo(f - 8, -126, f - 20, -119, f - 19, -98); g.quadraticCurveTo(f - 12, -111, f + 6, -118); g.quadraticCurveTo(f + 14, -112, f + 18, -98); g.bezierCurveTo(f + 21, -116, f + 14, -125, f + 5, -125); g.fill();
    line(H2, 2, () => { g.moveTo(f + 3, -122); g.quadraticCurveTo(f - 12, -118, f - 16, -106); g.moveTo(-19, -104); g.lineTo(-18, -88); });
    // 眼睛和黑框眼镜
    for (const e of [-7, 7]) {
      if (hug) line('#2a2230', 2.2, () => g.arc(f + e, -100, 3.6, 3.4, 6)); else { oval(f + e + (side ? 1 : 0), -101, 2.6, 3.2, '#2a2230'); oval(f + e - .5, -102.2, 1, 1, '#fff'); }
      g.strokeStyle = '#17151c'; g.lineWidth = 2.6; g.beginPath(); g.roundRect(f + e - 6.2, -106.5, 12.4, 11, 3.5); g.stroke();
    }
    line('#17151c', 2.2, () => { g.moveTo(f - 1, -102); g.lineTo(f + 1, -102); });
    oval(f - 10, -92.5, 2.8, 1.7, '#f39a94'); oval(f + 10, -92.5, 2.8, 1.7, '#f39a94');
    g.fillStyle = '#b4534f'; g.beginPath(); g.arc(f, -92.5, hug ? 3.8 : 3.2, 0, Math.PI); g.fill();
  }
  g.restore();
}
const heart = (x, y, k, c) => { g.fillStyle = c; g.beginPath(); g.moveTo(x, y + k); g.bezierCurveTo(x - k * 1.6, y - k * .1, x - k * .8, y - k * 1.1, x, y - k * .35); g.bezierCurveTo(x + k * .8, y - k * 1.1, x + k * 1.6, y - k * .1, x, y + k); g.fill(); };
// 对话气泡：(x, y) 是头顶，长句自动分两行
// 英文按单词折行，每行不超过 max；中文原样一行
function wrap(s, max) {
  if (LANG !== 'en') return [s];
  const total = g.measureText(s).width, goal = Math.max(total / Math.ceil(total / max) * 1.25, 60), rows = [''];
  for (const w of s.split(' ')) { const k = rows.length - 1, q = rows[k] ? rows[k] + ' ' + w : w; if (rows[k] && g.measureText(q).width > Math.min(max, goal)) rows.push(w); else rows[k] = q; }
  return rows;
}
function bubble(text, x, y, W) {
  g.font = '30px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center';
  const cut = text.length > 9 ? (text.search(/[，！？。]/) + 1 || 0) : 0, c = cut > 2 && cut < text.length ? cut : text.length > 9 ? Math.ceil(text.length / 2) : text.length;
  const rows = LANG === 'en' ? wrap(tr(text), Math.min(330, W - 60)) : [text.slice(0, c), text.slice(c)].filter(Boolean), w = Math.max(...rows.map(r => g.measureText(r).width)) + 32, h = rows.length * 35 + 16;
  const bx = Math.max(w / 2 + 6, Math.min(W - w / 2 - 6, x + 30)), top = Math.max(6, y - h - 12), tx = Math.max(bx - w / 2 + 18, Math.min(bx + w / 2 - 18, x + 6));
  box(bx - w / 2 + 3, top + 4, w, h, 16, '#5a2b1a33'); poly('#fff', [tx - 9, top + h - 2], [tx + 11, top + h - 2], [x + 2, top + h + 15]); box(bx - w / 2, top, w, h, 16, '#fff');
  g.fillStyle = '#2a2230'; rows.forEach((r, i) => g.fillText(r, bx, top + 35 + i * 35));
}
// 抬起来推东西的右前腿：和站着的腿一样长，绕着肩膀转，不会伸长。r 从 0（踩地）到 1（往右平推）
function paw(x, y, r) {
  const X = x + 5.5, Y = y - 7, a = lerp(1.57, .28, r), L = 24, hx = X + Math.cos(a) * L, hy = Y + Math.sin(a) * L;
  line('#393442', 9, () => { g.moveTo(X, Y); g.quadraticCurveTo(X + Math.cos(a - .3) * L * .5, Y + Math.sin(a - .3) * L * .5, hx, hy); }); oval(hx + r, hy + 1 - r, 7 - r, 4.5 + r * 1.5, '#393442');
}
function cat(x, y, d, t, sq, happy, m = {}) {           // 纯黑德文卷毛猫：大蝙蝠耳、尖脸、细脖子、长腿、卷毛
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
    box(-10, -24, 9, 27, 4, K2); if (!m.reach) box(1, -24, 9, 27, 4, K2);   // reach：这只爪伸出去了，由过场自己画
    oval(-6, 2, 7, 4.5, K2); if (!m.reach) oval(6, 2, 7, 4.5, K2);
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
    const blink = happy || (t % 3400 < 130 && !m.wide);
    for (const e of [-12, 12]) if (blink) line(EYE, 3.5, () => g.arc(f + e, -46, 6, 3.4, 6));
    else { oval(f + e, -47, 9, 9, EYE, e > 0 ? -.35 : .35); oval(f + e + (side ? 3 : 0) + (m.x || 0), -47 + (m.y || 0), 3.6 + (m.wide || 0), 7, '#0c0a10'); oval(f + e - 2.5, -50.5, 2.3, 2.3, '#fff');
      if (m.lid) { g.save(); g.beginPath(); g.ellipse(f + e, -47, 10, 10, 0, 0, 7); g.clip(); g.fillStyle = K; g.fillRect(f + e - 11, -58, 22, 21 * m.lid); g.restore(); } }
    poly('#8a7484', [f - 3.5, -38], [f + 3.5, -38], [f, -34.5]);
    line('#8a7484', 1.8, () => { g.moveTo(f - 5, -31); g.quadraticCurveTo(f - 2, -28.5, f, -33); g.quadraticCurveTo(f + 2, -28.5, f + 5, -31); });
    line('#8a7f94', 1.4, () => { for (const s of [-1, 1]) for (const k of [0, 5]) { g.moveTo(f + s * 10, -34 + k); g.quadraticCurveTo(f + s * 17, -39 + k * 1.6, f + s * 21, -34 + k * 1.4); } });
  } else { curl(K3, [-9, -49], [8, -47], [0, -39]); tail(); }
  g.restore();
}

// 画风：一套画风就是一组同名的画法。这里是老画风，新画风在 draw2.js 里；动画、规则和台词两套共用
const mark = (x, y, near) => { box(x - 42, y - 42, 84, 84, 10, near ? '#ff5fa27c' : '#ff3b2350'); if (near) heart(x, y + 26, 8, '#ff3f8ecc'); };
const trim = (W, H) => { g.fillStyle = '#7b5c45'; g.fillRect(0, H - 12, W, 12); g.fillStyle = '#5a2b1a22'; g.fillRect(0, TOP, W, 9); };
const face = (w, h) => box(0, 0, w, h, 12, '#a9b5b8');
const SKINS = { old: { room, floor, trim, block, piano, obstacle, bed, puddle, card, carton, cup, robot, cuke, tunnel, guitar, torch, chair, arm, owner, friend, paw, cat, shade, mark, face, route: ['#0f7f88', .3] } };
let S = SKINS.old;
const use = (ctx, now = 1000) => { g = ctx; S.use?.(ctx, now); };

// v: {lv, prev, s, ev, mid, dir, t(毫秒), hint, bump, still}
globalThis.Draw = {
  skins: SKINS, art: 'old', style(name) { this.art = SKINS[name] ? name : 'old'; S = SKINS[this.art]; },
  // 字条旁和过关画面用的小头像；withCat 时啵啵在旁边装睡
  portrait(cv, withCat) {
    const r = 2, w = withCat ? 190 : 84, h = withCat ? 120 : 92; cv.width = w * r; cv.height = h * r; use(cv.getContext('2d')); g.setTransform(r, 0, 0, r, 0, 0); const { owner, cat, face } = S;
    if (withCat) { g.scale(.78, .78); owner(76, 126, 'right', 1000); cat(172, 128, 'down', 1000, .06, true); }
    else { face(w, h); g.scale(1.5, 1.5); owner(28, 122, 'down', 1000); }
  },
  // 过场动画借用这些画法：先把画布交进来
  kit(ctx, now) { use(ctx, now); return { box, oval, poly, line, heart, wrap, ease, cl, lerp, ...S }; },
  size: lv => [(lv.w - 2) * U, (lv.h - 2) * U + TOP + 12], U, TOP,
  pos: (lv, p) => [(p % lv.w - .5) * U, (Math.floor(p / lv.w) - .5) * U + TOP],
  frame(ctx, v, now) {
    use(ctx, v.still ? 1000 : now); const { room, floor, trim, block, piano, obstacle, bed, puddle, card, carton, cup, robot, cuke, tunnel, owner, friend, cat, shade, mark } = S;
    const { lv, s, prev, ev } = v, [W, H] = this.size(lv), P = p => this.pos(lv, p);
    const get = t => ev.find(e => e.t === t), tn = get('tunnel'), slow = ev.some(e => e.t === 'startle' || e.t === 'tunnel');
    const a = ease(cl(v.t / (tn ? 560 : slow ? 280 : 130))), b = ease(cl((v.t - 70) / 150)), fall = cl(v.t / 300), done = fall >= 1;
    const sm = get('smash'), so = get('soak');
    const st = get('startle');
    const mv = get('push') || get('slide');
    g.save(); g.clearRect(0, 0, W, H);
    if (sm && done && v.t < 480 && !v.still) g.translate(Math.sin(v.t) * 4, Math.cos(v.t * 1.3) * 3);
    room(W, H);
    floor(lv);
    trim(W, H);
    bed(...P(lv.goal));
    s.card.forEach(p => { if (!(so && so.p === p && a < 1) && !(sm && sm.box && sm.p === p && !done)) card(...P(p)); });
    const wet = p => { const [x, y] = P(p), h = lv.base[p] * L; puddle(x, y - h, sm && sm.p === p && !prev.wet.includes(p) ? cl((v.t - 280) / 160) : 1); };
    const wets = [...s.wet]; for (const e of ev) if ((e.t === 'clean' && b < 1 && prev.wet.includes(e.p)) || (e.t === 'soak' && a < 1)) wets.push(e.p);
    wets.filter(p => !lv.base[p]).forEach(wet);
    // 机器人的路线：地上一条浅浅的线
    s.bots.forEach((o, i) => {
      const { ahead, back } = Engine.route(lv, s, i); if (!ahead.length) return;
      const [ax, ay] = P(ahead[ahead.length - 1]), [bx, by] = P(back.length ? back[back.length - 1] : o.p);
      g.lineCap = 'round'; g.globalAlpha = S.route[1]; line(S.route[0], 6, () => { g.moveTo(bx, by); g.lineTo(ax, ay); }); g.globalAlpha = 1;
    });
    // 主人的视线范围
    const near = s.caught ? [] : Engine.reach(lv, s).filter(p => !s.wet.includes(p) || s.bots.some(b => b.p === p)), see = [...new Set([...Engine.sight(lv, s), ...near])];
    const red = p => { const [x, y] = P(p); mark(x, y - lv.base[p] * L, near.includes(p)); };
    if (b >= 1) see.filter(p => !lv.base[p]).forEach(red);
    // 立体物按前后顺序画
    const it = [], add = (y, z, f) => it.push([y + z / 1000, f]);
    for (let p = 0; p < lv.w * lv.h; p++) {
      const x = p % lv.w, y = Math.floor(p / lv.w); if (!x || !y || x === lv.w - 1 || y === lv.h - 1) continue;
      const [cx, cy] = P(p), h = lv.base[p];
      if (lv.wall[p]) add(cy, 0, () => obstacle(cx, cy, (x * 3 + y * 2) % 5));
      if (h) {
        const open = {}; for (const d in Engine.DIRS) open[d] = lv.base[Engine.step(lv, p, d)] !== h || lv.piano.includes(Engine.step(lv, p, d)) !== lv.piano.includes(p);
        add(cy, 0, () => { if (lv.piano.includes(p)) piano(cx - U / 2, cy - U / 2, open, s.cat === p ? v.notes || 0 : -1); else block(cx - U / 2, cy - U / 2, h * L, h, open, p); if (wets.includes(p)) wet(p); if (b >= 1 && see.includes(p)) red(p); });
      }
    }
    lv.cuke.forEach(p => { const [x, y] = P(p); add(y, 1, () => cuke(x, y)); });
    lv.tun.forEach(p => { const [x, y] = P(p); add(y, 1, () => tunnel(x, y)); });
    const from = (p, k = a) => { const [x, y] = P(p); if (!mv || mv.p !== p) return [x, y]; const [u, w] = P(mv.from); return [lerp(u, x, k), lerp(w, y, k)]; };
    const hb = (st, p) => lv.base[p] || (st.boxes.includes(p) || st.bots.some(o => o.p === p) ? 1 : 0);
    s.boxes.forEach(p => { const [x, y] = mv && mv.t === 'push' ? from(p) : P(p); add(y, 1, () => carton(x, y)); });
    if (so && a < 1) { const [x, y] = P(so.p), [u, w] = P(so.from); add(lerp(w, y, a), 1, () => carton(lerp(u, x, a), lerp(w, y, a))); }
    if (sm && sm.box && !done) { const [x, y] = P(sm.p); add(y, 1, () => carton(x, y)); }
    s.cups.forEach(p => { const [x, y] = from(p), h = hb(s, p) * L; add(y, 3, () => cup(x, y - h)); });
    if (sm && sm.hit && !done) { const [x, y] = P(sm.p); add(y, 3, () => cup(x, y - hb(prev, sm.p) * L)); }   // 被砸的那只，等上面的掉下来
    if (sm && !done) {
      const [x, y] = P(sm.p), [u, w] = P(sm.from), h0 = hb(prev, sm.from) * L, h1 = sm.box || sm.bot ? L : lv.base[sm.p] * L, k = fall;
      add(Math.max(y, w), 6, () => cup(lerp(u, x, Math.min(1, k * 1.3)), lerp(w, y, Math.min(1, k * 1.3)) - lerp(h0, h1, k * k) - Math.sin(k * 3.14) * 10, k * 2.4));
    }
    s.own.forEach((o, i) => {
      const [x, y] = P(o.p), [u, w] = P(prev.own[i].p), X = lerp(u, x, b), Y = lerp(w, y, b);
      add(Math.max(Y, b < 1 ? Math.max(w, y) : 0), 2, () => (o.pal ? friend : owner)(X, Y - (b < 1 ? Math.abs(Math.sin(b * 3.14)) * 4 : 0), o.d, v.still ? 1000 : now, b < 1 ? Math.sin(b * 6.28) * 3 : 0, o.pal ? s.caught && v.t > 560 : {}, o.pal && Math.abs(s.cat % lv.w - o.p % lv.w) + Math.abs(Math.floor(s.cat / lv.w) - Math.floor(o.p / lv.w)) < 3));   // 猫到了跟前才伸手
      const lost = !o.pal && o.at < 0;
      if (lost && b >= 1) add(Y, 3, () => {      // 跟丢了：头顶一个问号
        if (S.lost) return S.lost(X - 34, Y - 94);
        const j = v.still ? 0 : Math.sin(now / 260) * 3; oval(X - 34, Y - 94 + j, 17, 17, '#2a2230'); oval(X - 34, Y - 94 + j, 14, 14, '#ffca3a');
        g.fillStyle = '#2a2230'; g.font = 'bold 24px "PingFang SC",sans-serif'; g.textAlign = 'center'; g.fillText('?', X - 34, Y - 85.5 + j);
      });
      if (!o.pal && o.at >= 0 && o.at !== s.cat && b >= 1) {   // 最后看见啵啵的地方
        const [ax, ay] = P(o.at), ah = hb(s, o.at) * L; add(ay, 2, () => { g.globalAlpha = .75; g.setLineDash([9, 7]); g.strokeStyle = '#2a2230'; g.lineWidth = 3.5; g.beginPath(); g.ellipse(ax, ay - ah + 8, 27, 20, 0, 0, 7); g.stroke(); g.setLineDash([]); g.fillStyle = '#2a2230'; g.font = 'bold 28px "PingFang SC",sans-serif'; g.textAlign = 'center'; g.fillText('?', ax, ay - ah + 18); g.globalAlpha = 1; });
      }
      if (o.go && !lost && b >= 1 && !s.caught) add(Y, 3, () => {          // 脚印：下一步会动
        oval(X - 36, Y - 92, 17, 17, '#fff'); oval(X - 36, Y - 92, 14, 14, '#e5432f');
        for (const [i, j] of [[-5, 3], [5, -3]]) { oval(X - 36 + i, Y - 94 + j, 3.2, 4.6, '#fff'); oval(X - 36 + i, Y - 87 + j, 2.4, 2.2, '#fff'); }
      });
      const text = !o.pal && v.bump?.no === 'seen' && now - v.bump.at < 1100 ? '嗯？' : v.who === i ? v.talk : '';
      if (text) add(9999, 1, () => bubble(text, X, Y - 122, W));
    });
    s.bots.forEach((o, i) => { const [x, y] = P(o.p), [u, w] = P(prev.bots[i].p), X = lerp(u, x, b), Y = lerp(w, y, b); add(Y, 1, () => robot(X, Y, o.d, now)); });
    {
      const [x0, y0] = P(prev.cat), [x1, y1] = P(v.mid), [x2, y2] = P(s.cat);
      const h0 = hb(prev, prev.cat) * L, h1 = (s.ride >= 0 ? 1 : hb(s, s.cat)) * L;
      let x = lerp(x0, x1, a) + (x2 - x1) * b, y = lerp(y0, y1, a) + (y2 - y1) * b, z = lerp(h0, h1, a), sq = 0, size = 1;
      if (tn) {                                // 钻隧道：先缩进洞口，停一下，再从另一头冒出来
        const [ix, iy] = P(tn.from); const q = cl(a / .35), w = cl((a - .65) / .35);
        if (a < .5) { x = lerp(x0, ix, cl(q * 1.6)); y = lerp(y0, iy, cl(q * 1.6)); z = lerp(h0, 0, cl(q * 1.6)); size = 1 - cl(q * 1.6 - .6); } else { x = x2; y = y2; z = 0; size = w; }
      }
      else if (st) { z += Math.sin(a * 3.14) * 80; if (a < 1) sq = -.14; }
      else if (h0 !== h1) z += Math.sin(a * 3.14) * 26; else if (a < 1) z += Math.sin(a * 3.14) * 6;
      if (a >= 1 && v.t < 260 && h0 !== h1) sq = .1;
      const order = Math.max(y, a < 1 ? Math.max(y0, y1) : 0); // 先定前后顺序，撞墙晃动不能影响它
      if (v.bump) { const k = Math.sin(cl((now - v.bump.at) / 180) * Math.PI) * 12, [i, j] = Engine.DIRS[v.bump.d] || [0, 0]; x += i * k; y += j * k; }
      const nx = Engine.step(lv, s.cat, v.dir), tap = a >= 1 && b >= 1 && !v.happy && s.cups.includes(nx) && hb(s, nx) === Math.round(h1 / L);   // 旁边就有够得着的杯子：新画风里会伸出一只爪
      const ct = s.own.find(o => o.pal);
      if (s.caught && v.t > 260) {                // 被抱在怀里，挣扎也没用
        const [hx, hy] = P(ct.p), k = ease(cl((v.t - 260) / 380)), w = v.bump && now - v.bump.at < 400 ? Math.sin(now / 25) * 4 : 0;
        const ax = lerp(x, hx, k), ay = lerp(y - z, hy - 30, k) - Math.sin(k * Math.PI) * 16;
        add(9000, 0, () => {
          g.save(); g.translate(ax + w, ay); g.scale(1 - k * .18, 1 - k * .18); cat(0, 0, 'down', v.still ? 1000 : now, 0, false); g.restore();
          if (k >= 1) { if (S.hold) S.hold(hx, hy); else { line('#5a6072', 10, () => { g.moveTo(hx - 24, hy - 48); g.quadraticCurveTo(hx - 24, hy - 18, hx - 4, hy - 22); g.moveTo(hx + 24, hy - 48); g.quadraticCurveTo(hx + 24, hy - 16, hx + 4, hy - 20); }); oval(hx - 4, hy - 22, 6, 5.5, '#f3cdb0'); oval(hx + 6, hy - 20, 6, 5.5, '#f3cdb0'); } for (let i = 0; i < 3; i++) { const q = v.still ? .4 : (now / 1500 + i / 3) % 1; g.globalAlpha = 1 - q; heart(hx + (i - 1) * 34, hy - 100 - q * 34, 9 + i % 2 * 3, '#ff3f8e'); g.globalAlpha = 1; } }
        });
      } else add(order, 5, () => { if (size <= 0) return; if (s.ride < 0) shade(x, y - z + 16, 24 * size); g.save(); g.translate(x, y - z + 6 * (1 - size)); g.scale(size, size); cat(0, 0, v.dir, v.still ? 1000 : now, sq, v.happy, { tap }); g.restore(); });
      if (st && v.t < 700) add(9999, 0, () => { g.font = '54px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.fillStyle = '#e5432f'; const ty = Math.max(50, y - z - 74); g.strokeText('！', x + 14, ty); g.fillText('！', x + 14, ty); });
    }
    it.sort((p, q) => p[0] - q[0]).forEach(i => i[1]());
    S.light?.(W, H);
    if (sm && done && v.t < 1100 && !v.still) {
      const [x, y0] = P(sm.p), y = y0 - lv.base[sm.p] * L, k = (v.t - 300) / 800;
      for (let i = 0; i < (sm.hit ? 22 : 12); i++) { const an = i * .53 + sm.p, r = 40 + i * 13 % 50; g.globalAlpha = 1 - k; g.save(); g.translate(x + Math.cos(an) * r * k * 1.6, y - Math.abs(Math.sin(an)) * r * 2 * k + 130 * k * k); g.rotate(i + k * 9); poly(i % 3 ? '#fff' : i % 2 ? '#e5432f' : '#8b5830', [-6, 4], [6, 3], [0, -7]); g.restore(); }
      g.globalAlpha = 1 - k ** 3; g.font = '46px "ZCOOL KuaiLe","PingFang SC",sans-serif'; g.textAlign = 'center'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.fillStyle = '#e5432f';
      const w = tr(sm.hit ? '哐当哐当！' : '哐当！'), m = LANG === 'en' ? g.measureText(w).width / 2 + 8 : sm.hit ? 125 : 75, tx = Math.max(m, Math.min(W - m, x)), ty = Math.max(60, y - 50 - k * 24); g.strokeText(w, tx, ty); g.fillText(w, tx, ty); g.globalAlpha = 1;
    }
    if (get('note') && v.t < 1500 && !v.still) {      // 琴键上飘出的音符
      const [x, y] = P(s.cat);
      const i = (v.notes || 0) % 3, k = v.t / 1100;
      if (k > 0 && k < 1) {
        const nx = x + (i - 1) * 24 + Math.sin(k * 6 + i) * 9, ny = y - 74 - k * 62, c = ['#e5432f', '#8d49b8', '#2a2230'][i];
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
