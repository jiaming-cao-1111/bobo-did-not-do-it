// 新画风：光影更细的一套画法，名字和用法跟 draw.js 里的老画法一一对应。设定里可以切换。
{
const U = Draw.U, TOP = Draw.TOP, L = 30, T7 = Math.PI * 2;
let g, now = 1000;
const lerp = (a, b, t) => a + (b - a) * t;
const rnd = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const stops = (q, s) => { s.forEach((c, i) => Array.isArray(c) ? q.addColorStop(c[0], c[1]) : q.addColorStop(i / (s.length - 1), c)); return q; };
const lg = (x0, y0, x1, y1, ...s) => stops(g.createLinearGradient(x0, y0, x1, y1), s);
const rg = (x, y, r0, r1, ...s) => stops(g.createRadialGradient(x, y, r0, x, y, r1), s);
const rr = (x, y, w, h, r) => { const p = new Path2D(); p.roundRect(x, y, w, h, r); return p; };
const el = (x, y, a, b, r = 0) => { const p = new Path2D(); p.ellipse(x, y, Math.max(0, a), Math.max(0, b), r, 0, T7); return p; };
const P = s => new Path2D(s);
const fill = (p, f) => { g.fillStyle = f; g.fill(p); };
const st = (p, c, w) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.stroke(p); };
const clip = (p, f) => { g.save(); g.clip(p); f(); g.restore(); };
const at = (x, y, f, sx = 1, sy = sx, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(sx, sy); f(); g.restore(); };
const al = (a, f) => { const o = g.globalAlpha; g.globalAlpha = o * a; f(); g.globalAlpha = o; };
const mode = (m, f) => { g.save(); g.globalCompositeOperation = m; f(); g.restore(); };
const scale = () => { const m = g.getTransform(); return Math.hypot(m.a, m.b); };
// 柔边：把形状画到画布外面，只留下它的影子（不用 filter，Safari 也支持）
const FAR = 20000;
const soft = (p, c, b) => { g.save(); const m = g.getTransform(); g.shadowColor = c; g.shadowBlur = b * Math.hypot(m.a, m.b); g.shadowOffsetX = FAR; g.setTransform(1, 0, 0, 1, -FAR, 0); g.transform(m.a, m.b, m.c, m.d, m.e, m.f); g.fillStyle = '#000'; g.fill(p); g.restore(); };
// 脚下的影子：每帧都画，所以用便宜的渐变
const under = (x, y, a, b, c = '74,28,28', k = .5) => at(x, y, () => { g.fillStyle = rg(0, 0, 0, 1, [0, `rgba(${c},${k})`], [.55, `rgba(${c},${k * .8})`], [1, `rgba(${c},0)`]); g.fillRect(-1, -1, 2, 2); }, a, b);
// 不会动的东西只画一次，存成小图反复贴
let cache = new Map();
function sprite(key, x, y, x0, y0, x1, y1, f) {
  const q = Math.min(5, Math.max(1, Math.ceil(scale() * 2) / 2)), id = key + '@' + q; let c = cache.get(id);
  if (!c) {
    if (cache.size > 220) cache = new Map();
    c = document.createElement('canvas'); c.width = Math.ceil((x1 - x0) * q); c.height = Math.ceil((y1 - y0) * q);
    const o = g; g = c.getContext('2d'); g.setTransform(q, 0, 0, q, -x0 * q, -y0 * q); f(); g = o; cache.set(id, c);
  }
  g.drawImage(c, x + x0, y + y0, c.width / q, c.height / q);
}
// 整张背景只留最近几张
const backs = new Map();
function backdrop(key, w, h, f) {
  const m = g.getTransform(), id = [key, w, h, m.a.toFixed(4), m.e.toFixed(1), m.f.toFixed(1)].join(); let c = backs.get(id);
  if (!c) {
    if (backs.size > 3) backs.delete(backs.keys().next().value);
    c = document.createElement('canvas'); c.width = w; c.height = h; const o = g; g = c.getContext('2d'); g.setTransform(m); f(); g = o; backs.set(id, c);
  }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(c, 0, 0); g.restore();
}

/* ---------- 房间 ---------- */
function plant(x,y,k,s){at(x,y,()=>{
  for(let i=0;i<9;i++){const a=-2.7+i*.28,l=22+rnd(i+s)*12,X=Math.cos(a)*l,Y=-13+Math.sin(a)*l;const p=P(`M0 -12Q${X*.35-4} ${Y*.7} ${X} ${Y}Q${X*.6+5} ${Y*.55} 0 -12`);fill(p,lg(0,-10,X,Y,'#3f6b4c',i%2?'#8fb86a':'#6d9d5d'));st(P(`M0 -12Q${X*.45} ${Y*.6} ${X} ${Y}`),'#d6e6a055',.7)}
  fill(P('M-11 -15H11L8 0H-8Z'),lg(-11,0,11,0,'#e58a62','#b9553d'));fill(rr(-12.5,-17,25,5,2),lg(-12,0,12,0,'#f4a37a','#c9654a'));},k)}
function wdesk(){
  soft(rr(10,100,92,24,3),'#4a203088',7);
  g.fillStyle='#4a3038';g.fillRect(12,100,5,24);g.fillRect(91,100,5,24);fill(rr(62,101,30,17,2),lg(62,0,92,0,'#7a4c42','#57343a'));fill(rr(72,107,10,2.4,1.2),'#e6b45e');
  fill(rr(2,94,102,7,2.5),lg(0,94,0,101,'#a86d50','#6d4039'));
  // 显示器
  fill(rr(41,78,8,14,1),'#3a3040');fill(rr(34,91,22,3.5,1.6),'#3a3040');fill(rr(22,46,46,34,3.5),lg(0,46,0,80,'#4a3f50','#2a2230'));
  const sc=rr(25,49,40,28,1.5);clip(sc,()=>{g.fillStyle=lg(25,49,65,77,'#39527e','#23304f');g.fillRect(25,49,40,28);const c=['#8fd1c1','#ffd27a','#f58b7a','#b9c8f2'];for(let i=0;i<7;i++){let X=28+(i%3)*2;for(let j=0;j<3;j++){const w=4+rnd(i*5+j)*8;fill(rr(X,52+i*3.5,w,1.7,.8),c[(i+j)%4]);X+=w+2}}});
  // 笔记本
  fill(rr(60,72,36,22,2.5),'#cfc6cc');fill(rr(62,74,32,17.5,1.2),lg(62,74,94,92,'#ffb78a','#a45f94'));clip(rr(62,74,32,17.5,1.2),()=>{fill(el(84,80,4,4),'#fff0c2');fill(P('M60 93L71 82L78 88L86 81L98 93Z'),'#5b3a68')});fill(rr(57,92,42,3,1.5),lg(0,92,0,95,'#f3ecef','#a99ca6'));
  // 台灯
  st(P('M12 94L7 60L30 34'),'#3a2f3d',3);fill(el(7,60,2.6,2.6),'#6b5a68');fill(rr(5,91.5,15,3.5,1.7),'#3a2f3d');at(33,33,()=>{fill(P('M-7 -4Q0 -9 6 -4L13 10H-10Z'),lg(-8,0,12,0,'#f0785c','#b03d3a'));fill(el(1.5,10,11.5,3),'#fff3c0')},1,1,.12);
}

