/**
 * vchari.uk — small progressive enhancements.
 * The page works fully without this file; it adds:
 *   1. the day and night signal switch (remembers your choice)
 *   2. a live clock on the departures board
 *   3. the hidden surprise at the end of the route line
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------
     1. Day and night signal switch
     ------------------------------------------------------------------ */
  function savedTheme() {
    try { return localStorage.getItem('theme'); } catch (e) { return null; }
  }

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'dark' || set === 'light') return set;
    return prefersDark.matches ? 'dark' : 'light';
  }

  function initThemeSwitch() {
    var button = document.querySelector('[data-theme-toggle]');
    if (!button) return;

    var themeColours = document.querySelectorAll('meta[name="theme-color"]');

    function sync() {
      var theme = currentTheme();
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      themeColours.forEach(function (meta) {
        meta.setAttribute('content', theme === 'dark' ? '#0F2A52' : '#F7F4EF');
      });
    }

    button.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      sync();
    });

    // Follow the system setting until the visitor makes their own choice
    prefersDark.addEventListener('change', function () {
      if (!savedTheme()) sync();
    });

    button.hidden = false;
    sync();
  }

  /* ------------------------------------------------------------------
     2. Departures board clock (London time)
     ------------------------------------------------------------------ */
  function initClock() {
    var clock = document.querySelector('[data-clock]');
    if (!clock || !window.Intl) return;

    var format = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Europe/London'
    });

    function tick() { clock.textContent = format.format(new Date()); }
    tick();
    clock.hidden = false;
    setInterval(tick, 15000);
  }

  /* ------------------------------------------------------------------
     3. The surprise: a two-tone horn, a service that runs the route,
        and a short message. Built with the Web Audio API, so there is
        no sound file to download. Has a short cooldown.
     ------------------------------------------------------------------ */
  var messages = [
    'Toot toot! The next stop could be a chat with you.',
    'All aboard. Mind the gap between strategy and delivery.',
    'This service is running joyfully on time.'
  ];

  var audio = null;

  function playHorn() {
    var AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    audio = audio || new AudioCtx();
    if (audio.state === 'suspended') audio.resume();

    var master = audio.createGain();
    master.gain.value = 0.07;
    var filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1500;
    filter.connect(master);
    master.connect(audio.destination);

    // A soft major chord, like a modern multi-tone horn
    var chord = [277.18, 349.23, 415.3];

    function blast(start, length) {
      var envelope = audio.createGain();
      envelope.gain.setValueAtTime(0, start);
      envelope.gain.linearRampToValueAtTime(1, start + 0.05);
      envelope.gain.setValueAtTime(1, start + length - 0.12);
      envelope.gain.linearRampToValueAtTime(0, start + length);
      envelope.connect(filter);

      chord.forEach(function (frequency) {
        var osc = audio.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = frequency;
        osc.connect(envelope);
        osc.start(start);
        osc.stop(start + length + 0.05);
      });
    }

    var now = audio.currentTime + 0.02;
    blast(now, 0.35);
    blast(now + 0.5, 0.9);
  }

  function initSurprise() {
    var button = document.querySelector('[data-surprise]');
    var route = document.querySelector('.route');
    var toast = document.querySelector('[data-toast]');
    if (!button || !route || !toast) return;

    var lastFired = 0;
    var next = 0;
    var hideTimer = null;
    var clearTimer = null;

    button.addEventListener('click', function () {
      var now = Date.now();
      if (now - lastFired < 3000) return;
      lastFired = now;

      playHorn();

      if (!reducedMotion.matches) {
        route.classList.remove('is-running');
        void route.offsetWidth; // restart the animation
        route.classList.add('is-running');
      }

      clearTimeout(hideTimer);
      clearTimeout(clearTimer);
      toast.textContent = messages[next];
      next = (next + 1) % messages.length;
      toast.classList.add('is-visible');

      hideTimer = setTimeout(function () {
        toast.classList.remove('is-visible');
        clearTimer = setTimeout(function () { toast.textContent = ''; }, 400);
      }, 4000);
    });

    button.hidden = false;
  }

  initThemeSwitch();
  initClock();
  initSurprise();
})();
