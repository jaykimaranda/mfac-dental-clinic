/* MFAC Dental Clinic: small, dependency-free interactions. */
(function () {
  'use strict';

  var CLINIC_EMAIL = 'hello@mfacdental.ph';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.header');
  var actionbar = document.querySelector('.actionbar');
  var hero = document.querySelector('.hero');
  var booking = document.getElementById('book');

  /* Header shadow once the page scrolls */
  var onScroll = function () {
    header.classList.toggle('is-scrolled', window.scrollY > 4);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    /* Mobile action bar: show after the hero, hide while the booking form is on screen */
    var heroGone = false, bookingVisible = false;
    var syncBar = function () { actionbar.classList.toggle('is-shown', heroGone && !bookingVisible); };
    new IntersectionObserver(function (e) { heroGone = !e[0].isIntersecting; syncBar(); }).observe(hero);
    new IntersectionObserver(function (e) { bookingVisible = e[0].isIntersecting; syncBar(); }, { threshold: 0.15 }).observe(booking);

    /* Highlight the nav link for the section in view */
    var links = {};
    document.querySelectorAll('.nav a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = links[en.target.id];
        if (a) a.classList.toggle('is-active', en.isIntersecting);
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['services', 'dentist', 'reviews', 'faq', 'visit'].forEach(function (id) {
      var el = document.getElementById(id === 'visit' ? 'book' : id);
      if (id === 'visit') { links.book = links.visit; }
      if (el) navObs.observe(el);
    });

    /* Gentle reveal on scroll */
    if (!reduceMotion) {
      var targets = document.querySelectorAll('.sec-head, .stats, .hmos, .svc-list li, .steps .step, .visit__photo, .dentist__photo, .dentist__copy, .review, .booking__form-card, .booking__side, .accordion, .closing');
      var revObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); revObs.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      targets.forEach(function (el, i) {
        if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave it
        el.classList.add('reveal');
        var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
        el.style.transitionDelay = Math.min(sib, 5) * 70 + 'ms';
        revObs.observe(el);
      });
    }
  } else {
    actionbar.classList.add('is-shown');
  }

  /* Service rows pre-select the service in the booking form */
  var serviceSelect = document.getElementById('f-service');
  document.querySelectorAll('.svc[data-service]').forEach(function (row) {
    row.addEventListener('click', function () { serviceSelect.value = row.getAttribute('data-service'); });
  });

  /* FAQ: keep one answer open at a time */
  var faqs = document.querySelectorAll('.accordion details');
  faqs.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) faqs.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  /* Booking form */
  var form = document.getElementById('booking-form');
  var date = document.getElementById('f-date');
  var today = new Date();
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  date.min = today.getFullYear() + '-' + pad(today.getMonth() + 1) + '-' + pad(today.getDate());

  var setError = function (input, bad) {
    var field = input.closest('.field');
    var err = field ? field.querySelector('.field__err') : form.querySelector('.consent__err');
    if (field) field.classList.toggle('has-error', bad);
    if (err) err.hidden = !bad;
    input.setAttribute('aria-invalid', bad ? 'true' : 'false');
  };

  form.querySelectorAll('input[required]').forEach(function (input) {
    input.addEventListener(input.type === 'checkbox' ? 'change' : 'blur', function () {
      if (input.getAttribute('aria-invalid') === 'true' || input.type !== 'checkbox') setError(input, !input.checkValidity());
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    form.querySelectorAll('input[required]').forEach(function (input) {
      var bad = !input.checkValidity();
      setError(input, bad);
      if (bad && !firstBad) firstBad = input;
    });
    if (firstBad) { firstBad.focus(); return; }

    var d = new FormData(form);
    var when = new Date(d.get('date') + 'T00:00:00');
    var niceDate = when.toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    var body = [
      'Name: ' + d.get('name'),
      'Mobile: ' + d.get('phone'),
      'Service: ' + d.get('service'),
      'Preferred date: ' + niceDate,
      'Preferred time: ' + d.get('time'),
      d.get('message') ? 'Message: ' + d.get('message') : ''
    ].filter(Boolean).join('\n');

    /* No booking backend yet: hand the request to the patient's email app, addressed to the clinic. */
    window.location.href = 'mailto:' + CLINIC_EMAIL +
      '?subject=' + encodeURIComponent('Booking request: ' + d.get('service') + ', ' + niceDate) +
      '&body=' + encodeURIComponent(body);

    var done = form.querySelector('.form__done');
    done.textContent = 'Thanks, ' + String(d.get('name')).split(' ')[0] + '! Your email app should open with your request ready to send. ' +
      'If it doesn’t, call or Viber us at +63 917 123 4567 and we’ll book you in.';
    done.hidden = false;
  });
})();