const wallpaper = (x, y, w, h) => { g.fillStyle = lg(0, y, 0, y + h, '#e9cfae', '#d9b697', '#b98f80'); g.fillRect(x, y, w, h); for (let i = 0; i * 20 < w; i++) al(.1, () => { g.fillStyle = i % 2 ? '#fff2d8' : '#a87360'; g.fillRect(x + i * 20, y, 10, h); }); };
// 窗外：傍晚的城市。(x, y) 是玻璃左上角，k 是放大倍数
function skyline(x, y, w, h) {
  const k = h / 78, W = w / k; clip(rr(x, y, w, h, 2), () => at(x, y, () => {
    g.fillStyle = lg(0, 0, 0, 78, '#86b9cf', '#f6cf9e', '#ffb27a'); g.fillRect(0, 0, W, 80);
    fill(el(W * .17, 33, 60, 60), rg(W * .17, 33, 2, 60, '#fffbe6', '#ffeeb4cc', '#ffd58a00')); fill(el(W * .17, 33, 11, 11), '#fffdf0');
    [[.34, 15, 1], [.7, 25, .8], [.88, 10, .6]].forEach(([a, b, q]) => at(W * a, b, () => al(.75, () => { fill(el(0, 0, 22, 5), '#fff'); fill(el(-7, -4, 10, 6), '#fff'); fill(el(7, -5, 8, 6), '#fff'); }), q));
    for (let i = 0; i * 17 < W; i++) { const b = 18 + rnd(i) * 26; g.fillStyle = '#d99a86'; g.fillRect(i * 17 - 4, 79 - b, 15, b); }
    for (let i = 0; i * 26 < W + 20; i++) { const X = i * 26 - 8, b = 10 + rnd(i + 40) * 20; g.fillStyle = '#9c6a78'; g.fillRect(X, 79 - b, 22, b); for (let a = 0; a < 3; a++) for (let c = 0; c < 3; c++) if (rnd(i * 9 + a * 3 + c) > .5) { g.fillStyle = '#ffd98c'; g.fillRect(X + 4 + a * 6, 83 - b + c * 6, 3, 3); } }
    for (let i = 0; i * 12 < W + 12; i++) fill(el(i * 12 - 4, 80, 9, 7 + rnd(i + 80) * 7), i % 2 ? '#5d7a5c' : '#6d8b62');
  }, k));
}
const glint = (x, w, y, h) => clip(rr(x, y, w, h, 2), () => al(.3, () => fill(P(`M${x + w * .55} ${y}H${x + w * .75}L${x + w * .35} ${y + h}H${x + w * .15}Z`), '#fff')));
function room(W) {
  sprite('room' + W, 0, 0, 0, 0, W, TOP, () => {
    wallpaper(0, 0, W, TOP);
    const x = 74, w = W - 170, m = x + w * .42;
    soft(rr(x - 6, 6, w + 12, 88, 3), '#5a2b3a88', 7); fill(rr(x - 7, 2, w + 14, 90, 4), lg(0, 0, 0, 90, '#fffaf0', '#e8d5c2'));
    skyline(x, 7, w, 78); glint(x, m - x - 3, 7, 78); glint(m + 3, x + w - m - 3, 7, 78); g.fillStyle = '#f3e4d2'; g.fillRect(m - 3, 7, 6, 78);
    fill(rr(x - 3, 4, w + 6, 15, 3), lg(0, 4, 0, 20, '#fff6e2', '#ecd3b0')); for (let i = 0; i < 3; i++) st(P(`M${x} ${8 + i * 4}H${x + w}`), '#cfae8a66', .8); st(P(`M${x + w - 60} 19v14`), '#cdb08c', 1); fill(el(x + w - 60, 35, 2.4, 2.8), '#b98b5e');
    soft(rr(x - 10, 90, w + 20, 8, 2), '#5a2b3a99', 5); fill(rr(x - 14, 85, w + 28, 9, 3), lg(0, 85, 0, 94, '#fffdf6', '#e2cbb6'));
    plant(W - 160, 86, .62, 1); plant(W - 142, 86, .45, 5);
    at(m - 32, 0, () => { fill(rr(-6, 80, 12, 6, 2), '#d8c8bd'); fill(el(0, 75, 7.5, 7.5), rg(-3, 72, 1, 9, '#fff', '#e2d6d0')); fill(el(2, 75, 3.8, 3.8), '#2a2230'); fill(el(.8, 73.6, 1.2, 1.2), '#fff'); });
    at(W / 2 - 240, 0, () => { soft(rr(190, 102, 110, 24, 4), '#5a2b3a77', 5); fill(rr(188, 99, 112, 26, 5), lg(0, 99, 0, 125, '#fffaf0', '#dcc7b4')); fill(rr(194, 102, 70, 7, 3), lg(0, 102, 0, 109, '#4d4350', '#6d6170')); fill(el(290, 105.5, 1.6, 1.6), '#6fd08c'); for (let i = 0; i < 3; i++) st(P(`M194 ${113 + i * 3.6}H294`), '#b69f8f', 1); });
    wdesk();
    const l = W - 112; g.fillStyle = '#4a3a42'; g.fillRect(l - 1.4, 34, 2.8, 88); st(P(`M${l - .6} 36V120`), '#a78c86', .7); fill(el(l, 120, 13, 3.4), '#4a3a42'); fill(el(l, 119, 10, 2), '#7a6468');
    fill(P(`M${l - 13} 14H${l + 13}L${l + 21} 38H${l - 21}Z`), lg(l - 20, 0, l + 20, 0, '#fff1c9', '#ffdc9a', '#eeb06e')); fill(el(l, 38, 21, 3.2), '#fff8dc'); st(P(`M${l - 20} 36H${l + 20}`), '#d9935a', 1);
    at(W - 480, 0, () => { soft(P('M430 12L474 8L456 126L400 124Z'), '#4a203099', 7); fill(P('M426 8L466 3L448 126L402 122Z'), lg(402, 0, 466, 0, '#5a3b3a', '#33222c'));
      clip(P('M430 12L461 8L443.500 121L407 118Z'), () => { g.fillStyle = lg(405, 0, 465, 120, '#f8dcb8', '#c9a4a0', '#8d7a90'); g.fillRect(400, 0, 70, 130); al(.55, () => { fill(P('M425 45L460 25L456 50L420 72Z'), '#fff6e4'); fill(P('M419 80L454 58L453 64L418 86Z'), '#fff6e4'); }); }); });
    g.fillStyle = lg(0, TOP - 9, 0, TOP, '#fff7ea', '#d8bda6'); g.fillRect(0, TOP - 9, W, 9); g.fillStyle = '#7c4a3c'; g.fillRect(0, TOP - 1, W, 1.4);
  });
}
const TONE = ['#cf9468', '#c98c62', '#d69d70', '#c4865d', '#d2976b'];
function planks(X0, Y0, w0, rows, h) {
  for (let r = 0; r < rows; r++) { const y = Y0 + r * h; let x = X0 - rnd(r + 3) * 90, i = 0; while (x < X0 + w0) { const w = 95 + rnd(r * 7 + i) * 70, c = TONE[Math.floor(rnd(r * 13 + i * 5) * 5)];
    clip(rr(x, y, w, h, 0), () => { g.fillStyle = c; g.fillRect(x, y, w, h);
      for (let k = 0; k < 6; k++) { const yy = y + 3 + k * 5 + rnd(r + i + k) * 2, d = (rnd(k * 3 + i + r * 2) - .5) * 6; al(.18, () => st(P(`M${x} ${yy}C${x + w * .3} ${yy + d} ${x + w * .6} ${yy - d} ${x + w} ${yy + d * .4}`), '#8a4c32', .8)); }
      if (rnd(r * 3 + i * 11) > .8) al(.3, () => { st(el(x + w * .5, y + h / 2, 6, 2.6), '#8a4c32', .9); fill(el(x + w * .5, y + h / 2, 3, 1.2), '#7a3f2a'); }); });
    st(P(`M${x} ${y + 1}H${x + w}`), '#f3c4966e', 1); st(P(`M${x} ${y + h - .4}H${x + w}M${x + w} ${y}V${y + h}`), '#8a4c32aa', 1); x += w; i++; } }
}
function floor(lv) {
  const c = lv.w - 2, r = lv.h - 2, W = c * U, H = r * U;
  sprite(`floor${c},${r}`, 0, TOP, 0, 0, W, H, () => {
    planks(0, 0, W, r * 3, 32);
    for (let y = 0; y < r; y++) for (let x = 0; x < c; x++) if ((x + y) % 2 === 0) al(.085, () => { g.fillStyle = '#4a1c1c'; g.fillRect(x * U, y * U, U, U); });   // 很淡的棋盘格，一眼能数清格子
    const w = (c - 2) * U, h = (r - 2) * U;
    if (w > 0 && h > 0) {
      soft(rr(U + 2, U + 5, w, h, 8), '#5a221a99', 7);
      for (let i = 0; i < h / 4; i++) { const y = U + 2 + i * 4; st(P(`M${U + 2} ${y}l-7 ${rnd(i) * 3 - 1}M${U + w - 2} ${y}l7 ${rnd(i + 9) * 3 - 1}`), '#f0dcbc', 1.5); }
      const rug = rr(U, U, w, h, 7); fill(rug, lg(U, U, U + w, U + h, '#fbeed6', '#eed6b6')); clip(rug, () => {
        for (let y = 1; y < r - 1; y++) for (let x = 1; x < c - 1; x++) if ((x + y) % 2) al(.4, () => { g.fillStyle = '#e2bf98'; g.fillRect(x * U, y * U, U, U); });
        for (let j = 0; j < h / 4; j++) for (let i = 0; i < w / 6; i++) { g.globalAlpha = .28; g.fillStyle = (i + j) % 2 ? '#fffaf0' : '#cda27c'; g.fillRect(U + i * 6 + (j % 2) * 3, U + j * 4, 3.4, 1.2); } g.globalAlpha = 1; });
      st(rr(U + 7, U + 7, w - 14, h - 14, 4), '#c96a4f', 3); st(rr(U + 12, U + 12, w - 24, h - 24, 3), '#5e8b83', 1.4);
      for (let i = 0; i < (w - 30) / 12; i++) fill(el(U + 17 + i * 12, U + 7, 1.3, 1.3), '#ffe9c4');
    }
    // 窗外斜照进来的光
    const m = 74 + (W - 170) * .42; mode('soft-light', () => { for (const [a, b] of [[20, m - 78], [m - 64, W - 180]]) soft(P(`M${a} -20H${b}L${b + 160} 330H${a + 160}Z`), '#ffe2a6dd', 4); });
    g.fillStyle = lg(0, 0, 0, 22, '#5a221a77', '#5a221a00'); g.fillRect(0, 0, W, 22);
  });
}
function trim(W, H) {
  mode('screen', () => { for (let i = 0; i < 30; i++) { const X = W * .15 + rnd(i) * W * .65 + Math.sin(now / 2600 + i) * 9, q = H - 60, Y = 50 + (rnd(i + 50) * q + now / 110 * (.4 + rnd(i))) % q, k = .6 + rnd(i + 3) * 1.1; g.globalAlpha = .25 + .45 * rnd(i + 7); g.fillStyle = '#ffe9b0'; g.fillRect(X, Y, k * 1.6, k * 1.6); } });   // 阳光里的灰尘
  g.fillStyle = lg(0, H - 12, 0, H, '#8c5442', '#5e342f'); g.fillRect(0, H - 12, W, 12); g.fillStyle = '#d79a72'; g.fillRect(0, H - 12, W, 1.2);
}
function light(W, H) {                         // 最后盖一层：落地灯的暖光和四角的暗
  mode('screen', () => fill(el(W - 112, 34, 125, 110), rg(W - 112, 34, 4, 125, '#ffcf7a88', '#ff9a4a2b', '#ff9a4a00')));
  mode('multiply', () => { const r = Math.hypot(W, H) / 2; g.fillStyle = rg(W / 2, H / 2, r * .72, r * 1.18, '#ffffff', '#dcaeb0'); g.fillRect(0, 0, W, H); });
}

/* ---------- 家具 ---------- */
function bed(x, y) { sprite('bed', x, y, -62, -52, 66, 62, () => {
  soft(el(5,34,48,13),'#4a1c1ccc',7);
  for(const k of [-36,28])fill(P(`M${k} 30h9l-2 13h-5z`),'#6b3a2c');
  fill(rr(-41,-43,82,62,15),lg(0,-43,0,18,'#7c93a0','#4c6070'));st(P('M-30 -41.500Q0 -44 30 -41.500'),'#c5d6d6',1.6);
  for(const k of [-35,1.5]){const c=rr(k,-35,33.5,36,10);fill(c,lg(k,-35,k+20,0,'#9db3bb','#6b828f'));st(P(`M${k+7} -32.500Q${k+17} -35 ${k+26} -32.500`),'#dbe7e2',1.8);al(.5,()=>st(P(`M${k+10} -12q6 5 14 1`),'#4c6070',1.3))}
  // 橘色抱枕
  at(-19,-15,()=>{const c=P('M-13 -12Q0 -8 13 -12Q9 0 13 12Q0 8 -13 12Q-9 0 -13 -12Z');soft(c,'#2c2c4488',3);fill(c,lg(-10,-10,10,12,'#ffc070','#e27a45'));al(.7,()=>st(P('M-8 -4Q0 -1 8 -4M-8 3Q0 6 8 3'),'#fff0cf',1.6))},1,1,-.2);
  fill(rr(-36,14,72,21,6),lg(0,14,0,35,'#5a6f7e','#3d4c5c'));
  for(const k of [-34,.5]){fill(rr(k,-6,33.5,27,8),lg(0,-6,0,21,'#b9cdd0','#7e97a2'));st(P(`M${k+7} -3.600H${k+26}`),'#eef6ee',1.8);al(.6,()=>st(P(`M${k+4} 16.500H${k+29}`),'#546a79',1))}
  for(const k of [-48,31]){const c=rr(k,-22,17,58,8.5);soft(c,'#2c2c4466',3);fill(c,lg(k,0,k+17,0,'#9cb2ba','#617886'));fill(el(k+8.5,-14,6.3,6),lg(0,-20,0,-8,'#d3e2df','#90a7b0'));st(P(`M${k+3} -8V28`),'#c5d6d655',1.2)}
  soft(el(0,11,15,11),'#ff6a8a66',5);fill(el(0,13.500,7.4,5.6),'#ff6f91');for(const [a,b] of [[-9.500,6],[-3.500,2],[3.500,2],[9.500,6]])fill(el(a,b,2.9,3.7),'#ff6f91');fill(el(-2,11.500,2.4,1.2),'#ffc0cd');
}); }
function wood(p,x,y,w,h,a,b,l){fill(p,lg(x,y,x+w*.6,y+h,a,b));clip(p,()=>{for(let i=0;i<13;i++){const yy=y+i*h/12+rnd(i+x)*4,d=(rnd(i*3+x)-.5)*9;al(.22,()=>st(P(`M${x} ${yy}C${x+w*.3} ${yy+d} ${x+w*.7} ${yy-d} ${x+w} ${yy+d*.5}`),l,1))}})}

