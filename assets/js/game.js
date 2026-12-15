// 404 signal recovery mini-game: guide the reticle to collect the scattered 4 · 0 · 4.
(function () {
  'use strict';
  var c = document.getElementById('game');
  var ctx = c && c.getContext && c.getContext('2d');
  if (!ctx) return;
  var status = document.getElementById('game-status');
  var W = 600, H = 180, D = Math.min(window.devicePixelRatio || 1, 2);
  c.width = W * D; c.height = H * D; ctx.scale(D, D);

  var L = {
    hint: c.getAttribute('data-hint') || '',
    progress: c.getAttribute('data-progress') || '',
    best: c.getAttribute('data-best') || '',
    win: c.getAttribute('data-win') || ''
  };
  var C = {}, s = { x: W / 2, y: H / 2, tx: W / 2, ty: H / 2, on: false, win: false, t: 0, pulse: 0 }, digits = [], best = 0;
  try { best = parseFloat(localStorage.getItem('resound-404-best')) || 0; } catch (e) { /* noop */ }
  function colors() {
    var cs = getComputedStyle(document.documentElement);
    C.p = cs.getPropertyValue('--color-primary').trim() || '#c0462f';
    C.m = cs.getPropertyValue('--color-muted').trim() || '#777';
    C.b = cs.getPropertyValue('--color-border-strong').trim() || '#ccc';
  }
  colors();
  if (window.MutationObserver) new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });
  function fmt(n) { return n.toFixed(1); }
  function say() {
    var found = digits.filter(function (d) { return d.hit; }).length;
    var txt = s.win ? L.win.replace('{time}', fmt(s.t)) : (found ? L.progress.replace('{found}', found) : L.hint);
    if (best) txt += ' · ' + L.best.replace('{time}', fmt(best));
    status.textContent = txt;
  }
  function reset() {
    s.x = s.tx = W / 2; s.y = s.ty = H / 2;
    s.on = s.win = false; s.t = 0; s.pulse = 0;
    digits = ['4', '0', '4'].map(function (ch, i) {
      var a = Math.PI * 2 * i / 3 + Math.random() * 0.7;
      return {
        ch: ch,
        x: W / 2 + Math.cos(a) * (120 + Math.random() * 70),
        y: H / 2 + Math.sin(a) * (45 + Math.random() * 25),
        vx: (Math.random() < .5 ? -1 : 1) * (16 + Math.random() * 14),
        vy: (Math.random() < .5 ? -1 : 1) * (9 + Math.random() * 9),
        hit: false, ph: Math.random() * 6.28
      };
    });
    say();
  }
  function aim(e) {
    var r = c.getBoundingClientRect();
    s.tx = Math.max(18, Math.min(W - 18, (e.clientX - r.left) / r.width * W));
    s.ty = Math.max(42, Math.min(H - 18, (e.clientY - r.top) / r.height * H));
    s.on = true;
  }
  c.addEventListener('pointermove', function (e) { if (!s.win) aim(e); });
  c.addEventListener('pointerdown', function (e) {
    e.preventDefault();
    if (s.win) reset();
    aim(e);
    c.focus();
  });
  c.addEventListener('keydown', function (e) {
    var key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === ' ' || key === 'Enter') {
      e.preventDefault();
      if (s.win) reset();
      s.on = true;
      return;
    }
    var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1], a: [-1, 0], d: [1, 0], w: [0, -1], s: [0, 1] }[key];
    if (!m) return;
    e.preventDefault();
    s.on = true;
    s.tx = Math.max(18, Math.min(W - 18, s.tx + m[0] * 26));
    s.ty = Math.max(42, Math.min(H - 18, s.ty + m[1] * 26));
  });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.strokeStyle = C.b; ctx.globalAlpha = .28; ctx.lineWidth = 1; ctx.beginPath();
    for (var x = 60; x < W; x += 60) { ctx.moveTo(x, 30); ctx.lineTo(x, H); }
    for (var y = 60; y < H; y += 30) { ctx.moveTo(0, y); ctx.lineTo(W, y); }
    ctx.stroke(); ctx.globalAlpha = 1;
    ctx.textBaseline = 'middle';
    ctx.font = '700 15px ui-monospace,Menlo,Consolas,monospace';
    ctx.textAlign = 'left';
    ['4', '0', '4'].forEach(function (ch, i) {
      var hit = digits[i] && digits[i].hit;
      ctx.fillStyle = hit ? C.p : C.m;
      ctx.globalAlpha = hit ? 1 : .4;
      ctx.fillText(ch, 18 + i * 16, 20);
    });
    ctx.globalAlpha = 1; ctx.fillStyle = C.m; ctx.textAlign = 'right';
    ctx.fillText(fmt(s.t) + 's', W - 16, 20);
    ctx.textAlign = 'center';
    ctx.font = '700 34px ui-monospace,Menlo,Consolas,monospace';
    digits.forEach(function (d) {
      if (d.hit) return;
      var yy = d.y + Math.sin(d.ph + s.t * 1.5) * 2;
      ctx.save();
      ctx.shadowColor = C.p; ctx.shadowBlur = 10; ctx.fillStyle = C.p;
      ctx.fillText(d.ch, d.x, yy);
      ctx.restore();
      ctx.strokeStyle = C.p; ctx.globalAlpha = .35;
      ctx.beginPath(); ctx.arc(d.x, yy, 22 + Math.sin(d.ph + s.t * 2) * 2, 0, 6.29); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    if (s.pulse > .02) {
      ctx.strokeStyle = C.p; ctx.globalAlpha = s.pulse * .6; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(s.x, s.y, 20 + (1 - s.pulse) * 60, 0, 6.29); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = C.p; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(s.x, s.y, 13 + Math.sin(s.t * 5) * 1.5, 0, 6.29); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(s.x - 20, s.y); ctx.lineTo(s.x - 8, s.y);
    ctx.moveTo(s.x + 8, s.y); ctx.lineTo(s.x + 20, s.y);
    ctx.moveTo(s.x, s.y - 20); ctx.lineTo(s.x, s.y - 8);
    ctx.moveTo(s.x, s.y + 8); ctx.lineTo(s.x, s.y + 20);
    ctx.stroke();
    ctx.fillStyle = C.p; ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, 6.29); ctx.fill();
    if (s.win) {
      ctx.save(); ctx.textAlign = 'center';
      ctx.font = '700 56px ui-monospace,Menlo,Consolas,monospace';
      ctx.shadowColor = C.p; ctx.shadowBlur = 20;
      ctx.globalAlpha = .35; ctx.fillStyle = C.p;
      ctx.fillText('404', W / 2 - 3, H / 2 + 14);
      ctx.fillText('404', W / 2 + 3, H / 2 + 14);
      ctx.globalAlpha = 1;
      ctx.fillText('404', W / 2, H / 2 + 14);
      ctx.restore();
    }
  }
  var last = 0;
  function loop(now) {
    var dt = last ? Math.min((now - last) / 1000, .05) : 0;
    last = now;
    if (!s.win) {
      var k = Math.min(1, dt * 12);
      s.x += (s.tx - s.x) * k; s.y += (s.ty - s.y) * k;
      if (s.on) s.t += dt;
      s.pulse *= .92;
      digits.forEach(function (d) {
        if (d.hit) return;
        d.x += d.vx * dt; d.y += d.vy * dt;
        if (d.x < 34 || d.x > W - 34) { d.vx *= -1; d.x = Math.max(34, Math.min(W - 34, d.x)); }
        if (d.y < 64 || d.y > H - 32) { d.vy *= -1; d.y = Math.max(64, Math.min(H - 32, d.y)); }
        if (Math.hypot(d.x - s.x, d.y - s.y) < 29) { d.hit = true; s.pulse = 1; say(); }
      });
      if (!s.win && digits.every(function (d) { return d.hit; })) {
        s.win = true;
        if (!best || s.t < best) {
          best = s.t;
          try { localStorage.setItem('resound-404-best', String(best)); } catch (e) { /* noop */ }
        }
        say();
      }
    }
    draw();
    requestAnimationFrame(loop);
  }
  reset();
  requestAnimationFrame(loop);
})();
