// ============================================================================
// TRAPHOUSE Collective — Vanilla JS Application (index.js)
// Edit member portrait `src` URLs and Discord `discordId` snowflakes below.
// ============================================================================

const BACKGROUND_MUSIC = {
  videoId: 'HlHYoLCgLYw',
  startSeconds: 90,
  startVolume: 45,
};

const ROSTER = [
  {
    id: 'com',
    name: 'com',
    tier: 'fathers',
    plateCode: 'PLATE 01',
    disciplineLabel: 'Harmless',
    location: 'canada',
    joinedYear: '2014',
    motif: 'mob',
    src: 'https://media.discordapp.net/attachments/1572227440267362434/1576852718872559727/f736e215b84a011849b5f33c9528f109.gif?ex=6b0e6e08&is=6b0d1c88&hm=187d0572762ad20e815db6c636a26cbd95835180a2d8b865feab897c33d552d0',
    discordId: '1561715349911507046',
    statement: 'WORKS WITH 764',
    defaultAdjustments: {
      contrast: 1.35,
      grain: 0.55,
      vignette: 0.72,
      inverted: false,
    },
  },
  {
    id: 'vanish',
    name: 'vanish',
    tier: 'fathers',
    plateCode: 'PLATE 02',
    disciplineLabel: 'Audio & Tape',
    location: 'amsterdam',
    joinedYear: '2021',
    motif: 'aze',
    src: 'https://i.pinimg.com/originals/70/ca/e6/70cae6ce0f5523d5c9c051d91d005cca.gif',
    discordId: '1560175530911858743',
    statement: 'drain my wallet',
    defaultAdjustments: {
      contrast: 1.45,
      grain: 0.42,
      vignette: 0.65,
      inverted: false,
    },
  },
  {
    id: 'xeire',
    name: 'xeire',
    tier: 'hof',
    plateCode: 'PLATE 03',
    disciplineLabel: 'Wet-Plate & Archival',
    location: 'Glasgow',
    joinedYear: '2022',
    motif: 'mourn',
    src: 'https://i.pinimg.com/originals/ab/e3/a0/abe3a048056b29fa9eafca61e4859e73.gif',
    discordId: '1455329615986823424',
    statement: 'ez',
    defaultAdjustments: {
      contrast: 1.25,
      grain: 0.6,
      vignette: 0.78,
      inverted: false,
    },
  },
  {
    id: 'kkace',
    name: 'kkace',
    tier: 'hof',
    plateCode: 'PLATE 04',
    disciplineLabel: 'Double Exposure',
    location: 'Montreal',
    joinedYear: '2022',
    motif: 'jah',
    src: 'https://i.pinimg.com/originals/f8/03/d0/f803d09860ee3e45557f3b0648bb8d77.gif',
    discordId: '1256819934416081039',
    statement: 'too evil for good girl ',
    defaultAdjustments: {
      contrast: 1.3,
      grain: 0.5,
      vignette: 0.58,
      inverted: false,
    },
  },
  {
    id: 'end',
    name: 'end',
    tier: 'hof',
    plateCode: 'PLATE 05',
    disciplineLabel: 'Shadow & Film',
    location: 'Unknown',
    joinedYear: '2024',
    motif: 'corbin',
    src: 'https://media.discordapp.net/attachments/1572227440267362434/1576856057161191545/d310d314fc99e1aedd20294e5cc6c5b1.gif?ex=6b0e7124&is=6b0d1fa4&hm=eb35882b93c2da2b07cc7e57c27632346a8b5e1dafecbe202fec3c415dba7484',
    discordId: '930373763709681684',
    statement: 'silent in the static',
    defaultAdjustments: {
      contrast: 1.38,
      grain: 0.56,
      vignette: 0.76,
      inverted: false,
    },
  },
  {
    id: 'lori',
    name: 'lori',
    tier: 'members',
    plateCode: 'PLATE 06',
    disciplineLabel: 'Grain & Night',
    location: 'Unknown',
    joinedYear: '2024',
    motif: 'raizo',
    src: 'https://media.discordapp.net/attachments/1574406046947221576/1576863719433043978/BF75DAE0-7181-4D58-9E6C-51155F129040.gif?ex=6b0e7847&is=6b0d26c7&hm=59b36b2bcdcb1f429ceb95809c8d60db42ad0b535b910a65a98a122ed3acc98c',
    discordId: '1062680189273907200',
    statement: 'behind the red light',
    defaultAdjustments: {
      contrast: 1.36,
      grain: 0.54,
      vignette: 0.72,
      inverted: false,
    },
  },
  {
    id: 'konz',
    name: 'konz',
    tier: 'members',
    plateCode: 'PLATE 07',
    disciplineLabel: 'Tape & Static',
    location: 'Unknown',
    joinedYear: '2024',
    motif: 'quin',
    src: 'https://media.discordapp.net/attachments/1576864254064205908/1576864408372776971/IMG_6969.gif?ex=6b0e78eb&is=6b0d276b&hm=bc79e0c4e65528507df43dcb0fee916fa6fca901ce2a82e06032a2755791222f',
    discordId: '1144258656074989588',
    statement: 'lost in the spool',
    defaultAdjustments: {
      contrast: 1.4,
      grain: 0.52,
      vignette: 0.7,
      inverted: false,
    },
  },
  {
    id: 'yin',
    name: 'yin',
    tier: 'members',
    plateCode: 'PLATE 08',
    disciplineLabel: 'Nocturnal & Film',
    location: 'Unknown',
    joinedYear: '2025',
    motif: 'mob',
    src: 'https://media.discordapp.net/attachments/1576102226730950676/1576865464817029170/download_2.gif?ex=6b0e79e7&is=6b0d2867&hm=075a4847d7cbff65e59944243a5d33bfad20d563a86f868465a04c1c8111ad97',
    discordId: '569552338025709570',
    statement: 'shadows keep the score',
    defaultAdjustments: {
      contrast: 1.38,
      grain: 0.54,
      vignette: 0.74,
      inverted: false,
    },
  },
  {
    id: 'europe',
    name: 'europe',
    tier: 'members',
    plateCode: 'PLATE 09',
    disciplineLabel: 'Darkroom & Drone',
    location: 'Unknown',
    joinedYear: '2025',
    motif: 'mourn',
    src: 'https://media.discordapp.net/attachments/1576102226730950676/1576865961624207470/98db7757d920a0f23588b1ba3f39c927.gif?ex=6b0e7a5e&is=6b0d28de&hm=8e664620837d985472bd41fab349f29f7e7a0b01c9d69d19eda558447058147c',
    discordId: '1532708664488497374',
    statement: 'never out the frame',
    defaultAdjustments: {
      contrast: 1.34,
      grain: 0.56,
      vignette: 0.76,
      inverted: false,
    },
  },
];

const DISCORD_STATUS_META = {
  online: {
    label: 'Online',
    shortLabel: 'Online',
    dotClass: 'status-dot--online',
    textClass: 'status-text--online',
  },
  idle: {
    label: 'Idle',
    shortLabel: 'Idle',
    dotClass: 'status-dot--idle',
    textClass: 'status-text--idle',
  },
  dnd: {
    label: 'Do Not Disturb',
    shortLabel: 'DND',
    dotClass: 'status-dot--dnd',
    textClass: 'status-text--dnd',
  },
  offline: {
    label: 'Offline',
    shortLabel: 'Offline',
    dotClass: 'status-dot--offline',
    textClass: 'status-text--offline',
  },
};

const ICONS = {
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-xs icon-red" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-xs icon-red" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-md icon-emerald" aria-hidden="true"><circle cx="8" cy="18" r="4"/><path d="M12 18V2l7 4"/></svg>',
  gamepad: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-md" aria-hidden="true"><line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/></svg>',
};

// ============================================================================
// Procedural Silver-Gelatin Darkroom Fallback Canvas
// ============================================================================

