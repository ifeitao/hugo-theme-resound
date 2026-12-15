(function(){ // todo list: replace [ ] / [*] markers in text nodes with checkboxes
  var lists = document.querySelectorAll('.tdl');
  function inCode(node, stop) {
    var p = node.parentNode;
    while (p && p !== stop) {
      if (p.nodeName === 'CODE' || p.nodeName === 'PRE') return true;
      p = p.parentNode;
    }
    return false;
  }
  for (var i = 0; i < lists.length; i++) {
    var items = lists[i].getElementsByTagName('li');
    for (var j = 0; j < items.length; j++) {
      var item = items[j];
      var textNodes = [];
      var walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        if (!inCode(node, item)) textNodes.push(node);
      }
      for (var k = 0; k < textNodes.length; k++) {
        var current = textNodes[k];
        var text = current.nodeValue;
        var idx = text.indexOf('[ ]');
        var checked = false;
        if (idx === -1) {
          idx = text.indexOf('[*]');
          if (idx !== -1) checked = true;
        }
        if (idx === -1) continue;
        var frag = document.createDocumentFragment();
        if (idx > 0) frag.appendChild(document.createTextNode(text.slice(0, idx)));
        var box = document.createElement('input');
        box.type = 'checkbox';
        if (checked) box.checked = true;
        var after = text.slice(idx + 3);
        var boxLabel = (after || text.slice(0, idx) || '').trim();
        if (boxLabel) box.setAttribute('aria-label', boxLabel);
        frag.appendChild(box);
        if (after) frag.appendChild(document.createTextNode(after));
        current.parentNode.replaceChild(frag, current);
        break;
      }
    }
  }
})();

(function(){ // theme toggle: dark -> light -> system
  var key = 'resound-theme';
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', function(e){
    e.preventDefault();
    var current = root.getAttribute('data-theme');
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var next;
    if (current === 'dark') {
      next = 'light';
    } else if (current === 'light') {
      next = '';
    } else {
      next = prefersDark ? 'light' : 'dark';
    }
    try {
      if (next) {
        root.setAttribute('data-theme', next);
        localStorage.setItem(key, next);
      } else {
        root.removeAttribute('data-theme');
        localStorage.removeItem(key);
      }
    } catch (err) {
      if (next) root.setAttribute('data-theme', next);
      else root.removeAttribute('data-theme');
    }
  });
})();

(function(){ // sidebar drawer: toggle, overlay, Esc, focus trap
  var btn = document.getElementById('sidebar-toggle');
  var checkbox = document.getElementById('sidebar-checkbox');
  var overlay = document.getElementById('overlay');
  var sidebar = document.getElementById('sidebar');
  if (!btn || !checkbox || !sidebar) return;
  var focusSel = 'a[href], button:not([disabled]), select:not([disabled]), input:not([disabled]):not([type="hidden"]), [tabindex]:not([tabindex="-1"])';

  function focusables() {
    var nodes = sidebar.querySelectorAll(focusSel);
    var list = [];
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].offsetParent !== null) list.push(nodes[i]);
    }
    return list;
  }

  function sync(opened) {
    var open = checkbox.checked;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (opened && open) {
      var items = focusables();
      if (items.length) items[0].focus();
    }
  }

  function close(restoreFocus) {
    if (!checkbox.checked) return;
    var inside = sidebar.contains(document.activeElement);
    checkbox.checked = false;
    btn.setAttribute('aria-expanded', 'false');
    if (restoreFocus || inside) btn.focus();
  }

  btn.addEventListener('click', function(){
    var wasOpen = checkbox.checked;
    checkbox.checked = !checkbox.checked;
    sync(!wasOpen);
  });
  if (overlay) {
    overlay.addEventListener('click', function(){
      close(true);
    });
  }
  checkbox.addEventListener('change', function(){
    sync(true);
  });
  document.addEventListener('keydown', function(e){
    if (!checkbox.checked) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close(true);
      return;
    }
    if (e.key !== 'Tab') return;
    var items = focusables();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    var active = document.activeElement;
    if (!sidebar.contains(active)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  });
  sync(false);
})();

(function(){ // language picker: plain navigation, the target is baked into the option
  var sel = document.getElementById('language-select');
  if (!sel) return;
  sel.addEventListener('change', function(){ if (this.value) window.location.href = this.value; });
})();

