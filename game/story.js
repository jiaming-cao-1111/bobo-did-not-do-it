// 过场动画：画面只由时间 T（秒）决定，所以能跳、能停、能逐帧检查。
{
const END = 34.5;
// 镜头：[开始时间, 起始取景, 结束取景]，取景是 [中心x, 中心y, 宽, 高]；桌面后沿是 y = 0
const SHOTS = [
  [0, [20, -20, 660, 370], [15, -25, 560, 315]],         // 深夜，还在加班
  [4.8, [25, -28, 370, 208], [30, -26, 350, 197]],       // 喵。
  [9, [45, -62, 450, 253], [45, -58, 430, 242]],         // 时间一点点过去
  [13.6, [104, -20, 210, 118], [106, -20, 180, 101]],    // 特写：看看 cjm，看看杯子
  [17.4, [100, -14, 270, 152], [112, -10, 250, 141]],    // 推
  [21.8, [100, -10, 250, 141], [100, -10, 250, 141]],    // 黑屏，哐当
  [23, [25, -30, 330, 186], [30, -30, 300, 169]],        // 终于回头了
  [27.4, [84, -44, 230, 129], [84, -46, 210, 118]],      // 啵啵学会了一件事
  [31, [84, -46, 210, 118], [84, -46, 210, 118]],        // 片名
];
const CAPS = [[.6, 4.4, '夜里十一点，cjm 还在加班。'], [9.2, 13.3, '啵啵等了很久。'], [24.8, 27.2, '这是今晚，cjm 第一次看它。'], [27.8, 30.8, '啵啵学会了一件事。']];
const cat0 = 84;                                 // 啵啵在桌上的位置

function draw(ctx, W, H, T, calm) {
  const K = Draw.kit(ctx), { box, oval, poly, line, heart, cat, owner, cup, puddle, torch, guitar, chair, ease, cl, lerp } = K, g = ctx;
  const seg = (a, b) => ease(cl((T - a) / (b - a))), on = (a, b) => T >= a && T < b, ms = T * 1000;
  let i = SHOTS.length - 1; while (SHOTS[i][0] > T) i--;
  const [t0, A, B] = SHOTS[i], k = calm ? 0 : ease(cl((T - t0) / ((SHOTS[i + 1]?.[0] ?? END) - t0))), [cx, cy, cw, ch] = A.map((a, n) => lerp(a, B[n], k));
  const z = Math.min(W / cw, H / ch), warm = seg(23, 25.5);
  g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#0b0a12'; g.fillRect(0, 0, W, H);
  const text = (s, x, y, size, c, a = 'center') => { g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; g.textAlign = a; g.fillStyle = c; g.fillText(s, x, y); };

  if (i === 5) {                                 // 黑屏：只给声音和一个词
    const a = cl((T - 22.1) / .08); if (T < 22.1) return;
    g.translate(W / 2, H / 2); if (!calm) g.translate(Math.sin(ms / 14) * 10 * (1 - cl((T - 22.1) / .4)), 0); g.scale(1 + .25 * (1 - a), 1 + .25 * (1 - a)); g.rotate(-.05);
    text('哐当！', 0, W * .05, W * .16, '#fff6e0'); return;
  }
  if (i === 8) {                                 // 片名
    const a = seg(31.2, 32); g.globalAlpha = a; g.fillStyle = '#ffca3a'; g.fillRect(0, 0, W, H); const u = Math.min(W / 420, H / 236);
    g.translate(W / 2, H / 2); g.scale(u, u); text('不是啵啵干的', 0, 62, 54, '#2a2230'); g.scale(1.25, 1.25); cat(0, -12, 'down', 1000, 0, T > 32.4, {}); g.globalAlpha = 1; return;
  }
  g.translate(W / 2, H / 2); g.scale(z, z); g.translate(-cx, -cy);

  // ---- 房间 ----
  g.fillStyle = '#c3bab0'; g.fillRect(-700, -800, 1400, 880);
  g.fillStyle = '#f7f4ee'; g.fillRect(-700, 66, 1400, 9);
  g.fillStyle = '#bb9878'; g.fillRect(-700, 75, 1400, 800); g.fillStyle = '#a88464'; for (let n = 0; n < 16; n++) g.fillRect(-700, 75 + n * 26 + n * n, 1400, 2);
  // 夜里的大窗
  box(-262, -262, 404, 226, 3, '#ebe6df'); const sky = g.createLinearGradient(0, -254, 0, -44); sky.addColorStop(0, '#1b2350'); sky.addColorStop(1, '#5a5f9c'); g.fillStyle = sky; g.fillRect(-254, -254, 388, 210);
  oval(-196, -206, 15, 15, '#fdf3cf'); oval(-189, -210, 13, 13, '#222a58');
  for (const [x, y] of [[-150, -232], [-104, -214], [-20, -238], [40, -220], [98, -236], [-60, -190], [70, -186]]) oval(x, y, 1.4, 1.4, '#ffffffcc');
  [[-254, 62], [-206, 96], [-160, 48], [-112, 118], [-58, 70], [-8, 104], [44, 56], [88, 88]].forEach(([x, h], n) => {
    g.fillStyle = n % 2 ? '#141a3c' : '#1c2349'; g.fillRect(x, -44 - h, 46, h);
    for (let a = 0; a < 3; a++) for (let b = 0; b * 15 + 14 < h; b++) if ((n * 7 + a * 5 + b * 3) % 4 === 0 && T < 9 + (n * 5 + a * 3 + b) % 9) { g.fillStyle = '#ffd98a'; g.fillRect(x + 7 + a * 13, -38 - h + b * 15, 6, 8); }   // 夜深了，对面的灯一盏盏灭掉
  });
  g.fillStyle = '#ebe6df'; g.fillRect(-64, -254, 5, 210); box(-272, -274, 424, 24, 3, '#e4e0d8'); box(-274, -44, 428, 9, 2, '#f7f4ee');
  // 挂钟：11 点走到快 1 点
  const hr = 11 + seg(9, 13.4) * 1.8, kx = 206, ky = -140; oval(kx + 2, ky + 3, 27, 27, '#5a2b1a33'); oval(kx, ky, 26, 26, '#26222d'); oval(kx, ky, 22, 22, '#fffaf0');
  for (let n = 0; n < 12; n++) oval(kx + Math.sin(n * Math.PI / 6) * 18, ky - Math.cos(n * Math.PI / 6) * 18, 1.3, 1.3, '#26222d');
  for (const [a, l, w] of [[hr / 12, 11, 3.5], [hr % 1, 16, 2.2]]) line('#26222d', w, () => { g.moveTo(kx, ky); g.lineTo(kx + Math.sin(a * 6.283) * l, ky - Math.cos(a * 6.283) * l); });
  guitar(-248, 92); torch(262, 96);

  // ---- cjm ----
  const look = T >= 23.2, typing = T < 22, tap = typing && !calm ? Math.abs(Math.sin(ms / 95)) * .8 : 0;
  chair(-34, 52);
  const mood = look ? { reach: true, brow: T < 24.8 ? 3 : 1, mouth: T < 24.8 ? 'o' : 'smile', x: .5, y: .4 } : { y: 1.2, lid: .35 };
  owner(-34, 42 + tap, look ? 'right' : 'down', look ? 1000 : ms, 0, mood);
  // ---- 书桌 ----
  g.fillStyle = '#5a2b1a33'; g.fillRect(-196, 150, 384, 16);
  for (const x of [-186, 158]) { g.fillStyle = '#26222d'; g.fillRect(x, 44, 12, 112); }
  g.fillStyle = '#80472f'; g.fillRect(-200, 0, 384, 40); g.fillStyle = '#a86b4e'; g.fillRect(-200, 0, 384, 2.5); g.fillStyle = '#5c301f'; g.fillRect(-200, 40, 384, 13);
  poly('#f3ead8', [-160, 12], [-112, 9], [-106, 28], [-158, 31]); line('#b9ab93', 1.5, () => { for (const q of [15, 19, 23]) { g.moveTo(-152, q + 1); g.lineTo(-116, q - 1); } });
  oval(-34, 31, 48, 5, '#5a2b1a44'); box(-72, -16, 76, 45, 4, '#c9ced2'); box(-76, 26, 84, 5, 2, '#aeb5ba'); oval(-34, 8, 5, 4, '#9aa1a7'); for (const [a, b] of [[-6, 3], [-2.3, 0], [2.3, 0], [6, 3]]) oval(-34 + a, b, 1.8, 2.3, '#9aa1a7');

  // ---- 杯子：推一下，停一下，再推一下 ----
  const push = seg(18.3, 18.8) * 13 + seg(19.4, 19.9) * 13 + seg(20.6, 21) * 12, cupX = 136 + push, fall = cl((T - 20.95) / .6);
  const drop = () => { if (T < 21.7) cup(cupX + fall * 26, 20 + fall * fall * 150, fall * 1.9); };
  if (T < 21.8) drop(); else { puddle(214, 142, .8); for (const [x, y, r] of [[184, 150, 0], [236, 128, 2], [206, 160, 4]]) { g.save(); g.translate(x, y); g.rotate(r); poly('#fff', [-7, 5], [7, 3], [0, -8]); g.restore(); } }

  // ---- 啵啵 ----
  const hop = cl((T - 3.7) / .7); let x = cat0, y = 10, d = 'left', m = {}, sq = 0, happy = false;
  if (T < 4.4) { x = lerp(214, cat0, ease(hop)); y = lerp(128, 10, hop) - Math.sin(hop * 3.14) * 62; m = { y: -2.5 }; sq = hop > 0 && hop < 1 ? -.1 : 0; }
  else if (T < 9) { x -= seg(6.4, 7) * 14 - seg(8.2, 8.8) * 14; sq = on(4.4, 4.6) ? .12 : 0; m = { lid: seg(8, 8.6) * .3 }; }
  else if (T < 13.6) {                           // 坐到电脑前面，又被挪开
    const a = seg(9.3, 9.8), b = seg(11.5, 12.3); x = lerp(lerp(cat0, -30, a), cat0, b); y = 10 + a * (1 - b) * 10 - (b > 0 && b < 1 ? 5 : 0) - Math.sin(cl((T - 9.3) / .5) * 3.14) * 16; d = a > .5 && b < 1 ? 'down' : 'left'; m = { lid: b ? .45 : .1 };
  }
  else if (T < 17.4) { d = 'down'; const c = seg(15.4, 15.8); m = { x: lerp(-4, 4.5, c), y: lerp(-1, 2, c), lid: c ? .12 * (1 - c) : .4, wide: c * 1.5 }; }
  else if (T < 21.8) { d = 'down'; const c = Math.max(seg(17.8, 18.1) * (1 - seg(20.95, 21.1)), 0); m = { x: lerp(4.5, -4.5, c), y: lerp(2, -1, c), lid: .22 * c, wide: 1 }; if (T > 20.95) m.x = 4.5; m.reach = true; }
  else if (T < 27.4) { happy = T > 26; m = { x: -3.5, wide: T < 25 ? 3 : 2 }; }
  else { d = 'down'; m = { x: lerp(-3, 4.5, seg(29.6, 30)), y: 1, wide: 1.5 }; happy = T < 29; }
  oval(x + 3, y + 19, 24, 7, '#2a100833');
  cat(x, y, d, calm ? 1000 : ms, sq, happy, m);
  if (m.reach) {                                 // 伸爪：就是右前腿抬起来，不是多一只
    const r = seg(17.9, 18.3) * (1 - seg(21, 21.25)), px = lerp(x + 6, cupX - 21, r), py = lerp(y + 17, y + 3, r);
    line('#393442', 9, () => { g.moveTo(x + 5.5, y - 4); g.quadraticCurveTo(lerp(x + 5.5, x + 18, r), lerp(y + 6, y - 14, r), px, py - 2 * (1 - r)); }); oval(px, py + (1 - r), 7, lerp(4.5, 6, r), '#393442');
  }
  if (look) {                                    // cjm 的右手：先搭在桌上，再伸过去摸摸头
    const r = seg(25.4, 26), s = calm ? 0 : Math.sin(ms / 210) * 5 * r, hx = lerp(16, x - 4 + s, r), hy = lerp(8, y - 54, r);
    line('#1f1b25', 13, () => { g.moveTo(-20, -28); g.quadraticCurveTo(lerp(-6, 26, r), lerp(-16, -34, r), hx - 15, hy + 2); }); line('#37313f', 5, () => { g.moveTo(hx - 15, hy - 3); g.lineTo(hx - 15, hy + 7); }); oval(hx - 4, hy, 11, 6.5, '#f3d0b5');
  }

  // ---- 灯光：夜色盖住一切，再点亮屏幕和落地灯 ----
  g.save(); g.globalCompositeOperation = 'multiply'; g.fillStyle = `rgb(${lerp(122, 242, warm)},${lerp(128, 214, warm)},${lerp(184, 190, warm)})`; g.fillRect(-700, -800, 1400, 1700);
  g.globalCompositeOperation = 'screen'; const glow = (X, Y, r, c) => { const s = g.createRadialGradient(X, Y, 0, X, Y, r); s.addColorStop(0, c); s.addColorStop(1, '#0000'); g.fillStyle = s; g.fillRect(X - r, Y - r, r * 2, r * 2); };
  glow(-34, -34, 92, `rgba(120,170,255,${(calm ? .34 : .32 + Math.sin(ms / 330) * .03) * (1 - warm)})`); glow(262, 10, 175, `rgba(255,176,84,.46)`); g.globalCompositeOperation = 'overlay'; glow(60, -20, 260, `rgba(255,190,130,${warm * .22})`); g.restore();
  // 眼睛在暗处也要亮：只把眼睛那两块重画一遍
  g.save(); g.beginPath(); for (const e of [-12, 12]) g.ellipse(x + (d === 'left' ? -1 : 1) * ((d === 'down' ? 0 : 5) + e), y + 16 - 47 * (1 - sq), 9.5, 9.5, 0, 0, 7); g.clip(); g.globalAlpha = .75 * (1 - warm); cat(x, y, d, calm ? 1000 : ms, sq, happy, m); g.restore();

  // ---- 气泡 ----
  const say = (s, X, Y, a, b, size = 21) => {
    if (!on(a, b)) return; const p = calm ? 1 : Math.min(1, (T - a) / .16); g.save(); g.translate(X, Y); g.scale(.7 + .3 * p, .7 + .3 * p);
    g.font = `${size}px "ZCOOL KuaiLe","PingFang SC",sans-serif`; const w = g.measureText(s).width + 24, h = size + 17; box(-w / 2, -h - 9, w, h, 13, '#fff'); poly('#fff', [-7, -11], [7, -11], [0, 1]); text(s, 0, -19, size, '#2a2230'); g.restore();
  };
  say('喵。', 84, -80, 5.2, 6.7); say('乖，马上就好。', -34, -82, 7, 8.9); say('喵——', -30, -70, 10, 11.3); say('等一下哦。', -34, -82, 11.6, 13.4); say('啵啵！！', -30, -82, 23.3, 24.8, 26);
  if (T >= 28.6) {                               // 它想明白了：杯子 → 爱心
    const p = seg(28.6, 29), X = 144, Y = -78; g.globalAlpha = p; for (const [a, b, r] of [[116, -52, 3], [122, -60, 4.5]]) oval(a, b, r, r, '#fff'); box(X - 36, Y - 20, 80, 40, 20, '#fff');
    g.save(); g.translate(X - 15, Y + 1); g.scale(.5, .5); cup(0, 8); g.restore(); if (T > 29.3) { text('=', X + 5, Y + 6, 17, '#2a2230'); heart(X + 25, Y - 1, 9 + (calm ? 0 : Math.sin(ms / 180)), '#e5432f'); } g.globalAlpha = 1;
  }
  const dark = Math.max(1 - seg(0, 1), seg(30.6, 31)); if (dark) { g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = `rgba(11,10,18,${dark})`; g.fillRect(0, 0, W, H); }
}

// ---- 声音：键盘声一直响，杯子碎了才停 ----
function sound(ac) {
  const out = ac.createGain(); out.connect(ac.destination);
  const note = (m, d = 1.6, v = .13) => { const f = 440 * 2 ** ((m - 69) / 12); for (const [h, w, l] of [[1, v, d], [2, v * .3, d * .5]]) { const o = ac.createOscillator(), a = ac.createGain(), t = ac.currentTime; o.type = 'triangle'; o.frequency.value = f * h; a.gain.setValueAtTime(.001, t); a.gain.linearRampToValueAtTime(w, t + .012); a.gain.exponentialRampToValueAtTime(.001, t + l); o.connect(a).connect(out); o.start(t); o.stop(t + l); } };
  const noise = (d, hz, v) => { const t = ac.currentTime, b = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 3; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), a = ac.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = hz; a.gain.value = v; s.connect(f).connect(a).connect(out); s.start(t); };
  const meow = (len = .5, v = .22) => { const o = ac.createOscillator(), f = ac.createBiquadFilter(), a = ac.createGain(), t = ac.currentTime; o.type = 'sawtooth'; f.type = 'bandpass'; f.Q.value = 3; o.frequency.setValueAtTime(480, t); o.frequency.linearRampToValueAtTime(760, t + len * .3); o.frequency.linearRampToValueAtTime(420, t + len); f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1900, t + len * .35); f.frequency.linearRampToValueAtTime(600, t + len); a.gain.setValueAtTime(.001, t); a.gain.linearRampToValueAtTime(v, t + .08); a.gain.linearRampToValueAtTime(.001, t + len); o.connect(f).connect(a).connect(out); o.start(t); o.stop(t + len + .02); };
  const ev = [];
  for (let t = .4, i = 0; t < 21.6; t += [.11, .13, .1, .17, .12, .42, .1, .15, .6][i++ % 9]) ev.push([t, () => noise(.025, 1800 + i % 3 * 700, .07)]);
  for (const [t, m] of [[.8, 57], [1.8, 64], [2.8, 60], [5, 57], [7.2, 62], [9.4, 57], [10.2, 60], [11, 64], [11.8, 62], [12.6, 60], [14.2, 52], [16, 53]]) ev.push([t, () => note(m)]);
  for (const t of [18.3, 19.4, 20.6]) ev.push([t, () => noise(.16, 500, .09)]);
  ev.push([5.2, () => meow()], [10, () => meow(.8)], [22.1, () => { noise(.35, 2200, .4); [98, 102, 106, 100].forEach(m => note(m, .3, .05)); }], [26.2, () => meow(.35, .14)]);
  for (const [t, m] of [[24.9, 60], [25.3, 64], [25.7, 67], [26.1, 72], [27.6, 65], [28, 69], [28.4, 72], [29.3, 67], [29.7, 71], [30.1, 74], [31.4, 60], [31.4, 64], [31.4, 67], [31.8, 72], [32.2, 76]]) ev.push([t, () => note(m, 2.2)]);
  return { ev: ev.sort((a, b) => a[0] - b[0]), stop() { const t = ac.currentTime; out.gain.setValueAtTime(1, t); out.gain.linearRampToValueAtTime(0, t + .15); } };
}

