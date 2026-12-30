(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------ clock */
  var clockEl = document.getElementById("clock");
  var tzEl = document.getElementById("tz");
  var TZ = "Africa/Casablanca";

  function tick() {
    try {
      var now = new Date();
      if (clockEl) {
        clockEl.textContent = new Intl.DateTimeFormat("en-GB", {
          timeZone: TZ, hour: "2-digit", minute: "2-digit", hour12: false
        }).format(now);
      }
      if (tzEl) {
        var parts = new Intl.DateTimeFormat("en-US", {
          timeZone: TZ, timeZoneName: "shortOffset"
        }).formatToParts(now);
        var off = parts.filter(function (p) { return p.type === "timeZoneName"; })[0];
        var label = off ? off.value : "GMT+1";
        // Present offsets the way the reference profile does: "UTC" / "UTC+1".
        var m = /GMT([+-]\d{1,2})?/.exec(label);
        if (m) {
          var h = m[1] ? parseInt(m[1], 10) : 0;
          tzEl.textContent = h === 0 ? "UTC" : "UTC" + (h > 0 ? "+" : "") + h;
        } else {
          tzEl.textContent = label;
        }
      }
    } catch (e) {
      if (clockEl) clockEl.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
    }
  }
  tick();
  setInterval(tick, 30000);

  /* ------------------------------------------------------------ stars */
  var starHost = document.getElementById("stars");
  if (starHost) {
    var count = window.innerWidth < 700 ? 70 : 150;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var s = document.createElement("i");
      s.className = "star" + (Math.random() > 0.88 ? " star--big" : "");
      var size = Math.random() * 1.6 + 0.6;
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.setProperty("--o", (0.25 + Math.random() * 0.65).toFixed(2));
      s.style.setProperty("--dur", (2.6 + Math.random() * 4.5).toFixed(2) + "s");
      s.style.setProperty("--delay", (-Math.random() * 6).toFixed(2) + "s");
      frag.appendChild(s);
    }
    starHost.appendChild(frag);
  }

  /* ------------------------------------------------- wave engraving */
  var svg = document.querySelector(".engraving");
  if (svg && !reduceMotion) {
    var NS = "http://www.w3.org/2000/svg";
    var W = 600, H = 220;
    var LINES = 26;
    for (var i = 0; i < LINES; i++) {
      var t = i / (LINES - 1);
      var baseY = 26 + t * (H - 52);
      var amp = 8 + 30 * Math.sin(t * Math.PI);
      var phase = i * 0.55;
      var d = "";
      for (var x = -20; x <= W + 20; x += 10) {
        var y = baseY
          + Math.sin(x / 64 + phase) * amp * 0.55
          + Math.sin(x / 29 + phase * 1.7) * amp * 0.16;
        d += (x === -20 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1) + " ";
      }
      var path = document.createElementNS(NS, "path");
      path.setAttribute("d", d);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "#d3def2");
      path.setAttribute("stroke-width", "1");
      path.setAttribute("stroke-linecap", "round");
      path.setAttribute("opacity", (0.08 + 0.2 * Math.sin(t * Math.PI)).toFixed(3));
      svg.appendChild(path);
    }
  } else if (svg) {
    // static fallback: a few simple lines
    for (var k = 0; k < 9; k++) {
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      var y = 40 + k * 18;
      p.setAttribute("d", "M0 " + y + " C 150 " + (y - 26) + ", 450 " + (y + 26) + ", 600 " + y);
      p.setAttribute("fill", "none");
      p.setAttribute("stroke", "#d3def2");
      p.setAttribute("stroke-width", "1");
      p.setAttribute("opacity", "0.18");
      svg.appendChild(p);
    }
  }
})();