(function(){ // palette toggle: flip data-palette, remember the choice
  var root = document.documentElement;
  var key = 'resound-palette';
  var chrome = {};
  try { chrome = JSON.parse(document.getElementById('palette-chrome').textContent); } catch (e) { /* noop */ }
  var names = Object.keys(chrome);
  var select = document.getElementById('palette-select');

  function apply(name) {
    root.setAttribute('data-palette', name);
    if (select && select.value !== name) select.value = name;
    var lc = document.getElementById('theme-color-light');
    var dc = document.getElementById('theme-color-dark');
    if (chrome[name] && lc) lc.setAttribute('content', chrome[name].light);
    if (chrome[name] && dc) dc.setAttribute('content', chrome[name].dark);
  }

  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) { /* noop */ }
  if (saved === 'secevo') saved = 'moss';  // 旧配色名
  if (saved && names.length && names.indexOf(saved) < 0) {
    saved = null;
    try { localStorage.removeItem(key); } catch (e) { /* noop */ }
  }
  if (saved) apply(saved);

  if (select) {
    select.addEventListener('change', function(){
      apply(this.value);
      try { localStorage.setItem(key, this.value); } catch (err) { /* noop */ }
    });
  }
})();

(function(){  // responsive iframe
  var videos = document.querySelectorAll('.video');
  for (var i = 0; i < videos.length; i++) {
    var video_frame = document.createElement('iframe');
    video_frame.src = videos[i].innerHTML;
    video_frame.setAttribute('frameborder','0');
    video_frame.setAttribute('allowfullscreen','');
    video_frame.setAttribute('loading','lazy');
    videos[i].appendChild(video_frame);
  }
})();

(function(){ // click-to-load video facades (YouTube / Bilibili)
  document.addEventListener('click', function(event){
    var facade = event.target && event.target.closest ? event.target.closest('.video-facade') : null;
    if (!facade) return;
    var src = facade.getAttribute('data-video-src');
    if (!src) return;
    var holder = facade.parentNode;
    var iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = facade.getAttribute('data-video-title') || 'Video';
    iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    iframe.setAttribute('allowfullscreen', '');
    iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    iframe.setAttribute('loading', 'eager');
    holder.replaceChild(iframe, facade);
    iframe.focus();
  });
})();

(function(){ // ensure audio elements expose native controls
  var audios = document.getElementsByTagName('audio');
  for (var i = 0; i < audios.length; i++) {
    audios[i].setAttribute('controls', '');
  }
})();

(function() { // foldable
    var folds = document.querySelectorAll('.fold');
    var foldLabel = document.documentElement.getAttribute('data-fold-label') || 'Click to expand';
    for (var i = 0; i < folds.length; i++) {
      var fold = folds[i];
      var boxId = 'fold-' + i;
      var wrapper = document.createElement('div');
      wrapper.className = 'foldable';
      var input = document.createElement('input');
      input.type = 'checkbox';
      input.id = boxId;
      input.className = 'fold-check';
      wrapper.appendChild(input);
      var label = document.createElement('label');
      label.htmlFor = boxId;
      label.className = 'fold-title';
      var icon = document.createElement('span');
      icon.className = 'fold-icon';
      label.appendChild(icon);
      label.appendChild(document.createTextNode(fold.getAttribute('alt') || foldLabel));
      wrapper.appendChild(label);
      var content = document.createElement('div');
      content.className = 'fold-content';
      if (fold.tagName === 'P') {
        var p = document.createElement('p');
        while (fold.firstChild) p.appendChild(fold.firstChild);
        content.appendChild(p);
      } else {
        while (fold.firstChild) content.appendChild(fold.firstChild);
      }
      wrapper.appendChild(content);
      fold.parentNode.insertBefore(wrapper, fold);
      fold.parentNode.removeChild(fold);
    }
})();

