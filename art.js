/* Original hand-drawn style SVG art (bears + gift items).
   Swap any of these for your own PNG stickers later if you like. */
window.ART = (() => {
  const OL = '#5b3a2e';

  const PAL = {
    blue:  { face: '#d6f1fb', ear: '#4a3a3a', body: '#ffffff', paw: '#4a3a3a' },
    brown: { face: '#d8ae7e', ear: '#b88555', body: '#d8ae7e', paw: '#b88555' },
  };

  function eyes(mood) {
    if (mood === 'angry') return `
      <path d="M38 52 l12 5" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
      <path d="M82 52 l-12 5" stroke="${OL}" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="45" cy="62" rx="3.5" ry="4" fill="${OL}"/>
      <ellipse cx="75" cy="62" rx="3.5" ry="4" fill="${OL}"/>`;
    if (mood === 'closed') return `
      <path d="M38 60 q6 -7 12 0" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M70 60 q6 -7 12 0" stroke="${OL}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
    return `
      <ellipse cx="45" cy="59" rx="4.5" ry="5.5" fill="${OL}"/>
      <ellipse cx="75" cy="59" rx="4.5" ry="5.5" fill="${OL}"/>
      <circle cx="46.5" cy="57" r="1.6" fill="#fff"/>
      <circle cx="76.5" cy="57" r="1.6" fill="#fff"/>`;
  }

  function mouth(mood) {
    if (mood === 'angry') return `<path d="M54 76 q6 -5 12 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    return `<path d="M53 71 q3.5 5 7 0 q3.5 5 7 0" stroke="${OL}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  }

  function hat() {
    return `<g transform="rotate(-14 60 20)">
      <path d="M44 26 L60 -8 L76 26 Z" fill="#9fd8f0" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M50 14 h20 M47 20 h26" stroke="#fff" stroke-width="3"/>
      <circle cx="60" cy="-9" r="5" fill="#f7a8c4" stroke="${OL}" stroke-width="2.5"/></g>`;
  }

  /* kind: 'blue' | 'brown'   mood: 'happy' | 'angry' | 'closed'   extra: {hat, wave, box} */
  function bear(kind = 'blue', mood = 'happy', extra = {}) {
    const c = PAL[kind];
    const box = extra.box ? `
      <path d="M18 104 h84 v34 h-84z" fill="#f2c158" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M18 104 l-10 -12 h40 l10 12z M102 104 l10 -12 h-40 l-10 12z" fill="#f7d27c" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>` : '';
    const arm = extra.wave
      ? `<ellipse cx="102" cy="86" rx="9" ry="14" transform="rotate(-35 102 86)" fill="${c.body}" stroke="${OL}" stroke-width="3"/>`
      : `<ellipse cx="96" cy="108" rx="9" ry="11" fill="${c.body}" stroke="${OL}" stroke-width="3"/>`;
    return `<svg viewBox="-6 -16 132 160" class="bear-svg" aria-hidden="true">
      <ellipse cx="60" cy="112" rx="40" ry="28" fill="${c.body}" stroke="${OL}" stroke-width="3"/>
      <ellipse cx="24" cy="108" rx="9" ry="11" fill="${c.body}" stroke="${OL}" stroke-width="3"/>
      ${arm}
      <circle cx="24" cy="24" r="12" fill="${c.ear}" stroke="${OL}" stroke-width="3"/>
      <circle cx="96" cy="24" r="12" fill="${c.ear}" stroke="${OL}" stroke-width="3"/>
      <ellipse cx="60" cy="60" rx="46" ry="40" fill="${c.face}" stroke="${OL}" stroke-width="3"/>
      ${kind === 'blue' ? `<ellipse cx="44" cy="60" rx="9" ry="10" fill="#bfe3f2" opacity=".7"/><ellipse cx="76" cy="60" rx="9" ry="10" fill="#bfe3f2" opacity=".7"/>` : ''}
      ${eyes(mood)}
      <ellipse cx="34" cy="72" rx="7" ry="4" fill="#f6a3b5" opacity=".8"/>
      <ellipse cx="86" cy="72" rx="7" ry="4" fill="#f6a3b5" opacity=".8"/>
      <ellipse cx="60" cy="67" rx="4" ry="3" fill="${OL}"/>
      ${mouth(mood)}
      ${extra.hat ? hat() : ''}
      ${box}
    </svg>`;
  }

  const cake = (text = 'HAPPY') => `<svg viewBox="0 0 120 100" class="cake-svg" aria-hidden="true">
    <rect x="58" y="6" width="5" height="18" rx="2" fill="#f7a8c4" stroke="${OL}" stroke-width="2"/>
    <path d="M60.5 0 q5 6 0 8 q-5 -2 0 -8z" fill="#ffcf4a"/>
    <rect x="22" y="24" width="77" height="28" rx="8" fill="#ffe3ec" stroke="${OL}" stroke-width="3"/>
    <path d="M22 34 q10 8 19 0 q10 8 19 0 q10 8 19 0 q10 8 20 0" fill="none" stroke="#f48fb1" stroke-width="4"/>
    <rect x="8" y="52" width="104" height="38" rx="9" fill="#fff6d8" stroke="${OL}" stroke-width="3"/>
    <text x="60" y="79" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${text.length > 6 ? 13 : 19}" fill="#f48fb1">${text.replace(/[<>&"]/g, '')}</text>
  </svg>`;

  const camera = `<svg viewBox="0 0 140 120" aria-hidden="true">
    <rect x="22" y="8" width="30" height="16" rx="5" fill="#f3b72f" stroke="#a8761a" stroke-width="3"/>
    <rect x="8" y="20" width="124" height="92" rx="24" fill="#ffd23f" stroke="#a8761a" stroke-width="3"/>
    <rect x="8" y="20" width="124" height="30" rx="14" fill="#ffdf6b"/>
    <circle cx="74" cy="70" r="31" fill="#f7c331" stroke="#a8761a" stroke-width="3"/>
    <circle cx="74" cy="70" r="22" fill="#7a5131"/>
    <circle cx="66" cy="62" r="6" fill="#a87a55"/>
    <rect x="102" y="30" width="18" height="10" rx="4" fill="#fff4c2"/>
    <circle cx="26" cy="38" r="5" fill="#7a5131"/>
  </svg>`;

  const envelope = `<svg viewBox="0 0 140 120" aria-hidden="true">
    <path d="M14 46 L70 6 L126 46 Z" fill="#b5a4ec" stroke="#7d6bc4" stroke-width="3" stroke-linejoin="round"/>
    <rect x="30" y="22" width="80" height="60" rx="4" fill="#fff" stroke="#d6cdf5" stroke-width="2"/>
    <path d="M70 44 c-6 -8 -18 -2 -12 8 l12 10 l12 -10 c6 -10 -6 -16 -12 -8z" fill="#f48fb1"/>
    <path d="M14 46 V108 a6 6 0 0 0 6 6 H120 a6 6 0 0 0 6 -6 V46 L70 84 Z" fill="#c8baf5" stroke="#7d6bc4" stroke-width="3" stroke-linejoin="round"/>
    <path d="M14 112 L60 76 M126 112 L80 76" stroke="#7d6bc4" stroke-width="3"/>
  </svg>`;

  const cassette = `<svg viewBox="0 0 160 110" aria-hidden="true">
    <rect x="4" y="6" width="152" height="98" rx="10" fill="#2f2a2e" stroke="#151215" stroke-width="3"/>
    <rect x="16" y="16" width="128" height="58" rx="5" fill="#f1d9c7"/>
    <text x="80" y="31" text-anchor="middle" font-family="Pacifico" font-size="12" fill="#e0607e">happy birthday</text>
    <rect x="40" y="40" width="80" height="24" rx="12" fill="#3a3236"/>
    <circle cx="56" cy="52" r="8" fill="#f1d9c7"/><circle cx="104" cy="52" r="8" fill="#f1d9c7"/>
    <circle cx="56" cy="52" r="3" fill="#3a3236"/><circle cx="104" cy="52" r="3" fill="#3a3236"/>
    <rect x="70" y="47" width="20" height="10" fill="#8b6b5a"/>
    <path d="M40 104 l8 -20 h64 l8 20z" fill="#453d42"/>
    <circle cx="24" cy="92" r="3" fill="#888"/><circle cx="136" cy="92" r="3" fill="#888"/>
    <path d="M128 22 c-3 -4 -9 -1 -6 3 l6 5 l6 -5 c3 -4 -3 -7 -6 -3z" fill="#e0607e"/>
  </svg>`;

  // Wrapped present: box colour, ribbon colour
  const gift = (box, ribbon) => `<svg viewBox="0 0 100 100" aria-hidden="true">
    <path d="M50 26 c-10 -18 -30 -14 -24 -2 c3 5 14 4 24 2z M50 26 c10 -18 30 -14 24 -2 c-3 5 -14 4 -24 2z" fill="${ribbon}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="14" y="40" width="72" height="54" rx="6" fill="${box}" stroke="${OL}" stroke-width="3"/>
    <rect x="8" y="26" width="84" height="18" rx="5" fill="${box}" stroke="${OL}" stroke-width="3"/>
    <rect x="43" y="26" width="14" height="68" fill="${ribbon}" stroke="${OL}" stroke-width="3"/>
    <circle cx="28" cy="62" r="3" fill="#fff" opacity=".7"/><circle cx="72" cy="76" r="3" fill="#fff" opacity=".7"/><circle cx="30" cy="82" r="2" fill="#fff" opacity=".7"/>
  </svg>`;

  return { bear, cake, camera, envelope, cassette, gift };
})();
