(function () {
  'use strict';
  var grid = document.getElementById('palette-preview-grid');
  var dataEl = document.getElementById('palette-preview-data');
  if (!grid || !dataEl) return;
  var palettes = [];
  try { palettes = JSON.parse(dataEl.textContent); } catch (e) { return; }
  var root = document.documentElement;
  var originalPalette = root.getAttribute('data-palette');
  var originalTheme = root.getAttribute('data-theme');
  var originalStyle = root.getAttribute('style');
  var tokens = ['primary', 'secondary', 'link', 'text', 'muted', 'bg', 'panel', 'border', 'tag-bg', 'code-bg'];

  function readTokens(name, mode) {
    root.setAttribute('data-palette', name);
    root.setAttribute('data-theme', mode);
    var style = getComputedStyle(root);
    var out = {};
    for (var i = 0; i < tokens.length; i++) {
      out[tokens[i]] = style.getPropertyValue('--color-' + tokens[i]).trim();
    }
    return out;
  }

  function card(name, label, mode, t) {
    var el = document.createElement('article');
    el.className = 'palette-card';
    el.dataset.palette = name;
    el.dataset.mode = mode;
    el.style.background = t.bg;
    el.style.color = t.text;
    el.style.borderColor = t.border;

    var head = document.createElement('h2');
    head.textContent = label + ' · ' + (mode === 'dark' ? 'Dark' : 'Light');
    head.style.color = t.primary;
    el.appendChild(head);

    var swatches = document.createElement('div');
    swatches.className = 'palette-swatches';
    ['primary', 'secondary', 'link', 'bg', 'panel', 'text', 'muted', 'tag-bg', 'code-bg'].forEach(function (key) {
      var sw = document.createElement('span');
      sw.title = key + ': ' + t[key];
      sw.style.background = t[key] || 'transparent';
      sw.style.borderColor = t.border;
      swatches.appendChild(sw);
    });
    el.appendChild(swatches);

    var demo = document.createElement('div');
    demo.className = 'palette-demo';
    demo.style.borderColor = t.border;
    demo.style.background = t.panel;
    var h3 = document.createElement('strong');
    h3.textContent = 'Aa 标题 / Heading';
    h3.style.color = t.secondary;
    demo.appendChild(h3);
    var p = document.createElement('p');
    p.textContent = '正文示例，包含一个链接和标签。';
    var a = document.createElement('span');
    a.textContent = ' 链接 Link';
    a.style.color = t.link;
    a.style.textDecoration = 'underline';
    p.appendChild(a);
    demo.appendChild(p);

    var tag = document.createElement('span');
    tag.className = 'post-tag';
    tag.textContent = '#tag';
    tag.style.color = t.primary;
    tag.style.background = t['tag-bg'] || 'transparent';
    demo.appendChild(tag);

    var code = document.createElement('code');
    code.textContent = 'const palette = "' + name + '";';
    code.style.background = t['code-bg'];
    code.style.color = t.text;
    demo.appendChild(code);
    el.appendChild(demo);
    return el;
  }

  for (var i = 0; i < palettes.length; i++) {
    var p = palettes[i];
    var light = readTokens(p.name, 'light');
    var dark = readTokens(p.name, 'dark');
    grid.appendChild(card(p.name, p.label, 'light', light));
    grid.appendChild(card(p.name, p.label, 'dark', dark));
  }

  if (originalPalette) root.setAttribute('data-palette', originalPalette);
  if (originalTheme) root.setAttribute('data-theme', originalTheme);
  else root.removeAttribute('data-theme');
  if (originalStyle) root.setAttribute('style', originalStyle);
})();
