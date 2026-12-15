// Resound 404: send a pulse to awaken lost sparks, and catch the returning echo.
(() => {
  const c = document.getElementById('game'), ctx = c && c.getContext?.('2d');
  if (!ctx) return;
  const status = document.getElementById('game-status'), W = 600, H = 180, RY = 164;
  const D = Math.min(devicePixelRatio || 1, 2);
  c.width = W * D; c.height = H * D; ctx.scale(D, D);

  const L = c.dataset, C = {}, keys = {}, notes = [523, 587, 659, 784, 880, 1047, 1175, 1319];
  let ac, rx = W / 2, rw = 86, px = W / 2, py = RY - 8, vx = 0, vy = 0;
  let state = 0, found = 0, wave = 1, combo = 0, best = 0, last = 0, sparks = [], rings = [], trail = [];
  try { best = +localStorage.getItem('resound-404-found') || 0; } catch {}

  const colors = () => {
    const s = getComputedStyle(document.documentElement);
    C.p = s.getPropertyValue('--color-primary').trim() || '#b82d23';
    C.s = s.getPropertyValue('--color-secondary').trim() || C.p;
    C.m = s.getPropertyValue('--color-muted').trim() || '#888';
    C.b = s.getPropertyValue('--color-border-strong').trim() || '#ccc';
  };
  colors();
  window.MutationObserver && new MutationObserver(colors).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });

  const chime = (freq, dur = 0.22, vol = 0.06) => {
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(vol, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
      o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + dur);
    } catch {}
  };

  const say = () => {
    const t = (state === 2 ? L.win : state === 1 ? L.progress : L.hint || '').replace('{found}', found).replace('{wave}', wave);
    status.textContent = best ? `${t} · ${(L.best || '').replace('{best}', best)}` : t;
  };

  const spawnWave = n => {
    rw = Math.max(58, 88 - wave * 4);
    sparks = Array.from({ length: Math.min(11, 4 + n) }, (_, i) => ({
      x: 55 + ((i + 0.5) / Math.min(11, 4 + n)) * (W - 110) + (Math.random() - 0.5) * 24,
      y: 34 + Math.random() * 68, r: 5.5, ph: Math.random() * 6.29,
      vx: (Math.random() - 0.5) * (12 + n * 4), vy: (Math.random() - 0.5) * 10
    }));
  };

  const launch = () => {
    if (state === 1) return;
    if (state === 2) { found = 0; wave = 1; combo = 0; rings = []; spawnWave(1); }
    state = 1; trail = [];
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.55, spd = 225;
    px = rx; py = RY - 8; vx = Math.cos(a) * spd; vy = Math.sin(a) * spd;
    rings.push({ x: px, y: py, r: 4, max: 34, a: 0.7 });
    chime(440, 0.18, 0.05); say();
  };

  const moveTo = clientX => {
    const r = c.getBoundingClientRect();
    rx = Math.max(rw / 2 + 8, Math.min(W - rw / 2 - 8, (clientX - r.left) / r.width * W));
    if (state === 0) px = rx;
  };
  c.addEventListener('pointermove', e => moveTo(e.clientX));
  c.addEventListener('pointerdown', e => { e.preventDefault(); moveTo(e.clientX); launch(); c.focus(); });
  window.addEventListener('keydown', e => {
    if (document.activeElement !== c && state !== 1) return;
    keys[e.key] = true;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); launch(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.preventDefault();
  });
  window.addEventListener('keyup', e => { keys[e.key] = false; });

  const step = dt => {
    const dir = (keys.ArrowRight || keys.d || keys.D ? 1 : 0) - (keys.ArrowLeft || keys.a || keys.A ? 1 : 0);
    if (dir) { rx = Math.max(rw / 2 + 8, Math.min(W - rw / 2 - 8, rx + dir * 360 * dt)); if (state === 0) px = rx; }

    for (const s of sparks) {
      s.ph += dt * 3; s.x += s.vx * dt; s.y += s.vy * dt;
      if (s.x < 28 || s.x > W - 28) { s.vx *= -1; s.x = Math.max(28, Math.min(W - 28, s.x)); }
      if (s.y < 24 || s.y > 112) { s.vy *= -1; s.y = Math.max(24, Math.min(112, s.y)); }
    }
    for (const r of rings) { r.r += (r.max - r.r) * 0.12; r.a *= 0.93; }
    rings = rings.filter(r => r.a > 0.03);

    if (state !== 1) return;
    px += vx * dt; py += vy * dt;
    trail.push({ x: px, y: py }); if (trail.length > 14) trail.shift();

    if (px < 7 || px > W - 7) { vx *= -1; px = Math.max(7, Math.min(W - 7, px)); rings.push({ x: px, y: py, r: 2, max: 22, a: 0.45 }); chime(260, 0.08, 0.02); }
    if (py < 7) { vy = Math.abs(vy); py = 7; rings.push({ x: px, y: py, r: 2, max: 22, a: 0.45 }); chime(293, 0.08, 0.02); }

    // Resonator catch
    if (vy > 0 && py >= RY - 8 && py <= RY + 4 && Math.abs(px - rx) <= rw / 2 + 6) {
      const hit = (px - rx) / (rw / 2), spd = Math.min(340, Math.hypot(vx, vy) + 4);
      const a = -Math.PI / 2 + hit * 1.05;
      vx = Math.cos(a) * spd; vy = Math.min(-115, Math.sin(a) * spd); py = RY - 9; combo = 0;
      rings.push({ x: px, y: RY, r: 4, max: 32, a: 0.6 }); chime(330, 0.14, 0.04);
    }

    // Awaken lost sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      if (Math.hypot(px - s.x, py - s.y) < 15) {
        sparks.splice(i, 1); found++; combo++;
        rings.push({ x: s.x, y: s.y, r: 4, max: 46 + Math.min(24, combo * 5), a: 0.9 });
        chime(notes[Math.min(notes.length - 1, combo - 1)], 0.28, 0.06);
        if (Math.abs(px - s.x) > Math.abs(py - s.y)) vx *= -1; else vy *= -1;
        if (found > best) { best = found; try { localStorage.setItem('resound-404-found', best); } catch {} }
        if (!sparks.length) { wave++; rings.push({ x: W / 2, y: H / 2, r: 10, max: 180, a: 0.5 }); spawnWave(wave); }
        say();
        break;
      }
    }

    if (py > H + 12) { state = 2; chime(196, 0.35, 0.05); say(); }
  };

  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    // Faint acoustic wave baseline
    ctx.strokeStyle = C.b; ctx.globalAlpha = 0.22; ctx.lineWidth = 1; ctx.beginPath();
    for (let x = 0; x <= W; x += 12) { const y = RY + Math.sin(x * 0.04) * 2; x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.stroke();

    // Expanding echo rings
    for (const r of rings) { ctx.globalAlpha = r.a; ctx.strokeStyle = C.p; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, 6.29); ctx.stroke(); }

    // Lost sparks drifting in silence
    for (const s of sparks) {
      const pulse = 0.55 + Math.sin(s.ph) * 0.25;
      ctx.globalAlpha = pulse * 0.35; ctx.strokeStyle = C.m; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r + 4 + Math.sin(s.ph) * 1.5, 0, 6.29); ctx.stroke();
      ctx.globalAlpha = pulse; ctx.fillStyle = C.m;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.29); ctx.fill();
    }

    // Pulse trail & core
    trail.forEach((p, i) => {
      ctx.globalAlpha = ((i + 1) / trail.length) * 0.35; ctx.fillStyle = C.p;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4 * (i + 1) / trail.length, 0, 6.29); ctx.fill();
    });
    if (state !== 2) {
      ctx.globalAlpha = 1; ctx.fillStyle = C.p;
      ctx.beginPath(); ctx.arc(px, py, 5.5, 0, 6.29); ctx.fill();
    }

    // Resonator bar
    ctx.globalAlpha = 1; ctx.strokeStyle = C.p; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(rx - rw / 2, RY); ctx.lineTo(rx + rw / 2, RY); ctx.stroke();
    ctx.globalAlpha = 0.7; ctx.fillStyle = C.m; ctx.font = '600 12px ui-monospace,Menlo,monospace';
    ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    ctx.fillText(`W${wave} · ${found}`, W - 14, 10);
    ctx.globalAlpha = 1;
  };

  spawnWave(1); say();
  const loop = now => { const dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now; step(dt); draw(); requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