function block(x, y, h, k, open, seed) {       // k：1 矮柜，2 高柜。同样高的连在一起，只有外沿才有圆角
  const { up, down, left, right } = open, n = seed % 7;
  sprite(['b', k, +!!up, +!!down, +!!left, +!!right, n].join(), x, y, 0, -h - 4, U + 26, U + 26, () => {
    if (down || right) clip(rr(0, -h, U + 26, U + h + 26, 0), () => soft(rr(left ? 6 : 0, 30, U + (right ? 4 : 0) - (left ? 6 : 0), U - (down ? 22 : 30), 6), '#4a1c1ccc', 8));
    const t = -h, c = k === 1 ? ['#8c4a35', '#6a3229'] : ['#47756f', '#2f5355'], lx = left ? 1.5 : 0, rx = right ? 1.5 : 0;
    if (down) {
      if (k === 1) { if (left) fill(P(`M8 ${U - 3}h9l-2 8h-5z`), '#4c2520'); if (right) fill(P(`M${U - 17} ${U - 3}h9l-2 8h-5z`), '#4c2520'); }
      fill(rr(lx, t + U - 8, U - lx - rx, h + 7, [0, 0, right ? 4 : 0, left ? 4 : 0]), lg(0, t + U - 6, 0, U, ...c));
      if (k === 1) { const d = rr(9, t + U + 7, U - 18, 17, 3); fill(d, lg(0, t + U + 7, 0, t + U + 24, '#b06446', '#8f4b37')); st(d, '#4f241d', 1.3); st(P(`M12 ${t + U + 8.8}H${U - 12}`), '#e29a72', 1); fill(rr(39, t + U + 13, 18, 4, 2), lg(0, t + U + 13, 0, t + U + 17, '#ffe0a0', '#c98b3e')); }
      else { const s = rr(8, t + U + 9, U - 16, 43, 3); fill(s, lg(0, t + U + 9, 0, t + U + 52, '#17282f', '#2b454a')); clip(s, () => {
        let b = 11; const col = ['#f2b84f', '#e2694e', '#f7ead2', '#6fb5ac', '#b8445a', '#8f6bb0'];
        for (let q = 0; q < 9 && b < U - 18; q++) { const w = 7 + rnd(q + n * 9) * 5, H = 25 + rnd(q * 3 + n) * 12;
          if (n % 3 === 1 && q === 4) { plant(b + 10, t + U + 52, .62, n); b += 22; continue; }
          at(b, t + U + 52, () => { fill(rr(0, -H, w, H, 1.2), col[(q * 5 + n * 2 + (q > 3 ? 1 : 0)) % 6]); al(.35, () => { g.fillStyle = '#fff'; g.fillRect(1, 1 - H, 1.3, H); g.fillStyle = '#200c1c'; g.fillRect(w - 1.8, -H, 1.8, H); }); al(.7, () => { g.fillStyle = '#fff3d0'; g.fillRect(1.5, 5 - H, w - 3, 1.5); g.fillRect(1.5, 8 - H, w - 3, .8); }); }); b += w + 1.3; }
        g.fillStyle = lg(0, t + U + 9, 0, t + U + 24, '#0c161ccc', '#0c161c00'); g.fillRect(0, t + U, U, 30); }); st(P(`M10 ${t + U + 52.5}H${U - 10}`), '#8fc0b2', 1.4); }
    }
    const r = [up && left ? 7 : 0, up && right ? 7 : 0, down && right ? 7 : 0, down && left ? 7 : 0], X = left ? .5 : 0, w = U - X - (right ? .5 : 0), top = rr(X, t, w, U, r);
    if (k === 1) wood(top, 0, t, U, U, '#d08258', '#a95a3d', '#7a3626'); else fill(top, lg(0, t, U * .9, t + U, '#a6cebb', '#76aa9f'));
    const hi = k === 1 ? '#f7bd8c' : '#e3f5e0', lo = k === 1 ? '#7a3626' : '#3a6a66', a = left ? 6 : 0, b = right ? U - 6 : U;
    clip(top, () => {
      if (!left) { st(P(`M0 ${t}V${t + U}`), lo + '99', 1.4); st(P(`M1.500 ${t}V${t + U}`), hi + '88', 1); } if (!up) { st(P(`M0 ${t}H${U}`), lo + '66', 1.2); st(P(`M0 ${t + 1.5}H${U}`), hi + '66', 1); }
      if (up) st(P(`M${a} ${t + 2}H${b}`), hi, 2); if (left) st(P(`M2 ${t + (up ? 6 : 0)}V${t + U - (down ? 8 : 0)}`), hi, 2);
      if (right) st(P(`M${U - 1.5} ${t + (up ? 6 : 0)}V${t + U - (down ? 6 : 0)}`), lo + '99', 2); if (down) st(P(`M${a} ${t + U - 1.4}H${b}`), lo, 2.6);
    });
  });
}
function piano(x, y, open, on) {
  const p = on >= 0 ? on % 4 : -1; sprite(['piano', +!!open.left, +!!open.right, p].join(), x, y, 0, -62, U + 20, U + 24, () => {
    const t = -L; if (open.left) { fill(rr(14, t - 26, 48, 34, 4), lg(14, 0, 62, 0, '#fff', '#cdbfc4')); fill(rr(17, t - 23, 42, 27, 2), lg(17, t - 23, 59, t, '#3f5a80', '#253250')); for (let i = 0; i < 3; i++) st(P(`M21 ${t - 17 + i * 6}H${50 - i * 5}`), '#ffe0a088', 1.2); }
    clip(rr(0, t, U + 20, U + L + 24, 0), () => soft(rr(open.left ? 6 : 0, 34, U + (open.right ? 3 : 0) - (open.left ? 6 : 0), U - 26, 5), '#4a1c1caa', 7));
    g.fillStyle = '#4a3440'; g.fillRect(0, U - 14, U, 4); fill(rr(20, U - 17, 7, 18, 2), '#5d434f'); fill(rr(U - 27, U - 17, 7, 18, 2), '#5d434f');
    fill(rr(0, t + U - 5, U, 21, [0, 0, open.right ? 5 : 0, open.left ? 5 : 0]), lg(0, t + U, 0, t + U + 16, '#e6d5cb', '#bfa6a0'));
    const r = [open.left ? 6 : 0, open.right ? 6 : 0, 0, 0]; fill(rr(0, t, U, U, r), lg(0, t, 0, t + U, '#fffdf6', '#f3e6da'));
    fill(rr(0, t + 5, U, 33, 0), lg(0, t + 5, 0, t + 38, '#f6ebe0', '#e3d2c8')); for (let i = 0; i < 4; i++) fill(el(20 + i * 9, t + 22, 2, 2), ['#ff8a6b', '#ffcf6a', '#7fc7b2', '#c2b3bd'][i]); fill(rr(62, t + 15, 22, 13, 2), '#3a4668'); st(P(`M66 ${t + 21.5}h12`), '#a8e0ff', 1.5);
    g.fillStyle = '#8f7078'; g.fillRect(0, t + 38, U, 4); g.fillStyle = '#c94f4a'; g.fillRect(0, t + 41, U, 1.6);
    for (let i = 0; i < 4; i++) { const d = i === p ? 3 : 0; fill(rr(i * 24 + .8, t + 43 + d, 22.4, 45, [0, 0, 3, 3]), d ? lg(0, t + 43, 0, t + 88, '#ffe08a', '#ffb93f') : lg(0, t + 43, 0, t + 88, '#efe2da', '#fffdf8', '#fff')); if (!d) st(P(`M${i * 24 + 3} ${t + 86.5}h18`), '#d9c5be', 1.6); g.fillStyle = '#a98f92'; g.fillRect(i * 24 - .6, t + 43, 1.2, 45); }
    for (const i of [1, 2, 3]) { fill(rr(i * 24 - 6.5, t + 42, 13, 28, [0, 0, 3, 3]), '#1d1722'); fill(rr(i * 24 - 4.5, t + 42, 9, 23, [0, 0, 2.5, 2.5]), lg(0, t + 42, 0, t + 65, '#3a3042', '#5a4d63')); }
    fill(rr(0, t + U - 7, U, 7, 0), lg(0, t + U - 7, 0, t + U, '#fffdf8', '#e8d8cd'));
    for (const [o, X] of [[open.left, 0], [open.right, U - 7]]) if (o) fill(rr(X, t, 7, U, X ? [0, 6, 0, 0] : [6, 0, 0, 0]), lg(X, 0, X + 7, 0, '#fffdf8', '#e6d6cc'));
  });
}
const mic = () => {
  soft(el(3, 18, 28, 9), '#4a1c1caa', 5); fill(el(0, 14, 25, 9), '#2f2632'); fill(el(0, 11.5, 25, 9), lg(-25, 0, 25, 0, '#6a5a6c', '#3a2f3d'));
  st(P('M0 10V-52'), '#3a2f3d', 5.5); st(P('M-1.200 8V-50'), '#93808f', 1.4); st(P('M-15 -43L19 -67'), '#57495a', 4.5); fill(el(0, -53, 4.5, 4.5), '#8b788a');
  fill(rr(10, -92, 20, 35, 10), lg(10, 0, 30, 0, '#7a6a7c', '#3a2f3d')); fill(rr(10, -92, 20, 19, 9.5), lg(10, -92, 30, -73, '#fff3dc', '#a9959f')); for (const k of [-88, -84, -80]) st(P(`M13 ${k}H27`), '#6d5c6888', 1); for (const k of [16, 20, 24]) st(P(`M${k} -90V-75`), '#6d5c6866', 1); fill(rr(10, -73, 20, 3, 0), '#e6a94e');
  fill(el(-6, -76, 13, 15), '#2f2632'); fill(el(-6, -76, 10, 12), rg(-9, -80, 1, 14, '#8b788add', '#463948dd'));
};
const electric = () => {
  soft(el(2, 20, 42, 12), '#4a1c1caa', 6); fill(rr(-40, -38, 41, 56, 5), lg(-40, 0, 1, 0, '#5a4650', '#31242e')); fill(rr(-36, -26, 33, 38, 3), '#8a7068'); clip(rr(-36, -26, 33, 38, 3), () => { for (let i = -40; i < 40; i += 4) st(P(`M${i - 20} 14l40 -42M${i - 20} -28l40 42`), '#6b534f', .8); });
  fill(el(-19.5, -7, 13, 14), '#3a2b33'); fill(el(-19.5, -7, 10, 11), rg(-22, -10, 1, 13, '#7b646c', '#3a2b33')); fill(el(-19.5, -7, 3.5, 4), '#a68b8c'); for (const k of [-33, -26, -19, -12]) fill(el(k, -32, 2, 2), '#ffd98a'); fill(el(-5, -32, 1.6, 1.6), '#ff5a48');
  st(P('M14 2L-2 24M14 2L34 24'), '#2f2632', 4);
  at(14, -6, () => { const b = P('M-18 -21Q-8 -11 0 -11Q9 -13 15 -25Q22 -8 13 2Q24 24 3 25Q-24 25 -15 2Q-23 -8 -18 -21Z'); fill(b, lg(-20, -20, 20, 22, '#ff7a55', '#e0383c', '#8f1f35')); st(b, '#6d1830', 1.2); st(P('M-15 -16Q-18 -8 -12 0M-14 7Q-18 18 -6 21'), '#ffc9a0', 1.6);
    fill(P('M-9 -7H7Q10 4 8 17Q-1 21 -9 16Q-7 4 -9 -7Z'), lg(0, -7, 0, 18, '#fffaf0', '#ead7c6')); for (const k of [-3, 4, 11]) fill(rr(-6, k, 10, 3.2, 1.4), '#33262e'); fill(el(10, 14, 1.9, 1.9), '#ffe0a0');
    fill(rr(-4, -68, 7, 64, 1), lg(-4, 0, 3, 0, '#f3c27c', '#b9793f')); for (let k = -62; k < -8; k += 7) st(P(`M-4 ${k}H3`), '#8a5530', .8); fill(P('M-5 -66H4L8 -86L-3 -89Z'), lg(-5, 0, 8, 0, '#f3c27c', '#b9793f')); for (const k of [-83, -77, -71]) fill(el(-6, k, 2.4, 2), '#fff3dc'); for (const k of [-2, 0, 2]) st(P(`M${k * .8 - .5} -66L${k - 1} 13`), '#fff6e0aa', .6); }, 1, 1, .2);
};
const torch0 = () => {
  soft(el(2, 18, 27, 9), '#4a1c1caa', 5); fill(el(0, 14, 23, 8.5), '#3a2b33'); fill(el(0, 12, 23, 8.5), lg(-23, 0, 23, 0, '#8a6d6a', '#4a363c')); g.fillStyle = lg(-3, 0, 3, 0, '#a5867e', '#4a363c'); g.fillRect(-2.5, -66, 5, 78);
  fill(el(0, -78, 62, 54), rg(0, -78, 4, 62, '#ffe0948c', '#ffc36a33', '#ffc36a00')); fill(P('M-17 -104H17L29 -70Q0 -62 -29 -70Z'), lg(-29, 0, 29, 0, '#fff3cf', '#ffe0a0', '#efb06c')); fill(el(0, -104, 17, 4), '#fff8e0'); st(P('M-28 -72Q0 -64 28 -72'), '#d9935a', 1.6); st(P('M-10 -101L-16 -72'), '#fffbe8', 2);
};
const chair0 = () => {
  soft(el(3, 22, 34, 12), '#4a1c1caa', 6); st(P('M0 6L-24 14M0 6L-10 22M0 6L10 22M0 6L24 14M0 6V-12'), '#5a4a55', 5); for (const [a, b] of [[-24, 16], [-10, 24], [10, 24], [24, 16]]) { fill(el(a, b, 4.4, 4.4), '#2a1f28'); fill(el(a - 1, b - 1, 1.6, 1.6), '#8a7480'); }
  fill(rr(-26, -80, 52, 60, 14), lg(-26, 0, 26, 0, '#5b6f86', '#36465c')); fill(rr(-21, -75, 42, 50, 10), lg(-20, -75, 20, -25, '#8aa3b5', '#566d84')); for (const k of [-64, -54, -44, -34]) st(P(`M-14 ${k}Q0 ${k + 2} 14 ${k}`), '#c5d6de66', 1.6); st(P('M-17 -66Q-16 -73 -8 -73.500H8'), '#e0ecec', 1.6);
  fill(rr(-30, -26, 60, 19, 9), lg(0, -26, 0, -7, '#5b6f86', '#33425a')); fill(rr(-27, -25, 54, 9, 5), lg(0, -25, 0, -16, '#9fb6c4', '#6c859a')); for (const s of [-1, 1]) { st(P(`M${s * 30} -40V-20`), '#3a3040', 4); fill(rr(s * 31 - 6, -46, 12, 7, 3.5), '#4c3f4c'); }
};
const guitar0 = () => {
  soft(el(3, 20, 34, 11), '#4a1c1caa', 6); st(P('M0 2L-24 26M0 2L24 26'), '#4a363c', 5);
  const b = P('M0 -44C15 -45 24 -37 22 -26C20 -18 22 -14 26 -7C33 9 21 26 0 26C-21 26 -33 9 -26 -7C-22 -14 -20 -18 -22 -26C-24 -37 -15 -45 0 -44Z'); at(3, 2, () => fill(b, '#7a4428')); fill(b, rg(-8, -14, 4, 44, '#ffd99a', '#eba85c', '#b86a38')); st(b, '#7a4428', 1.6); st(P('M-19 -30Q-18 -39 -8 -40M-24 2Q-23 14 -14 20'), '#fff0c4', 1.8);
  fill(P('M10 -16Q24 -8 18 8Q8 4 8 -8Z'), '#5b2c25'); fill(el(0, -13, 10, 9), '#7a4428'); fill(el(0, -13, 8, 7.2), '#33160f'); fill(rr(-11, 7, 22, 5, 2), '#5b2c25');
  fill(rr(-4, -82, 8, 66, 2), lg(-4, 0, 4, 0, '#8a4d34', '#53271c')); for (let k = -76; k < -20; k += 8) st(P(`M-4 ${k}H4`), '#e6bd86', .8); fill(rr(-7, -99, 14, 20, 3), lg(-7, 0, 7, 0, '#c47c4a', '#7a4428')); for (const k of [-95, -89, -83]) for (const s of [-1, 1]) fill(el(s * 10, k, 3, 2.5), '#fff0d6'); for (const k of [-2, 0, 2]) st(P(`M${k} -80V8`), '#fff3d6', .7);
};
const prop = (name, f) => (x, y) => sprite(name, x, y, -66, -136, 66, 44, f);
const torch = prop('torch', torch0), chair = prop('chair', chair0), guitar = prop('guitar', guitar0), obstacle = (x, y, k) => [torch, chair, prop('electric', electric), guitar, prop('mic', mic)][k](x, y);

