(function () {
  'use strict';
  var tocRoot = document.querySelector('.toc');
  var tocnav = tocRoot ? tocRoot.querySelector('.toc-nav') : null;
  if (!tocnav) return;
  var wrap = document.querySelector('.wrap');
  var sidebarNav = document.querySelector('.sidebar-nav');
  var checkbox = document.getElementById('sidebar-checkbox');
  var labels = {
    hide: tocRoot.getAttribute('data-hide-label') || 'Hide TOC',
    show: tocRoot.getAttribute('data-show-label') || 'Show TOC',
    toc: tocRoot.getAttribute('data-toc-label') || 'Table of Contents'
  };

  var links = Array.prototype.slice.call(tocnav.querySelectorAll('a[href^="#"]'));
  var items = [];
  for (var i = 0; i < links.length; i++) {
    var id = links[i].getAttribute('href').slice(1);
    try { id = decodeURIComponent(id); } catch (e) { /* noop */ }
    var el = document.getElementById(id);
    if (el) items.push({ link: links[i], el: el });
  }

  var desktop = window.matchMedia ? window.matchMedia('(min-width: 1101px)') : null;
  var mobileDetails = null;
  var desktopBtn = null;
  var ticking = false;
  var lastLi = null;

  function update() {
    ticking = false;
    if (desktop && !desktop.matches) return;
    var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    var post = document.querySelector('.post, .page');
    var tocTop = post ? post.offsetTop : 0;
    var isAffix = scrollTop > tocTop - 20;
    tocnav.classList.toggle('affix', isAffix);
    tocnav.classList.toggle('affix-top', !isAffix);

    if (!items.length) return;
    var active = items[0];
    for (var j = 0; j < items.length; j++) {
      if (items[j].el.getBoundingClientRect().top <= 120) {
        active = items[j];
      } else {
        break;
      }
    }
    var li = active.link;
    while (li && li !== tocnav && li.tagName !== 'LI') li = li.parentNode;
    if (!li || li === lastLi) return;
    lastLi = li;
    var old = tocnav.querySelectorAll('li.active');
    for (var k = 0; k < old.length; k++) old[k].classList.remove('active');
    var node = li;
    while (node && node !== tocnav) {
      if (node.tagName === 'LI') node.classList.add('active');
      node = node.parentNode;
    }
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }

  function onResize() {
    if (desktop && desktop.matches) {
      tocnav.style.maxHeight = Math.max(120, window.innerHeight - 40) + 'px';
    }
    onScroll();
  }

  function setupDesktop() {
    if (mobileDetails) {
      if (tocnav.parentNode !== tocRoot) tocRoot.appendChild(tocnav);
      if (mobileDetails.parentNode) mobileDetails.parentNode.removeChild(mobileDetails);
      mobileDetails = null;
    }
    if (sidebarNav && !desktopBtn) {
      desktopBtn = document.createElement('button');
      desktopBtn.type = 'button';
      desktopBtn.className = 'sidebar-nav-item toggle-toc-desktop';
      desktopBtn.addEventListener('click', function () {
        var has = wrap.classList.toggle('has-toc');
        desktopBtn.textContent = has ? labels.hide : labels.show;
        if (checkbox) checkbox.checked = false;
      });
      sidebarNav.appendChild(desktopBtn);
    }
    if (desktopBtn) {
      desktopBtn.textContent = wrap.classList.contains('has-toc') ? labels.hide : labels.show;
    }
    if (tocnav.parentNode !== tocRoot) tocRoot.appendChild(tocnav);
    tocnav.style.maxHeight = Math.max(120, window.innerHeight - 40) + 'px';
    onScroll();
  }

  function setupMobile() {
    if (desktopBtn && desktopBtn.parentNode) desktopBtn.parentNode.removeChild(desktopBtn);
    desktopBtn = null;
    if (!sidebarNav) return;
    if (!mobileDetails) {
      mobileDetails = document.createElement('details');
      mobileDetails.className = 'toc-mobile';
      var summary = document.createElement('summary');
      summary.className = 'sidebar-nav-item';
      summary.textContent = labels.toc;
      mobileDetails.appendChild(summary);
      sidebarNav.appendChild(mobileDetails);
    }
    if (tocnav.parentNode !== mobileDetails) mobileDetails.appendChild(tocnav);
    tocnav.style.maxHeight = '';
    tocnav.classList.remove('affix');
    tocnav.classList.add('affix-top');
  }

  function applyLayout() {
    if (!desktop || desktop.matches) setupDesktop();
    else setupMobile();
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize);
  if (desktop) {
    if (desktop.addEventListener) desktop.addEventListener('change', applyLayout);
    else if (desktop.addListener) desktop.addListener(applyLayout);
  }
  applyLayout();
})();
