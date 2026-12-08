// WAKE BOSS shared helpers: comic burst shapes, station channel, protocol constants.
(function () {
  var WB = window.WB = {};

  // ---- timing rules from the handoff (section 04) ----
  WB.RAMP_MS = 3000;              // blanket reaches full lift after a 3 s continuous hold
  WB.IDLE_LIMIT_MS = 60000;       // 60 s without user activity
  WB.TOTAL_LIMIT_MS = 240000;     // 240 s from session creation, never extended
  WB.HB_MS = 1000;                // phone heartbeat
  WB.HOLD_WATCHDOG_MS = 2500;     // fan is switched off when a holding phone goes quiet
  WB.LINK_LOST_MS = 9000;         // session ends when the owner sends nothing at all

  // Test-only overrides on the station page, in seconds: blanket.html?idle=6&total=20
  (function () {
    var i = /[?&]idle=(\d{1,3})/.exec(location.search), t = /[?&]total=(\d{1,3})/.exec(location.search);
    if (i) WB.IDLE_LIMIT_MS = Math.min(60, +i[1]) * 1000;
    if (t) WB.TOTAL_LIMIT_MS = Math.min(240, +t[1]) * 1000;
  })();

  WB.station = (function () {
    var m = /[?&]s=([\w-]{1,24})/.exec(location.search); return m ? m[1] : (window.STATION || '1');
  })();
  WB.channelName = 'wakeboss:' + WB.station;

  // ---- seeded random so burst shapes are stable between frames ----
  function rng(seed) { var s = seed >>> 0; return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

  // Spiky comic burst as an SVG path inside a w x h box.
  WB.burstPath = function (w, h, spikes, depth, seed) {
    var r = rng(seed || 7), cx = w / 2, cy = h / 2, d = '', n = spikes * 2;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * Math.PI * 2 - Math.PI / 2 + (r() - 0.5) * 0.12;
      var out = i % 2 === 0, k = out ? 1 - r() * 0.12 : 1 - depth - r() * 0.08;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * cx * k).toFixed(1) + ' ' + (cy + Math.sin(a) * cy * k).toFixed(1);
    }
    return d + 'Z';
  };
  // Fill every <div class="wb-burst" data-fill data-spikes data-seed> with its shape.
  WB.paintBursts = function (root) {
    Array.prototype.forEach.call((root || document).querySelectorAll('.wb-burst'), function (el) {
      if (el.querySelector(':scope > svg')) return;
      var fill = el.getAttribute('data-fill') || '#FF2975', sp = +(el.getAttribute('data-spikes') || 15), seed = +(el.getAttribute('data-seed') || 7);
      var d = WB.burstPath(300, 200, sp, 0.24, seed);
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 300 200'); svg.setAttribute('preserveAspectRatio', 'none');
      svg.innerHTML = '<path d="' + d + '" transform="translate(7 9)" fill="#10132D"/><path d="' + d + '" fill="' + fill + '" stroke="#10132D" stroke-width="7" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>';
      el.insertBefore(svg, el.firstChild);
    });
  };

  // ---- Ably station channel ----
  WB.connect = function (clientId, onState) {
    if (!window.ABLY_KEY) { onState('nokey'); return null; }
    if (!window.AblyPubSub) { onState('offline'); return null; }
    try {
      var ably = AblyPubSub.createClient({ key: window.ABLY_KEY, clientId: clientId });
      var chan = ably.channels.get(WB.channelName);
      ably.connection.on(function (c) { onState(c.current); });
      return { ably: ably, chan: chan, send: function (name, data) { try { chan.publish(name, data || {}); } catch (e) {} } };
    } catch (e) { onState('failed'); return null; }
  };
  WB.id = function () { return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); };
})();