/* ---------- 道具 ---------- */
function puddle(x, y, k, flat = 1) {
  if (k <= 0) return; const draw = () => {
    const b = 'M-40 2C-42 -18 -24 -30 -8 -24C4 -34 30 -30 32 -14C44 -8 44 16 28 20C20 32 -4 30 -12 23C-28 28 -42 18 -40 2Z', p = P(b);
    at(1.5, 2.5, () => fill(p, '#4a1c1c55')); fill(p, lg(-30, -28, 30, 28, '#8f4e2c', '#5f2f1d')); at(-.5, -1, () => fill(p, lg(-30, -28, 30, 28, '#b06a3c', '#7a4026')), .92); at(-1, -1, () => fill(p, '#8a4b2b'), .76);
    for (const [a, c, r] of [[-37, -25, 4], [40, 27, 4.5], [-30, 33, 2.8], [39, -29, 2.8]]) { fill(el(a, c, r, r), '#7a4026'); fill(el(a - r * .3, c - r * .35, r * .35, r * .3), '#ffd9a8'); }
    al(.8, () => { st(P('M-29 -3Q-27 -15 -13 -17'), '#ffe3bd', 3); st(P('M16 17Q26 13 29 5'), '#ffe3bd', 2.6); fill(el(-6, -19, 2.2, 1.4), '#ffe3bd'); });
    const bit = (d, c) => { at(1.5, 2.5, () => fill(P(d), '#33140f77')); fill(P(d), c); }; st(P('M-19 14A8 8 0 1 1 -6 4'), '#33140f66', 6); at(-1, -2, () => st(P('M-19 14A8 8 0 1 1 -6 4'), '#fff7ec', 5));
    bit('M8 6L25 -5L24 14Z', lg(8, -5, 25, 14, '#fffdf7', '#dcc6c0')); bit('M-6 -5L8 -17L12 -3Z', lg(-6, -17, 12, -3, '#fffdf7', '#e6d3cb')); fill(P('M-4.500 -6.200L0 -10L10 -6.500L10.700 -3.800Z'), '#ee5541');
  };
  at(x, y, () => sprite('puddle', 0, 0, -48, -42, 50, 42, draw), k, k * flat);
}
const card = (x, y) => sprite('card', x, y, -52, -46, 54, 48, () => at(0, 0, () => {
  soft(rr(-42, -30, 86, 66, 3), '#4a1c1c99', 4); fill(rr(-43, -34, 86, 68, 3), '#a2683c'); fill(rr(-42, -35, 84, 64, 3), lg(-40, -34, 40, 30, '#ecbd83', '#cf9054')); for (let i = 0; i < 12; i++) st(P(`M${-38 + i * 7} -32V26`), '#b9793f3a', 1);
  st(P('M-41 -4H41'), '#a2683c', 2); st(P('M-41 -2H41'), '#f7d6a2', 1); fill(rr(-8, -35, 16, 64, 0), '#f3d9a6cc'); fill(P('M12 8C22 2 34 8 32 16C28 22 14 22 12 8Z'), '#8a4b2b44');
}, 1, 1, -.05));
const carton = (x, y) => sprite('carton', x, y, -50, -72, 64, 60, () => {
  soft(rr(-32, 14, 78, 26, 5), '#4a1c1ccc', 7); const a = 38;
  fill(rr(-a, 4, a * 2, L + 2, [0, 0, 3, 3]), lg(0, 5, 0, 36, '#b9773f', '#8a5230')); fill(rr(-a, -62, a * 2, 68, [4, 4, 1, 1]), lg(-a, -62, a, 6, '#f0c28a', '#d1935a')); clip(rr(-a, -62, a * 2, 68, 4), () => { for (let i = 0; i < 13; i++) st(P(`M${-36 + i * 6} -60V4`), '#b9773f22', 1.2); });
  st(P(`M${-a + 4} -60.500H${a - 4}M${-a + 1.5} -57V2`), '#ffe3b8', 1.8); st(P(`M${-a} 5.500H${a}`), '#7a4426', 1.8);
  st(P(`M${-a} -28H-8M8 -28H${a}`), '#9a6338', 1.8); st(P(`M${-a} -26.300H-8M8 -26.300H${a}`), '#ffe3b8aa', 1);
  fill(rr(-8, -62, 16, 68, 0), lg(-8, 0, 8, 0, '#f7dfae', '#e0b878')); fill(P('M-8 5H8V17L4 14L0 17L-4 14L-8 17Z'), '#d9ac6c'); 
  fill(rr(-33, -53, 19, 14, 1.5), '#fffaf0'); for (let i = 0; i < 6; i++) { g.fillStyle = '#4a3038'; g.fillRect(-31 + i * 2.6, -45, i % 2 ? 1.6 : .9, 4); } st(P('M-31 -49h10'), '#c94f4a', 1.4);
  st(P('M17 29V18M12.500 22L17 17L21.500 22'), '#5f3420', 2.4); st(P('M29 29V18M24.500 22L29 17L33.500 22'), '#5f3420', 2.4); fill(P('M-31 30C-34 24 -29 20 -26 22C-24 18 -19 21 -21 25C-20 30 -27 32 -31 30Z'), '#5f342055');
});
function cup(x, y, r = 0) {
  const body = () => {
    const h = P('M17 -9C34 -12 34 12 14 9'); st(h, '#c9b8b4', 7.5); st(h, '#fffaf2', 5);
    const b = P('M-19 -17C-19 2 -17 14 -12 17Q0 21 12 17C17 14 19 2 19 -17Z'); fill(b, lg(-19, 0, 19, 0, '#fffdf7', '#fff6ea', '#d3bfc0'));
    clip(b, () => { fill(P('M-20 -6Q0 0 20 -6V5Q0 11 -20 5Z'), lg(-19, 0, 19, 0, '#ff7a5c', '#ea4f3e', '#b5323c')); fill(el(-1, 4.5, 2.7, 2), '#fff'); for (const [a, c] of [[-4.5, 1.8], [-1.8, .3], [1, .3], [3, 1.8]]) fill(el(a, c, 1.1, 1.4), '#fff'); al(.8, () => st(P('M-14.500 -10V9'), '#fff', 2.4)); });
    fill(el(0, -17, 19, 6.6), lg(-19, 0, 19, 0, '#fff', '#e9dbd6')); fill(el(0, -16.4, 15.8, 5), lg(-15, 0, 15, 0, '#4c2418', '#8a4a2a')); al(.7, () => st(P('M-10 -15.500Q-3 -12.800 6 -13.200'), '#dc9a62', 1.3));
  };
  at(x, y - 8, () => { if (!r) sprite('cupshade', 0, 0, -30, -4, 44, 40, () => soft(el(6, 17, 21, 7.5), '#30141c88', 3)); sprite('cup', 0, 0, -24, -28, 36, 24, body); }, 1, 1, r);
  if (!r) at(x, y - 8, () => { for (const s of [-1, 1]) al(.55, () => { const p = Math.sin(now / 700 + s + x) * 2.5; st(P(`M${s * 5} -25q${-4 + p} -6 0 -11t${p} -11`), lg(0, -25, 0, -48, '#ffffffdd', '#ffffff00'), 2.6); }); });
}
function robot(x, y, d, t) {
  sprite('robot', x, y, -56, -50, 60, 56, () => {
    soft(el(4, 14, 42, 28), '#4a1c1ccc', 7); fill(el(0, 6, 41, 31), '#3a2f42'); fill(el(0, 1, 41, 31), lg(-41, 0, 41, 0, '#8b7f98', '#4b4058')); st(P('M-39 2A40 30 0 0 0 39 2'), '#ff9a6b', 1.6); fill(el(0, -9, 41, 31), lg(-41, 0, 41, 0, '#a497ae', '#665a74')); fill(el(0, -12.5, 38, 28), lg(-34, -34, 30, 14, '#fffdf8', '#f1e4dc', '#cdb9bd'));
    st(P('M-30 -21Q-22 -35 -4 -37.500'), '#fff', 3); fill(el(0, -14, 17, 12), '#c2adb4'); fill(el(0, -15, 16, 11), lg(-14, -24, 14, -4, '#6a5d7c', '#40364e'));
  });
  const [a, b] = Engine.DIRS[d], on = Math.sin(t / 300) > 0, X = x + a * 28, Y = y - 13 + b * 20, bl = t % 3700 < 140;
  fill(el(X, Y, 11, 9), rg(X, Y, 1, 11, on ? '#ff6a4a99' : '#ff6a4a33', '#ff6a4a00')); fill(el(X, Y, 5.2, 4.2), on ? '#ff5a3e' : '#b03a30'); fill(el(X - 1.4, Y - 1.3, 1.5, 1.1), '#ffd9c4');
  for (const s of [-1, 1]) bl ? st(P(`M${x + s * 5.5 - 2} ${y - 15}h4`), '#a8f0e4', 1.8) : fill(rr(x + s * 5.5 - 1.7 + a * 2, y - 18.5 + b * 1.5, 3.4, 6, 1.7), '#a8f0e4');
}
const cuke = (x, y) => sprite('cuke', x, y, -54, -30, 58, 34, () => {
  soft(el(4, 13, 38, 8), '#4a1c1c99', 4); at(0, 0, () => {
    const p = P('M-25 4Q0 -7 25 4'); st(p, '#1d5a3a', 25); at(0, -1, () => st(p, lg(0, -10, 0, 14, '#58b56a', '#2f8550', '#226844'), 22.500)); for (const k of [-5.5, 1]) st(P(`M-29 ${k + 3}Q0 ${k - 8} 29 ${k + 3}`), '#8fd68255', 2.4); st(P('M-27 -4.500Q0 -15.500 22 -5'), '#dbf7bd', 2.6);
    for (const [a, b] of [[-17, 6], [-6, 1], [5, 4], [16, 6], [-28, 2], [27, 3], [-11, 10], [11, 11]]) { fill(el(a, b + .8, 2.2, 1.9), '#1d5a3a'); fill(el(a, b, 1.9, 1.6), '#c4ec9f'); }
    st(P('M37 5Q41 4 44 0'), '#1d5a3a', 5); st(P('M38 4Q41 3 43.500 0'), '#6cbd62', 2); fill(P('M-36 1C-43 -3 -44 -10 -38 -9C-36 -13 -32 -10 -34 -4Z'), '#ffd35a'); fill(el(-38, -6, 1.8, 1.8), '#f08a3c');
  }, 1, 1, -.22);
});
const tunnel = (x, y) => sprite('tunnel', x, y, -50, -92, 74, 48, () => {
  soft(el(9, 29, 45, 10), '#4a1c1ccc', 6);
  for (let i = 7; i > 0; i--) { const X = i * 2.6, Y = -5 - i * 5.6, r = 38 - i * 1.3, c = i % 2 ? ['#3db5ae', '#1b7f86', '#0f5f6b'] : ['#ffd77a', '#f0ac3e', '#c47a2c']; fill(el(X, Y, r, r * .95), lg(X - r, 0, X + r, 0, ...c)); st(P(`M${X - r * .8} ${Y - r * .52}A${r} ${r * .95} 0 0 1 ${X + r * .5} ${Y - r * .82}`), '#fff6d855', 1.6); }
  fill(el(0, -5, 40.5, 38.5), lg(-40, 0, 40, 0, '#1b7f86', '#0c4d5a')); fill(el(0, -5, 38, 36), lg(-38, -30, 38, 30, '#ffe08a', '#ffbf45', '#e08f35')); fill(el(0, -5, 31.5, 29.5), '#0c4d5a');
  for (let i = 0; i < 22; i++) { const a = i / 22 * T7; st(P(`M${Math.cos(a) * 34.8 - 1.5} ${-5 + Math.sin(a) * 32.8}l3 0`), '#fff3c4aa', 1.2); }
  clip(el(0, -5, 30, 28), () => [['#176a72', 30], ['#11535e', 25], ['#0d3f4c', 20], ['#0a2c39', 15], ['#06171f', 10]].forEach(([c, r], i) => fill(el(i * 1.8, -5 - i * 2.6, r, r * .93), c)));
  st(P('M-31 -21A35 33 0 0 1 -9 -37'), '#fff8dc', 3); st(P('M9 -33L11 -17'), '#fff6e0', 1.6); fill(el(11, -11, 6.5, 6.5), rg(9, -14, .5, 8, '#ffb09a', '#f0583f', '#b5323c')); for (let i = 0; i < 10; i++) { const a = i / 10 * T7; st(P(`M${11 + Math.cos(a) * 5} ${-11 + Math.sin(a) * 5}l${Math.cos(a) * 2.6} ${Math.sin(a) * 2.6}`), '#e34d3d', 1.4); }
});
const mark = (x, y, near) => { const p = near ? '#ff5fa2' : '#ff3b2a', k = Math.sin(now / 500) * .5 + .5; fill(rr(x - 41, y - 41, 82, 82, 12), p + (near ? '7c' : '78')); st(rr(x - 39, y - 39, 78, 78, 10), p + (near ? 'dd' : 'ff'), 2.2 + k * .8); if (near) heart(x, y + 26, 8, '#ff3f8e'); };
const heart = (x, y, k, c) => fill(P(`M${x} ${y + k}C${x - k * 1.6} ${y - k * .1} ${x - k * .8} ${y - k * 1.1} ${x} ${y - k * .35}C${x + k * .8} ${y - k * 1.1} ${x + k * 1.6} ${y - k * .1} ${x} ${y + k}Z`), c);
const lost = (x, y) => at(x, y + Math.sin(now / 260) * 3, () => { under(1, 4, 21, 21, '74,28,28', .4); fill(P('M6 12L20 20L14 6Z'), '#fff7e6'); fill(el(0, 0, 17, 17), '#fff7e6'); fill(el(0, 0, 14, 14), lg(0, -14, 0, 14, '#ffd76a', '#ffb03a')); st(P('M-5 -4.500C-5 -10.500 5.500 -10.500 5 -4.500C4.700 -1 0 -1 0 3.500'), '#4a2430', 3.2); fill(el(0, 8, 2, 2), '#4a2430'); });
const face = (w, h) => { fill(rr(0, 0, w, h, 12), lg(0, 0, w, h, '#ffe0a8', '#f0a878')); fill(el(w * .75, h * .2, 34, 34), rg(w * .75, h * .2, 2, 34, '#fffbe6cc', '#fffbe600')); };
const shade = (x, y, a = 28) => under(x + 3, y + 3, a * 1.35, a * .55);