function createRng(seedStr) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawTreeBranch(ctx, x, y, angle, length, depth, rng) {
  if (depth <= 0 || length < 2) return;
  const endX = x + Math.cos(angle) * length;
  const endY = y + Math.sin(angle) * length;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(endX, endY);
  ctx.lineWidth = Math.max(0.6, depth * 0.75);
  ctx.stroke();

  if (depth <= 3) {
    const dots = 4 + Math.floor(rng() * 6);
    for (let i = 0; i < dots; i++) {
      const dx = endX + (rng() - 0.5) * 14;
      const dy = endY + (rng() - 0.5) * 14;
      ctx.fillRect(dx, dy, 1.5, 1.5);
    }
  }

  const spread = 0.35 + rng() * 0.25;
  drawTreeBranch(ctx, endX, endY, angle - spread, length * (0.68 + rng() * 0.14), depth - 1, rng);
  drawTreeBranch(ctx, endX, endY, angle + spread * 0.9, length * (0.65 + rng() * 0.16), depth - 1, rng);
  if (rng() > 0.55) {
    drawTreeBranch(ctx, endX, endY, angle + (rng() - 0.5) * 0.3, length * 0.62, depth - 2, rng);
  }
}

function drawScratches(ctx, size, count, rng) {
  ctx.save();
  for (let i = 0; i < count; i++) {
    const isHorizontal = rng() > 0.45;
    ctx.strokeStyle = rng() > 0.5 ? 'rgba(255,255,255,0.16)' : 'rgba(0,0,0,0.45)';
    ctx.lineWidth = 0.5 + rng() * 1.1;
    ctx.beginPath();
    if (isHorizontal) {
      const y = rng() * size;
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(
        size * 0.3,
        y + (rng() - 0.5) * 8,
        size * 0.7,
        y + (rng() - 0.5) * 8,
        size,
        y + (rng() - 0.5) * 6
      );
    } else {
      const x = rng() * size;
      ctx.moveTo(x, 0);
      ctx.lineTo(x + (rng() - 0.5) * 12, size);
    }
    ctx.stroke();
  }
  ctx.restore();
}

