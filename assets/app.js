(function () {
  "use strict";

  /* ------------------------------------------------------------ typewriter */
  var roles = [
    "Senior iOS Developer",
    "Swift · SwiftUI · UIKit",
    "Smart-home iOS engineer",
    "iOS team lead — Morocco"
  ];
  var typed = document.getElementById("typed");
  var ri = 0, ci = 0, deleting = false;

  function type() {
    if (!typed) return;
    var current = roles[ri];
    typed.textContent = current.slice(0, ci);

    var speed = deleting ? 34 : 72;
    if (!deleting && ci === current.length) { speed = 1500; deleting = true; }
    else if (deleting && ci === 0) { speed = 350; deleting = false; ri = (ri + 1) % roles.length; }
    else { ci += deleting ? -1 : 1; }

    setTimeout(type, speed);
  }
  if (typed && window.matchMedia("(prefers-reduced-motion: reduce)").matches === false) {
    setTimeout(type, 600);
  } else if (typed) {
    typed.textContent = roles[0];
  }

  /* ------------------------------------------------------------ live clock (Casablanca) */
  var clockEl = document.getElementById("clock");
  var tz = "Africa/Casablanca";
  function tick() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
        timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(new Date());
    } catch (e) {
      clockEl.textContent = new Date().toLocaleTimeString("en-GB", { hour12: false });
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ------------------------------------------------------------ reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ------------------------------------------------------------ count-up */
  function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count")) || 0;
    var dur = 1400;
    var start = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = Math.round(target);
      return;
    }
    function frame(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(easeOutCubic(p) * target);
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  var counters = document.querySelectorAll(".count");
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { cio.observe(el); });
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count"); });
  }

  /* ------------------------------------------------------------ scroll spy (subtle) */
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__link"));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute("href"));
  }).filter(Boolean);

  if ("IntersectionObserver" in window && links.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          var link = links.filter(function (l) { return l.getAttribute("href") === "#" + e.target.id; })[0];
          if (link) link.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ------------------------------------------------------------ parallax aura on pointer */
  var aura = document.querySelector(".aura");
  if (aura && window.matchMedia("(pointer: fine)").matches) {
    var mx = 0, my = 0, tx = 0, ty = 0, raf = null;
    window.addEventListener("pointermove", function (e) {
      mx = (e.clientX / window.innerWidth - 0.5);
      my = (e.clientY / window.innerHeight - 0.5);
    });
    function loop() {
      tx += (mx - tx) * 0.05;
      ty += (my - ty) * 0.05;
      aura.style.transform = "translate3d(" + (tx * -30) + "px, " + (ty * -20) + "px, 0)";
      raf = requestAnimationFrame(loop);
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) loop();
  }
})();
