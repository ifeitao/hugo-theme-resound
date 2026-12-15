(function () {
  'use strict';

  var pinyinMap = null;
  var pinyinPending = false;
  var pinyinCallbacks = [];

  function loadPinyin(src, cb) {
    if (typeof cb === 'function') {
      if (pinyinMap) { cb(); return; }
      pinyinCallbacks.push(cb);
    }
    if (pinyinMap || pinyinPending || !src) return;
    pinyinPending = true;
    var s = document.createElement('script');
    s.src = src;
    s.async = true;
    s.onload = function () {
      pinyinPending = false;
      pinyinMap = window.RESOUND_PINYIN || null;
      var cbs = pinyinCallbacks.slice();
      pinyinCallbacks = [];
      for (var i = 0; i < cbs.length; i++) cbs[i]();
    };
    s.onerror = function () {
      pinyinPending = false;
      pinyinMap = null;
      var cbs = pinyinCallbacks.slice();
      pinyinCallbacks = [];
      for (var i = 0; i < cbs.length; i++) cbs[i]();
    };
    document.head.appendChild(s);
  }

  function pinyinOf(text) {
    if (!pinyinMap || !text) return '';
    var str = String(text);
    var full = '';
    var initials = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      var py = pinyinMap[ch];
      if (py) {
        full += py;
        initials += py.charAt(0);
      }
    }
    return full + ' ' + initials;
  }

  function normalize(value) {
    return String(value == null ? '' : value).toLowerCase();
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function isSubsequence(needle, haystack) {
    if (!needle || needle.length > haystack.length) return false;
    var pos = 0;
    for (var i = 0; i < haystack.length && pos < needle.length; i++) {
      if (haystack.charAt(i) === needle.charAt(pos)) pos++;
    }
    return pos === needle.length;
  }

  function itemPinyin(item) {
    if (item.__resoundPinyin !== undefined) return item.__resoundPinyin;
    if (!pinyinMap) return '';
    var py = pinyinOf([item.title || '', item.category || '', item.tag || '', item.content || ''].join(' '));
    try { Object.defineProperty(item, '__resoundPinyin', { value: py, enumerable: false }); }
    catch (e) { item.__resoundPinyin = py; }
    return py;
  }

  function scoreItem(item, terms) {
    var title = normalize(item.title);
    var meta = normalize([item.category || '', item.tag || ''].join(' '));
    var content = normalize(item.content);
    var haystack = title + ' ' + meta + ' ' + content;
    var py = itemPinyin(item);
    var score = 0;
    for (var i = 0; i < terms.length; i++) {
      var term = terms[i];
      if (!term) continue;
      if (title.indexOf(term) >= 0) score += 100;
      else if (meta.indexOf(term) >= 0) score += 70;
      else if (content.indexOf(term) >= 0) score += 40;
      else if (py && py.indexOf(term) >= 0) score += 35;
      else if (term.length >= 2 && isSubsequence(term, title)) score += 25;
      else if (term.length >= 2 && isSubsequence(term, haystack)) score += 12;
      else return -1;
    }
    return score;
  }

  function splitList(value) {
    if (!value) return [];
    return String(value).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function hasListValue(value, selected) {
    if (!selected) return true;
    return splitList(value).indexOf(selected) >= 0;
  }

  function search(data, query, filters) {
    var started = Date.now();
    var terms = normalize(query).trim().split(/\s+/).filter(Boolean);
    if (!terms.length) return { items: [], elapsed: 0, terms: [] };
    var category = filters && filters.category ? filters.category : '';
    var tag = filters && filters.tag ? filters.tag : '';
    var sort = filters && filters.sort ? filters.sort : 'relevance';
    var out = [];
    for (var i = 0; i < data.length; i++) {
      var item = data[i];
      if (category && !hasListValue(item.category, category)) continue;
      if (tag && !hasListValue(item.tag, tag)) continue;
      var score = scoreItem(item, terms);
      if (score < 0) continue;
      out.push({ item: item, score: score, index: i });
    }
    if (sort === 'newest' || sort === 'oldest') {
      var dir = sort === 'newest' ? -1 : 1;
      out.sort(function (a, b) {
        var da = a.item.date || '';
        var db = b.item.date || '';
        if (da === db) return a.index - b.index;
        return da < db ? -dir : dir;
      });
    } else if (sort === 'relevance') {
      out.sort(function (a, b) { return b.score - a.score || a.index - b.index; });
    }
    return { items: out, elapsed: ((Date.now() - started) / 1000).toFixed(2), terms: terms };
  }

  function highlightRegex(terms) {
    if (!terms || !terms.length) return null;
    return new RegExp(terms.map(escapeRegExp).join('|'), 'gi');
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
      if (match.index > last) parent.appendChild(document.createTextNode(text.slice(last, match.index)));
      var em = document.createElement('em');
      em.textContent = match[0];
      parent.appendChild(em);
      last = match.index + match[0].length;
    }
    if (last < text.length) parent.appendChild(document.createTextNode(text.slice(last)));
  }

  function makeSnippet(content, regex, length) {
    var index = -1;
    if (regex) {
      var probe = new RegExp(regex.source, 'i');
      var found = probe.exec(content);
      if (found) index = found.index;
    }
    var start = index > 40 ? index - 40 : 0;
    var end = start + (length || 140);
    return (start > 0 ? '…' : '') + content.slice(start, end) + (end < content.length ? '…' : '');
  }

  function collectValues(data, key) {
    var seen = {};
    var values = [];
    for (var i = 0; i < data.length; i++) {
      var list = splitList(data[i][key]);
      for (var j = 0; j < list.length; j++) {
        if (!seen[list[j]]) { seen[list[j]] = true; values.push(list[j]); }
      }
    }
    values.sort(function (a, b) { return a.localeCompare(b); });
    return values;
  }

  function makeSelect(labelText, options, selected, onChange) {
    var wrap = document.createElement('label');
    wrap.className = 'search-filter';
    var span = document.createElement('span');
    span.textContent = labelText;
    wrap.appendChild(span);
    var select = document.createElement('select');
    for (var i = 0; i < options.length; i++) {
      var opt = document.createElement('option');
      opt.value = options[i].value;
      opt.textContent = options[i].label;
      select.appendChild(opt);
    }
    if (selected && options.some(function (o) { return o.value === selected; })) {
      select.value = selected;
    }
    select.addEventListener('change', function () { onChange(this.value); });
    wrap.appendChild(select);
    return wrap;
  }

  function buildFilters(container, data, labels, onChange, initial) {
    var init = initial || {};
    var state = {
      category: init.category || '',
      tag: init.tag || '',
      sort: init.sort || 'relevance'
    };
    if (!container) return state;
    container.textContent = '';
    var categories = collectValues(data, 'category');
    var tags = collectValues(data, 'tag');
    if (state.category && categories.indexOf(state.category) < 0) state.category = '';
    if (state.tag && tags.indexOf(state.tag) < 0) state.tag = '';
    if (categories.length) {
      var catOptions = [{ value: '', label: labels.allCategories || 'All categories' }].concat(
        categories.map(function (c) { return { value: c, label: c }; })
      );
      container.appendChild(makeSelect(labels.category || 'Category', catOptions, state.category, function (v) {
        state.category = v; onChange(state);
      }));
    } else {
      state.category = '';
    }
    if (tags.length) {
      var tagOptions = [{ value: '', label: labels.allTags || 'All tags' }].concat(
        tags.map(function (t) { return { value: t, label: t }; })
      );
      container.appendChild(makeSelect(labels.tag || 'Tag', tagOptions, state.tag, function (v) {
        state.tag = v; onChange(state);
      }));
    } else {
      state.tag = '';
    }
    var sortOptions = [
      { value: 'relevance', label: labels.sortRelevance || 'Relevance' },
      { value: 'default', label: labels.sortDefault || 'Default order' },
      { value: 'newest', label: labels.sortNewest || 'Newest first' },
      { value: 'oldest', label: labels.sortOldest || 'Oldest first' }
    ];
    if (!sortOptions.some(function (o) { return o.value === state.sort; })) state.sort = 'relevance';
    container.appendChild(makeSelect(labels.sort || 'Sort', sortOptions, state.sort, function (v) {
      state.sort = v; onChange(state);
    }));
    container.hidden = false;
    return state;
  }

  window.ResoundSearch = {
    loadPinyin: loadPinyin,
    search: search,
    highlightRegex: highlightRegex,
    appendHighlighted: appendHighlighted,
    makeSnippet: makeSnippet,
    buildFilters: buildFilters
  };
})();
