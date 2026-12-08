// WAKE BOSS reveal library (WB-08 only): R01..R08. One is picked at random per accepted session.
// Each drawing is vector art in its own box: x is centred on 0, the base sits on y = 0, units are design pixels.
// x = where the object sits along the bed (design canvas), w/h = its size, used to shape the resting blanket so nothing shows.
(function () {
  var K = 'stroke="#10132D" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  window.WB_REVEALS = {
    R01: { name: 'Teddy bear', x: 740, w: 190, h: 168, svg:
      '<g ' + K + ' transform="rotate(-14)">' +
      '<ellipse cx="-46" cy="-22" rx="24" ry="20" fill="#B8742F"/><ellipse cx="46" cy="-22" rx="24" ry="20" fill="#B8742F"/>' +
      '<ellipse cx="-46" cy="-20" rx="11" ry="9" fill="#EBC08A" stroke-width="3"/><ellipse cx="46" cy="-20" rx="11" ry="9" fill="#EBC08A" stroke-width="3"/>' +
      '<ellipse cx="-58" cy="-70" rx="17" ry="27" fill="#B8742F" transform="rotate(24 -58 -70)"/><ellipse cx="58" cy="-70" rx="17" ry="27" fill="#B8742F" transform="rotate(-24 58 -70)"/>' +
      '<ellipse cx="0" cy="-62" rx="48" ry="50" fill="#CE8A3E"/><ellipse cx="0" cy="-56" rx="28" ry="32" fill="#EBC08A" stroke-width="3"/>' +
      '<circle cx="-34" cy="-146" r="17" fill="#B8742F"/><circle cx="34" cy="-146" r="17" fill="#B8742F"/><circle cx="-34" cy="-146" r="8" fill="#EBC08A" stroke-width="3"/><circle cx="34" cy="-146" r="8" fill="#EBC08A" stroke-width="3"/>' +
      '<circle cx="0" cy="-118" r="42" fill="#CE8A3E"/><ellipse cx="0" cy="-106" rx="21" ry="16" fill="#F3D3A6" stroke-width="3"/>' +
      '<ellipse cx="0" cy="-113" rx="7" ry="5" fill="#10132D" stroke="none"/><path d="M0 -108v8M-9 -97q9 8 18 0" fill="none" stroke-width="3.5"/>' +
      '<circle cx="-16" cy="-126" r="5" fill="#10132D" stroke="none"/><circle cx="16" cy="-126" r="5" fill="#10132D" stroke="none"/>' +
      '<path d="M-26 -84l26 12 26 -12 0 22 -26 -10 -26 10z" fill="#FF2A3C"/><circle cx="0" cy="-73" r="7" fill="#FF2A3C"/></g>' },
    R02: { name: 'Pillow pile', x: 800, w: 260, h: 150, svg:
      '<g ' + K + '>' +
      '<path d="M-128 -8q-6 -34 16 -46l150 -18q30 0 36 26l8 30q0 16 -22 16h-170q-16 0 -18 -8z" fill="#CFC8FF"/>' +
      '<path d="M-96 -52q-10 -34 14 -44l150 -10q28 2 30 26l6 30q0 12 -20 14l-164 0q-14 -2 -16 -16z" fill="#F4F1FF"/>' +
      '<path d="M-70 -96q-8 -30 12 -40l120 -10q24 2 26 22l4 26q0 12 -18 12l-130 2q-12 -2 -14 -12z" fill="#E2DCFF"/>' +
      '<path d="M-40 -122q40 8 86 -2M-66 -76q60 10 130 0M-96 -30q70 10 180 -2" fill="none" stroke-width="3" opacity=".55"/></g>' },
    R03: { name: 'Inflatable donut ring', x: 800, w: 260, h: 140, svg:
      '<g ' + K + '>' +
      '<ellipse cx="0" cy="-58" rx="126" ry="62" fill="#F2C078"/>' +
      '<path d="M-122 -64c-2 -40 54 -62 122 -62s124 22 122 62c-8 14 -22 2 -34 14s-26 -8 -44 6s-30 -6 -48 8s-32 -10 -50 2s-28 -12 -40 -4s-24 -10 -28 -26z" fill="#FF7FB6"/>' +
      '<ellipse cx="0" cy="-70" rx="44" ry="19" fill="#1A2FB0"/><path d="M-44 -68q44 26 88 0" fill="none" stroke-width="4"/>' +
      '<g stroke-width="5"><path d="M-84 -92l12 -6" stroke="#ECF52B"/><path d="M-40 -110l10 6" stroke="#79DEFF"/><path d="M20 -112l12 -4" stroke="#FFF0D2"/><path d="M70 -98l8 8" stroke="#ECF52B"/><path d="M92 -70l12 -2" stroke="#79DEFF"/><path d="M-98 -64l10 6" stroke="#FFF0D2"/><path d="M60 -54l10 4" stroke="#FFF0D2"/><path d="M-62 -52l10 -4" stroke="#79DEFF"/></g></g>' },
    R04: { name: 'Cardboard box', x: 800, w: 240, h: 150, svg:
      '<g ' + K + '>' +
      '<path d="M-112 0v-96l150 -16v112z" fill="#C98A4B"/><path d="M38 0v-112l80 16v80z" fill="#A86A33"/>' +
      '<path d="M-112 -96l-22 -30l146 -20l26 34z" fill="#E0A865"/><path d="M38 -112l28 -30l72 22l-20 24z" fill="#D29856"/>' +
      '<path d="M-48 -104l6 100" stroke="#F3D9A6" stroke-width="16" stroke-linecap="butt"/><path d="M-56 -104l6 100M-40 -106l6 104" fill="none" stroke-width="3"/>' +
      '<path d="M-6 -30v-36M-18 -54l12 -14 12 14M16 -30v-36M4 -54l12 -14 12 14" fill="none" stroke-width="4"/></g>' },
    R05: { name: 'Sleeping cat', x: 800, w: 270, h: 130, svg:
      '<g ' + K + '>' +
      '<path d="M96 -22q52 -4 50 -42q-4 -26 -30 -18" fill="none" stroke-width="22"/><path d="M96 -22q52 -4 50 -42q-4 -26 -30 -18" fill="none" stroke="#F59A3C" stroke-width="13"/>' +
      '<ellipse cx="14" cy="-52" rx="118" ry="54" fill="#F59A3C"/><path d="M-60 -6q70 12 150 -4q-30 -34 -80 -32t-70 36z" fill="#FFF6E6"/>' +
      '<path d="M10 -104q8 18 4 34M44 -102q8 18 4 34M78 -92q6 16 2 30" fill="none" stroke="#C96A1C" stroke-width="7"/>' +
      '<path d="M-126 -84l-6 -40l34 20zM-62 -104l16 -36l14 38z" fill="#F59A3C"/>' +
      '<circle cx="-86" cy="-62" r="46" fill="#F59A3C"/><ellipse cx="-86" cy="-40" rx="26" ry="18" fill="#FFF6E6" stroke-width="3"/>' +
      '<path d="M-110 -68q8 8 16 0M-76 -68q8 8 16 0" fill="none" stroke-width="4"/><path d="M-91 -50l5 6 5 -6z" fill="#FF7FA0" stroke-width="3"/>' +
      '<path d="M-86 -44v5M-94 -36q4 5 8 -3q4 8 8 3" fill="none" stroke-width="3"/>' +
      '<path d="M-116 -44l-22 -5M-116 -38l-22 4M-56 -44l22 -5M-56 -38l22 4" fill="none" stroke-width="2.5"/></g>' },
    R06: { name: 'Potted plant', x: 800, w: 230, h: 170, svg:
      '<g ' + K + '>' +
      '<g fill="#3DBE52"><path d="M0 -70q-70 -20 -108 -70q60 -10 108 70z"/><path d="M0 -70q70 -20 108 -70q-60 -10 -108 70z"/><path d="M0 -74q-50 -44 -52 -96q52 26 52 96z"/><path d="M0 -74q50 -44 52 -96q-52 26 -52 96z"/><path d="M0 -76q-16 -50 0 -94q16 44 0 94z" fill="#63D96B"/></g>' +
      '<path d="M-58 -112q30 20 58 42M58 -112q-30 20 -58 42M-34 -140q20 30 34 66M34 -140q-20 30 -34 66" fill="none" stroke-width="3"/>' +
      '<path d="M-62 -70h124l-14 70h-96z" fill="#D9703C"/><path d="M-70 -84h140v20h-140z" fill="#EE8A52"/></g>' },
    R07: { name: 'Snack pile', x: 800, w: 280, h: 160, svg:
      '<g ' + K + '>' +
      '<g transform="rotate(-68 -84 -34)"><rect x="-116" y="-64" width="62" height="96" rx="12" fill="#E8303A"/><path d="M-116 -30h62M-116 -2h62" fill="none" stroke="#FFF0D2" stroke-width="6"/><ellipse cx="-85" cy="-64" rx="31" ry="9" fill="#C9CEDD"/></g>' +
      '<path d="M-52 0l-16 -100h116l-16 100z" fill="#FFF6E6"/><path d="M-44 0l-10 -100h20l6 100zM-4 0v-100h18v100zM34 0l8 -100h18l-12 100z" fill="#E8303A" stroke-width="3"/>' +
      '<g fill="#FFF3B8"><circle cx="-46" cy="-112" r="19"/><circle cx="-14" cy="-126" r="21"/><circle cx="20" cy="-124" r="20"/><circle cx="46" cy="-110" r="18"/><circle cx="0" cy="-106" r="18"/><circle cx="-28" cy="-102" r="15"/><circle cx="28" cy="-102" r="15"/></g>' +
      '<path d="M58 0l-10 -86q40 -22 84 -4l12 84q-44 14 -86 6z" fill="#FFC928"/><path d="M70 -46q30 -12 60 -2" fill="none" stroke="#E8303A" stroke-width="12"/><circle cx="100" cy="-22" r="10" fill="#FF8A1F"/>' +
      '<circle cx="-110" cy="-8" r="9" fill="#FFF3B8"/><circle cx="150" cy="-6" r="8" fill="#FFF3B8"/></g>' },
    R08: { name: 'Laundry pile', x: 800, w: 280, h: 140, svg:
      '<g ' + K + '>' +
      '<path d="M-134 0q-10 -40 30 -52q20 -40 70 -36q30 -30 70 -6q50 -8 58 34q40 10 34 60z" fill="#3F6FE0"/>' +
      '<path d="M-110 0q0 -44 44 -50q30 -8 50 14q24 20 10 36z" fill="#9B6BE8"/>' +
      '<path d="M-20 -86q40 -22 66 6q20 24 -4 44q-34 14 -60 -8q-18 -22 -2 -42z" fill="#FF4E6A"/><path d="M-6 -70q24 -10 40 4M-4 -52q24 8 44 -2" fill="none" stroke-width="3" opacity=".6"/>' +
      '<path d="M60 -40q34 -22 62 -2l10 42h-80z" fill="#35B8A8"/>' +
      '<path d="M96 -112l34 8l-10 76q20 4 34 18q4 14 -14 14h-52q-14 -4 -10 -20z" fill="#FFF6E6"/><path d="M92 -92l34 8M90 -74l34 8" fill="none" stroke="#FF4E6A" stroke-width="6"/>' +
      '<path d="M-96 -22q30 -10 56 4M-60 -8q20 -6 40 2" fill="none" stroke-width="3" opacity=".6"/></g>' }
  };
})();