(function(){ // archive / taxonomy filter
  var container = document.querySelector('.tags-expo-section');
  if (!container) return;
  var links = container.querySelectorAll('a.post-tag');
  if (!links.length) return;

  function sectionFor(link) {
    var href = link.getAttribute('href') || '';
    if (href.charAt(0) !== '#') return null;
    var id = href.slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* noop */ }
    return document.getElementById(id);
  }

  function clearFilter() {
    container.classList.remove('is-filtered');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.remove('select');
      var section = sectionFor(links[i]);
      if (section) section.classList.remove('result');
    }
  }

  function applyFilter(link) {
    var section = sectionFor(link);
    if (!section) return;
    clearFilter();
    link.classList.add('select');
    section.classList.add('result');
    container.classList.add('is-filtered');
  }

  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (event) {
      event.preventDefault();
      if (this.classList.contains('select')) {
        clearFilter();
        try { history.replaceState(null, '', window.location.pathname + window.location.search); } catch (e) { /* noop */ }
      } else {
        applyFilter(this);
        try { history.replaceState(null, '', this.getAttribute('href')); } catch (e) { /* noop */ }
      }
    });
  }

  if (window.location.hash) {
    var hash = window.location.hash;
    var decoded = hash;
    try { decoded = decodeURIComponent(hash); } catch (e) { /* noop */ }
    for (var j = 0; j < links.length; j++) {
      var href = links[j].getAttribute('href');
      if (href === hash || href === decoded) { applyFilter(links[j]); break; }
    }
  }
})();

(function(){ // back to top button
  var btn = document.getElementById('back-to-top');
  var checkbox = document.getElementById('sidebar-checkbox');
  if (!btn) return;
  btn.addEventListener('click', function(){
    if (checkbox) checkbox.checked = false;
    window.scrollTo(0, 0);
  });
})();