function renderMotifBase(ctx, size, motif, seedKey) {
  const rng = createRng(`${motif}-${seedKey}`);
  const s = size;

  ctx.fillStyle = '#070707';
  ctx.fillRect(0, 0, s, s);

  if (motif === 'mob') {
    const glow = ctx.createRadialGradient(s * 0.52, s * 0.55, s * 0.04, s * 0.52, s * 0.55, s * 0.46);
    glow.addColorStop(0, '#e8e6e3');
    glow.addColorStop(0.45, '#7e7d7b');
    glow.addColorStop(0.78, '#1a1919');
    glow.addColorStop(1, '#050505');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, s, s);

    ctx.save();
    ctx.fillStyle = '#060606';
    ctx.beginPath();
    ctx.moveTo(s * 0.12, s * 0.76);
    ctx.bezierCurveTo(s * 0.14, s * 0.36, s * 0.36, s * 0.18, s * 0.58, s * 0.21);
    ctx.bezierCurveTo(s * 0.78, s * 0.24, s * 0.82, s * 0.48, s * 0.64, s * 0.56);
    ctx.bezierCurveTo(s * 0.5, s * 0.62, s * 0.43, s * 0.5, s * 0.48, s * 0.39);
    ctx.bezierCurveTo(s * 0.38, s * 0.46, s * 0.34, s * 0.65, s * 0.44, s * 0.88);
    ctx.lineTo(s * 0.08, s * 0.92);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 2400; i++) {
      const x = rng() * s;
      const y = rng() * s;
      const dist = Math.hypot(x - s * 0.5, y - s * 0.52);
      if (dist > s * 0.15 && rng() > 0.45) {
        ctx.fillStyle = rng() > 0.3 ? 'rgba(6,6,6,0.65)' : 'rgba(235,235,235,0.22)';
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    const crosses = [
      { x: 0.42, y: 0.82, h: 0.11 },
      { x: 0.57, y: 0.86, h: 0.075 },
      { x: 0.28, y: 0.87, h: 0.065 },
    ];
    ctx.fillStyle = '#050505';
    crosses.forEach((c) => {
      const cx = c.x * s;
      const cy = c.y * s;
      const ch = c.h * s;
      ctx.fillRect(cx - 2, cy - ch, 4, ch * 1.4);
      ctx.fillRect(cx - ch * 0.42, cy - ch * 0.65, ch * 0.84, 3.5);
    });
    ctx.restore();
  } else if (motif === 'aze') {
    const bg = ctx.createRadialGradient(s * 0.5, s * 0.46, s * 0.04, s * 0.5, s * 0.5, s * 0.55);
    bg.addColorStop(0, '#2a2929');
    bg.addColorStop(0.55, '#0d0c0c');
    bg.addColorStop(1, '#040404');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, s, s);

    const shirt = ctx.createLinearGradient(0, s * 0.62, 0, s);
    shirt.addColorStop(0, '#d8d8d8');
    shirt.addColorStop(0.35, '#ffffff');
    shirt.addColorStop(1, '#f0f0f0');
    ctx.fillStyle = shirt;
    ctx.beginPath();
    ctx.moveTo(0, s);
    ctx.lineTo(0, s * 0.72);
    ctx.quadraticCurveTo(s * 0.26, s * 0.59, s * 0.5, s * 0.62);
    ctx.quadraticCurveTo(s * 0.76, s * 0.59, s, s * 0.73);
    ctx.lineTo(s, s);
    ctx.closePath();
    ctx.fill();

    const face = ctx.createRadialGradient(s * 0.49, s * 0.44, s * 0.03, s * 0.5, s * 0.46, s * 0.21);
    face.addColorStop(0, '#9c9b99');
    face.addColorStop(0.55, '#434242');
    face.addColorStop(1, '#090909');
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.ellipse(s * 0.49, s * 0.43, s * 0.15, s * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#040404';
    ctx.beginPath();
    ctx.ellipse(s * 0.49, s * 0.27, s * 0.27, s * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(s * 0.26, s * 0.34);
    ctx.quadraticCurveTo(s * 0.48, s * 0.25, s * 0.7, s * 0.36);
    ctx.lineTo(s * 0.66, s * 0.48);
    ctx.quadraticCurveTo(s * 0.5, s * 0.36, s * 0.33, s * 0.49);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#060606';
    ctx.beginPath();
    ctx.ellipse(s * 0.43, s * 0.43, s * 0.032, s * 0.017, 0.1, 0, Math.PI * 2);
    ctx.ellipse(s * 0.55, s * 0.43, s * 0.032, s * 0.017, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#cfcfcf';
    ctx.beginPath();
    ctx.ellipse(s * 0.48, s * 0.53, s * 0.04, s * 0.02, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(180, 22, 22, 0.48)';
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      ctx.arc(s * (0.08 + rng() * 0.25), s * (0.1 + rng() * 0.22), 1 + rng() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (motif === 'mourn') {
    const plate = ctx.createRadialGradient(s * 0.5, s * 0.48, s * 0.05, s * 0.5, s * 0.5, s * 0.65);
    plate.addColorStop(0, '#5a5957');
    plate.addColorStop(0.5, '#1d1c1b');
    plate.addColorStop(1, '#080808');
    ctx.fillStyle = plate;
    ctx.fillRect(0, 0, s, s);

    const flare = ctx.createRadialGradient(s * 0.36, s * 0.08, s * 0.02, s * 0.36, s * 0.12, s * 0.24);
    flare.addColorStop(0, '#ffffff');
    flare.addColorStop(0.35, 'rgba(235,235,235,0.65)');
    flare.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = flare;
    ctx.fillRect(0, 0, s, s * 0.45);

    for (let layer = 0; layer < 4; layer++) {
      const ox = (layer - 1.5) * 6;
      const g = ctx.createRadialGradient(s * 0.5 + ox, s * 0.52, s * 0.02, s * 0.5 + ox, s * 0.52, s * 0.28);
      g.addColorStop(0, 'rgba(232,230,226,0.34)');
      g.addColorStop(0.5, 'rgba(130,128,124,0.2)');
      g.addColorStop(1, 'rgba(10,10,10,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(s * 0.5 + ox, s * 0.48, s * 0.18, s * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(s * 0.5 + ox, s * 0.84, s * 0.3, s * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    drawScratches(ctx, s, 26, rng);
    ctx.strokeStyle = 'rgba(220,220,220,0.14)';
    ctx.lineWidth = 4;
    ctx.strokeRect(s * 0.03, s * 0.03, s * 0.94, s * 0.94);
  } else if (motif === 'jah') {
    ctx.fillStyle = '#0d0d0d';
    ctx.fillRect(0, 0, s, s);

    const sky = ctx.createRadialGradient(s * 0.5, s * 0.42, s * 0.08, s * 0.5, s * 0.48, s * 0.56);
    sky.addColorStop(0, '#ededeb');
    sky.addColorStop(0.6, '#b8b7b4');
    sky.addColorStop(0.88, '#383838');
    sky.addColorStop(1, '#101010');
    ctx.fillStyle = sky;
    ctx.fillRect(s * 0.05, s * 0.04, s * 0.9, s * 0.92);

    ctx.save();
    ctx.fillStyle = 'rgba(20, 20, 20, 0.78)';
    ctx.beginPath();
    ctx.ellipse(s * 0.5, s * 0.88, s * 0.25, s * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    const headGrad = ctx.createRadialGradient(s * 0.5, s * 0.47, s * 0.04, s * 0.5, s * 0.47, s * 0.22);
    headGrad.addColorStop(0, 'rgba(38,38,38,0.85)');
    headGrad.addColorStop(0.65, 'rgba(20,20,20,0.65)');
    headGrad.addColorStop(1, 'rgba(20,20,20,0)');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.ellipse(s * 0.49, s * 0.47, s * 0.16, s * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(220,220,218,0.52)';
    ctx.beginPath();
    ctx.ellipse(s * 0.48, s * 0.88, s * 0.13, s * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#090909';
    ctx.fillStyle = '#090909';
    drawTreeBranch(ctx, s * 0.52, s * 0.62, -Math.PI / 2 - 0.18, s * 0.16, 6, rng);
    drawTreeBranch(ctx, s * 0.46, s * 0.58, -Math.PI / 2 + 0.26, s * 0.14, 6, rng);
    drawTreeBranch(ctx, s * 0.5, s * 0.52, -Math.PI / 2 + 0.04, s * 0.15, 5, rng);
    ctx.restore();

    drawScratches(ctx, s, 10, rng);
  } else if (motif === 'corbin') {
    ctx.fillStyle = '#030303';
    ctx.fillRect(0, 0, s, s);

    const face = ctx.createRadialGradient(s * 0.5, s * 0.42, s * 0.03, s * 0.5, s * 0.44, s * 0.26);
    face.addColorStop(0, '#8d8b89');
    face.addColorStop(0.45, '#41403f');
    face.addColorStop(0.8, '#0c0c0c');
    face.addColorStop(1, '#030303');
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.ellipse(s * 0.5, s * 0.44, s * 0.17, s * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#050505';
    ctx.beginPath();
    ctx.ellipse(s * 0.43, s * 0.41, s * 0.038, s * 0.025, 0.08, 0, Math.PI * 2);
    ctx.ellipse(s * 0.56, s * 0.41, s * 0.038, s * 0.025, -0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(180,178,175,0.45)';
    ctx.fillRect(s * 0.49, s * 0.41, s * 0.022, s * 0.08);
    ctx.fillStyle = 'rgba(5,5,5,0.75)';
    ctx.beginPath();
    ctx.ellipse(s * 0.41, s * 0.51, s * 0.035, s * 0.05, 0.2, 0, Math.PI * 2);
    ctx.ellipse(s * 0.59, s * 0.51, s * 0.035, s * 0.05, -0.2, 0, Math.PI * 2);
    ctx.fill();

    const chest = ctx.createRadialGradient(s * 0.5, s * 0.88, s * 0.02, s * 0.5, s * 0.88, s * 0.32);
    chest.addColorStop(0, '#6a6967');
    chest.addColorStop(0.55, '#252424');
    chest.addColorStop(1, '#030303');
    ctx.fillStyle = chest;
    ctx.beginPath();
    ctx.ellipse(s * 0.5, s * 0.88, s * 0.34, s * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (motif === 'raizo') {
    const curtain = ctx.createLinearGradient(0, 0, s, s);
    curtain.addColorStop(0, '#141414');
    curtain.addColorStop(0.5, '#2b2b2b');
    curtain.addColorStop(1, '#090909');
    ctx.fillStyle = curtain;
    ctx.fillRect(0, 0, s, s);

    ctx.fillStyle = '#070707';
    ctx.beginPath();
    ctx.ellipse(s * 0.55, s * 0.42, s * 0.24, s * 0.32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(s * 0.28, s * 0.65, s * 0.55, s * 0.35);

    const handGrad1 = ctx.createLinearGradient(s * 0.2, s * 0.32, s * 0.72, s * 0.48);
    handGrad1.addColorStop(0, '#c2c0bc');
    handGrad1.addColorStop(0.6, '#e0deda');
    handGrad1.addColorStop(1, '#7a7977');
    ctx.fillStyle = handGrad1;
    ctx.save();
    ctx.translate(s * 0.45, s * 0.4);
    ctx.rotate(-0.18);
    ctx.beginPath();
    ctx.roundRect(-s * 0.22, -s * 0.08, s * 0.42, s * 0.17, s * 0.05);
    ctx.fill();
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.roundRect(s * 0.15, -s * 0.075 + f * s * 0.041, s * 0.15, s * 0.032, s * 0.015);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15,15,15,0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();

    const handGrad2 = ctx.createLinearGradient(s * 0.2, s * 0.65, s * 0.7, s * 0.52);
    handGrad2.addColorStop(0, '#9a9894');
    handGrad2.addColorStop(0.55, '#dcdad6');
    handGrad2.addColorStop(1, '#878582');
    ctx.fillStyle = handGrad2;
    ctx.save();
    ctx.translate(s * 0.44, s * 0.62);
    ctx.rotate(0.24);
    ctx.beginPath();
    ctx.roundRect(-s * 0.24, -s * 0.08, s * 0.44, s * 0.18, s * 0.05);
    ctx.fill();
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.roundRect(s * 0.14, -s * 0.075 + f * s * 0.042, s * 0.14, s * 0.032, s * 0.015);
      ctx.fill();
      ctx.strokeStyle = 'rgba(12,12,12,0.65)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.restore();
  } else {
    ctx.fillStyle = '#060606';
    ctx.fillRect(0, 0, s, s);

    const face = ctx.createRadialGradient(s * 0.5, s * 0.36, s * 0.02, s * 0.5, s * 0.42, s * 0.26);
    face.addColorStop(0, '#d8d6d2');
    face.addColorStop(0.45, '#595856');
    face.addColorStop(1, '#080808');
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.ellipse(s * 0.5, s * 0.44, s * 0.16, s * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();

    const drawSplayedHand = (cx, flip) => {
      ctx.save();
      ctx.translate(cx, s * 0.66);
      ctx.scale(flip, 1);
      const palm = ctx.createLinearGradient(-20, 0, 20, -140);
      palm.addColorStop(0, '#a6a4a0');
      palm.addColorStop(0.5, '#eae8e4');
      palm.addColorStop(1, '#c8c6c2');
      ctx.fillStyle = palm;
      ctx.beginPath();
      ctx.roundRect(-s * 0.065, -s * 0.05, s * 0.13, s * 0.24, s * 0.04);
      ctx.fill();

      const angles = [-0.26, -0.1, 0.04, 0.18];
      const lengths = [0.24, 0.29, 0.27, 0.21];
      angles.forEach((ang, idx) => {
        ctx.save();
        ctx.translate(-s * 0.045 + idx * s * 0.032, -s * 0.03);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.roundRect(-s * 0.015, -s * lengths[idx], s * 0.03, s * lengths[idx], s * 0.014);
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,0,0,0.45)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      });
      ctx.restore();
    };

    drawSplayedHand(s * 0.36, 1);
    drawSplayedHand(s * 0.64, -1);

    ctx.fillStyle = '#080808';
    ctx.beginPath();
    ctx.ellipse(s * 0.48, s * 0.35, s * 0.025, s * 0.015, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let x = 0; x < s; x += 18) {
      if (rng() > 0.4) {
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(x, 0, 1.5, s);
      }
    }
    drawScratches(ctx, s, 14, rng);
  }
}

function applyDarkroomPass(ctx, size, adjustments, seedKey, preserveCrimsonHints) {
  const imageData = ctx.getImageData(0, 0, size, size);
  const data = imageData.data;
  const rng = createRng(`grain-${seedKey}`);
  const half = size / 2;
  const maxDist = Math.hypot(half, half);

  const contrast = adjustments.contrast;
  const grainAmount = adjustments.grain * 74;
  const vignetteStrength = adjustments.vignette;

  for (let i = 0; i < data.length; i += 4) {
    const px = (i / 4) % size;
    const py = Math.floor(i / 4 / size);

    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];

    const isCrimsonHint = preserveCrimsonHints && r > g + 35 && r > b + 35;

    let lum = 0.299 * r + 0.587 * g + 0.114 * b;
    lum = (lum - 128) * contrast + 128;
    lum += (rng() - 0.5) * grainAmount;

    if (vignetteStrength > 0) {
      const dist = Math.hypot(px - half, py - half) / maxDist;
      const falloff = Math.pow(Math.max(0, dist - 0.22) / 0.78, 1.85);
      lum *= Math.max(0, 1 - falloff * vignetteStrength * 0.92);
    }

    if (adjustments.inverted) {
      lum = 255 - lum;
    }

    const clamped = Math.max(0, Math.min(255, lum));

    if (isCrimsonHint && !adjustments.inverted) {
      data[i] = Math.min(255, clamped + 115);
      data[i + 1] = Math.max(0, clamped * 0.35);
      data[i + 2] = Math.max(0, clamped * 0.35);
    } else {
      data[i] = clamped;
      data[i + 1] = clamped;
      data[i + 2] = clamped;
    }
  }

  ctx.putImageData(imageData, 0, 0);
}

function createDarkroomFallbackCanvas(member, size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.className = 'plate-media';
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', member.name);

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (ctx) {
    renderMotifBase(ctx, size, member.motif, member.id);
    applyDarkroomPass(ctx, size, member.defaultAdjustments, member.id, member.motif === 'aze');
  }
  return canvas;
}

// ============================================================================
// Formatting & Lanyard Helpers
// ============================================================================

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatDurationMs(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getDiscordAvatarUrl(user) {
  if (!user.avatar) {
    const idx =
      user.discriminator && user.discriminator !== '0'
        ? Number(user.discriminator) % 5
        : Number((BigInt(user.id) >> 22n) % 6n);
    return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
  }
  const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
}

function getActivityAssetUrl(activity) {
  const raw = activity.assets?.large_image;
  if (!raw) return null;

  if (raw.startsWith('mp:external/')) {
    return `https://media.discordapp.net/external/${raw.slice('mp:external/'.length)}`;
  }
  if (raw.startsWith('spotify:')) {
    return `https://i.scdn.co/image/${raw.slice('spotify:'.length)}`;
  }
  if (activity.application_id) {
    return `https://cdn.discordapp.com/app-assets/${activity.application_id}/${raw}.png`;
  }
  return null;
}

// ============================================================================
// Application State & Lanyard Live Presence
// ============================================================================

const presenceMap = new Map();
const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

let selectedIndex = -1;

function startLanyard() {
  const validIds = Array.from(
    new Set(
      ROSTER.map((m) => m.discordId?.trim()).filter((id) => Boolean(id && /^\d{15,22}$/.test(id)))
    )
  );

  if (validIds.length === 0) return;

  validIds.forEach((id) => {
    presenceMap.set(id, { status: 'loading' });
  });

  // 1. Initial REST fetch
  validIds.forEach((id) => {
    fetch(`https://api.lanyard.rest/v1/users/${id}`)
      .then((res) => res.json())
      .then((json) => {
        if (json && json.success && json.data) {
          presenceMap.set(id, { status: 'ready', data: json.data });
        } else {
          presenceMap.set(id, {
            status: 'error',
            error:
              json?.error?.message ||
              'User is not monitored by Lanyard yet. Join discord.gg/lanyard.',
          });
        }
        syncPresenceUI(id);
      })
      .catch(() => {
        presenceMap.set(id, {
          status: 'error',
          error: 'Unable to reach Lanyard API.',
        });
        syncPresenceUI(id);
      });
  });

  // 2. Real-time WebSocket stream
  let ws = null;
  let heartbeatTimer = null;

  const connect = () => {
    try {
      ws = new WebSocket('wss://api.lanyard.rest/socket');
    } catch {
      return;
    }

    ws.onmessage = (event) => {
      let msg;
      try {
        msg = JSON.parse(String(event.data));
      } catch {
        return;
      }

      if (msg.op === 1 && msg.d && typeof msg.d === 'object') {
        const interval = msg.d.heartbeat_interval || 30000;
        if (heartbeatTimer !== null) window.clearInterval(heartbeatTimer);
        heartbeatTimer = window.setInterval(() => {
          if (ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ op: 3 }));
          }
        }, interval);

        if (ws.readyState === WebSocket.OPEN) {
          ws.send(
            JSON.stringify({
              op: 2,
              d: { subscribe_to_ids: validIds },
            })
          );
        }
      }

      if (msg.op === 0 && msg.d && typeof msg.d === 'object') {
        if (msg.t === 'INIT_STATE') {
          Object.entries(msg.d).forEach(([userId, data]) => {
            if (data && data.discord_user) {
              presenceMap.set(userId, { status: 'ready', data });
              syncPresenceUI(userId);
            }
          });
        } else if (msg.t === 'PRESENCE_UPDATE') {
          const userId = msg.d?.discord_user?.id;
          if (userId) {
            presenceMap.set(userId, { status: 'ready', data: msg.d });
            syncPresenceUI(userId);
          }
        }
      }
    };

    ws.onclose = () => {
      if (heartbeatTimer !== null) {
        window.clearInterval(heartbeatTimer);
        heartbeatTimer = null;
      }
      window.setTimeout(connect, 4000);
    };
  };

  connect();

  // Keep Spotify progress & activity elapsed timers ticking every second when modal is open
  window.setInterval(() => {
    if (selectedIndex < 0) return;
    const member = ROSTER[selectedIndex];
    const p = member?.discordId ? presenceMap.get(member.discordId.trim()) : null;
    if (
      p?.status === 'ready' &&
      p.data &&
      (p.data.listening_to_spotify || p.data.activities?.some((a) => a.timestamps?.start))
    ) {
      renderModalPresence(member);
    }
  }, 1000);
}


function getMemberCardImageSrc(member) {
  if (member.src && member.src.trim()) return member.src;
  const fallbackCanvas = createDarkroomFallbackCanvas(member, 220);
  return fallbackCanvas.toDataURL('image/png');
}

function updateHofCardPresence(member) {
  const cards = document.querySelectorAll(`.hof-card[data-member-id="${member.id}"]`);
  if (cards.length === 0) return;

  const trimmedId = member.discordId?.trim();
  const state = trimmedId ? presenceMap.get(trimmedId) : null;
  const ready = Boolean(state && state.status === 'ready' && state.data);
  const data = ready ? state.data : null;
  const meta = data
    ? DISCORD_STATUS_META[data.discord_status] || DISCORD_STATUS_META.offline
    : DISCORD_STATUS_META.offline;
  const avatarUrl = data ? getDiscordAvatarUrl(data.discord_user) : getMemberCardImageSrc(member);

  cards.forEach((card) => {
    const avatarEl = card.querySelector('.hof-card-avatar');
    if (avatarEl instanceof HTMLImageElement && avatarUrl && avatarEl.src !== avatarUrl) {
      avatarEl.src = avatarUrl;
    }
    const dotEl = card.querySelector('.hof-status-dot');
    if (dotEl) {
      dotEl.className = `hof-status-dot ${meta.dotClass}`;
      dotEl.setAttribute('title', meta.label);
    }
  });
}

let membersActiveIndex = 0;
let membersCarouselEntries = [];

function updateMembersCarousel() {
  const total = membersCarouselEntries.length;
  const counterEl = document.getElementById('members-counter');
  const dotsEl = document.getElementById('members-dots');

  if (total === 0) {
    if (counterEl) counterEl.textContent = '00 / 00';
    if (dotsEl) dotsEl.innerHTML = '';
    return;
  }

  membersActiveIndex = ((membersActiveIndex % total) + total) % total;

  membersCarouselEntries.forEach(({ card }, idx) => {
    card.classList.remove('is-active', 'is-prev', 'is-next', 'is-back');

    const diff = ((idx - membersActiveIndex) % total + total) % total;
    if (diff === 0) {
      card.classList.add('is-active');
      card.setAttribute('aria-hidden', 'false');
    } else if (diff === 1 && total > 1) {
      card.classList.add('is-next');
      card.setAttribute('aria-hidden', 'false');
    } else if (diff === total - 1 && total > 2) {
      card.classList.add('is-prev');
      card.setAttribute('aria-hidden', 'false');
    } else {
      card.classList.add('is-back');
      card.setAttribute('aria-hidden', 'true');
    }

    if (diff !== 0) {
      card.style.setProperty('--card-rx', '0deg');
      card.style.setProperty('--card-ry', '0deg');
    }
  });

  if (counterEl) {
    counterEl.textContent = `${String(membersActiveIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  }

  if (dotsEl) {
    const dotBtns = dotsEl.querySelectorAll('.members-dot');
    dotBtns.forEach((btn, idx) => {
      const active = idx === membersActiveIndex;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }
}

function stepMembersCarousel(delta) {
  const total = membersCarouselEntries.length;
  if (total <= 1) return;
  membersActiveIndex = ((membersActiveIndex + delta) % total + total) % total;
  updateMembersCarousel();
}

function setMembersActiveIndex(targetIndex) {
  const total = membersCarouselEntries.length;
  if (total === 0) return;
  membersActiveIndex = ((targetIndex % total) + total) % total;
  updateMembersCarousel();
}

function initMembersCarouselEvents() {
  const prevBtn = document.getElementById('members-prev-btn');
  const nextBtn = document.getElementById('members-next-btn');
  const carouselEl = document.getElementById('members-grid');

  prevBtn?.addEventListener('click', () => stepMembersCarousel(-1));
  nextBtn?.addEventListener('click', () => stepMembersCarousel(1));

  if (carouselEl) {
    let swipeStartX = null;
    let swipeStartY = null;

    carouselEl.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        swipeStartX = e.touches[0].clientX;
        swipeStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    carouselEl.addEventListener(
      'touchend',
      (e) => {
        if (swipeStartX === null || swipeStartY === null || e.changedTouches.length === 0) return;
        const dx = e.changedTouches[0].clientX - swipeStartX;
        const dy = e.changedTouches[0].clientY - swipeStartY;
        swipeStartX = null;
        swipeStartY = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          stepMembersCarousel(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );
  }
}

function buildHofCard(member, memberIndex, options = {}) {
  const { isMembersCarousel = false, carouselIndex = -1 } = options;
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'hof-card';
  card.dataset.memberId = member.id;
  card.setAttribute('aria-label', `Inspect ${member.name} dossier (${member.disciplineLabel})`);
  card.addEventListener('click', () => {
    if (isMembersCarousel && !card.classList.contains('is-active') && carouselIndex >= 0) {
      setMembersActiveIndex(carouselIndex);
      return;
    }
    openMemberModal(memberIndex);
  });

  card.addEventListener('pointermove', (e) => {
    if (reducedMotionQuery.matches) return;
    if (isMembersCarousel && !card.classList.contains('is-active')) return;
    const rect = card.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    card.style.setProperty('--card-ry', `${(nx * 18).toFixed(2)}deg`);
    card.style.setProperty('--card-rx', `${(-ny * 16).toFixed(2)}deg`);
    card.style.setProperty('--glare-x', `${((nx + 0.5) * 100).toFixed(1)}%`);
    card.style.setProperty('--glare-y', `${((ny + 0.5) * 100).toFixed(1)}%`);
  });

  card.addEventListener('pointerleave', () => {
    card.style.setProperty('--card-rx', '0deg');
    card.style.setProperty('--card-ry', '0deg');
    card.style.setProperty('--glare-x', '50%');
    card.style.setProperty('--glare-y', '35%');
  });

  const cardImgSrc = getMemberCardImageSrc(member);

  card.innerHTML = `
    <div class="hof-card-glare" aria-hidden="true"></div>
    <div class="hof-card-banner">
      <img
        src="${escapeHtml(cardImgSrc)}"
        alt=""
        referrerpolicy="no-referrer"
        loading="eager"
        class="hof-card-banner-img"
      />
      <div class="hof-card-banner-fade" aria-hidden="true"></div>
    </div>
    <div class="hof-card-avatar-wrap">
      <img
        src="${escapeHtml(cardImgSrc)}"
        alt="${escapeHtml(member.name)}"
        referrerpolicy="no-referrer"
        loading="eager"
        class="hof-card-avatar"
      />
      <span aria-hidden="true" class="hof-status-dot status-dot--offline"></span>
    </div>
    <div class="hof-card-body">
      <span class="hof-card-name">${escapeHtml(member.name)}</span>
      <span class="hof-card-sub">${escapeHtml(member.plateCode)}</span>
    </div>
  `;

  return card;
}

function resolveMemberTier(member) {
  if (member.tier === 'fathers' || member.tier === 'hof' || member.tier === 'members') {
    return member.tier;
  }
  return 'members';
}

function renderHallOfFame() {
  const tierContainers = {
    fathers: document.getElementById('fathers-grid'),
    hof: document.getElementById('hof-grid'),
    members: document.getElementById('members-grid'),
  };

  Object.values(tierContainers).forEach((container) => {
    if (container) container.innerHTML = '';
  });

  membersCarouselEntries = [];
  const dotsEl = document.getElementById('members-dots');
  if (dotsEl) dotsEl.innerHTML = '';

  ROSTER.forEach((member, idx) => {
    const tier = resolveMemberTier(member);
    const container = tierContainers[tier];
    if (!container) return;

    if (tier === 'members') {
      const carouselIdx = membersCarouselEntries.length;
      const card = buildHofCard(member, idx, {
        isMembersCarousel: true,
        carouselIndex: carouselIdx,
      });
      membersCarouselEntries.push({ member, rosterIndex: idx, card });
      container.appendChild(card);

      if (dotsEl) {
        const dotBtn = document.createElement('button');
        dotBtn.type = 'button';
        dotBtn.className = 'members-dot';
        dotBtn.setAttribute('role', 'tab');
        dotBtn.setAttribute('aria-label', `Show ${member.name}`);
        dotBtn.addEventListener('click', () => setMembersActiveIndex(carouselIdx));
        dotsEl.appendChild(dotBtn);
      }
    } else {
      container.appendChild(buildHofCard(member, idx));
    }

    updateHofCardPresence(member);
  });

  updateMembersCarousel();
}

function syncPresenceUI(discordId) {
  ROSTER.forEach((member) => {
    if (member.discordId?.trim() === discordId) {
      updateHofCardPresence(member);
    }
  });
  if (selectedIndex >= 0) {
    const activeMember = ROSTER[selectedIndex];
    if (activeMember?.discordId?.trim() === discordId) {
      renderModalPresence(activeMember);
    }
  }
}

// ============================================================================
// Loading Screen Controller
// ============================================================================

let activeLoaderCleanup = null;

function runLoadingScreen() {
  if (activeLoaderCleanup) {
    activeLoaderCleanup();
    activeLoaderCleanup = null;
  }

  const screen = document.getElementById('loading-screen');
  const bar = document.getElementById('loader-bar');
  const percentEl = document.getElementById('loader-percent');
  const skipBtn = document.getElementById('loader-skip');

  if (!screen || !bar || !percentEl) {
    return;
  }

  screen.classList.remove('is-hidden', 'is-fading');
  bar.style.transform = 'scaleX(0)';
  percentEl.textContent = '0%';

  const urls = ROSTER.map((m) => m.src).filter((u) => Boolean(u && u.trim()));
  let imagesLoaded = 0;
  const totalImages = urls.length;

  urls.forEach((url) => {
    const img = new Image();
    img.referrerPolicy = 'no-referrer';
    const done = () => {
      imagesLoaded += 1;
    };
    img.onload = done;
    img.onerror = done;
    img.src = url;
  });

  let finished = false;
  let rafId = 0;

  const finish = () => {
    if (finished) return;
    finished = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onLoaderKey);
    skipBtn?.removeEventListener('click', onSkip);

    bar.style.transform = 'scaleX(1)';
    percentEl.textContent = '100%';
    screen.classList.add('is-fading');

    window.setTimeout(() => {
      screen.classList.add('is-hidden');
    }, 450);
  };

  const onSkip = () => {
    unlockAndPlayMusic();
    finish();
  };
  const onLoaderKey = (e) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      unlockAndPlayMusic();
      finish();
    }
  };

  skipBtn?.addEventListener('click', onSkip);
  window.addEventListener('keydown', onLoaderKey);

  const startTime = performance.now();
  const durationMs = 2400;

  const tick = (now) => {
    if (finished) return;
    const elapsed = now - startTime;
    const timeRatio = Math.min(1, elapsed / durationMs);
    const imageRatio = totalImages === 0 ? 1 : imagesLoaded / totalImages;
    const easedTime = 1 - Math.pow(1 - timeRatio, 2.2);
    const targetRatio =
      elapsed >= 3200 ? 1 : Math.min(easedTime, 0.78 + imageRatio * 0.22);

    const pct = Math.min(100, Math.round(targetRatio * 100));
    bar.style.transform = `scaleX(${pct / 100})`;
    percentEl.textContent = `${pct}%`;

    if (pct >= 100 && elapsed >= durationMs) {
      window.setTimeout(finish, 320);
      return;
    }

    rafId = window.requestAnimationFrame(tick);
  };

  rafId = window.requestAnimationFrame(tick);

  activeLoaderCleanup = () => {
    finished = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('keydown', onLoaderKey);
    skipBtn?.removeEventListener('click', onSkip);
  };
}

// ============================================================================
// Member Dossier Lightbox Modal
// ============================================================================

function renderModalPresence(member) {
  const host = document.getElementById('modal-presence');
  if (!host) return;

  const bannerSrc = getMemberCardImageSrc(member);
  const trimmedId = member.discordId?.trim();
  const presence = trimmedId ? presenceMap.get(trimmedId) : null;
  const ready = Boolean(presence && presence.status === 'ready' && presence.data);
  const data = ready ? presence.data : null;

  const statusMeta = data
    ? DISCORD_STATUS_META[data.discord_status] || DISCORD_STATUS_META.offline
    : DISCORD_STATUS_META.offline;
  const avatarUrl = data ? getDiscordAvatarUrl(data.discord_user) : bannerSrc;
  const displayName = data
    ? data.discord_user.global_name || data.discord_user.username
    : member.name;
  const usernameHandle = data ? `@${data.discord_user.username}` : '';

  const platforms = data
    ? [
        data.active_on_discord_desktop && 'Desktop',
        data.active_on_discord_mobile && 'Mobile',
        data.active_on_discord_web && 'Web',
      ].filter(Boolean)
    : [];

  let statusLineHtml = '';
  if (!trimmedId) {
    statusLineHtml = `<span class="status-text--offline">Not Linked</span>`;
  } else if (!presence || presence.status === 'loading') {
    statusLineHtml = `<span class="status-text--offline">Connecting...</span>`;
  } else if (presence.status === 'error' || !data) {
    statusLineHtml = `<span class="status-text--offline">Offline</span>`;
  } else {
    statusLineHtml = `
      <span class="${statusMeta.textClass}">${statusMeta.label}</span>
      ${
        platforms.length > 0
          ? `<span class="lanyard-sep" aria-hidden="true">·</span><span class="lanyard-platforms">${escapeHtml(platforms.join(' · '))}</span>`
          : ''
      }
    `;
  }

  const customStatus = data?.activities?.find((a) => a.type === 4);
  const primaryActivity = data?.activities?.find(
    (a) => a.type !== 4 && a.name.toLowerCase() !== 'spotify'
  );

  const customStatusHtml =
    customStatus && (customStatus.state || customStatus.emoji?.name)
      ? `
        <div class="discord-profile-section lanyard-custom-status">
          ${customStatus.emoji?.name ? `<span aria-hidden="true" style="margin-right: 6px;">${escapeHtml(customStatus.emoji.name)}</span>` : ''}
          <span>${escapeHtml(customStatus.state || '')}</span>
        </div>
      `
      : '';

  let spotifyHtml = '';
  if (data?.listening_to_spotify && data.spotify) {
    const nowMs = Date.now();
    const { start, end } = data.spotify.timestamps;
    const total = Math.max(1, end - start);
    const elapsed = Math.max(0, Math.min(total, nowMs - start));
    const pct = Math.round((elapsed / total) * 100);

    spotifyHtml = `
      <div class="discord-profile-section">
        <div class="lanyard-activity-row">
          ${
            data.spotify.album_art_url
              ? `<img src="${escapeHtml(data.spotify.album_art_url)}" alt="${escapeHtml(data.spotify.album)}" referrerpolicy="no-referrer" class="lanyard-asset-img" />`
              : `<div class="lanyard-asset-fallback">${ICONS.music}</div>`
          }
          <div class="lanyard-activity-text">
            <p class="lanyard-spotify-label">Listening on Spotify</p>
            <p class="lanyard-activity-title">${escapeHtml(data.spotify.song)}</p>
            <p class="lanyard-activity-sub">${escapeHtml(data.spotify.artist)} · ${escapeHtml(data.spotify.album)}</p>
          </div>
        </div>
        <div class="spotify-progress-row">
          <div class="spotify-progress-track">
            <div class="spotify-progress-fill" style="width: ${pct}%"></div>
          </div>
          <span class="spotify-progress-time tabular-nums">${formatDurationMs(elapsed)} / ${formatDurationMs(total)}</span>
        </div>
      </div>
    `;
  }

  let activityHtml = '';
  if (primaryActivity) {
    const assetUrl = getActivityAssetUrl(primaryActivity);
    const elapsedHtml = primaryActivity.timestamps?.start
      ? `<p class="lanyard-elapsed tabular-nums">${formatDurationMs(Date.now() - primaryActivity.timestamps.start)} elapsed</p>`
      : '';

    activityHtml = `
      <div class="discord-profile-section">
        <div class="lanyard-activity-row">
          ${
            assetUrl
              ? `<img src="${escapeHtml(assetUrl)}" alt="${escapeHtml(primaryActivity.name)}" referrerpolicy="no-referrer" class="lanyard-asset-img lanyard-asset-img--app" />`
              : `<div class="lanyard-asset-fallback lanyard-asset-fallback--app">${ICONS.gamepad}</div>`
          }
          <div class="lanyard-activity-text">
            <p class="lanyard-activity-title">${escapeHtml(primaryActivity.name)}</p>
            ${
              primaryActivity.details
                ? `<p class="lanyard-activity-sub lanyard-activity-detail">${escapeHtml(primaryActivity.details)}</p>`
                : ''
            }
            ${
              primaryActivity.state
                ? `<p class="lanyard-activity-sub">${escapeHtml(primaryActivity.state)}</p>`
                : ''
            }
            ${elapsedHtml}
          </div>
        </div>
      </div>
    `;
  }

  let fallbackNoteHtml = '';
  if (presence?.status === 'error') {
    fallbackNoteHtml = `
      <div class="discord-profile-section">
        <p class="discord-profile-note">${escapeHtml(presence.error || 'User is not monitored by Lanyard.')}</p>
      </div>
    `;
  }

  host.innerHTML = `
    <div class="discord-profile-card">
      <div class="discord-profile-banner">
        <img
          src="${escapeHtml(bannerSrc)}"
          alt=""
          referrerpolicy="no-referrer"
          class="discord-profile-banner-img"
        />
        <div class="discord-profile-banner-fade" aria-hidden="true"></div>
      </div>

      <div class="discord-profile-head">
        <div class="discord-profile-avatar-wrap">
          <img
            src="${escapeHtml(avatarUrl)}"
            alt="${escapeHtml(displayName)}"
            referrerpolicy="no-referrer"
            class="discord-profile-avatar"
          />
          <span
            aria-hidden="true"
            class="discord-profile-status-dot ${statusMeta.dotClass}"
            title="${escapeHtml(statusMeta.label)}"
          ></span>
        </div>
        <span class="lanyard-tag">Discord</span>
      </div>

      <div class="discord-profile-content">
        <div class="discord-profile-identity">
          <h2 class="discord-profile-display">${escapeHtml(displayName)}</h2>
          ${usernameHandle ? `<span class="discord-profile-username">${escapeHtml(usernameHandle)}</span>` : ''}
          <div class="discord-profile-status">${statusLineHtml}</div>
        </div>
        ${customStatusHtml}
        ${spotifyHtml}
        ${activityHtml}
        ${fallbackNoteHtml}
      </div>
    </div>
  `;

  const bannerImg = host.querySelector('.discord-profile-banner-img');
  if (bannerImg instanceof HTMLImageElement) {
    bannerImg.addEventListener(
      'error',
      () => {
        const fallbackCanvas = createDarkroomFallbackCanvas(member, 220);
        bannerImg.src = fallbackCanvas.toDataURL('image/png');
      },
      { once: true }
    );
  }
}

let modalFlipEpoch = 0;
let activeModalFlipAnim = null;

function cancelModalFlipAnimation() {
  if (activeModalFlipAnim) {
    try {
      activeModalFlipAnim.cancel();
    } catch {
      // Ignore canceled animation
    }
    activeModalFlipAnim = null;
  }
}

function populateModal(member, _direction = 0) {
  const counter = document.getElementById('modal-counter');
  if (counter) {
    counter.textContent = `${String(selectedIndex + 1).padStart(2, '0')} of ${String(ROSTER.length).padStart(2, '0')}`;
  }
  renderModalPresence(member);
}

function openMemberModal(index, direction = 0) {
  if (index < 0 || index >= ROSTER.length) return;
  const modal = document.getElementById('member-modal');
  const dialog = document.getElementById('modal-dialog');
  if (!modal || !dialog) return;

  const wasClosed = modal.classList.contains('is-hidden');
  selectedIndex = index;

  modalFlipEpoch += 1;
  const currentFlipEpoch = modalFlipEpoch;
  cancelModalFlipAnimation();

  if (wasClosed) {
    populateModal(ROSTER[index], 0);
    modal.classList.remove('is-hidden');
    dialog.focus({ preventScroll: true });

    if (!reducedMotionQuery.matches) {
      activeModalFlipAnim = dialog.animate(
        [
          { opacity: 0.4, transform: 'rotateY(-14deg) scale(0.94)' },
          { opacity: 1, transform: 'rotateY(0deg) scale(1)' },
        ],
        { duration: 240, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      );
      activeModalFlipAnim.onfinish = () => {
        if (currentFlipEpoch === modalFlipEpoch) {
          activeModalFlipAnim = null;
        }
      };
    }
    return;
  }

  if (direction === 0 || reducedMotionQuery.matches) {
    populateModal(ROSTER[index], 0);
    return;
  }

  const outAngle = direction * 88;
  const inAngle = -direction * 88;

  const outAnim = dialog.animate(
    [
      { opacity: 1, transform: 'rotateY(0deg) scale(1)' },
      { opacity: 0.45, transform: `rotateY(${outAngle}deg) scale(0.95)` },
    ],
    { duration: 170, easing: 'cubic-bezier(0.45, 0, 0.75, 0.2)', fill: 'forwards' }
  );
  activeModalFlipAnim = outAnim;

  outAnim.onfinish = () => {
    if (currentFlipEpoch !== modalFlipEpoch || selectedIndex < 0) return;

    populateModal(ROSTER[index], 0);
    outAnim.cancel();

    const inAnim = dialog.animate(
      [
        { opacity: 0.45, transform: `rotateY(${inAngle}deg) scale(0.95)` },
        { opacity: 1, transform: 'rotateY(0deg) scale(1)' },
      ],
      { duration: 250, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    );
    activeModalFlipAnim = inAnim;
    inAnim.onfinish = () => {
      if (currentFlipEpoch === modalFlipEpoch) {
        activeModalFlipAnim = null;
      }
    };
  };
}

function closeMemberModal() {
  const modal = document.getElementById('member-modal');
  if (!modal || modal.classList.contains('is-hidden')) return;
  modalFlipEpoch += 1;
  cancelModalFlipAnimation();
  selectedIndex = -1;
  modal.classList.add('is-hidden');
}

function navigateModal(step) {
  if (selectedIndex < 0) return;
  const nextIdx = (selectedIndex + step + ROSTER.length) % ROSTER.length;
  openMemberModal(nextIdx, step);
}

function initModalEvents() {
  const modal = document.getElementById('member-modal');
  const dialog = document.getElementById('modal-dialog');
  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  const closeBtn = document.getElementById('modal-close-btn');

  modal?.addEventListener('click', closeMemberModal);
  dialog?.addEventListener('click', (e) => e.stopPropagation());
  prevBtn?.addEventListener('click', () => navigateModal(-1));
  nextBtn?.addEventListener('click', () => navigateModal(1));
  closeBtn?.addEventListener('click', closeMemberModal);

  window.addEventListener('keydown', (e) => {
    if (selectedIndex < 0) return;
    const target = e.target;
    const isTyping =
      target instanceof HTMLElement &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable);

    if (e.key === 'Escape') {
      e.preventDefault();
      closeMemberModal();
    } else if (!isTyping && e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateModal(-1);
    } else if (!isTyping && e.key === 'ArrowRight') {
      e.preventDefault();
      navigateModal(1);
    }
  });
}

// ============================================================================
// YouTube Background Music Controller
// ============================================================================

let ytPlayer = null;
let ytReady = false;
let musicPlaying = false;
let musicMutedFallback = false;
let userPausedMusic = false;
let wantsAutoPlayMusic = true;
let musicVolume = BACKGROUND_MUSIC.startVolume;

function syncMusicUI() {
  const playerBox = document.getElementById('music-player');
  const toggleBtn = document.getElementById('music-toggle-btn');
  const iconHost = document.getElementById('music-toggle-icon');
  const statusEl = document.getElementById('music-status');

  const isAudiblePlaying = musicPlaying && !musicMutedFallback;

  if (playerBox) {
    playerBox.classList.toggle('is-playing', isAudiblePlaying);
  }
  if (iconHost) {
    iconHost.innerHTML = isAudiblePlaying ? ICONS.pause : ICONS.play;
  }
  if (toggleBtn) {
    toggleBtn.setAttribute(
      'aria-label',
      isAudiblePlaying ? 'Pause background music' : 'Play background music'
    );
  }
  if (statusEl) {
    if (musicPlaying && musicMutedFallback) {
      statusEl.textContent = 'Click anywhere for sound';
    } else if (musicPlaying) {
      statusEl.textContent = 'Playing';
    } else if (userPausedMusic) {
      statusEl.textContent = 'Paused';
    } else {
      statusEl.textContent = 'Starting audio...';
    }
  }
}

function tryPlayMusic() {
  wantsAutoPlayMusic = true;
  if (!ytReady || !ytPlayer || userPausedMusic) return;
  try {
    musicMutedFallback = false;
    ytPlayer.unMute();
    ytPlayer.setVolume(musicVolume);
    const current = Number(ytPlayer.getCurrentTime?.() || 0);
    if (current < BACKGROUND_MUSIC.startSeconds) {
      ytPlayer.seekTo?.(BACKGROUND_MUSIC.startSeconds, true);
    }
    ytPlayer.playVideo();
    syncMusicUI();
  } catch {
    // Autoplay blocked until direct user interaction
  }
}

function unlockAndPlayMusic() {
  if (userPausedMusic) return;
  tryPlayMusic();
}

function initBackgroundMusic() {
  const toggleBtn = document.getElementById('music-toggle-btn');
  const volumeSlider = document.getElementById('music-volume');
  const titleEl = document.getElementById('music-title');

  if (volumeSlider) {
    volumeSlider.value = String(musicVolume);
    volumeSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isNaN(val)) return;
      musicVolume = val;
      if (ytReady && ytPlayer) {
        try {
          if (val > 0 && ytPlayer.isMuted?.()) {
            musicMutedFallback = false;
            ytPlayer.unMute();
          }
          ytPlayer.setVolume(val);
          syncMusicUI();
        } catch {
          // Ignore player volume error
        }
      }
    });
  }

  toggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!ytReady || !ytPlayer) {
      wantsAutoPlayMusic = !wantsAutoPlayMusic;
      return;
    }
    try {
      if (musicPlaying && musicMutedFallback) {
        userPausedMusic = false;
        musicMutedFallback = false;
        wantsAutoPlayMusic = true;
        ytPlayer.unMute();
        ytPlayer.setVolume(musicVolume);
        ytPlayer.playVideo();
        syncMusicUI();
      } else if (musicPlaying) {
        userPausedMusic = true;
        wantsAutoPlayMusic = false;
        ytPlayer.pauseVideo();
        musicPlaying = false;
        syncMusicUI();
      } else {
        userPausedMusic = false;
        musicMutedFallback = false;
        wantsAutoPlayMusic = true;
        ytPlayer.unMute();
        ytPlayer.setVolume(musicVolume);
        ytPlayer.playVideo();
        syncMusicUI();
      }
    } catch {
      // Ignore player toggle error
    }
  });

  let hasUserGesture = false;

  // Unlock / unmute playback immediately on the first user gesture anywhere
  const detachGestureListeners = () => {
    window.removeEventListener('pointerdown', onUnlockGesture, true);
    window.removeEventListener('keydown', onUnlockGesture, true);
    window.removeEventListener('touchstart', onUnlockGesture, true);
    window.removeEventListener('click', onUnlockGesture, true);
  };

  const onUnlockGesture = (e) => {
    hasUserGesture = true;
    const target = e.target;
    if (target instanceof Element && target.closest('#music-player')) return;
    if (!userPausedMusic && (!musicPlaying || musicMutedFallback || ytPlayer?.isMuted?.())) {
      musicMutedFallback = false;
      tryPlayMusic();
    }
    if (ytReady && !musicMutedFallback) {
      detachGestureListeners();
    }
  };
  window.addEventListener('pointerdown', onUnlockGesture, true);
  window.addEventListener('keydown', onUnlockGesture, true);
  window.addEventListener('touchstart', onUnlockGesture, true);
  window.addEventListener('click', onUnlockGesture, true);

  syncMusicUI();

  let playerMounted = false;
  const mountPlayer = () => {
    if (playerMounted || !window.YT || typeof window.YT.Player !== 'function') return;
    playerMounted = true;
    const origin =
      window.location.origin && window.location.origin !== 'null'
        ? window.location.origin
        : undefined;

    ytPlayer = new window.YT.Player('yt-music-host', {
      height: '2',
      width: '2',
      videoId: BACKGROUND_MUSIC.videoId,
      playerVars: {
        autoplay: 1,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        modestbranding: 1,
        mute: 0,
        playlist: BACKGROUND_MUSIC.videoId,
        playsinline: 1,
        rel: 0,
        start: BACKGROUND_MUSIC.startSeconds,
        origin,
      },
      events: {
        onReady: (event) => {
          ytReady = true;
          try {
            const iframe = event.target.getIframe?.();
            if (iframe) {
              iframe.setAttribute('allow', 'autoplay; encrypted-media');
            }
            const data = event.target.getVideoData?.();
            if (titleEl && data?.title) {
              titleEl.textContent = data.title;
            }
            if (wantsAutoPlayMusic && !userPausedMusic) {
              musicMutedFallback = false;
              event.target.unMute();
              event.target.setVolume(musicVolume);
              event.target.playVideo();

              if (!hasUserGesture) {
                // Fast muted fallback if browser blocks unmuted autoplay so stream buffers at 1:30 immediately
                window.setTimeout(() => {
                  if (userPausedMusic || musicMutedFallback || hasUserGesture) return;
                  const state = event.target.getPlayerState?.();
                  if (state === -1 || state === 5 || state === 2) {
                    try {
                      musicMutedFallback = true;
                      event.target.mute();
                      event.target.playVideo();
                      syncMusicUI();
                    } catch {
                      // Ignore muted autoplay fallback error
                    }
                  }
                }, 300);
              }
            }
          } catch {
            // Ignore initial setup error
          }
        },
        onAutoplayBlocked: (event) => {
          if (userPausedMusic) return;
          try {
            musicMutedFallback = true;
            event.target.mute();
            event.target.playVideo();
            syncMusicUI();
          } catch {
            // Wait for user gesture
          }
        },
        onStateChange: (event) => {
          const state = event.data;
          if (state === 1) {
            musicPlaying = true;
            try {
              musicMutedFallback = Boolean(event.target.isMuted?.());
            } catch {
              // Keep current flag
            }
            const data = event.target.getVideoData?.();
            if (titleEl && data?.title) {
              titleEl.textContent = data.title;
            }
            if (!musicMutedFallback) {
              detachGestureListeners();
            }
            syncMusicUI();
          } else if (state === 2) {
            musicPlaying = false;
            syncMusicUI();
          } else if (state === 0) {
            try {
              event.target.seekTo(BACKGROUND_MUSIC.startSeconds, true);
              event.target.playVideo();
            } catch {
              // Ignore loop replay error
            }
          }
        },
        onError: () => {
          const statusEl = document.getElementById('music-status');
          if (statusEl) statusEl.textContent = 'Track unavailable';
        },
      },
    });
  };

  if (window.YT && typeof window.YT.Player === 'function') {
    mountPlayer();
  } else {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === 'function') prevReady();
      mountPlayer();
    };
    if (window.YT && typeof window.YT.ready === 'function') {
      window.YT.ready(mountPlayer);
    }
    const existingTag = document.querySelector('script[src*="youtube.com/iframe_api"]');
    if (!existingTag) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  }
}

// ============================================================================
// Bootstrap
// ============================================================================

function initApp() {
  initBackgroundMusic();
  renderHallOfFame();
  initMembersCarouselEvents();
  initModalEvents();
  startLanyard();
  runLoadingScreen();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
