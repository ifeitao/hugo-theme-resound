(function () {
  'use strict';
  var footnoteTimeout = null;
  var popup = null;

  function removePopup() {
    if (popup && popup.parentNode) popup.parentNode.removeChild(popup);
    popup = null;
  }

  function hideSoon() {
    clearTimeout(footnoteTimeout);
    footnoteTimeout = setTimeout(removePopup, 250);
  }

  function showPopup(anchor) {
    clearTimeout(footnoteTimeout);
    var href = anchor.getAttribute('href') || '';
    if (href.charAt(0) !== '#') return;
    var id = href.slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* noop */ }
    var source = document.getElementById(id);
    if (!source) return;

    removePopup();
    popup = document.createElement('div');
    popup.id = 'footnote-popup';
    popup.setAttribute('role', 'tooltip');
    popup.style.position = 'absolute';

    var clone = source.cloneNode(true);
    var backlinks = clone.querySelectorAll('.reversefootnote, .footnote-backref');
    for (var i = 0; i < backlinks.length; i++) {
      if (backlinks[i].parentNode) backlinks[i].parentNode.removeChild(backlinks[i]);
    }
    while (clone.firstChild) popup.appendChild(clone.firstChild);
    popup.addEventListener('mouseenter', function () { clearTimeout(footnoteTimeout); });
    popup.addEventListener('mouseleave', hideSoon);
    document.body.appendChild(popup);

    var rect = anchor.getBoundingClientRect();
    var viewportWidth = document.documentElement.clientWidth;
    var left = rect.left + (window.pageXOffset || 0) + rect.width / 2 - popup.offsetWidth / 2;
    var maxLeft = (window.pageXOffset || 0) + viewportWidth - popup.offsetWidth - 5;
    if (left < 5) left = 5;
    if (left > maxLeft) left = maxLeft;
    popup.style.left = left + 'px';

    var top = rect.top + (window.pageYOffset || 0) - popup.offsetHeight - 8;
    if (top < (window.pageYOffset || 0) + 5) {
      top = rect.bottom + (window.pageYOffset || 0) + 8;
    }
    popup.style.top = top + 'px';
  }

  function anchorOf(target) {
    while (target && target !== document) {
      if (target.tagName === 'A' && target.classList &&
          (target.classList.contains('footnote') || target.classList.contains('footnote-ref'))) return target;
      target = target.parentNode;
    }
    return null;
  }

  // Clicking the reference follows the native link to the footnote definition,
  // so touch and keyboard users are never trapped behind the hover popup.
  document.addEventListener('mouseover', function (event) {
    var anchor = anchorOf(event.target);
    if (anchor) showPopup(anchor);
  });
  document.addEventListener('mouseout', function (event) {
    if (anchorOf(event.target)) hideSoon();
  });
  document.addEventListener('focusin', function (event) {
    var anchor = anchorOf(event.target);
    if (anchor) showPopup(anchor);
  });
  document.addEventListener('focusout', function (event) {
    if (anchorOf(event.target)) hideSoon();
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') removePopup();
  });
})();
