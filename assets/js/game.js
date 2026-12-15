// 404 Ink & Coin Runner: roll the brass coin and leap over spilled ink blots.
(() => {
  const c = document.getElementById('game'), ctx = c && c.getContext?.('2d');
  if (!ctx) return;
  const status = document.getElementById('game-status'), W = 600, H = 180, GY = 148, R = 13;
  const D = Math.min(devicePixelRatio || 1, 2);
  c.width = W * D; c.height = H * D; ctx.scale(D, D);

  const L = c.dataset, C = {};
  let py = GY - R, vy = 0, jumps = 0, rot = 0, score = 0, best = 0, spd = 230, spawn = 0.8, state = 0; // 0=idle 1=play 2=over
  let obs = [], orbs = [], fx = [], scroll = 0, idx = 0, last = 0;
  try { best = +localStorage.getItem('resound-404-score') || 0; } catch {}

  const colors = () => {
    const r = document.documentElement, s = getComputedStyle(r);
    C.p = s.getPropertyValue('--color-primary').trim() || '#1c3b57';
    C.m = s.getPropertyValue('--color-muted').trim() || '#777';
    C.b = s.getPropertyValue('--color-border-strong').trim() || '#ccc';
    C.bg = s.getPropertyValue('--color-panel').trim() || '#f6f3ec';
    C.g = r.getAttribute('data-palette') === 'eink' ? C.p : '#d9a443';
  };
  colors();
  window.MutationObserver && new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });

  const say = () => {
    const sc = Math.floor(score), base = (state === 2 ? L.win : state === 1 ? L.progress : L.hint || '').replace('{score}', sc);
    status.textContent = best ? `${base} · ${(L.best || '').replace('{best}', best)}` : base;
  };

  const burst = (x, y, col, n) => {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.29, v = 40 + Math.random() * 140;
      fx.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 50, a: 1, col, r: 2 + Math.random() * 3 });
    }
  };

  const jump = () => {
    if (state === 2) { py = GY - R; vy = 0; jumps = 0; score = 0; spd = 230; obs = []; orbs = []; fx = []; spawn = 0.7; state = 1; }
    else if (state === 0) state = 1;
    if (jumps < 2) { vy = jumps ? -400 : -455; jumps++; burst(76, py + R, jumps === 2 ? C.g : C.p, 5); say(); }
  };

  c.addEventListener('pointerdown', e => { e.preventDefault(); jump(); c.focus(); });
  c.addEventListener('keydown', e => {
    if (e.key === ' ' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W' || e.key === 'Enter') { e.preventDefault(); jump(); }
  });

  const step = dt => {
    if (state === 1) {
      spd = Math.min(430, spd + dt * 6);
      scroll = (scroll + spd * dt) % 40;
      score += dt * 12;
      vy += 1480 * dt; py += vy * dt;
      if (py >= GY - R) { py = GY - R; vy = 0; jumps = 0; }
      rot += spd * dt / R;

      if ((spawn -= dt) <= 0) {
        const h = 24 + Math.random() * 24, w = 20 + Math.random() * 12, ch = '404'[idx++ % 3];
        obs.push({ x: W + 20, w, h, ch });
        if (Math.random() < 0.55) orbs.push({ x: W + 20 + w / 2, y: GY - h - 38 - Math.random() * 26 });
        spawn = (0.78 + Math.random() * 0.58) * (240 / spd);
      }

      for (const o of obs) {
        o.x -= spd * dt;
        const cx = Math.max(o.x, Math.min(76, o.x + o.w)), cy = Math.max(GY - o.h, Math.min(py, GY));
        if (Math.hypot(76 - cx, py - cy) < R - 2) {
          state = 2; burst(76, py, C.p, 14); burst(76, py, C.g, 6);
          const sc = Math.floor(score);
          if (sc > best) { best = sc; try { localStorage.setItem('resound-404-score', best); } catch {} }
          say();
        }
      }
      obs = obs.filter(o => o.x + o.w > -20);

      for (const b of orbs) {
        b.x -= spd * dt;
        if (!b.hit && Math.hypot(76 - b.x, py - b.y) < R + 10) { b.hit = true; score += 25; burst(b.x, b.y, C.g, 8); }
      }
      orbs = orbs.filter(b => !b.hit && b.x > -20);
      if (state === 1 && Math.floor(score) % 5 === 0) say();
    }
    for (const p of fx) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; p.a -= dt * 2.2; }
    fx = fx.filter(p => p.a > 0);
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // Scrolling notebook ticks & baseline
    ctx.strokeStyle = C.b; ctx.lineWidth = 1; ctx.globalAlpha = .45; ctx.beginPath();
    ctx.moveTo(12, GY); ctx.lineTo(W - 12, GY);
    for (let x = W - scroll; x > 12; x -= 40) { ctx.moveTo(x, GY); ctx.lineTo(x, GY + 6); }
    ctx.stroke();

    // HUD score
    ctx.globalAlpha = 1; ctx.fillStyle = C.m; ctx.font = '700 13px ui-monospace,Menlo,monospace';
    ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText(String(Math.floor(score)).padStart(4, '0') + (best ? ' / HI ' + String(best).padStart(4, '0') : ''), W - 16, 12);

    // Bonus golden drops
    for (const b of orbs) {
      ctx.fillStyle = C.g; ctx.beginPath(); ctx.arc(b.x, b.y, 6, 0, 6.29); ctx.fill();
      ctx.strokeStyle = C.p; ctx.lineWidth = 1.5; ctx.stroke();
    }

    // Spilled ink blot obstacles stamped with 4 · 0 · 4
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 13px ui-monospace,Menlo,monospace';
    for (const o of obs) {
      ctx.fillStyle = C.p; ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(o.x, GY - o.h, o.w, o.h, [10, 10, 2, 2]) : ctx.rect(o.x, GY - o.h, o.w, o.h);
      ctx.fill();
      ctx.beginPath(); ctx.arc(o.x + 2, GY - 4, 5, 0, 6.29); ctx.arc(o.x + o.w - 2, GY - 3, 4, 0, 6.29); ctx.fill();
      ctx.fillStyle = C.bg; ctx.fillText(o.ch, o.x + o.w / 2, GY - o.h / 2 + 1);
    }

    // Rolling brass coin player
    ctx.save(); ctx.translate(76, py); ctx.rotate(rot);
    ctx.fillStyle = C.g; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.29); ctx.fill();
    ctx.strokeStyle = C.p; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, R - 3.5, 0, 6.29); ctx.stroke();
    ctx.fillStyle = C.p; ctx.fillRect(-3.5, -3.5, 7, 7); // classic square coin hole
    ctx.restore();

    // Splash particles
    for (const p of fx) { ctx.globalAlpha = p.a; ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.29); ctx.fill(); }
    ctx.globalAlpha = 1;
  };

  say();
  const loop = now => { const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now; step(dt); draw(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
