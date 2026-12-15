(function () {
  'use strict';

  var modal = document.getElementById('search-modal');
  var pageInput = document.getElementById('search-input');

  // On the standalone search page the inline search box is the search UI.
  if (!modal) {
    if (!pageInput) return;
    var inlineTriggers = document.querySelectorAll('[data-search-open]');
    for (var t = 0; t < inlineTriggers.length; t++) {
      inlineTriggers[t].addEventListener('click', function (event) {
        event.preventDefault();
        pageInput.focus();
        pageInput.select();
      });
    }
    document.addEventListener('keydown', function (event) {
      var key = (event.key || '').toLowerCase();
      var editable = /^(INPUT|TEXTAREA|SELECT)$/.test((event.target && event.target.tagName) || '') ||
        (event.target && event.target.isContentEditable);
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        pageInput.focus();
        pageInput.select();
      } else if (key === '/' && !editable && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault();
        pageInput.focus();
      }
    });
    return;
  }

  var input = document.getElementById('search-modal-input');
  var resultsEl = document.getElementById('search-modal-results');
  var indexUrl = modal.getAttribute('data-index');
  if (!input || !resultsEl) return;

  var labels = {
    hint: modal.getAttribute('data-hint') || '',
    empty: modal.getAttribute('data-empty') || '',
    failed: modal.getAttribute('data-failed') || '',
    loading: modal.getAttribute('data-loading') || '',
    total: modal.getAttribute('data-total') || '{count}'
  };

  var data = null;
  var loading = false;
  var failed = false;
  var timer = null;
  var lastFocused = null;
  var activeIndex = -1;
  var currentRows = [];
  var currentItems = [];

  function makeMessage(text) {
    var p = document.createElement('p');
    p.className = 'search-modal-message';
    p.textContent = text;
    return p;
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function appendHighlighted(parent, text, regex) {
    if (!regex) {
      parent.appendChild(document.createTextNode(text));
      return;
    }
    var last = 0;
    var match;
    regex.lastIndex = 0;
    while ((match = regex.exec(text)) !== null) {
      if (match[0].length === 0) { regex.lastIndex++; continue; }
      if (match.index > last) {
        parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      }
      var em = document.createElement('em');
      em.textContent = match[0];
      parent.appendChild(em);
      last = match.index + match[0].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function snippet(content, regex) {
    var index = -1;
    var probe = new RegExp(regex.source, 'i');
    var found = probe.exec(content);
    if (found) index = found.index;
    var start = index > 40 ? index - 40 : 0;
    var end = start + 140;
    return (start > 0 ? '…' : '') + content.slice(start, end) + (end < content.length ? '…' : '');
  }

  function setActive(index) {
    activeIndex = index;
    for (var i = 0; i < currentRows.length; i++) {
      currentRows[i].classList.toggle('is-active', i === index);
      if (i === index) {
        input.setAttribute('aria-activedescendant', currentRows[i].id);
        if (currentRows[i].scrollIntoView) {
          currentRows[i].scrollIntoView({ block: 'nearest' });
        }
      }
    }
  }

  function render() {
    if (!data) {
      if (failed) {
        resultsEl.textContent = '';
        resultsEl.appendChild(makeMessage(labels.failed));
      } else if (input.value.trim()) {
        resultsEl.textContent = '';
        resultsEl.appendChild(makeMessage(labels.loading));
      }
      return;
    }

    var query = input.value.trim();
    resultsEl.textContent = '';
    currentRows = [];
    currentItems = [];
    activeIndex = -1;
    input.removeAttribute('aria-activedescendant');

    if (!query) {
      resultsEl.appendChild(makeMessage(labels.hint));
      return;
    }

    var terms = query.split(/\s+/).filter(Boolean);
    var escaped = terms.map(escapeRegExp);
    var matchers = escaped.map(function (t) { return new RegExp(t, 'i'); });
    var highlighter = new RegExp(escaped.join('|'), 'gi');
    var started = Date.now();
    var found = 0;

    var list = document.createElement('div');
    list.className = 'search-modal-list';

    for (var i = 0; i < data.length && found < 12; i++) {
      var item = data[i];
      var haystack = [item.title || '', item.category || '', item.tag || '', item.content || ''].join(' ');
      var ok = true;
      for (var t = 0; t < matchers.length; t++) {
        if (!matchers[t].test(haystack)) { ok = false; break; }
      }
      if (!ok) continue;

      var row = document.createElement('a');
      row.className = 'search-modal-result';
      row.href = item.url || '#';
      row.id = 'search-modal-result-' + found;
      row.setAttribute('role', 'option');

      var title = document.createElement('span');
      title.className = 'search-modal-result-title';
      title.textContent = item.title || '';
      row.appendChild(title);

      var meta = document.createElement('span');
      meta.className = 'search-modal-result-meta';
      meta.textContent = item.date || '';
      row.appendChild(meta);

      var snippetEl = document.createElement('blockquote');
      snippetEl.className = 'search-modal-result-snippet';
      appendHighlighted(snippetEl, snippet(item.content || '', highlighter), highlighter);
      row.appendChild(snippetEl);

      (function (target) {
        row.addEventListener('mouseenter', function () {
          var index = currentRows.indexOf(target);
          if (index >= 0) setActive(index);
        });
      })(row);

      list.appendChild(row);
      currentRows.push(row);
      currentItems.push(item);
      found++;
    }

    if (found) {
      resultsEl.appendChild(list);
      var status = document.createElement('p');
      status.className = 'search-modal-status';
      var elapsed = ((Date.now() - started) / 1000).toFixed(2);
      status.textContent = labels.total.replace('{count}', found).replace('{time}', elapsed);
      resultsEl.appendChild(status);
      setActive(0);
    } else {
      resultsEl.appendChild(makeMessage(labels.empty));
    }
  }

  function loadIndex() {
    if (data || loading) return;
    loading = true;
    failed = false;
    if (input.value.trim()) render();
    var xhr = new XMLHttpRequest();
    xhr.open('GET', indexUrl, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== XMLHttpRequest.DONE) return;
      loading = false;
      if (xhr.status === 200 || (xhr.status === 0 && window.location.protocol === 'file:')) {
        try {
          var parsed = JSON.parse(xhr.responseText);
          data = Array.isArray(parsed) ? parsed : [];
          render();
        } catch (e) {
          failed = true;
          render();
        }
      } else {
        failed = true;
        render();
      }
    };
    xhr.send();
  }

  function open() {
    if (!modal.hidden) return;
    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('search-modal-open');
    input.value = '';
    resultsEl.textContent = '';
    loadIndex();
    if (!data && !failed) {
      resultsEl.appendChild(makeMessage(labels.hint));
    } else {
      render();
    }
    input.focus();
  }

  function close() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('search-modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    lastFocused = null;
  }

  var triggers = document.querySelectorAll('[data-search-open]');
  for (var i = 0; i < triggers.length; i++) {
    triggers[i].addEventListener('click', function (event) {
      event.preventDefault();
      open();
    });
  }

  var closers = modal.querySelectorAll('[data-search-close]');
  for (var j = 0; j < closers.length; j++) {
    closers[j].addEventListener('click', close);
  }

  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(render, 120);
  });

  input.addEventListener('keydown', function (event) {
    if (event.isComposing) return;
    if (event.key === 'ArrowDown') {
      if (currentRows.length) {
        event.preventDefault();
        setActive((activeIndex + 1) % currentRows.length);
      }
    } else if (event.key === 'ArrowUp') {
      if (currentRows.length) {
        event.preventDefault();
        setActive((activeIndex - 1 + currentRows.length) % currentRows.length);
      }
    } else if (event.key === 'Enter') {
      if (activeIndex >= 0 && currentItems[activeIndex]) {
        event.preventDefault();
        window.location.href = currentItems[activeIndex].url;
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    var key = (event.key || '').toLowerCase();
    var target = event.target;
    var editable = /^(INPUT|TEXTAREA|SELECT)$/.test((target && target.tagName) || '') ||
      (target && target.isContentEditable);

    if (event.key === 'Escape' && !modal.hidden) {
      event.preventDefault();
      close();
      return;
    }

    if ((event.metaKey || event.ctrlKey) && key === 'k') {
      event.preventDefault();
      if (modal.hidden) open();
      else input.focus();
      return;
    }

    if (key === '/' && !editable && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      if (modal.hidden) open();
      else input.focus();
      return;
    }

    if (!modal.hidden && event.key === 'Tab') {
      var focusable = Array.prototype.slice.call(
        modal.querySelectorAll('input, button, a[href], [tabindex]:not([tabindex="-1"])')
      ).filter(function (el) { return !el.disabled && el.offsetParent !== null; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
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
