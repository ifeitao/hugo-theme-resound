(() => {
  'use strict';
  const grid = document.getElementById('gallery-grid');
  const lightbox = document.getElementById('gallery-lightbox');
  if (!grid || !lightbox) return;

  const items = Array.from(grid.querySelectorAll('.gallery-item'));
  const imageEl = document.getElementById('gallery-large');
  const captionEl = document.getElementById('gallery-caption');
  const closeBtn = lightbox.querySelector('.gallery-close');
  const prevBtn = lightbox.querySelector('.gallery-nav.prev');
  const nextBtn = lightbox.querySelector('.gallery-nav.next');
  let activeIndex = -1;
  let lastFocused = null;

  // Zoom / pan state for the lightbox image
  const MIN_SCALE = 1;
  const MAX_SCALE = 4;
  let scale = 1;
  let tx = 0;
  let ty = 0;
  let pinch = null;
  let pan = null;
  let lastTap = 0;
  let lastTapX = 0;
  let lastTapY = 0;
  let touchStart = null;

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

  function applyTransform(animate) {
    imageEl.classList.toggle('is-zoomed', scale > 1);
    imageEl.style.transition = animate ? 'transform 0.18s ease' : 'none';
    if (scale <= 1) {
      tx = 0;
      ty = 0;
      imageEl.style.transform = '';
      return;
    }
    const maxX = Math.max(0, (imageEl.clientWidth * (scale - 1)) / 2);
    const maxY = Math.max(0, (imageEl.clientHeight * (scale - 1)) / 2);
    tx = clamp(tx, -maxX, maxX);
    ty = clamp(ty, -maxY, maxY);
    imageEl.style.transform = `translate(${tx}px, ${ty}px) scale(${scale})`;
  }

  function resetZoom() {
    scale = 1;
    tx = 0;
    ty = 0;
    pinch = null;
    pan = null;
    touchStart = null;
    applyTransform(false);
  }

  function toggleZoom(clientX, clientY) {
    if (scale > 1) {
      scale = 1;
      tx = 0;
      ty = 0;
      applyTransform(true);
      return;
    }
    scale = 2;
    const rect = imageEl.getBoundingClientRect();
    if (rect.width && rect.height && typeof clientX === 'number') {
      const dx = clientX - (rect.left + rect.width / 2);
      const dy = clientY - (rect.top + rect.height / 2);
      tx = -dx;
      ty = -dy;
    } else {
      tx = 0;
      ty = 0;
    }
    applyTransform(true);
  }

  const setImage = (index) => {
    const target = items[index];
    if (!target) return;
    activeIndex = index;
    imageEl.src = target.dataset.full;
    imageEl.alt = target.dataset.alt || '';
    captionEl.textContent = target.dataset.caption || '';
    resetZoom();
  };

  const focusable = () => Array.from(lightbox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'))
    .filter((el) => !el.hidden && el.offsetParent !== null);

  const open = (index) => {
    lastFocused = document.activeElement;
    setImage(index);
    lightbox.hidden = false;
    document.body.classList.add('gallery-locked');
    lightbox.focus();
  };

  const close = () => {
    lightbox.hidden = true;
    document.body.classList.remove('gallery-locked');
    resetZoom();
    activeIndex = -1;
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  };

  const move = (delta) => {
    if (activeIndex < 0) return;
    const next = (activeIndex + delta + items.length) % items.length;
    setImage(next);
  };

  items.forEach((btn, index) => {
    btn.addEventListener('click', () => open(index));
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (prevBtn) prevBtn.addEventListener('click', () => move(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => move(1));

  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) close();
  });

  // Mouse double-click / wheel zoom
  imageEl.addEventListener('dblclick', (event) => {
    event.preventDefault();
    toggleZoom(event.clientX, event.clientY);
  });
  imageEl.addEventListener('wheel', (event) => {
    if (!event.ctrlKey && !event.metaKey && scale === 1) return;
    event.preventDefault();
    const delta = event.deltaY < 0 ? 0.25 : -0.25;
    scale = clamp(scale + delta, MIN_SCALE, MAX_SCALE);
    applyTransform(false);
  }, { passive: false });

  // Touch: pinch to zoom, pan when zoomed, double-tap to toggle
  const touchDistance = (t1, t2) => Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
  const touchMid = (t1, t2) => ({ x: (t1.clientX + t2.clientX) / 2, y: (t1.clientY + t2.clientY) / 2 });

  imageEl.addEventListener('touchstart', (event) => {
    if (event.touches.length === 2) {
      const d = touchDistance(event.touches[0], event.touches[1]);
      const mid = touchMid(event.touches[0], event.touches[1]);
      pinch = { startDist: d, startScale: scale, startTx: tx, startTy: ty, midX: mid.x, midY: mid.y };
      pan = null;
      touchStart = null;
    } else if (event.touches.length === 1) {
      const t = event.touches[0];
      touchStart = { x: t.clientX, y: t.clientY, time: Date.now() };
      if (scale > 1) {
        pan = { startX: t.clientX, startY: t.clientY, startTx: tx, startTy: ty };
      }
    }
  }, { passive: true });

  imageEl.addEventListener('touchmove', (event) => {
    if (event.touches.length === 2 && pinch) {
      event.preventDefault();
      const d = touchDistance(event.touches[0], event.touches[1]);
      const mid = touchMid(event.touches[0], event.touches[1]);
      const nextScale = clamp(pinch.startScale * (d / pinch.startDist), MIN_SCALE, MAX_SCALE);
      scale = nextScale;
      if (scale > 1) {
        tx = pinch.startTx + (mid.x - pinch.midX);
        ty = pinch.startTy + (mid.y - pinch.midY);
      }
      applyTransform(false);
    } else if (event.touches.length === 1 && pan) {
      event.preventDefault();
      const t = event.touches[0];
      tx = pan.startTx + (t.clientX - pan.startX);
      ty = pan.startTy + (t.clientY - pan.startY);
      applyTransform(false);
    } else if (event.touches.length === 1 && touchStart) {
      const t = event.touches[0];
      if (Math.hypot(t.clientX - touchStart.x, t.clientY - touchStart.y) > 12) {
        touchStart = null;
      }
    }
  }, { passive: false });

  imageEl.addEventListener('touchend', (event) => {
    if (event.touches.length === 0) {
      if (pinch) {
        pinch = null;
        if (scale <= 1.05) {
          scale = 1;
          applyTransform(true);
        }
        // capture double-tap after a pinch ends
        touchStart = null;
      } else if (pan) {
        pan = null;
        touchStart = null;
      } else if (touchStart) {
        const now = Date.now();
        const duration = now - touchStart.time;
        if (duration < 260) {
          const x = touchStart.x;
          const y = touchStart.y;
          if (now - lastTap < 320 && Math.hypot(x - lastTapX, y - lastTapY) < 40) {
            toggleZoom(x, y);
            lastTap = 0;
          } else {
            lastTap = now;
            lastTapX = x;
            lastTapY = y;
          }
        }
        touchStart = null;
      }
    } else if (event.touches.length === 1) {
      pinch = null;
      const t = event.touches[0];
      if (scale > 1) pan = { startX: t.clientX, startY: t.clientY, startTx: tx, startTy: ty };
    }
  }, { passive: true });

  document.addEventListener('keydown', (event) => {
    if (lightbox.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'ArrowRight') {
      move(1);
      return;
    }
    if (event.key === 'ArrowLeft') {
      move(-1);
      return;
    }
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      scale = clamp(scale + 0.5, MIN_SCALE, MAX_SCALE);
      applyTransform(true);
      return;
    }
    if (event.key === '-') {
      event.preventDefault();
      scale = clamp(scale - 0.5, MIN_SCALE, MAX_SCALE);
      applyTransform(true);
      return;
    }
    if (event.key === 'Tab') {
      const nodes = focusable();
      if (!nodes.length) {
        event.preventDefault();
        lightbox.focus();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
})();
