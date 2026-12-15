(function () {
  'use strict';

  var input = document.getElementById('search-input');
  var results = document.getElementById('search-results');
  var searchBox = document.getElementById('search');
  var filtersEl = document.getElementById('search-filters');
  var core = window.ResoundSearch;
  if (!input || !results || !searchBox || !core) return;

  var indexUrl = searchBox.getAttribute('data-index');
  var pinyinUrl = searchBox.getAttribute('data-pinyin');
  var data = null;
  var filters = { category: '', tag: '', sort: 'relevance' };
  var timer = null;

  var labels = {
    hint: searchBox.getAttribute('data-hint') || '',
    results: searchBox.getAttribute('data-results') || '',
    total: searchBox.getAttribute('data-total') || '{count}',
    empty: searchBox.getAttribute('data-empty') || '',
    failed: searchBox.getAttribute('data-failed') || '',
    google: searchBox.getAttribute('data-google') || 'Google',
    category: searchBox.getAttribute('data-category-label') || 'Category',
    tag: searchBox.getAttribute('data-tag-label') || 'Tag',
    allCategories: searchBox.getAttribute('data-all-categories') || 'All categories',
    allTags: searchBox.getAttribute('data-all-tags') || 'All tags',
    sort: searchBox.getAttribute('data-sort-label') || 'Sort',
    sortDefault: searchBox.getAttribute('data-sort-default') || 'Default order',
    sortRelevance: searchBox.getAttribute('data-sort-relevance') || 'Relevance',
    sortNewest: searchBox.getAttribute('data-sort-newest') || 'Newest first',
    sortOldest: searchBox.getAttribute('data-sort-oldest') || 'Oldest first'
  };

  var urlParams = new URLSearchParams(window.location.search);
  var initial = urlParams.get('q');
  if (initial) input.value = initial;
  var initialFilters = {
    category: urlParams.get('category') || '',
    tag: urlParams.get('tag') || '',
    sort: urlParams.get('sort') || 'relevance'
  };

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

    var result = core.search(data, query, filters);
    var highlighter = core.highlightRegex(result.terms);

    var preview = document.createElement('div');
    preview.id = 'results-preview';
    preview.style.wordBreak = 'break-word';

    for (var i = 0; i < result.items.length; i++) {
      var item = result.items[i].item;
      var row = document.createElement('div');
      row.appendChild(document.createTextNode((i + 1) + '. '));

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
      core.appendHighlighted(quote, core.makeSnippet(item.content || '', highlighter, 160), highlighter);
      row.appendChild(quote);
      preview.appendChild(row);
    }

    var heading = document.createElement('h2');
    heading.textContent = labels.results;
    results.appendChild(heading);
    if (result.items.length) results.appendChild(preview);
    else results.appendChild(makeMessage(labels.empty));

    var status = document.createElement('p');
    status.textContent = labels.total.replace('{count}', result.items.length).replace('{time}', result.elapsed) + ' · ';
    status.appendChild(makeGoogleLink());
    results.appendChild(status);
  }

  function showError() {
    results.textContent = '';
    results.appendChild(makeMessage(labels.failed));
  }

  function setupFilters() {
    if (!filtersEl || !data) return;
    filters = core.buildFilters(filtersEl, data, labels, function (state) {
      filters = state;
      syncURL();
      render();
    }, initialFilters);
    initialFilters = filters;
  }

  function syncURL() {
    var params = new URLSearchParams();
    var q = input.value.trim();
    if (q) params.set('q', q);
    if (filters.category) params.set('category', filters.category);
    if (filters.tag) params.set('tag', filters.tag);
    if (filters.sort && filters.sort !== 'relevance') params.set('sort', filters.sort);
    var qs = params.toString();
    try {
      var next = window.location.pathname + (qs ? '?' + qs : '');
      if (next !== window.location.pathname + window.location.search) {
        history.replaceState(null, '', next);
      }
    } catch (e) { /* noop */ }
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
          setupFilters();
          syncURL();
          render();
        } catch (e) {
          showError();
        }
      } else {
        showError();
      }
    };
    xhr.send();
    core.loadPinyin(pinyinUrl, function () { if (data) render(); });
  }

  input.addEventListener('input', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { syncURL(); render(); }, 150);
  });

  load();
})();