/* ---------- CJM ---------- */
const SKIN = ['#ffe6d2', '#f6c8aa', '#e8b494'];
function arm(sx, sy, hx, hy, { bend = 1, pat = 0 } = {}) {      // 和老画法同样的骨架：上臂 25，前臂 27
  const A = 25, B = 27, D = Math.max(6, Math.min(A + B - 1.5, Math.hypot(hx - sx, hy - sy))), an = Math.atan2(hy - sy, hx - sx), ux = Math.cos(an), uy = Math.sin(an);
  const q = (A * A - B * B + D * D) / (2 * D), h = Math.sqrt(Math.max(0, A * A - q * q)) * bend;
  hx = sx + ux * D; hy = sy + uy * D; const ex = sx + ux * q - uy * h, ey = sy + uy * q + ux * h, fa = Math.atan2(hy - ey, hx - ex);
  at(ex, ey, () => st(P(`M13 0H${B - 3}`), lg(0, -4, 0, 4, SKIN[0], SKIN[2]), 7), 1, 1, fa);
  at(hx, hy, () => {
    if (pat) { fill(el(-1, 0, 8, 5), lg(0, -5, 0, 5, SKIN[0], SKIN[1])); for (const k of [-1, 0, 1]) st(P(`M3 ${k * 2.4}Q9 ${k * 2.4 - 1} 11.500 ${k * 2.6 + 2.5}`), k > 0 ? SKIN[1] : SKIN[0], 4); st(P('M5 1.400q4 -.6 6 2'), '#d9977a', .8); }
    else { for (const k of [-1, 0, 1]) st(P(`M2 ${k * 3}H8`), k > 0 ? SKIN[1] : SKIN[0], 3.4); fill(el(0, 0, 6, 5.2), lg(0, -5, 0, 5, SKIN[0], SKIN[1])); st(P('M-1 -3L3 -7.500'), SKIN[0], 3.4); st(P('M4 -1.500h4M4 1.500h4'), '#d9977a', .7); }
  }, 1, 1, pat ? .12 : fa);
  st(P(`M${sx} ${sy}L${ex} ${ey}`), lg(sx - 8, 0, sx + 14, 0, '#4a3f58', '#2a2236'), 13.5);
  at(ex, ey, () => { fill(P('M-4 -6.500Q6 -8 17 -11Q21 0 19 10.500Q6 8 -4 6.500Q-7 0 -4 -6.500Z'), lg(0, -10, 0, 10, '#574a68', '#2a2236')); for (const k of [-8, -2.7, 2.7, 8]) fill(el(18, k, 3.7, 3.5), lg(0, -10, 0, 11, '#83739a', '#463a56')); st(P('M1 -2L14 -5.500M1 2L14 4'), '#8f80a077', 1); }, 1, 1, fa);
  return [hx, hy];
}
function owner(x, y, d, t, walk = 0, m = {}) {
  const back = d === 'up', side = d === 'left' || d === 'right', flip = d === 'left' ? -1 : 1, f = side ? 4.5 : 0, sw = Math.sin(t / 700) * 1.2 + walk, br = Math.sin(t / 1100) * .7;
  under(x + 5, y + 23, 46, 16);
  at(x, y + 20, () => {
    for (const k of [-10, 10]) fill(el(k + walk * k * .06, 0, 9, 5), lg(0, -5, 0, 5, '#5b4a56', '#33262f'));
    const lace = (y0, w, n) => { for (let i = 0; i < n; i++) { const X = -w + (i + .5) * 2 * w / n + sw * .5, Y = y0 + 3 * (1 - (X / w) ** 2); fill(el(X, Y, w / n + 1, 4.8), lg(0, Y - 4, 0, Y + 5, '#6b5c7c', '#40354e')); g.fillStyle = '#a596b566'; g.fillRect(X - 1, Y, 2, 2); } };
    fill(P(`M-12 -66C-19 -46 -34 -26 ${-37 + sw} -6Q0 3 ${37 + sw} -6C34 -26 19 -46 12 -66Z`), lg(-34, 0, 34, 0, '#4a3f58', '#2c2436', '#1d1826')); lace(-7, 36, 9); lace(-25, 28, 8); lace(-43, 20, 6);
    fill(P('M-15 -94Q0 -98 15 -94L12 -62H-12Z'), lg(-14, 0, 14, 0, '#4a3f58', '#261f30')); fill(P('M-12 -77H12L13 -62Q0 -59 -13 -62Z'), lg(0, -77, 0, -60, '#5f5170', '#3a3048')); st(P('M-8 -76V-63M8 -76V-63'), '#8f80a0', .8);
    if (back) for (const k of [-75, -71, -67]) st(P(`M-4 ${k}L4 ${k + 3}M4 ${k}L-4 ${k + 3}`), '#b3a4c2', 1.1);
    const sleeve = q => {
      fill(P(`M${q * 10} -95Q${q * 20} -94 ${q * 23} -82L${q * 36} -52Q${q * 28} -46 ${q * 17} -49L${q * 11} -74Z`), q < 0 ? lg(-36, 0, -10, 0, '#5a4d6a', '#332a40') : lg(10, 0, 36, 0, '#332a40', '#1d1826'));
      fill(P(`M${q * 23} -50Q${q * 21} -41 ${q * 25} -37Q${q * 30} -36 ${q * 32} -42L${q * 32} -50Z`), lg(0, -50, 0, -37, '#e8b494', '#fbd8bd')); st(P(`M${q * 26} -43v5M${q * 29} -43v4`), '#c98a70', .8);
      for (let i = 0; i < 5; i++) fill(el(q * (18 + i * 4.4), -48.5 - i * .9, 3.7, 3.9), lg(0, -52, 0, -44, '#74658a', '#463a56')); st(P(`M${q * 17} -86Q${q * 24} -70 ${q * 28} -56`), '#8f80a066', 1);
    };
    if (m.reach !== 2) sleeve(-1); if (!m.reach) sleeve(1);
    if (!back) { st(P('M-9 -92Q0 -80 9 -92'), '#a596b5', .9); st(P(`M${f * .6} -86V-76`), '#caa0a0', .7); fill(rr(f * .8 - 1.3, -77, 2.6, 12, 1), lg(0, -77, 0, -65, '#ffe39a', '#c08a35')); fill(rr(f * .8 - 4.6, -74, 9.2, 2.6, 1), lg(0, -74, 0, -71, '#ffe39a', '#c08a35')); }
    at(0, br, () => {
      const H = P('M0 -137C-21 -137 -25 -120 -23 -106C-23 -96 -23 -90 -26 -83.500Q-21 -85 -20 -89Q-20 -84 -22 -80Q-14 -84 -12 -92L12 -92Q14 -84 21 -79Q19 -85 20 -89Q22 -85 26.500 -83C24 -90 23 -97 23 -106C25 -120 21 -137 0 -137Z'); fill(H, lg(-22, -137, 20, -84, '#b89f7c', '#8d765f', '#6f5b4e'));
      clip(H, () => { for (let i = 0; i < 6; i++) for (const q of [-1, 1]) st(P(`M${q * 2} -136C${q * (12 + i * 1.6)} ${-134 + i} ${q * (15 + i * 1.7)} -118 ${q * (12 + i * 2.2)} ${-86 + i % 3 * 3}`), i % 3 ? '#5c493f77' : '#ead5a899', .9); });
      if (back) {
        fill(P('M0 -136C-18 -136 -23 -122 -21 -106C-20 -96 -16 -88 -12 -83Q-8 -87 -6 -84Q-2 -80 1 -85Q5 -80 8 -84Q12 -86 14 -84C18 -92 21 -100 21 -107C23 -122 18 -136 0 -136Z'), lg(-20, -136, 18, -84, '#c4ab84', '#927a62', '#735f51'));
        for (const k of [-13, -8, -3, 3, 8, 13]) st(P(`M${k * .2} -135C${k} -128 ${k * 1.4} -112 ${k * .95} -88`), Math.abs(k) === 8 ? '#6b574c' : '#f3e0b4', Math.abs(k) === 8 ? 1.1 : 1.7);
        return;
      }
      fill(rr(f * .4 - 5, -101, 10, 11, 3), lg(0, -101, 0, -91, '#d99f82', '#eec0a2'));
      fill(P(`M${f - 15} -118C${f - 16} -104 ${f - 7} -95.500 ${f} -95.500C${f + 7} -95.500 ${f + 16} -104 ${f + 15} -118C${f + 13} -131 ${f - 13} -131 ${f - 15} -118Z`), lg(f - 14, -125, f + 14, -96, SKIN[0], SKIN[1]));
      for (const e of [-9.5, 9.5]) fill(el(f + e, -104.5, 4.2, 2.8), rg(f + e, -104.5, 0, 4.2, '#ff8a7a88', '#ff8a7a00'));
      const blink = t % 4100 < 130, brow = m.brow || 0, lid = m.lid || 0, ex = Math.max(-2.4, Math.min(2.4, (side ? 1.2 : 0) + (m.x || 0) * 1.2)), ey = (m.y || 0) * .9;
      for (const e of [-6.5, 6.5]) { const X = f + e, Y = -110;
        if (blink) st(P(`M${X - 4} ${Y}q4 2.500 8 0`), '#33232c', 1.7);
        else { const w = el(X, Y, 4.1, 3.7); fill(w, '#fffaf4'); clip(w, () => { fill(el(X + ex, Y + .4 + ey, 2.7, 3), lg(0, Y - 3, 0, Y + 3, '#3a241f', '#8c5a3c')); fill(el(X + ex, Y + .4 + ey, 1.3, 1.5), '#1c1014'); fill(el(X + ex - .8, Y - .9 + ey, .9, .9), '#fff'); if (lid) { g.fillStyle = '#f3c8ac'; g.fillRect(X - 5, Y - 5, 10, 1.6 + lid * 7); } });
          const l = lid * 5; st(P(`M${X - 4.5} ${Y - .8 + l * .5}Q${X} ${Y - 5.2 + l} ${X + 4.6} ${Y - .9 + l * .5}`), '#33232c', 1.7); }
        st(P(`M${X - 4} ${-117.3 - brow}Q${X} ${-119.4 - brow * 1.15} ${X + 4} ${-117.6 - brow}`), '#7a6250', 1.5); }
      st(P(`M${f - 1} -106.300q1.300 1.200 2.400 .2`), '#d08d73', 1);
      if (m.mouth === 'o') { fill(el(f, -100.4, 2.7, 3.3), '#8f3f3d'); fill(el(f, -98.9, 1.7, 1.2), '#e27a72'); } else if (m.mouth === 'smile') st(P(`M${f - 4} -102.200Q${f} -98 ${f + 4.5} -102.600`), '#b04a50', 1.8); else st(P(`M${f - 3.2} -100.800Q${f} -99.900 ${f + 3.6} -101.500`), '#b04a50', 1.7);
      const q = f * .5; fill(P(`M${1 + q} -134C-13 -136 -23 -125 -21 -109C-21 -101 -19 -96 -16 -91C-15 -100 -18 -107 ${-15 + q} -114C${-12 + q} -121 ${-4 + q} -124 ${1 + q} -131Z`), lg(-22, -134, 0, -92, '#ccb48d', '#9a8468')); fill(P(`M${q} -134C15 -136 23 -124 21 -109C21 -101 19 -96 16 -91C14 -100 17 -107 ${14 + q * .8} -115C${10 + q} -122 ${3 + q} -125 ${q} -131Z`), lg(0, -134, 22, -92, '#bda37c', '#83705c'));
      for (const [p, w] of [[`M${q - 1} -133C-14 -132 -20 -121 -18.500 -106Q-19 -99 -16 -93`, 1.9], [`M${q - 4} -131C-13 -126 -17 -118 -16.500 -110`, 1.2], [`M${q + 3} -133C15 -131 20 -120 18.500 -106Q18 -99 16.500 -94`, 1.9]]) st(P(p), '#f3e0b4', w);
    });
    // 围巾，和垂在围巾外面的几绺头发
    const tail = P(`M-13 -90L-4 -86L${-5 + sw} -38Q${-10 + sw} -36 ${-15 + sw} -39Z`); if (!back || d === 'up') { fill(tail, lg(-15, 0, -4, 0, '#b98f65', '#8a6446')); clip(tail, () => { g.fillStyle = '#e8cda055'; for (let i = 0; i < 4; i++) g.fillRect(-20, -80 + i * 11, 22, 2.6); }); for (let i = 0; i < 4; i++) st(P(`M${-14 + i * 2.9 + sw} -38l${-.5 + sw * .4} 7`), '#a67d56', 1.4); }
    fill(P('M-14 -95Q0 -88 14 -95Q17 -90 13 -87Q0 -81 -13 -87Q-17 -90 -14 -95Z'), lg(0, -95, 0, -82, '#cda277', '#8a6446')); st(P('M-10 -90Q0 -85.500 10 -90'), '#6e4c36', .9);
    if (back) { fill(P('M-19 -106C-19 -94 -19 -86 -15 -79Q-12 -84 -10 -80Q-6 -76 -3 -82Q0 -77 4 -81Q8 -76 11 -81Q14 -79 16 -81C19 -88 19 -96 19 -106Z'), lg(0, -106, 0, -78, '#a28b6c', '#846e59')); for (const k of [-13, -8, -3, 3, 8, 13]) st(P(`M${k * 1.25} -107Q${k * 1.25} -94 ${k * 1.05} -84`), Math.abs(k) === 8 ? '#6b574c' : '#f3e0b4', Math.abs(k) === 8 ? 1.1 : 1.7); }
    else { for (const [p, c, w] of [['M-18 -106C-19 -96 -17 -90 -20 -82', '#a8906e', 3.4], ['M-18.500 -106C-20 -96 -18 -90 -21 -83', '#f3e0b4', 1.2], ['M18 -106C18 -96 17 -90 20 -81', '#94805f', 3.4], ['M18.500 -106C18.500 -96 18 -90 21 -83', '#f3e0b4', 1.2]]) st(P(p), c, w); for (const q of [-1, 1]) fill(el(q * 17 - (side && q < 0 ? -2 : 0), -99.5 + br, 2.7, 2.7), rg(q * 17 - 1, -100.5 + br, .2, 3, '#fff', '#d9cfd8')); }
    const lit = flip < 0 ? 1 : -1; al(.7, () => st(P(`M${lit * 20.5} -124Q${lit * 24} -112 ${lit * 22} -103M${lit * 20} -44Q${lit * 31} -24 ${lit * 36 + sw} -9`), '#ffd9a0', 1.3));   // 靠窗那边的暖光
  }, flip, 1);
}

