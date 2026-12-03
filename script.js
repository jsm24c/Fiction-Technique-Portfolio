(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var LEAF = 'M0 0 C 6 -8, 18 -8, 24 0 C 18 8, 6 8, 0 0 Z';

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* one vine = one stem + leaves, all a single color */
  function vine(spec) {
    var svg = el('svg', {
      viewBox: '0 0 ' + spec.w + ' ' + spec.h,
      width: spec.w, height: spec.h
    });
    svg.style.cssText = spec.pos;

    var stem = el('path', { d: spec.d, stroke: spec.color, class: 'stem' });
    var len = Math.ceil(spec.len || 500);
    stem.style.setProperty('--len', len);
    stem.style.setProperty('--t', (spec.t || 2.2) + 's');
    stem.style.setProperty('--sd', (spec.delay || 0) + 's');
    svg.appendChild(stem);

    (spec.leaves || []).forEach(function (L, i) {
      var g = el('g', {
        transform: 'translate(' + L[0] + ' ' + L[1] + ') rotate(' + L[2] + ') scale(' + (L[3] || 1) + ')'
      });
      var p = el('path', { d: LEAF, fill: spec.color, class: 'leaf' });
      p.style.setProperty('--ld', ((spec.delay || 0) + 0.45 + i * 0.13).toFixed(2) + 's');
      g.appendChild(p);
      svg.appendChild(g);
    });

    return svg;
  }

  /* ---- garden layouts: each entry is a set of single-color plants ---- */

  var G = {
    landing: [
      { color: '#0b3d30', w: 190, h: 300, pos: 'left:-34px;bottom:-26px;',
        d: 'M24 300 C 34 240, 12 196, 48 156 S 96 96, 92 34',
        len: 290, t: 2.5,
        leaves: [[29,252,-58,.95],[22,204,-118,.85],[46,162,-48,.9],[72,118,-112,.85],[90,66,-45,.8]] },

      { color: '#2a9d8f', w: 170, h: 210, pos: 'left:86px;bottom:-20px;',
        d: 'M16 210 C 48 174, 30 132, 68 104 S 108 60, 120 24',
        len: 215, t: 2.2, delay: .28,
        leaves: [[33,180,-62,.85],[38,138,-126,.8],[70,106,-50,.85],[100,66,-118,.75],[118,30,-45,.7]] },

      { color: '#d9563a', w: 150, h: 140, pos: 'left:214px;bottom:-16px;',
        d: 'M74 140 C 56 108, 84 84, 66 48',
        len: 110, t: 1.6, delay: .6,
        leaves: [[64,114,-116,.78],[78,86,-42,.72],[68,54,-120,.66]] },

      { color: '#8e4ec6', w: 180, h: 250, pos: 'left:308px;bottom:-22px;',
        d: 'M30 250 C 58 206, 34 162, 74 126 S 118 72, 126 26',
        len: 250, t: 2.3, delay: .42,
        leaves: [[44,214,-60,.9],[42,170,-124,.8],[76,128,-48,.85],[106,82,-118,.78],[124,34,-44,.7]] },

      { color: '#2a9d8f', w: 150, h: 160, pos: 'right:210px;bottom:-18px;',
        d: 'M96 160 C 112 126, 84 100, 100 62',
        len: 120, t: 1.7, delay: .55,
        leaves: [[106,132,-48,.8],[88,102,-128,.74],[98,68,-52,.68]] },

      { color: '#8e4ec6', w: 230, h: 330, pos: 'right:-30px;bottom:-30px;',
        d: 'M196 330 C 170 272, 198 224, 156 182 S 106 108, 120 40',
        len: 320, t: 2.5, delay: .18,
        leaves: [[186,278,-126,.95],[182,228,-52,.88],[146,186,-120,.9],[126,126,-48,.82],[120,62,-116,.75]] },

      { color: '#7fd8a6', w: 170, h: 200, pos: 'right:150px;bottom:-18px;',
        d: 'M120 200 C 98 164, 128 132, 108 90',
        len: 140, t: 1.8, delay: .62,
        leaves: [[110,170,-126,.8],[122,134,-46,.74],[110,96,-122,.68]] }
    ],

    a: [
      { color: '#7fd8a6', w: 340, h: 300, pos: 'left:-30px;bottom:0;',
        d: 'M-5 300 C 60 270, 90 210, 160 200 S 250 160, 300 100',
        len: 400, t: 2.4,
        leaves: [[48,278,-45],[92,232,-25,.9],[152,202,-60],[214,184,-20,.95],[268,140,-55,.85]] },
      { color: '#c77dff', w: 240, h: 300, pos: 'right:40px;top:-20px;',
        d: 'M200 0 C 170 60, 210 110, 170 170 S 130 230, 150 290',
        len: 320, t: 2.2, delay: .3,
        leaves: [[186,46,60],[196,106,120,.9],[160,180,55],[140,242,125,.85]] }
    ],

    b: [
      { color: '#f4a6c6', w: 300, h: 340, pos: 'right:-20px;bottom:-10px;',
        d: 'M280 340 C 250 270, 280 210, 230 160 S 180 80, 200 10',
        len: 360, t: 2.4,
        leaves: [[268,284,-120],[262,222,-50,.9],[214,166,-115],[192,96,-45,.95]] },
      { color: '#2a9d8f', w: 220, h: 240, pos: 'left:20px;bottom:-10px;',
        d: 'M10 240 C 60 200, 50 150, 110 120 S 170 70, 200 30',
        len: 250, t: 2, delay: .25,
        leaves: [[40,212,-45],[62,160,-115,.9],[122,114,-40],[172,62,-110,.85]] }
    ],

    c: [
      { color: '#f2c14e', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#c77dff', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] }
    ],

    d: [
      { color: '#2a9d8f', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#ff8c69', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] }
    ],

    e: [
      { color: '#c77dff', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#7fd8a6', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] }
    ],

    f: [
      { color: '#f4a6c6', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#f2c14e', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] }
    ],

    g: [
      { color: '#7fd8a6', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#f4a6c6', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] },
      { color: '#c77dff', w: 150, h: 140, pos: 'left:46%;bottom:-12px;',
        d: 'M74 140 C 56 108, 84 84, 66 48',
        len: 110, t: 1.6, delay: .55,
        leaves: [[64,114,-116,.78],[78,86,-42,.72],[68,54,-120,.66]] }
    ],

    h: [
      { color: '#f2c14e', w: 240, h: 210, pos: 'left:-18px;bottom:-12px;',
        d: 'M10 210 C 40 170, 20 130, 70 104 S 130 60, 150 18',
        len: 230, t: 2.4,
        leaves: [[26,182,-52,.9],[30,140,-120,.8],[72,104,-46,.9],[112,74,-114,.8],[146,26,-46,.72]] },
      { color: '#2a9d8f', w: 170, h: 190, pos: 'right:96px;bottom:-12px;',
        d: 'M120 190 C 98 154, 130 126, 108 84 S 96 36, 112 6',
        len: 200, t: 2.1, delay: .3,
        leaves: [[110,162,-122,.85],[120,124,-48,.8],[104,86,-118,.8],[106,38,-46,.72]] },
      { color: '#ff8c69', w: 150, h: 140, pos: 'left:50%;bottom:-12px;',
        d: 'M74 140 C 56 108, 84 84, 66 48',
        len: 110, t: 1.6, delay: .55,
        leaves: [[64,114,-116,.78],[78,86,-42,.72],[68,54,-120,.66]] }
    ]
  };

  /* plant every garden */
  document.querySelectorAll('.garden').forEach(function (g) {
    var set = G[g.dataset.garden] || [];
    set.forEach(function (spec) { g.appendChild(vine(spec)); });
  });

  /* ---- reveal + grow on scroll ---- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('shown', 'grown');
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });

  document.querySelectorAll('.landing, .chapter, .garden, .blurb').forEach(function (n) {
    io.observe(n);
  });

  /* landing animates immediately */
  requestAnimationFrame(function () {
    document.querySelector('.landing').classList.add('shown');
    document.querySelector('.landing .garden').classList.add('grown');
  });

  /* ---- nav current state + light/dark ribbon ---- */
  var ribbon = document.querySelector('.ribbon');
  var links = [].slice.call(document.querySelectorAll('.ribbon a'));
  var sections = links.map(function (a) {
    return document.querySelector(a.getAttribute('href'));
  });

  function onScroll() {
    var mid = window.innerHeight * 0.4;
    var active = 0;
    sections.forEach(function (s, i) {
      if (s && s.getBoundingClientRect().top <= mid) active = i;
    });
    links.forEach(function (a, i) { a.classList.toggle('current', i === active); });
    var theme = sections[active] ? sections[active].dataset.theme : 'dark';
    ribbon.classList.toggle('on-light', theme === 'light');
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