(function(){ // mobile floating back-to-top button
  var fab = document.getElementById('back-to-top-mobile');
  if (!fab) return;
  var ticking = false;
  function update(){
    ticking = false;
    var y = window.pageYOffset || document.documentElement.scrollTop;
    fab.classList.toggle('is-visible', y > 600);
  }
  fab.addEventListener('click', function(){
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    try {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    } catch (e) {
      window.scrollTo(0, 0);
    }
  });
  window.addEventListener('scroll', function(){
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
})();

(function(){ // revision history selector
  var select = document.getElementById('revision-select');
  if (!select) return;
  select.addEventListener('change', function(){
    if (this.value) window.location.href = this.value;
  });
})();

(function(){ // keyboard support for label buttons (sidebar toggle, friends toggle)
  var labels = document.querySelectorAll('label[role="button"][for]');
  for (var i = 0; i < labels.length; i++) {
    if (labels[i].id === 'sidebar-toggle') continue;
    labels[i].addEventListener('keydown', function(e){
      if (e.key === 'Enter' || e.key === ' ') {
        var target = document.getElementById(this.getAttribute('for'));
        if (target && target.type === 'checkbox') {
          e.preventDefault();
          target.checked = !target.checked;
          target.dispatchEvent(new Event('change'));
        }
      }
    });
  }
})();

(function(){ // friends toggle state
  var checkbox = document.getElementById('toggle-friends');
  var label = document.querySelector('label[for="toggle-friends"]');
  if (!checkbox || !label) return;
  function sync(){ label.setAttribute('aria-expanded', checkbox.checked ? 'false' : 'true'); }
  checkbox.addEventListener('change', sync);
  sync();
})();



(function(){ // reading progress bar on posts
  var bar = document.querySelector('.reading-progress-bar');
  var article = document.querySelector('.post');
  if (!bar || !article) return;
  var ticking = false;
  function update(){
    ticking = false;
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;
    var rect = article.getBoundingClientRect();
    var top = rect.top + scrollY;
    var max = article.offsetHeight - window.innerHeight;
    var progress;
    if (max > 0) progress = (scrollY - top) / max;
    else progress = scrollY >= top ? 1 : 0;
    progress = Math.max(0, Math.min(1, progress));
    bar.style.transform = 'scaleX(' + progress + ')';
    bar.parentNode.classList.toggle('is-visible', scrollY > top);
  }
  window.addEventListener('scroll', function(){
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();


(function(){ // code block tools: wrap, line numbers, fold long blocks
  var blocks = document.querySelectorAll('.code-block');
  if (!blocks.length) return;
  var LS_WRAP = 'resound-code-wrap';
  var LS_LINES = 'resound-code-lines';

  function syncButtons() {
    var wrapOn = blocks[0] && blocks[0].classList.contains('is-wrapped');
    var linesOn = blocks[0] && blocks[0].classList.contains('show-lines');
    for (var i = 0; i < blocks.length; i++) {
      var w = blocks[i].querySelector('[data-code-wrap]');
      var l = blocks[i].querySelector('[data-code-lines]');
      if (w) w.setAttribute('aria-pressed', blocks[i].classList.contains('is-wrapped') ? 'true' : 'false');
      if (l) l.setAttribute('aria-pressed', blocks[i].classList.contains('show-lines') ? 'true' : 'false');
    }
  }

  function countLines(block) {
    var lineEls = block.querySelectorAll('.highlight .line');
    if (lineEls.length) return lineEls.length;
    var pre = block.querySelector('pre');
    if (!pre) return 0;
    return (pre.textContent || '').replace(/\n$/, '').split('\n').length;
  }

  function setFold(block, btn, folded) {
    block.classList.toggle('is-folded', folded);
    block.classList.toggle('is-expanded', !folded);
    btn.setAttribute('aria-expanded', folded ? 'false' : 'true');
    var label = folded ? block.getAttribute('data-expand-label') : block.getAttribute('data-collapse-label');
    btn.textContent = label || (folded ? 'Expand code' : 'Collapse code');
  }

  for (var i = 0; i < blocks.length; i++) {
    var block = blocks[i];
    var foldLimit = parseInt(block.getAttribute('data-fold-lines') || '0', 10);
    if (foldLimit > 0 && countLines(block) > foldLimit) {
      var foldBtn = document.createElement('button');
      foldBtn.type = 'button';
      foldBtn.className = 'code-fold-toggle';
      setFold(block, foldBtn, true);
      foldBtn.addEventListener('click', function (ev) {
        ev.preventDefault();
        setFold(this.parentNode, this, !this.parentNode.classList.contains('is-folded'));
      });
      block.appendChild(foldBtn);
    }
  }

  try {
    var savedWrap = localStorage.getItem(LS_WRAP);
    if (savedWrap !== null) {
      for (var j = 0; j < blocks.length; j++) blocks[j].classList.toggle('is-wrapped', savedWrap === '1');
    }
    var savedLines = localStorage.getItem(LS_LINES);
    if (savedLines !== null) {
      for (var k = 0; k < blocks.length; k++) blocks[k].classList.toggle('show-lines', savedLines === '1');
    }
  } catch (e) { /* noop */ }
  syncButtons();

  document.addEventListener('click', function (event) {
    var wrapBtn = event.target && event.target.closest ? event.target.closest('[data-code-wrap]') : null;
    if (wrapBtn) {
      var block = wrapBtn.closest('.code-block');
      var on = !block.classList.contains('is-wrapped');
      for (var i = 0; i < blocks.length; i++) blocks[i].classList.toggle('is-wrapped', on);
      try { localStorage.setItem(LS_WRAP, on ? '1' : '0'); } catch (e) { /* noop */ }
      syncButtons();
      return;
    }
    var linesBtn = event.target && event.target.closest ? event.target.closest('[data-code-lines]') : null;
    if (linesBtn) {
      var block2 = linesBtn.closest('.code-block');
      var on2 = !block2.classList.contains('show-lines');
      for (var j = 0; j < blocks.length; j++) blocks[j].classList.toggle('show-lines', on2);
      try { localStorage.setItem(LS_LINES, on2 ? '1' : '0'); } catch (e) { /* noop */ }
      syncButtons();
    }
  });
})();

(function(){ // copy code blocks
  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    done(ok);
  }

  document.addEventListener('click', function (event) {
    var btn = event.target && event.target.closest ? event.target.closest('[data-copy-code]') : null;
    if (!btn) return;
    var block = btn.closest('.code-block');
    var code = block ? block.querySelector('pre code, pre') : null;
    if (!code) return;
    var text = (code.innerText || code.textContent || '').replace(/\n$/, '');
    var label = btn.querySelector('.code-copy-label');
    var original = btn.getAttribute('data-original-label') || (label ? label.textContent : '');
    btn.setAttribute('data-original-label', original);
    var done = function (ok) {
      if (!ok) return;
      btn.classList.add('is-copied');
      if (label) label.textContent = btn.getAttribute('data-copied-label') || original;
      setTimeout(function () {
        btn.classList.remove('is-copied');
        if (label) label.textContent = original;
      }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  });
})();


(function(){ // label markdown task-list checkboxes
  var boxes = document.querySelectorAll('.post li > input[type="checkbox"], .page li > input[type="checkbox"]');
  for (var i = 0; i < boxes.length; i++) {
    var box = boxes[i];
    if (box.getAttribute('aria-label') || box.id) continue;
    var li = box.parentNode;
    var text = (li.textContent || '').replace(/\s+/g, ' ').trim();
    if (text) box.setAttribute('aria-label', text);
  }
})();

(function(){ // lightweight article feedback (helpful / bookmark), stored locally
  var widgets = document.querySelectorAll('.article-feedback');
  if (!widgets.length) return;
  for (var w = 0; w < widgets.length; w++) {
    (function (root) {
      var base = 'resound-feedback:' + (root.getAttribute('data-feedback-key') || window.location.pathname);
      var buttons = root.querySelectorAll('[data-feedback]');
      function read(action) {
        try { return localStorage.getItem(base + ':' + action) === '1'; } catch (e) { return false; }
      }
      function write(action, on) {
        try { if (on) localStorage.setItem(base + ':' + action, '1'); else localStorage.removeItem(base + ':' + action); } catch (e) { /* noop */ }
      }
      function render(btn, on) {
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.classList.toggle('is-active', on);
        var label = btn.querySelector('.feedback-label');
        if (label) label.textContent = on ? (btn.getAttribute('data-on-label') || '') : (btn.getAttribute('data-off-label') || '');
      }
      for (var i = 0; i < buttons.length; i++) {
        (function (btn) {
          var action = btn.getAttribute('data-feedback');
          render(btn, read(action));
          btn.addEventListener('click', function () {
            var on = !read(action);
            write(action, on);
            render(btn, on);
          });
        })(buttons[i]);
      }
    })(widgets[w]);
  }
})();

(function(){ // runtime font presets: system by default, web fonts load on demand
  var cfgEl = document.getElementById('font-config');
  if (!cfgEl) return;
  var cfg = null;
  try { cfg = JSON.parse(cfgEl.textContent); } catch (e) { return; }
  if (!cfg) return;
  var root = document.documentElement;

  function injectCSS(urls) {
    if (!urls || !urls.length) return;
    for (var i = 0; i < urls.length; i++) {
      var url = urls[i];
      if (!url) continue;
      var links = document.querySelectorAll('link[data-font-css]');
      var exists = false;
      for (var j = 0; j < links.length; j++) {
        if (links[j].getAttribute('data-font-css') === url) { exists = true; break; }
      }
      if (exists) continue;
      if (url.indexOf('cdn.jsdelivr.net') >= 0 && !document.querySelector('link[rel="preconnect"][href="https://cdn.jsdelivr.net"]')) {
        var pc = document.createElement('link');
        pc.rel = 'preconnect';
        pc.href = 'https://cdn.jsdelivr.net';
        pc.crossOrigin = 'anonymous';
        document.head.appendChild(pc);
      }
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.setAttribute('data-font-css', url);
      document.head.appendChild(link);
    }
  }

  function findPreset(kind, name) {
    var list = cfg[kind] || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return null;
  }

  function apply(kind, attr, selectId, storageKey, defaultKey) {
    var sel = document.getElementById(selectId);
    var value = root.getAttribute(attr);
    var preset = findPreset(kind, value);
    if (!preset) {
      value = cfg[defaultKey];
      preset = findPreset(kind, value);
      root.setAttribute(attr, value);
    }
    if (sel) {
      if (!sel.querySelector('option[value="' + value + '"]')) {
        value = cfg[defaultKey];
        root.setAttribute(attr, value);
      }
      sel.value = root.getAttribute(attr);
      sel.addEventListener('change', function () {
        var next = this.value;
        var item = findPreset(kind, next);
        if (!item) { this.value = root.getAttribute(attr); return; }
        root.setAttribute(attr, next);
        injectCSS(item.css || []);
        try { localStorage.setItem(storageKey, next); } catch (e) { /* noop */ }
      });
    }
    if (preset) injectCSS(preset.css || []);
  }

  apply('body', 'data-font', 'font-select', 'resound-font', 'defaultBody');
  apply('heading', 'data-font-heading', 'font-heading-select', 'resound-font-heading', 'defaultHeading');
  apply('code', 'data-font-code', 'font-code-select', 'resound-font-code', 'defaultCode');
})();

