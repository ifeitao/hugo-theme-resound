(function () {
  'use strict';

  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  var searchBox = document.getElementById('search');
  if (!input || !results || !searchBox) return;

  var indexUrl = searchBox.getAttribute('data-index');
  var data = null;
  var timer = null;

  var labels = {
    hint: searchBox.getAttribute('data-hint') || '',
    results: searchBox.getAttribute('data-results') || '',
    total: searchBox.getAttribute('data-total') || '{count}',
    empty: searchBox.getAttribute('data-empty') || '',
    failed: searchBox.getAttribute('data-failed') || '',
    google: searchBox.getAttribute('data-google') || 'Google'
  };

  var initial = new URLSearchParams(window.location.search).get('q');
  if (initial) input.value = initial;

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function makeMessage(text) {
    var p = document.createElement('p');
    p.textContent = text;
    return p;
  }

  function makeGoogleLink() {
    var a = document.createElement('a');
    var q = input.value.trim();
    var site = window.location.host;
    a.href = 'https://www.google.com/search?q=' + encodeURIComponent((q ? q + ' ' : '') + 'site:' + site);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = labels.google;
    return a;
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

  function makeSnippet(content, regex) {
    var index = -1;
    var probe = new RegExp(regex.source, 'i');
    var found = probe.exec(content);
    if (found) index = found.index;
    var start = index > 40 ? index - 40 : 0;
    var end = start + 160;
    return (start > 0 ? '…' : '') + content.slice(start, end) + (end < content.length ? '…' : '');
  }

  function render() {
    if (!data) return;
    var query = input.value.trim();
    results.textContent = '';

    if (!query) {
      results.appendChild(makeMessage(labels.hint));
      var googleHint = makeMessage('');
      googleHint.appendChild(makeGoogleLink());
      results.appendChild(googleHint);
      return;
    }

    var terms = query.split(/\s+/).filter(Boolean);
    var escaped = terms.map(escapeRegExp);
    var matchers = escaped.map(function (t) { return new RegExp(t, 'i'); });
    var highlighter = new RegExp(escaped.join('|'), 'gi');
    var started = Date.now();
    var found = 0;

    var preview = document.createElement('div');
    preview.id = 'results-preview';
    preview.style.wordBreak = 'break-word';

    for (var i = 0; i < data.length; i++) {
      var item = data[i];
      var haystack = [item.title || '', item.category || '', item.tag || '', item.content || ''].join(' ');
      var ok = true;
      for (var t = 0; t < matchers.length; t++) {
        if (!matchers[t].test(haystack)) { ok = false; break; }
      }
      if (!ok) continue;

      found++;
      var row = document.createElement('div');
      row.appendChild(document.createTextNode(found + '. '));

      var date = document.createElement('span');
      date.className = 'post-date';
      date.textContent = item.date || '';
      row.appendChild(date);
      row.appendChild(document.createTextNode(' - '));

      var link = document.createElement('a');
      link.href = item.url || '#';
      link.textContent = item.title || '';
      row.appendChild(link);

      var quote = document.createElement('blockquote');
      appendHighlighted(quote, makeSnippet(item.content || '', highlighter), highlighter);
      row.appendChild(quote);
      preview.appendChild(row);
    }

    var heading = document.createElement('h2');
    heading.textContent = labels.results;
    results.appendChild(heading);
    if (found) results.appendChild(preview);
    else results.appendChild(makeMessage(labels.empty));

    var elapsed = ((Date.now() - started) / 1000).toFixed(2);
    var status = document.createElement('p');
    status.textContent = labels.total.replace('{count}', found).replace('{time}', elapsed) + ' · ';
    status.appendChild(makeGoogleLink());
    results.appendChild(status);
  }

  function showError() {
    results.textContent = '';
    results.appendChild(makeMessage(labels.failed));
  }

  function load() {
    var xhr = new XMLHttpRequest();
    xhr.open('GET', indexUrl, true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== XMLHttpRequest.DONE) return;
      if (xhr.status === 200 || (xhr.status === 0 && window.location.protocol === 'file:')) {
        try {
          var parsed = JSON.parse(xhr.responseText);
          data = Array.isArray(parsed) ? parsed : [];
          render();
        } catch (e) {
          showError();
        }
      } else {
        showError();
      }
    };
    xhr.send();
  }

  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(render, 150);
  });

  load();
})();