/* ---------- CMY ---------- */
function friend(x, y, d, t, walk = 0, hug = false, up = false) {
  const back = d === 'up' && !hug, side = !hug && (d === 'left' || d === 'right'), flip = d === 'left' ? -1 : 1, f = side ? 5 : 0, bob = Math.sin(t / 260) * 2;
  under(x + 5, y + 23, 40, 14);
  at(x, y + 20, () => {
    const TOPC = () => lg(-18, 0, 18, 0, '#4d5061', '#2b2d39'), slv = '#353846', sk = () => '#f8d0b2';
    const hand = (X, Y) => { fill(el(X, Y, 5.3, 5.6), rg(X - 1.5, Y - 2, .5, 7, SKIN[0], SKIN[1])); };
    const limb = (p, X, Y) => { st(P(p), '#1f212b', 10.5); st(P(p), lg(-30, -90, 30, -40, '#565a6c', slv), 9); hand(X, Y); };
    for (const s of [-1, 1]) fill(el(s * (13 - walk * s * -1 * s), 0, 10, 5.2), lg(0, -5, 0, 5, '#fff8ea', '#dcc9b4'));
    for (const s of [-1, 1]) { const w = walk * -s * .5; fill(P(`M${s} -46H${s * 16}Q${s * 15} -32 ${s * 14 + w} -22Q${s * 18 + w} -10 ${s * 24 + w} -2.500Q${s * 13 + w} 0 ${s * 3 + w} -2.500Q${s * 5 + w} -12 ${s * 5 + w} -22Z`), s < 0 ? lg(-24, 0, 0, 0, '#3b3d4b', '#22232d') : lg(0, 0, 24, 0, '#292b36', '#1b1c25')); st(P(`M${s * 10} -40L${s * 10 + w} -22L${s * 14 + w} -6`), '#6b6f8288', 1.2); }
    if (!up && !hug && !side) for (const s of [-1, 1]) { const w = walk * s * .5; limb(`M${s * 15} -78Q${s * 22} -64 ${s * 20 + w} -50`, s * 20 + w, -43); }
    if (!up && side) limb(`M-9 -78Q-14 -64 ${-11 - walk} -51`, -11 - walk, -44);
    if (back && up) for (const s of [-1, 1]) limb(`M${s * 14} -78L${s * 31} ${-80 + bob * s}`, s * 37, -80 + bob * s);
    fill(P('M-17 -85Q0 -90 17 -85Q17 -72 14 -62L16 -45Q0 -41 -16 -45L-14 -62Q-17 -72 -17 -85Z'), TOPC()); st(P('M-15.500 -48Q0 -44 15.500 -48'), '#1d1f29', 2.4); st(P('M-14 -83Q-15 -72 -12.500 -62'), '#8d92a8aa', 1.4); st(P('M-6 -55Q0 -52 7 -56'), '#20222d88', 1.2);
    if (!back) {
      fill(rr(f * .5 - 5, -92, 10, 9, 3), '#e2ad90'); fill(P(`M${f * .5 - 9} -87Q${f * .5} -75 ${f * .5 + 9} -87Z`), SKIN[1]); st(P(`M${f * .5 - 7} -86Q${f * .5} -76 ${f * .5 + 7} -86`), '#f0c15a', 1.6); fill(el(f * .5, -78.8, 2, 2.6), lg(0, -81, 0, -76, '#ffe9a0', '#d9983a'));
      if (!hug && up) (side ? [[8, 34], [2, 36]] : [[-14, -32], [14, 32]]).forEach(([a, b], n) => { const q = -72 + (side ? n * 9 : 0) + bob * (n ? 1 : -1); limb(`M${a} ${-78 + (side ? n * 7 : 0)}L${b} ${q}`, b + (b > 0 ? 6 : -6), q); for (const k of [-1, 0, 1]) st(P(`M${b + (b > 0 ? 8 : -8)} ${q + k * 2.6}h${b > 0 ? 5 : -5}`), SKIN[1], 2.6); });
    }
    if (!up && !hug && side) limb(`M5 -77Q7 -63 ${13 + walk} -52`, 14 + walk, -45);
    // 齐下巴短发
    const hair = () => lg(-22, -128, 20, -84, '#4a4260', '#2a2438', '#17131f');
    if (back) { fill(P('M0 -130C-20 -130 -25 -118 -24 -106Q-24 -92 -22 -86Q-11 -82 0 -83Q11 -82 22 -86Q24 -92 24 -106C25 -118 20 -130 0 -130Z'), hair()); for (const k of [-15, -8, 0, 8, 15]) st(P(`M${k * .3} -128Q${k * 1.2} -112 ${k * 1.15} -88`), k ? '#6b608355' : '#8a7ea666', 1.6); st(P('M-15 -119Q-8 -126 2 -126'), '#a79cc4', 2); return; }
    fill(P('M0 -130C-20 -130 -25 -118 -24 -106Q-24 -90 -22 -82Q-15 -79 -10 -82L-10 -100H10L10 -82Q15 -79 22 -82Q24 -90 24 -106C25 -118 20 -130 0 -130Z'), hair()); st(P('M-20 -104V-86M18 -104V-86'), '#6b608388', 1.4);
    fill(P(`M${f - 15} -108C${f - 15} -94 ${f - 7} -86 ${f} -86C${f + 7} -86 ${f + 15} -94 ${f + 15} -108C${f + 12} -119 ${f - 12} -119 ${f - 15} -108Z`), lg(f - 14, -115, f + 14, -87, SKIN[0], SKIN[1]));
    for (const e of [-10, 10]) fill(el(f + e, -92.5, 4.6, 3), rg(f + e, -92.5, 0, 4.6, '#ff7a76aa', '#ff7a7600'));
    for (const e of [-7, 7]) { const X = f + e;
      fill(rr(X - 6.2, -106.5, 12.4, 11, 3.5), '#ffffff44');
      if (hug || t % 3900 < 130) st(P(`M${X - 3.6} -99.500Q${X} -104 ${X + 3.6} -99.500`), '#2a1c26', 2);
      else { const p = side ? 1.2 : 0; fill(el(X + p, -101, 3.1, 3.7), lg(0, -105, 0, -97, '#2a1c1c', '#7a4a34')); fill(el(X + p - 1, -102.5, 1.3, 1.3), '#fff'); fill(el(X + p + 1.2, -99.6, .6, .6), '#ffffffcc'); if (up) heart(X + p, -100.7, 1.7, '#ff7aa8'); }
      st(rr(X - 6.2, -106.5, 12.4, 11, 3.5), '#1d1622', 2.3); st(P(`M${X - 4} -104.800h3.500`), '#ffffffbb', .9); }
    st(P(`M${f - .8} -102h1.600`), '#1d1622', 2);
    st(P(`M${f - .8} -96.500q.9 .7 1.700 0`), '#d08d73', 1); const w = hug || up ? 4.4 : 3.4; fill(P(`M${f - w} -93.300Q${f} -92.300 ${f + w} -93.300Q${f + w * .7} ${-93 + w * 1.25} ${f} ${-93 + w * 1.25}Q${f - w * .7} ${-93 + w * 1.25} ${f - w} -93.300Z`), '#a03a44'); fill(el(f, -93 + w * .95, w * .5, w * .3), '#ff9a90');
    fill(P(`M${f + 5} -126C${f - 8} -128 ${f - 21} -120 ${f - 19} -98Q${f - 12} -110 ${f + 6} -117Q${f + 14} -112 ${f + 18} -98C${f + 21} -116 ${f + 14} -126 ${f + 5} -126Z`), lg(-18, -126, 18, -100, '#574d6e', '#2c263a', '#1d1828')); st(P(`M${f + 3} -122.500Q${f - 11} -119 ${f - 15.5} -107`), '#a79cc4', 1.8); st(P(`M${f - 2} -120Q${f - 9} -117 ${f - 12} -111`), '#7d719a', 1.1);
  }, flip, 1);
}
const hold = (x, y) => { const c = '#353846'; for (const s of [-1, 1]) { const p = P(`M${x + s * 24} ${y - 48}Q${x + s * 24} ${y - 17} ${x + s * 4} ${y - 21}`); st(p, '#1f212b', 11.5); st(p, s < 0 ? '#4d5061' : c, 10); } for (const [a, b] of [[-4, -22], [6, -20]]) fill(el(x + a, y + b, 6, 5.5), rg(x + a - 2, y + b - 2, .5, 7, SKIN[0], SKIN[1])); };

