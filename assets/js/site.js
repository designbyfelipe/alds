/* ALD'S — shared interface behaviour (no translation runtime) */
(function () {
  'use strict';

  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');
  var header = document.querySelector('.header');

  function menuLabel(open) {
    return open
      ? menuToggle.getAttribute('data-label-close') || 'Close navigation'
      : menuToggle.getAttribute('data-label-open') || 'Open navigation';
  }

  function setMenu(open) {
    if (!menuToggle || !navLinks) return;
    navLinks.classList.toggle('open', open);
    header.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', menuLabel(open));
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      setMenu(!navLinks.classList.contains('open'));
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navLinks.classList.contains('open')) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (navLinks.classList.contains('open') && !event.target.closest('.nav')) setMenu(false);
    });

    var desktopQuery = window.matchMedia('(min-width: 701px)');
    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener('change', function (event) {
        if (event.matches) setMenu(false);
      });
    }
  }

  var syncHeader = function () {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Keep the reader's section when switching language (progressive enhancement).
  document.querySelectorAll('[data-lang-link]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (location.hash) link.href = link.getAttribute('href').replace(/#.*$/, '') + location.hash;
    });
  });

  // If a photograph fails to load, preserve the layout and mark the frame.
  document.querySelectorAll('.media img').forEach(function (img) {
    img.addEventListener('error', function () {
      var media = img.closest('.media');
      if (media) media.classList.add('empty');
      img.remove();
    });
  });

  // The typographic album cover is a fallback only; remove it once artwork loads.
  var albumArtwork = document.getElementById('albumArtwork');
  if (albumArtwork) {
    var clearAlbumFallback = function () {
      var art = albumArtwork.closest('.album-art');
      var fallback = art && art.querySelector('.album-fallback');
      if (fallback) fallback.remove();
    };
    if (albumArtwork.complete && albumArtwork.naturalWidth > 0) clearAlbumFallback();
    albumArtwork.addEventListener('load', clearAlbumFallback);
  }

  // Featured session: muted autoplay, unless the visitor prefers reduced motion.
  var featuredVideo = document.querySelector('.featured-session-video');
  if (featuredVideo) {
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var playFeatured = function () {
      if (reduceMotion.matches) return;
      featuredVideo.muted = true;
      var attempt = featuredVideo.play();
      if (attempt && typeof attempt.catch === 'function') {
        attempt.catch(function () {
          // Autoplay may be blocked; the native controls remain available.
        });
      }
    };
    if (document.readyState === 'complete') playFeatured();
    else window.addEventListener('load', playFeatured, { once: true });
    if (reduceMotion.addEventListener) {
      reduceMotion.addEventListener('change', function (event) {
        if (event.matches) featuredVideo.pause();
        else playFeatured();
      });
    }
  }

  var revealAll = function () {
    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) {
      el.classList.add('visible');
    });
  };

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px 8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
    // Content must never remain hidden if observation is delayed or interrupted.
    window.addEventListener('load', function () { window.setTimeout(revealAll, 2200); }, { once: true });
    window.setTimeout(revealAll, 5000);
  } else {
    revealAll();
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
