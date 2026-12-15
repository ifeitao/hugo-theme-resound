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

  const setImage = (index) => {
    const target = items[index];
    if (!target) return;
    activeIndex = index;
    imageEl.src = target.dataset.full;
    imageEl.alt = target.dataset.alt || '';
    captionEl.textContent = target.dataset.caption || '';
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