/* ---------- 啵啵 ---------- */
const INK = '#0d0914', RIM = '#b7a5dd', SUN = '#ffd9a0';
const legFill = (a, b) => lg(a, 0, b, 0, '#38323f', '#16131b');
function paw(x, y, r) {                        // 抬起来推东西的右前腿，长度不变，只绕着肩膀转
  const X = x + 5.5, Y = y - 7, a = lerp(1.57, .28, r), l = 24, hx = X + Math.cos(a) * l, hy = Y + Math.sin(a) * l, p = P(`M${X} ${Y}Q${X + Math.cos(a - .3) * l * .5} ${Y + Math.sin(a - .3) * l * .5} ${hx} ${hy}`);
  st(p, INK, 11); st(p, lg(X, Y, hx, hy, '#1c1822', '#3b3545'), 9); fill(el(X, Y, 5.5, 5.5), '#1c1822'); fill(el(hx + r, hy + 1 - r, 7 - r * .6, 4.8 + r * 1.2), lg(0, hy - 5, 0, hy + 6, '#48404f', '#1c1822')); if (r > .5) st(P(`M${hx + 3} ${hy + 2}l3.500 .6M${hx + 3.5} ${hy - 1}l3.500 -.2`), INK, .8);
  if (r > .3) al(r, () => st(P(`M${X + 6} ${Y - 5}Q${X + 13} ${Y - 5} ${hx - 5} ${hy - 5}`), RIM + 'aa', 1.1));
}
const curl = (a, b, k = 1, c = '#5f566c') => at(a, b, () => st(P('M-6 0Q-3 -4 0 0T6 0'), c, 1.3), k);
function ears(x, y, back, sun) {
  for (const s of [-1, 1]) at(s * 15 + x, -55 + y, () => {
    fill(P(`M${s * -9} -7C${s * -3} -24 ${s * 9} -32 ${s * 25} -31C${s * 28} -14 ${s * 22} 2 ${s * 9} 11Z`), s < 0 ? lg(-25, -30, 0, 8, '#433c4e', '#17131e') : lg(25, -30, 0, 8, '#2b2633', '#121017'));
    if (!back) { fill(P(`M${s * -3} -6C${s} -18 ${s * 10} -25 ${s * 21} -26C${s * 22} -13 ${s * 17} -2 ${s * 8} 6Z`), s === sun ? lg(s * 21, -26, s * 2, 4, '#f7a48c', '#a35a72', '#4a2c44') : lg(s * 21, -26, s * 2, 4, '#c9768a', '#7d4664', '#3a2438')); al(.6, () => st(P(`M${s} -4Q${s * 6} -14 ${s * 13} -19M${s * 5} 0Q${s * 10} -8 ${s * 17} -14`), '#e9b7ae', .8)); }
    st(P(`M${s * -6} -11C${s * -1} -23 ${s * 10} -31 ${s * 24} -30.500`), s === sun ? SUN : RIM, s === sun ? 1.5 : 1.2);
  });
}
const skull = 'M0 -69C20 -70 29 -58 28 -47C27 -38 16 -35 10 -29Q0 -22 -10 -29C-16 -35 -27 -38 -28 -47C-29 -58 -20 -70 0 -69Z';
function cat(x, y, d, t, sq, happy, m = {}) {
  const back = d === 'up', side = d === 'left' || d === 'right', flip = d === 'left' ? -1 : 1, sun = flip < 0 ? 1 : -1, wag = Math.sin(t / 520), br = Math.sin(t / 800) * .5, f = side ? 5 : 0;
  at(x, y + 16, () => {
    const tail = () => { const p = side ? P(`M-15 -5C-40 2 -46 -16 -38 -29C-33 -38 ${-36 + wag * 3} -46 ${-44 + wag * 5} -49`) : P(`M-12 -4C-44 5 -47 -18 -39 -30C-34 -39 ${-37 + wag * 3} -46 ${-44 + wag * 5} -49`); st(p, INK, 9.6); st(p, lg(-45, -50, -10, 0, '#3b3547', '#17131e'), 7.6); st(P(`M-41 -19C-42 -26 -36 -33 ${-37 + wag * 2} -40`), RIM + 'aa', 1.3); };
    const fur = lg(-24, -60, 22, 4, '#3b3547', '#1d1925', '#0d0b12');
    if (!back) tail();
    if (side) {
      fill(P('M-9 -42C-20 -36 -26 -20 -25 -8C-25 1 -17 5 -8 4L13 4C19 2 17 -10 15 -20C14 -30 13 -38 9 -43Z'), fur);
      fill(P('M-22 -8C-22 -20 -8 -20 -4 -10C-1 -2 -5 4 -12 4C-19 4 -22 0 -22 -8Z'), lg(-20, -18, -4, 4, '#2d2837', '#121017')); st(P('M-18 -14Q-10 -20 -5 -11'), '#5a5166', 1.3); fill(rr(-18, -.5, 16, 6.5, 3.2), lg(0, -1, 0, 6, '#37313f', '#16131b')); st(P('M-7 2.500v2.500M-4.500 2.300v2'), INK, .8);
      if (!m.reach) fill(P('M2 -28C1 -16 2 -8 1 1Q1 5.500 7 5.500T13 1.500C12 -8 13 -16 13 -27Z'), lg(3, -17, 8, 3, '#191520', '#332d3b')); if (!m.reach) st(P('M6 3v2M9 3v2'), INK, .8);
      curl(-13, -29); curl(-16, -23, .9); curl(-3, -24, .9, '#48404f'); curl(-9, -36, .8); st(P('M-12 -39C-21 -32 -25 -19 -25 -9'), flip < 0 ? RIM : SUN + 'cc', 1.5);
      if (m.tap) { const X = 38 + Math.max(0, Math.sin(t / 420)) * 5, p = P(`M7 -20Q22 -27 ${X - 4} -13`); st(p, INK, 11); st(p, lg(8, 0, X, 0, '#1c1822', '#3b3545'), 9); fill(el(7, -19.5, 7.5, 6.5), rg(7, -19.5, 2, 7.5, '#191520', '#19152000')); fill(el(X, -12, 6.2, 5.6), lg(0, -18, 0, -7, '#48404f', '#1c1822')); st(P(`M${X + 1} -10l3.500 .6M${X + 1.5} -13l3.700 -.2`), INK, .8); st(P(`M15 -27.500Q25 -28 ${X - 6} -17.500`), RIM + 'bb', 1.2); }
    } else {
      fill(P('M-9 -42C-15 -34 -20 -24 -23 -12C-25 0 -18 5 -10 4H10C18 5 25 0 23 -12C20 -24 15 -34 9 -42Z'), fur);
      if (!back) {
        for (const s of [-1, 1]) { st(P(`M${s * 20} -13Q${s * 13} -19 ${s * 11} -8`), '#4b4356', 1.2); fill(el(s * 14, 2, 7.5, 4), lg(0, -2, 0, 6, '#2d2837', '#121017')); }
        const leg = a => { fill(P(`M${a} -25C${a - .5} -14 ${a + .5} -6 ${a - 1} 1Q${a - 1} 6 ${a + 4.8} 6T${a + 10.5} 1C${a + 9} -6 ${a + 10} -14 ${a + 9.5} -25Z`), lg(0, -22, 0, 5, '#1b1722', '#38323f')); st(P(`M${a + 3.4} 3v2.400M${a + 6.4} 3v2.400`), INK, .8); };
        leg(-10.5); if (!m.reach) leg(1); curl(-5, -27, .8); curl(5, -23.5, .8, '#554d61');
      } else { for (const s of [-1, 1]) { fill(el(s * 11, 2, 8.5, 4.6), lg(0, -2, 0, 7, '#38323f', '#16131b')); st(P(`M${s * 19} -4Q${s * 17} -17 ${s * 7} -13`), '#4b4356', 1.2); } curl(-5, -30, .9); curl(6, -23, .9); curl(-6, -15, .9); }
      st(P('M-10 -40C-16 -32 -21 -21 -23 -10'), SUN + 'bb', 1.4); st(P('M10 -40C16 -32 21 -21 23 -10'), RIM + '99', 1.1);
    }
    // 头
    at(0, br, () => {
      ears(side ? 1 : 0, 0, back, sun); fill(P(skull), rg(sun * 9, -60, 2, 46, '#423b4d', '#1c1822', '#0f0c14')); st(P(sun < 0 ? 'M-27 -50C-26 -60 -18 -68 -6 -68.500' : 'M27 -50C26 -60 18 -68 6 -68.500'), SUN + 'cc', 1.4);
      if (back) { curl(-9, -52); curl(8, -50); curl(0, -42, .9); curl(1, -60, .85); return; }
      curl(-8, -63, .9, '#746a80'); curl(6, -64, .85, '#6a6076'); curl(-1, -58.5, .7, '#564e62');
      const F = f * .7; fill(P(`M${F - 11} -34C${F - 11} -41 ${F + 11} -41 ${F + 11} -34C${F + 11} -27 ${F + 4} -25.500 ${F} -25.500C${F - 4} -25.500 ${F - 11} -27 ${F - 11} -34Z`), lg(0, -41, 0, -26, '#4a4354', '#231e2a'));
      const blink = happy || (t % 5200 < 140 && !m.wide), wide = m.wide || 0;
      for (const e of [-12, 12]) { const X = f + e, Y = -47;
        if (blink) { st(P(`M${X - 6.5} ${Y + 2}Q${X} ${Y - 7} ${X + 6.5} ${Y + 2}`), '#ffd95a', 3); continue; }
        fill(el(X, Y, 14, 14), rg(X, Y, 8, 14, '#ffd34a55', '#ffd34a00')); fill(el(X, Y, 9.6, 9.3, e > 0 ? -.3 : .3), INK); const z = el(X, Y, 8.5, 8.3, e > 0 ? -.3 : .3); fill(z, rg(X + 1, Y + 4, 1, 11, '#fff2a0', '#ffc93c', '#d98a1c'));
        clip(z, () => { const px = X + (side ? 2.6 : 0) + (m.x || 0) * .95, py = Y + (m.y || 0); al(.45, () => fill(el(X, Y + 7, 6.5, 2.6), '#fffbd0')); fill(el(px, py, 3.3 + wide, 7), '#120b14');
          g.fillStyle = '#231c30'; if (wide < .8 && !m.lid) { const s = e < 0 ? 1 : -1; fill(P(`M${X - s * 11} ${Y - 9}L${X + s * 11} ${Y - 12}V${Y - 3.6}Q${X} ${Y - 7.6} ${X - s * 11} ${Y - 7.2}Z`), '#1c1822'); }
          if (m.lid) { g.fillStyle = '#1c1822'; g.fillRect(X - 11, Y - 11, 22, 21 * m.lid); st(P(`M${X - 10} ${Y - 11 + 21 * m.lid}h20`), INK, 1.2); } });
        if (!m.lid || m.lid < .3) fill(el(X - 2.4 + (m.x || 0) * .3, Y - 2.8, 2.3, 2.3), '#fff'); fill(el(X + 4, Y + 3.6, 1.1, 1.1), '#ffffffcc'); }
      fill(P(`M${F - 3.8} -38.500Q${F} -40.200 ${F + 3.8} -38.500Q${F + 2.5} -35 ${F} -34.600Q${F - 2.5} -35 ${F - 3.8} -38.500Z`), lg(0, -40, 0, -34, '#d58ba0', '#8d5570')); fill(el(F - 1.2, -38, 1.1, .6), '#ffe0e4');
      if (wide >= 1.8) { st(P(`M${F} -34.600V-33`), '#d3a3b8', 1.3); fill(el(F, -30.6, 2.2, 2.6), '#7d3f55'); }
      else if (side || m.tap) { st(P(`M${F} -34.600V-32.800M${F - 6} -31.500Q${F - 2.5} -29 ${F} -32.800Q${F + 4} -28.500 ${F + 8.5} -33.500`), '#d3a3b8', 1.3); fill(P(`M${F + 3.2} -30.700l1.500 3.200l1.300 -3.200z`), '#fff'); }
      else { st(P(`M${F} -34.600V-32.800M${F - 6} -32Q${F - 3} -28.800 ${F} -32.800Q${F + 3} -28.800 ${F + 6} -32`), '#d3a3b8', 1.3); fill(P(`M${F + 1.8} -30.500l1.400 2.900l1.200 -2.900z`), '#fff'); }
      for (const s of [-1, 1]) for (const k of [0, 1]) st(P(`M${F + s * 9} ${-35 + k * 3.5}q${s * 7} ${-4 + k * 2} ${s * 13} ${1 + k * 2}`), '#d9cdea', .9);
    });
    if (back) tail();
  }, flip * (1 + sq), 1 - sq);
}

