/* Comic-strip style ink art (beagle pup, little yellow bird, doghouse, gift items).
   Original drawings in a Sunday-funnies style. Swap any for your own PNGs later. */
window.ART = (() => {
  const INK = '#1b1b1b';
  const RED = '#d62b2b';
  const YEL = '#ffd23f';
  const S = `stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"`;

  function partyHat(x, y, rot = -12, scale = 1) {
    return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">
      <path d="M-15 0 L0 -40 L15 0 Z" fill="${YEL}" ${S}/>
      <path d="M-9 -14 L8 -18 M-5 -26 L5 -28" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="-42" r="5.5" fill="${RED}" ${S}/></g>`;
  }

  const TEAR = '#5bb8f5';
  const FACE = {
    happy: {
      eye: `<ellipse cx="80" cy="38" rx="3.4" ry="5.4" fill="${INK}"/>`,
      mouth: `<path d="M100 63 q10 8 20 -1" fill="none" ${S}/>`,
    },
    closed: {
      eye: `<path d="M73 40 q7 -7 14 0" fill="none" ${S}/>`,
      mouth: `<path d="M100 63 q10 8 20 -1" fill="none" ${S}/>`,
    },
    sad: {
      eye: `<path d="M71 32 L88 25" fill="none" ${S}/><ellipse cx="80" cy="40" rx="3.2" ry="4.6" fill="${INK}"/>`,
      mouth: `<path d="M101 68 q9 -8 19 -1" fill="none" ${S}/>`,
      fx: `<path d="M76 50 q-5 8 0 11 q5 -3 0 -11z" fill="${TEAR}" ${S} stroke-width="2"/>`,
    },
    angry: {
      eye: `<path d="M69 26 L90 36" fill="none" stroke="${INK}" stroke-width="5.5" stroke-linecap="round"/><ellipse cx="80" cy="41" rx="3.6" ry="3.8" fill="${INK}"/>`,
      mouth: `<path d="M99 66 l5 -4 l5 4 l5 -4 l5 4" fill="none" ${S}/>`,
      fx: `<g stroke="${RED}" stroke-width="4" stroke-linecap="round" fill="none" transform="translate(28 -6)">
          <path d="M-8 -3 q5 3 0 8 M8 -3 q-5 3 0 8 M-3 -8 q3 5 8 0 M-3 8 q3 -5 8 0"/></g>
        <g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".55">
          <path d="M98 2 q-6 -8 0 -14 q6 -6 0 -14"/><path d="M112 8 q-6 -8 0 -14 q6 -6 0 -14"/></g>`,
      tint: '#ffe1dc',
    },
    crying: {
      eye: `<path d="M72 34 L86 39 L72 44" fill="none" ${S}/>`,
      mouth: `<ellipse cx="110" cy="66" rx="8" ry="6" fill="${INK}"/><path d="M106 69 q4 -3 8 0" stroke="#ff8fa3" stroke-width="3" fill="none" stroke-linecap="round"/>`,
      fx: `<path d="M78 46 C70 60 62 70 52 74" fill="none" stroke="${TEAR}" stroke-width="6" stroke-linecap="round"/>
        <path d="M84 46 C92 58 92 72 88 84" fill="none" stroke="${TEAR}" stroke-width="6" stroke-linecap="round"/>
        <path d="M46 80 q-5 8 0 11 q5 -3 0 -11z M94 92 q-5 8 0 11 q5 -3 0 -11z" fill="${TEAR}" ${S} stroke-width="2"/>`,
    },
  };

  /* White beagle pup.  mood: 'happy' | 'closed' | 'sad' | 'angry' | 'crying'   extra: {hat, wave, box} */
  function pup(mood = 'happy', extra = {}) {
    const f = FACE[mood] || FACE.happy;
    const eye = f.eye;
    const rArm = extra.wave
      ? `<path d="M96 92 C110 84 118 70 116 56" fill="none" ${S}/><ellipse cx="116" cy="52" rx="7" ry="8" fill="#fff" ${S}/>`
      : `<path d="M96 96 C106 110 104 122 92 124" fill="none" ${S}/>`;
    const box = extra.box ? `
      <rect x="40" y="104" width="66" height="40" rx="3" fill="${RED}" ${S}/>
      <rect x="36" y="98" width="74" height="12" rx="3" fill="${RED}" ${S}/>
      <rect x="66" y="98" width="14" height="46" fill="${YEL}" ${S}/>
      <ellipse cx="40" cy="116" rx="7" ry="8" fill="#fff" ${S}/>
      <ellipse cx="106" cy="116" rx="7" ry="8" fill="#fff" ${S}/>` : '';
    return `<svg viewBox="-6 -34 150 190" class="pup-svg" aria-hidden="true">
      <path d="M42 136 C26 134 20 120 28 110" fill="none" ${S}/>
      <path d="M46 74 C34 98 32 130 44 146 H104 C114 128 110 98 98 74 Z" fill="#fff" ${S}/>
      <path d="M48 96 C40 110 42 122 54 124" fill="none" ${S}/>
      ${rArm}
      <ellipse cx="54" cy="147" rx="15" ry="7" fill="#fff" ${S}/>
      <ellipse cx="96" cy="147" rx="15" ry="7" fill="#fff" ${S}/>
      <path d="M46 80 Q72 92 98 79" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      <path d="M46 80 Q72 92 98 79" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
      <path d="M30 50 C28 22 56 8 80 16 C96 22 102 36 116 38 C132 40 138 58 124 67 C112 75 94 70 82 75 C60 84 32 78 30 50 Z" fill="${f.tint || '#fff'}" ${S}/>
      <ellipse cx="128" cy="44" rx="8.5" ry="7" fill="${INK}"/>
      <path d="M50 20 C34 20 25 44 29 64 C32 80 47 82 51 68 C55 54 59 32 50 20 Z" fill="${INK}"/>
      ${eye}
      <ellipse cx="100" cy="56" rx="7" ry="4" fill="#ff9fb0" opacity=".75"/>
      ${f.mouth}
      ${f.fx || ''}
      ${extra.hat ? partyHat(66, 16) : ''}
      ${box}
    </svg>`;
  }

  /* Little yellow bird.  extra: {hat, wave, closed} */
  function bird(extra = {}) {
    const eye = extra.closed
      ? `<path d="M46 36 q4 -4 8 0" fill="none" ${S}/>`
      : `<circle cx="51" cy="35" r="3" fill="${INK}"/>`;
    const wing = extra.wave
      ? `<path d="M30 42 C22 30 18 22 26 18 C30 26 34 32 38 40" fill="${YEL}" ${S}/>`
      : `<path d="M26 44 q9 12 22 3" fill="none" ${S}/>`;
    return `<svg viewBox="-4 -28 92 108" class="bird-svg" aria-hidden="true">
      <path d="M34 64 v9 m-5 0 h9 M48 64 v9 m-4 0 h9" fill="none" ${S}/>
      <path d="M14 50 C10 30 26 18 42 19 C60 20 70 34 66 50 C62 66 20 68 14 50 Z" fill="${YEL}" ${S}/>
      ${extra.hat ? partyHat(42, 18, 10, .7) : `<path d="M38 20 l-5 -11 M44 19 l1 -12 M50 21 l7 -9" fill="none" ${S}/>`}
      ${eye}
      <path d="M64 37 l12 3 l-12 5 z" fill="#f28c28" ${S}/>
      ${wing}
    </svg>`;
  }

  const doghouse = `<svg viewBox="0 0 160 150" aria-hidden="true">
    <path d="M28 66 V144 H132 V66 L80 26 Z" fill="${RED}" ${S}/>
    <path d="M42 90 H118 M42 112 H118 M42 134 H118" stroke="#a51d1d" stroke-width="3"/>
    <path d="M60 144 V112 a20 20 0 0 1 40 0 V144 Z" fill="${INK}"/>
    <path d="M12 74 L80 16 L148 74" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M12 74 L80 16 L148 74" fill="none" stroke="#b81f1f" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;

  const cloud = `<svg viewBox="0 0 160 70" aria-hidden="true">
    <path d="M20 60 C4 60 4 38 22 38 C22 20 46 14 56 26 C62 8 96 6 102 26 C114 14 140 22 136 40 C154 40 156 60 138 60 Z" fill="#fff" ${S}/>
  </svg>`;

  const cake = (text = 'HAPPY') => `<svg viewBox="0 0 120 100" class="cake-svg" aria-hidden="true">
    <rect x="57" y="8" width="7" height="18" rx="2" fill="#fff" ${S}/>
    <path d="M57 14 l7 -3 M57 20 l7 -3" stroke="${RED}" stroke-width="2.5"/>
    <path d="M60.5 -2 q6 7 0 9 q-6 -2 0 -9z" fill="${YEL}" ${S} stroke-width="2"/>
    <rect x="22" y="26" width="77" height="27" rx="6" fill="#fff" ${S}/>
    <path d="M22 36 l9.6 8 l9.6 -8 l9.6 8 l9.6 -8 l9.6 8 l9.6 -8 l9.6 8 l9.6 -8" fill="none" stroke="${RED}" stroke-width="3.5" stroke-linejoin="round"/>
    <rect x="8" y="53" width="104" height="38" rx="6" fill="${YEL}" ${S}/>
    <text x="60" y="80" text-anchor="middle" font-family="Luckiest Guy, sans-serif" font-size="${text.length > 6 ? 14 : 19}" fill="${INK}">${text.replace(/[<>&"]/g, '')}</text>
  </svg>`;

  const camera = `<svg viewBox="0 0 140 120" aria-hidden="true">
    <rect x="22" y="8" width="30" height="16" rx="4" fill="${RED}" ${S}/>
    <rect x="8" y="20" width="124" height="92" rx="16" fill="${YEL}" ${S}/>
    <path d="M8 48 H132" stroke="${INK}" stroke-width="3.5"/>
    <circle cx="74" cy="70" r="31" fill="#fff" ${S}/>
    <circle cx="74" cy="70" r="20" fill="${INK}"/>
    <circle cx="66" cy="62" r="6" fill="#fff"/>
    <rect x="102" y="28" width="18" height="12" rx="3" fill="#bfe6fb" ${S} stroke-width="2.5"/>
    <circle cx="26" cy="36" r="5" fill="${RED}" ${S} stroke-width="2.5"/>
  </svg>`;

  const envelope = `<svg viewBox="0 0 140 120" aria-hidden="true">
    <path d="M14 46 L70 8 L126 46 Z" fill="#9ccff0" ${S}/>
    <rect x="30" y="22" width="80" height="60" rx="3" fill="#fff" ${S}/>
    <path d="M42 36 H98 M42 46 H86" stroke="#9aa" stroke-width="3" stroke-linecap="round"/>
    <path d="M70 58 c-6 -8 -18 -2 -12 8 l12 10 l12 -10 c6 -10 -6 -16 -12 -8z" fill="${RED}" ${S} stroke-width="2.5"/>
    <path d="M14 46 V108 a6 6 0 0 0 6 6 H120 a6 6 0 0 0 6 -6 V46 L70 84 Z" fill="#bfe6fb" ${S}/>
    <path d="M14 112 L60 76 M126 112 L80 76" fill="none" ${S}/>
  </svg>`;

  const cassette = `<svg viewBox="0 0 160 110" aria-hidden="true">
    <rect x="4" y="6" width="152" height="98" rx="10" fill="${INK}" ${S}/>
    <rect x="16" y="16" width="128" height="58" rx="5" fill="#fff8e7"/>
    <path d="M16 36 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6" fill="none" stroke="${RED}" stroke-width="2.5"/>
    <text x="80" y="29" text-anchor="middle" font-family="Patrick Hand, cursive" font-size="12" fill="${INK}">happy birthday</text>
    <rect x="40" y="40" width="80" height="24" rx="12" fill="#3a3a3a"/>
    <circle cx="56" cy="52" r="8" fill="#fff8e7"/><circle cx="104" cy="52" r="8" fill="#fff8e7"/>
    <circle cx="56" cy="52" r="3" fill="${INK}"/><circle cx="104" cy="52" r="3" fill="${INK}"/>
    <rect x="70" y="47" width="20" height="10" fill="${YEL}"/>
    <path d="M40 104 l8 -20 h64 l8 20z" fill="#3a3a3a"/>
    <circle cx="24" cy="92" r="3" fill="#999"/><circle cx="136" cy="92" r="3" fill="#999"/>
  </svg>`;

  // Wrapped present: box colour, ribbon colour
  const gift = (box, ribbon) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 26 c-10 -18 -30 -14 -24 -2 c3 5 14 4 24 2z M50 26 c10 -18 30 -14 24 -2 c-3 5 -14 4 -24 2z" fill="${ribbon}" ${S}/>
    <rect x="14" y="40" width="72" height="54" rx="3" fill="${box}" ${S}/>
    <rect x="8" y="26" width="84" height="18" rx="3" fill="${box}" ${S}/>
    <rect x="43" y="26" width="14" height="68" fill="${ribbon}" ${S}/>
  </svg>`;

  return { pup, bird, doghouse, cloud, cake, camera, envelope, cassette, gift };
})();