const CSS = `#story{position:fixed;inset:0;z-index:20;background:#0b0a12;color:#fff6e0;display:grid;align-content:center;justify-items:center;gap:14px;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
#story canvas{display:block;cursor:inherit;touch-action:manipulation}#story p{margin:0;min-height:34px;font:23px/34px "ZCOOL KuaiLe","PingFang SC",sans-serif;text-align:center;padding:0 16px}
#story button{position:absolute;right:max(14px,env(safe-area-inset-right));top:max(14px,env(safe-area-inset-top));color:#fff6e0;background:#ffffff26;box-shadow:none;border:0;border-radius:12px;min-height:46px;padding:0 16px;font:700 16px/1 "PingFang SC",sans-serif;cursor:pointer}`;
globalThis.Story = {
  END, SHOTS,
  // 播放开场。ac 是已经由点击唤醒的 AudioContext，静音时传 null；播完或跳过后调用 done
  play({ ac = null, done = () => {} } = {}) {
    const el = document.createElement('div'); el.id = 'story'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', '开场动画');
    el.innerHTML = `<style>${CSS}</style><canvas aria-hidden="true"></canvas><p aria-live="polite"></p><button>跳过</button>`; document.body.append(el);
    const cv = el.querySelector('canvas'), cap = el.querySelector('p'), ctx = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)').matches, au = ac && sound(ac);
    let T = 0, last = 0, raf = 0, ended = false;
    const fit = () => { const w = innerWidth, h = innerHeight - 120, r = Math.max(w < h ? 1.0 : 1.4, Math.min(16 / 9, w / h)), cw = Math.min(w, h * r), d = Math.min(2, devicePixelRatio || 1); cv.style.width = cw + 'px'; cv.style.height = cw / r + 'px'; cv.width = Math.round(cw * d); cv.height = Math.round(cw / r * d); };
    const show = () => { draw(ctx, cv.width, cv.height, T, calm); const c = CAPS.find(([a, b]) => T >= a && T < b)?.[2] || ''; if (cap.textContent !== c) cap.textContent = c; };
    const end = () => { if (ended) return; ended = true; cancelAnimationFrame(raf); au?.stop(); removeEventListener('resize', fit); removeEventListener('keydown', keys, true); el.remove(); done(); };
    const seek = t => { T = t; show(); }, next = () => { const s = SHOTS.find(s => s[0] > T + .05); s ? seek(s[0]) : end(); };
    const keys = e => { if (e.metaKey || e.ctrlKey || e.altKey || e.code === 'Tab') return; e.stopPropagation(); if (e.code === 'Escape') end(); else if ((e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowRight') && !e.repeat && e.target.tagName !== 'BUTTON') { e.preventDefault(); next(); } };
    const loop = now => { const dt = last ? Math.min(.1, (now - last) / 1000) : 0; last = now; const p = T; T += dt; if (au) for (const [t, f] of au.ev) if (t > p && t <= T) f(); if (T >= END) return end(); show(); raf = requestAnimationFrame(loop); };
    el.querySelector('button').addEventListener('click', e => { e.stopPropagation(); end(); }); el.addEventListener('click', next); addEventListener('keydown', keys, true); addEventListener('resize', fit);
    fit(); show(); raf = requestAnimationFrame(loop);
    return { seek, end, pause: () => cancelAnimationFrame(raf), get T() { return T; } };
  },
};
}