/* ---------- 片头和结局用的房间（平视） ---------- */
// 平视的木地板：从 y 往下，越近越宽
function boards(y, x0, x1) {
  g.fillStyle = lg(0, y, 0, y + 130, '#b87a55', '#d39a6c'); g.fillRect(x0, y, x1 - x0, 800);
  for (let n = 0; n < 14; n++) { const a = y + n * 26 + n * n, b = y + (n + 1) * 26 + (n + 1) ** 2; for (let x = x0 - rnd(n) * 200, i = 0; x < x1; i++) { const w = 150 + rnd(n * 5 + i) * 130; al(.3, () => { g.fillStyle = TONE[Math.floor(rnd(n * 13 + i * 5) * 5)]; g.fillRect(x, a, w, b - a); }); for (let k = 0; k < 3; k++) al(.16, () => st(P(`M${x} ${a + 5 + k * 8}q${w / 3} ${rnd(k + i) * 4 - 2} ${w} 0`), '#7a3f2a', .8)); st(P(`M${x + w} ${a}V${b}`), '#8a4c3288', 1); x += w; } st(P(`M${x0} ${a + 1}H${x1}`), '#f3c49666', 1); st(P(`M${x0} ${b - .3}H${x1}`), '#8a4c32aa', 1); }
  g.fillStyle = lg(0, y, 0, y + 16, '#5a221a66', '#5a221a00'); g.fillRect(x0, y, x1 - x0, 16);
}
const curtain = (x, y, w, h, s) => { const p = P(`M${x} ${y}H${x + w}Q${x + w + s * 5} ${y + h * .6} ${x + w - s * 4} ${y + h}H${x + s * 3}Z`); fill(p, lg(x, 0, x + w, 0, '#e89a72', '#c9674e', '#e08a64', '#b5533f')); clip(p, () => { for (let i = 1; i < 4; i++) st(P(`M${x + w * i / 4} ${y}Q${x + w * i / 4 + s * 4} ${y + h / 2} ${x + w * i / 4} ${y + h}`), i % 2 ? '#8f3a3055' : '#ffd0a877', 2); }); };
function den() {
  backdrop('den', g.canvas.width, g.canvas.height, () => {
    wallpaper(-700, -800, 1400, 870); g.fillStyle = lg(0, 60, 0, 71, '#fff7ea', '#d8bda6'); g.fillRect(-700, 60, 1400, 11); g.fillStyle = '#7c4a3c'; g.fillRect(-700, 70, 1400, 1.4); boards(71, -700, 700);
    soft(rr(-194, -188, 226, 152, 3), '#5a2b3a88', 7); fill(rr(-197, -191, 228, 152, 4), lg(0, -190, 0, -40, '#fffaf0', '#e8d5c2')); skyline(-190, -184, 214, 138); glint(-190, 100, -184, 138); glint(-82, 104, -184, 138); g.fillStyle = '#f3e4d2'; g.fillRect(-86, -184, 6, 138); g.fillRect(-190, -120, 214, 4);
    curtain(-216, -196, 34, 170, 1); curtain(16, -196, 34, 170, -1); fill(rr(-224, -202, 282, 9, 4.5), lg(0, -202, 0, -193, '#a86d50', '#6d4039')); soft(rr(-200, -42, 234, 8, 2), '#5a2b3a88', 5); fill(rr(-206, -47, 246, 9, 3), lg(0, -47, 0, -38, '#fffdf6', '#e2cbb6'));
    plant(-150, -47, .75, 2); plant(-126, -47, .5, 7);
    // 沙发上方的照片和柜子旁的挂画
    at(112, -108, () => { soft(rr(-23, -27, 50, 60, 2), '#5a2b3a88', 5); fill(rr(-25, -30, 50, 60, 2), lg(-25, 0, 25, 0, '#a86d50', '#6d4039')); fill(rr(-20, -25, 40, 50, 1), '#fff3dc'); fill(el(0, 6, 10, 8), '#e2694e'); for (const [a, b] of [[-11, -5], [-4, -11], [4, -11], [11, -5]]) fill(el(a, b, 3.6, 4.8), '#e2694e'); });
    // 地毯和阳光
    soft(el(-18, 126, 210, 30), '#5a221a88', 6); fill(el(-20, 122, 212, 31), lg(0, 92, 0, 152, '#f0d8b8', '#fbeed6')); st(el(-20, 122, 202, 27.5), '#c96a4f', 3); st(el(-20, 122, 193, 24.5), '#5e8b83', 1.4);
    mode('soft-light', () => soft(P('M-180 72H10L100 190H-120Z'), '#ffe2a6ee', 5));
    under(176, 86, 134, 12, '74,28,28', .6);
    // 矮柜
    fill(rr(68, 30, 108, 53, [0, 0, 4, 4]), lg(0, 30, 0, 84, '#8c4a35', '#6a3229')); const d = rr(78, 44, 88, 32, 3); fill(d, lg(0, 44, 0, 76, '#b06446', '#8f4b37')); st(d, '#4f241d', 1.4); st(P('M82 46H162'), '#e29a72', 1); fill(rr(111, 56, 22, 5, 2.5), lg(0, 56, 0, 61, '#ffe0a0', '#c98b3e')); wood(rr(66, 6, 112, 31, 5), 66, 6, 112, 31, '#d08258', '#a95a3d', '#7a3626'); st(P('M70 7.500H174'), '#f7bd8c', 2); st(P('M70 36H174'), '#5a261c', 2);
    // 高柜
    fill(rr(178, -54, 108, 138, [0, 0, 4, 4]), lg(0, -50, 0, 84, '#47756f', '#2f5355')); const col = ['#f2b84f', '#e2694e', '#f7ead2', '#6fb5ac', '#b8445a', '#8f6bb0'];
    for (const y of [-40, 22]) { const s = rr(186, y, 92, 54, 3); fill(s, lg(0, y, 0, y + 54, '#17282f', '#2b454a')); clip(s, () => { let b = 190; for (let i = 0; i < 9 && b < 272; i++) { if (i === (y > 0 ? 2 : 6)) { plant(b + 12, y + 54, .72, i); b += 26; continue; } const w = 8 + rnd(i + y) * 5, h = 30 + rnd(i * 3 + y) * 15; at(b, y + 54, () => { fill(rr(0, -h, w, h, 1.2), col[(i * 5 + (y > 0 ? 2 : 0)) % 6]); al(.35, () => { g.fillStyle = '#fff'; g.fillRect(1, 1 - h, 1.3, h); g.fillStyle = '#200c1c'; g.fillRect(w - 1.8, -h, 1.8, h); }); al(.7, () => { g.fillStyle = '#fff3d0'; g.fillRect(1.5, 6 - h, w - 3, 1.6); }); }); b += w + 1.3; } g.fillStyle = lg(0, y, 0, y + 16, '#0c161ccc', '#0c161c00'); g.fillRect(186, y, 92, 16); }); st(P(`M187 ${y + 54}H277`), '#8fc0b2', 1.5); }
    fill(rr(177, -79, 110, 32, 5), lg(178, -78, 286, -48, '#a9d0bd', '#6da298')); st(P('M182 -77.500H282'), '#e3f5e0', 2); st(P('M182 -48H282'), '#2f5a58', 2.4);
    mode('screen', () => { const p = P('M-190 -184H24L190 230H-60Z'); g.fillStyle = lg(-80, -150, 40, 200, '#ffc87a30', '#ffc87a00'); g.fill(p); });
  });
  bed(-160, 66);
}
function night(T, hr) {                        // 结局：加班到深夜的书房。最后还会盖一层夜色，所以这里按白天的亮度画
  wallpaper(-700, -800, 1400, 868); g.fillStyle = lg(0, 64, 0, 75, '#fff7ea', '#d8bda6'); g.fillRect(-700, 64, 1400, 11); g.fillStyle = '#7c4a3c'; g.fillRect(-700, 74, 1400, 1.4); sprite('nightfloor', 0, 75, -420, 0, 420, 260, () => boards(0, -420, 420));
  fill(rr(-264, -264, 408, 230, 4), lg(0, -264, 0, -36, '#fffaf0', '#dcc6b8')); clip(rr(-254, -254, 388, 210, 2), () => {
    g.fillStyle = lg(0, -254, 0, -44, '#1a1f4e', '#474a8c', '#8a6a9e'); g.fillRect(-254, -254, 388, 210); fill(el(-196, -206, 46, 46), rg(-196, -206, 12, 46, '#fff3cf55', '#fff3cf00')); fill(el(-196, -206, 16, 16), rg(-200, -210, 2, 18, '#fffbe8', '#ffe3a4')); fill(el(-189, -211, 13.5, 13.5), '#232a5c');
    for (let i = 0; i < 26; i++) { const X = -250 + rnd(i) * 380, Y = -250 + rnd(i + 30) * 90; if (Math.hypot(X + 196, Y + 206) > 22) al(.5 + Math.sin(now / 600 + i * 2) * .35, () => fill(el(X, Y, .7 + rnd(i + 9), .7 + rnd(i + 9)), '#fff')); }
    for (let i = 0; i < 14; i++) { const h = 50 + rnd(i + 4) * 80; g.fillStyle = '#343873'; g.fillRect(-262 + i * 30, -44 - h, 26, h); }
    [[-254, 62], [-206, 96], [-160, 48], [-112, 118], [-58, 70], [-8, 104], [44, 56], [88, 88]].forEach(([x, h], n) => { g.fillStyle = lg(x, 0, x + 46, 0, n % 2 ? '#232755' : '#2a2f62', '#151938'); g.fillRect(x, -44 - h, 46, h); g.fillStyle = '#4a4f88'; g.fillRect(x, -44 - h, 46, 1.5);
      for (let a = 0; a < 3; a++) for (let b = 0; b * 15 + 14 < h; b++) { const on = (n * 7 + a * 5 + b * 3) % 4 === 0 && T < 9 + (n * 5 + a * 3 + b) % 9; g.fillStyle = on ? '#ffd98a' : '#3a3f74'; g.fillRect(x + 7 + a * 13, -38 - h + b * 15, 6, 8); if (on) fill(el(x + 10 + a * 13, -34 - h + b * 15, 9, 9), rg(x + 10 + a * 13, -34 - h + b * 15, 1, 9, '#ffd98a66', '#ffd98a00')); } });
  });
  g.fillStyle = '#f0e0d0'; g.fillRect(-64, -254, 6, 210); curtain(-292, -268, 44, 236, 1); curtain(128, -268, 44, 236, -1); fill(rr(-300, -276, 480, 10, 5), lg(0, -276, 0, -266, '#a86d50', '#6d4039')); fill(rr(-274, -45, 428, 10, 3), lg(0, -45, 0, -35, '#fffdf6', '#dcc6b8')); plant(96, -45, .9, 3); plant(68, -45, .55, 6);
  at(206, -140, () => { soft(el(3, 5, 27, 27), '#5a2b3a88', 5); fill(el(0, 0, 27, 27), lg(-20, -20, 20, 22, '#c07a55', '#6d4039')); fill(el(0, 0, 22, 22), lg(0, -22, 0, 22, '#fffaf0', '#f0dcc6')); for (let n = 0; n < 12; n++) fill(el(Math.sin(n * Math.PI / 6) * 18, -Math.cos(n * Math.PI / 6) * 18, n % 3 ? 1 : 1.8, n % 3 ? 1 : 1.8), '#5a3a3a'); for (const [a, l, w] of [[hr / 12, 11, 3.5], [hr % 1, 16, 2.2]]) st(P(`M0 0L${Math.sin(a * T7) * l} ${-Math.cos(a * T7) * l}`), '#3a2430', w); fill(el(0, 0, 2.4, 2.4), '#e2694e'); });
}
function desk() { sprite('desk', 0, 0, -210, -24, 210, 176, () => {
  soft(rr(-196, 146, 376, 12, 6), '#4a1c1caa', 7); for (const x of [-186, 158]) fill(rr(x, 44, 13, 112, 2), lg(x, 0, x + 13, 0, '#8c4a35', '#57291f'));
  fill(rr(-196, 36, 376, 18, 3), lg(0, 38, 0, 54, '#8c4a35', '#5f2d23')); fill(rr(70, 40, 74, 11, 2), '#a75c40'); fill(rr(97, 43.5, 20, 4, 2), '#f0c274'); wood(rr(-201, 0, 386, 40, 6), -200, 0, 384, 40, '#d08258', '#a95a3d', '#7a3626'); st(P('M-196 1.500H180'), '#f7bd8c', 2); st(P('M-196 39H180'), '#5a261c', 2.2);
  soft(P('M-158 14L-110 11L-104 30L-156 33Z'), '#4a1c1c88', 2); fill(P('M-160 12L-112 9L-106 28L-158 31Z'), '#fff6e2'); for (const q of [15, 19, 23]) st(P(`M-152 ${q + 1}L-116 ${q - 1}`), '#b99a84', 1.4); st(P('M-104 12L-92 28'), '#e2694e', 3); st(P('M-92 28l1.500 2'), '#5a3a3a', 1.6);
  soft(rr(-74, 20, 82, 12, 4), '#4a1c1caa', 4); fill(rr(-73, -17, 78, 46, 5), lg(-72, -16, 4, 30, '#f3ecef', '#b9aab6')); st(P('M-68 -15.500H0'), '#fff', 1.4); fill(rr(-77, 26, 86, 6, 3), lg(0, 26, 0, 32, '#e6dce2', '#9c8d9a')); fill(el(-34, 8, 5.4, 4.3), '#a08fa0'); for (const [a, b] of [[-6.5, 3], [-2.4, 0], [2.4, 0], [6.5, 3]]) fill(el(-34 + a, b, 1.9, 2.4), '#a08fa0');
}); }

Draw.skins.new = { use(ctx, t) { g = ctx; now = t; }, room, floor, trim, light, block, piano, obstacle, bed, puddle, card, carton, cup, robot, cuke, tunnel, guitar, torch, chair, arm, owner, friend, hold, paw, cat, shade, mark, lost, face, route: ['#1f5f6b', .5], den, night, desk };
}
