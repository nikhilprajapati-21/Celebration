/* ============================================================
   LAXMI & NIKHIL — NEW YEAR 2027 INTERACTIVE EXPERIENCE
   ------------------------------------------------------------
   Easy customization! Edit anything inside CONFIG below to
   personalize messages, dates, vouchers, or the love letter.
   ============================================================ */

const CONFIG = {
  proposalDate: '2024-03-10T00:00:00', // The day we proposed!
  targetDate: '2027-01-01T00:00:00', // Local midnight entering 2027
  herName: 'Laxmi',
  myName: 'Nikhil',

  loveMeterLevels: [
    { value: '100%', width: 26, note: 'Level 1: Certified Obsessed', desc: 'Okay, that was just the warm-up reading...' },
    { value: '250%', width: 45, note: 'Level 2: Butterflies Daily', desc: 'Every time your name pops up on my phone, this spikes.' },
    { value: '1,000%', width: 68, note: 'Level 3: Hopelessly Yours', desc: 'Scientists are confused. Neighbors can hear me smiling.' },
    { value: '99,999%', width: 88, note: 'Level 4: Warning — Too Much Magic', desc: 'The meter is overheating. Proceed with caution.' },
    { value: '∞', width: 100, note: 'Level MAX: Officially Broken!', desc: 'No number can measure how deeply I love you, Laxmi. 💖' },
  ],

  months: [
    {
      month: 'January 2027', short: 'JAN', icon: '🥂',
      title: 'A Fresh, Fearless Start',
      bg: 'linear-gradient(145deg, #ff5c93, #ff8ab5)', ink: '#fff',
      message: 'My first promise of 2027 is simple: whatever this year brings, you will never face a single day without knowing how fiercely you are loved and supported.',
      idea: 'Cozy hot chocolate + writing our 2027 bucket list together',
    },
    {
      month: 'February 2027', short: 'FEB', icon: '💌',
      title: 'Always My Valentine',
      bg: 'linear-gradient(145deg, #ff3e8a, #d91c63)', ink: '#fff',
      message: 'Every love song makes sense because of you. In February (and every random Tuesday), I still get butterflies when you smile at me.',
      idea: 'Surprise flower bouquet & your absolute favorite dinner',
    },
    {
      month: 'March 2027', short: 'MAR', icon: '💍',
      title: '3rd Proposal Anniversary!',
      bg: 'linear-gradient(145deg, #ffbe2e, #ff9933)', ink: '#2b133d',
      message: 'March 10, 2024 changed my entire life forever. Three years later in March 2027, I still thank the universe every single day that I asked and you said yes!',
      idea: 'Celebrate 3 magical years on March 10 with our dream anniversary dinner & sunset photos',
    },
    {
      month: 'April 2027', short: 'APR', icon: '🌸',
      title: 'Soft Mornings & Slow Walks',
      bg: 'linear-gradient(145deg, #ffb6d5, #ffd6e7)', ink: '#3a1438',
      message: 'Thank you for making even the quietest, most ordinary days feel soft and safe. Here is to slow walks, warm hands, and easy laughter.',
      idea: 'Golden-hour garden walk + spontaneous ice cream stop',
    },
    {
      month: 'May 2027', short: 'MAY', icon: '☀️',
      title: 'Chasing Golden Skies',
      bg: 'linear-gradient(145deg, #ff7b54, #ffbe2e)', ink: '#2a1236',
      message: 'No matter how busy life gets, I promise to always carve out time where it is just us two, laughing like we have nowhere else to be.',
      idea: 'Long playlist drive straight toward the best sunset view',
    },
    {
      month: 'June 2027', short: 'JUN', icon: '🌧️',
      title: 'Dancing Through Rain',
      bg: 'linear-gradient(145deg, #0fb89b, #2de2c4)', ink: '#0d2b26',
      message: 'If stormy days ever roll in this year, I will be your umbrella, your favorite chai, your calm voice, and your biggest cheerleader.',
      idea: 'Monsoon drive + steaming chai & crispy street snacks',
    },
    {
      month: 'July 2027', short: 'JUL', icon: '🍿',
      title: 'Halfway & Still Falling',
      bg: 'linear-gradient(145deg, #7c3aed, #b056f5)', ink: '#fff',
      message: 'Halfway through 2027 and I already know my favorite story of the year is every single moment I get to share beside you.',
      idea: 'Home movie marathon with a blanket fort & late-night desserts',
    },
    {
      month: 'August 2027', short: 'AUG', icon: '✈️',
      title: 'New Places, Same Us',
      bg: 'linear-gradient(145deg, #0ea5e9, #38bdf8)', ink: '#092238',
      message: 'I want to collect passport stamps, blurry selfies, and ridiculous inside jokes with you in every corner of the world.',
      idea: 'Mini weekend getaway — your pick of hills or beach!',
    },
    {
      month: 'September 2027', short: 'SEP', icon: '🎶',
      title: 'Kitchen Slow Dances',
      bg: 'linear-gradient(145deg, #ff6b5a, #ff998a)', ink: '#2c0f24',
      message: 'I cannot wait for the day we have our own little home, playing loud music while attempting to cook dinner together.',
      idea: 'Cook our favorite meal together with zero rules & lots of laughs',
    },
    {
      month: 'October 2027', short: 'OCT', icon: '🪔',
      title: 'My Brightest Light',
      bg: 'linear-gradient(145deg, #f59e0b, #fbbf24)', ink: '#2a1500',
      message: 'Out of every sparkling light in the festive season, your smile still outshines everything in the room. Thank you for being my light.',
      idea: 'Dressed up in our festive best, taking way too many photos',
    },
    {
      month: 'November 2027', short: 'NOV', icon: '🫶',
      title: 'Thankful for Your Heart',
      bg: 'linear-gradient(145deg, #e11d64, #fb7185)', ink: '#fff',
      message: 'If someone asked me what I am most grateful for in life, my answer would never hesitate for a single second: you, Laxmi.',
      idea: 'Handwritten thank-you notes exchanged over candlelight',
    },
    {
      month: 'December 2027', short: 'DEC', icon: '💍',
      title: 'One Year Closer to Forever',
      bg: 'linear-gradient(145deg, #4c1d95, #8b5cf6)', ink: '#fff',
      message: 'When we stand at the edge of 2028, I hope we look back at 2027 smiling from ear to ear — grateful for every step toward our wedding and forever life.',
      idea: 'Midnight rooftop countdown wrapped in one warm hug',
    },
  ],

  bonusEnvelope: {
    month: 'Secret 13th Envelope',
    icon: '👑',
    title: 'For Every Year After 2027',
    message:
      'Laxmi, you really opened them all (or got wonderfully curious — which I adore about you!). Here is the real secret behind all 12 months: I do not just want a magical 2027 with you. I want 2028, 2035, 2050, and every wrinkled, laughing, endlessly loving year after that. You are my dream come true and my favorite forever.',
    idea: 'A lifetime of holding hands, growing together & never stopping the surprises ♥',
  },

  vouchers: [
    {
      emoji: '🕯️',
      title: 'Candlelit Surprise Date',
      desc: 'Nikhil plans 100% of the evening — outfits hint, playlist, dinner & sweet dessert. You just show up looking stunning.',
      code: 'LX-2027-DATE',
      bg: 'linear-gradient(145deg, #fff6fb, #ffd9ea)',
    },
    {
      emoji: '🧳',
      title: 'Dream Weekend Escape',
      desc: 'One spontaneous weekend trip together — mountains, beach, or cozy villa. Zero stress, all memories.',
      code: 'LX-2027-ESCAPE',
      bg: 'linear-gradient(145deg, #f0fffa, #c6f9ea)',
    },
    {
      emoji: '🌟',
      title: 'One Unlimited Wish Pass',
      desc: 'Redeemable for anything your heart wants in 2027 — a midnight craving, a shopping spree, or a full pamper day. Guaranteed yes!',
      code: 'LX-2027-WISH',
      bg: 'linear-gradient(145deg, #fff9e8, #ffe5a3)',
    },
  ],

  wheelSlices: [
    { label: 'Rooftop Dinner', color: '#ff3e8a', desc: 'City lights, warm breeze, dressing up, and celebrating our brand-new year.' },
    { label: 'Ice Cream Run', color: '#ffbe2e', desc: 'Late-night drive, loud singing, and getting two scoops (plus stealing a bite of each other\'s).' },
    { label: 'Movie Marathon', color: '#0fb89b', desc: 'Comfy pajamas, fairy lights, endless snacks, and zero interruptions.' },
    { label: 'Long Drive', color: '#7c3aed', desc: 'A handpicked playlist, windows cracked, and driving wherever the road feels magical.' },
    { label: 'Cook Together', color: '#ff6b5a', desc: 'Dancing in the kitchen while making something delicious (and ordering dessert as backup!).' },
    { label: 'Surprise Bouquet', color: '#e84393', desc: 'Fresh flowers, handwritten note, and a full day where Laxmi is treated like pure royalty.' },
    { label: 'Sunset Walk', color: '#00a8cc', desc: 'Chasing golden hour, laughing about silly things, and planning our next big dream.' },
    { label: 'Weekend Trip', color: '#f39c12', desc: 'Packing a quick bag and disappearing together to make unforgettable 2027 memories!' },
  ],

  defaultLanterns: [
    { wish: 'To seeing Laxmi smile every single day of 2027 ✨', color: 'gold', from: 'Nikhil' },
    { wish: 'To stepping closer to calling you my wife forever ♥', color: 'rose', from: 'Nikhil' },
    { wish: 'To big adventures & cozy quiet mornings together', color: 'teal', from: 'Nikhil' },
  ],

  letterParagraphs: [
    'Happy New Year 2027, my love. Ever since the day we proposed on 10 March 2024, my world has felt warmer, brighter, and infinitely more meaningful.',
    'Thank you for being my safe place, my favorite laugh, my sweetest distraction, and the strongest, kindest soul I know. Every single day since March 10, 2024 feels like a golden treasure I want to keep forever.',
    'When I imagine the future — not just 2027 and our 3rd proposal anniversary this March, but the home we will build, the festivals we will celebrate, the mornings we will wake up smiling, and the life we will share — it is always your face, your laughter, and your hand in mine.',
    'In 2027, I promise to listen closer, love louder, cheer harder for your dreams, surprise you when you least expect it, and never stop reminding my future wife how lucky I am to be hers.',
  ],

  playfulNoLines: [
    'Wait... say yes louder? 😄',
    'Nice try, cutie! Still asking 💕',
    'My heart only accepts YES ✨',
    'Okay okay, I\'ll spoil you extra! Say yes?',
    'Fine, YES 1000x! 💍',
  ],
};

/* ============================================================
   STATE & STORAGE HELPERS
   ============================================================ */
const STORAGE_KEYS = {
  openedMonths: 'ln2027_opened_months',
  lockedDate: 'ln2027_locked_date',
  lanterns: 'ln2027_custom_lanterns',
};

const loadJSON = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const saveJSON = (key, val) => {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore storage errors
  }
};

let soundEnabled = false;
let audioCtx = null;
let musicInterval = null;
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ============================================================
   WEB AUDIO MUSIC BOX & CHIMES (zero external files needed)
   ============================================================ */
function ensureAudio() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playTone(freq, duration = 0.55, volume = 0.08, type = 'sine', delay = 0) {
  if (!soundEnabled) return;
  ensureAudio();
  if (!audioCtx) return;

  const now = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.04);
}

function playChimeChord() {
  if (!soundEnabled) return;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
    playTone(f, 0.9, 0.06, 'triangle', idx * 0.07);
  });
}

function playPopChime() {
  if (!soundEnabled) return;
  playTone(740, 0.22, 0.06, 'sine', 0);
  playTone(987.77, 0.32, 0.055, 'triangle', 0.06);
}

function playTick() {
  if (!soundEnabled) return;
  playTone(920, 0.05, 0.035, 'triangle', 0);
}

function startAmbientMusicBox() {
  stopAmbientMusicBox();
  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880.0, 698.46,
    659.25, 783.99, 987.77, 783.99,
    523.25, 783.99, 1046.5, 987.77,
  ];
  let step = 0;
  musicInterval = setInterval(() => {
    if (!soundEnabled) return;
    playTone(melody[step % melody.length], 1.15, 0.032, 'sine', 0);
    if (step % 4 === 0) {
      playTone(melody[step % melody.length] / 2, 1.8, 0.025, 'triangle', 0);
    }
    step += 1;
  }, 560);
}

function stopAmbientMusicBox() {
  if (musicInterval) {
    clearInterval(musicInterval);
    musicInterval = null;
  }
}

function initSoundToggle() {
  const btn = document.getElementById('soundToggleBtn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    btn.setAttribute('aria-pressed', String(soundEnabled));
    if (soundEnabled) {
      ensureAudio();
      playChimeChord();
      startAmbientMusicBox();
      showToast('Music box sparkles ON ♪');
    } else {
      stopAmbientMusicBox();
      showToast('Sound muted');
    }
  });
}

/* ============================================================
   GLOBAL CONFETTI & HEART SHOWER CANVAS
   ============================================================ */
const confettiCanvas = document.getElementById('confettiCanvas');
const cCtx = confettiCanvas.getContext('2d');
let confettiPieces = [];
const CONFETTI_COLORS = ['#ff3e8a', '#ffbe2e', '#2de2c4', '#ff6b5a', '#a855f7', '#fff4a3', '#ff85b6'];

function resizeConfetti() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeConfetti);
resizeConfetti();

function launchConfetti(originX = window.innerWidth / 2, originY = window.innerHeight * 0.45, count = 75, hearts = false) {
  for (let i = 0; i < count; i += 1) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 10;
    confettiPieces.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (4 + Math.random() * 4),
      size: hearts ? 9 + Math.random() * 8 : 6 + Math.random() * 7,
      color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 14,
      life: 1,
      decay: 0.008 + Math.random() * 0.008,
      shape: hearts || Math.random() < 0.25 ? 'heart' : Math.random() < 0.5 ? 'rect' : 'circle',
    });
  }
}

function drawHeart(ctx, x, y, size, color, rotation, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;
  ctx.beginPath();
  const s = size * 0.5;
  ctx.moveTo(0, s * 0.4);
  ctx.bezierCurveTo(0, -s * 0.5, -s * 1.4, -s * 0.5, -s * 1.4, s * 0.4);
  ctx.bezierCurveTo(-s * 1.4, s * 1.2, 0, s * 1.7, 0, s * 2.1);
  ctx.bezierCurveTo(0, s * 1.7, s * 1.4, s * 1.2, s * 1.4, s * 0.4);
  ctx.bezierCurveTo(s * 1.4, -s * 0.5, 0, -s * 0.5, 0, s * 0.4);
  ctx.fill();
  ctx.restore();
}

function animateConfetti() {
  cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  for (let i = confettiPieces.length - 1; i >= 0; i -= 1) {
    const p = confettiPieces[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.22;
    p.vx *= 0.99;
    p.rotation += p.vRot;
    p.life -= p.decay;

    if (p.life <= 0 || p.y > confettiCanvas.height + 40) {
      confettiPieces.splice(i, 1);
      continue;
    }

    if (p.shape === 'heart') {
      drawHeart(cCtx, p.x, p.y, p.size, p.color, p.rotation, p.life);
    } else if (p.shape === 'circle') {
      cCtx.save();
      cCtx.globalAlpha = p.life;
      cCtx.fillStyle = p.color;
      cCtx.beginPath();
      cCtx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
      cCtx.fill();
      cCtx.restore();
    } else {
      cCtx.save();
      cCtx.translate(p.x, p.y);
      cCtx.rotate((p.rotation * Math.PI) / 180);
      cCtx.globalAlpha = p.life;
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      cCtx.restore();
    }
  }
  requestAnimationFrame(animateConfetti);
}
animateConfetti();

/* ============================================================
   INTERACTIVE HERO FIREWORKS CANVAS
   ============================================================ */
const fwCanvas = document.getElementById('fireworksCanvas');
const fwCtx = fwCanvas.getContext('2d');
let fwParticles = [];
let fwRockets = [];
let fwAutoTimer = null;

function resizeFireworks() {
  const hero = document.getElementById('hero');
  if (!hero) return;
  fwCanvas.width = hero.clientWidth;
  fwCanvas.height = hero.clientHeight;
}
window.addEventListener('resize', resizeFireworks);
resizeFireworks();

const FW_PALETTES = [
  ['#ff3e8a', '#ff9ac4', '#fff2f7'],
  ['#ffbe2e', '#ffe999', '#ff7b54'],
  ['#2de2c4', '#a8fff0', '#ffbe2e'],
  ['#c084fc', '#f472b6', '#fff7d6'],
];

function explodeFirework(x, y, heartShape = false) {
  const palette = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
  const count = heartShape ? 58 : 52;

  for (let i = 0; i < count; i += 1) {
    let vx, vy;
    if (heartShape) {
      const t = (Math.PI * 2 * i) / count;
      vx = 16 * Math.pow(Math.sin(t), 3) * 0.28;
      vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 0.28;
    } else {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
      const speed = 1.6 + Math.random() * 4.4;
      vx = Math.cos(angle) * speed;
      vy = Math.sin(angle) * speed;
    }

    fwParticles.push({
      x, y, vx, vy,
      color: palette[i % palette.length],
      size: 2 + Math.random() * 2.2,
      life: 1,
      decay: 0.011 + Math.random() * 0.01,
    });
  }
}

function launchRocket(targetX, targetY, heartShape = Math.random() < 0.34) {
  fwRockets.push({
    x: targetX + (Math.random() - 0.5) * 40,
    y: fwCanvas.height,
    targetX,
    targetY,
    vx: 0,
    vy: -(7 + Math.random() * 3.5),
    color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
    heartShape,
  });
}

function animateFireworks() {
  fwCtx.globalCompositeOperation = 'destination-out';
  fwCtx.fillStyle = 'rgba(0, 0, 0, 0.16)';
  fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
  fwCtx.globalCompositeOperation = 'lighter';

  for (let i = fwRockets.length - 1; i >= 0; i -= 1) {
    const r = fwRockets[i];
    r.y += r.vy;
    fwCtx.fillStyle = r.color;
    fwCtx.beginPath();
    fwCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
    fwCtx.fill();

    if (r.y <= r.targetY) {
      explodeFirework(r.x, r.y, r.heartShape);
      fwRockets.splice(i, 1);
    }
  }

  for (let i = fwParticles.length - 1; i >= 0; i -= 1) {
    const p = fwParticles[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.045;
    p.vx *= 0.985;
    p.life -= p.decay;

    if (p.life <= 0) {
      fwParticles.splice(i, 1);
      continue;
    }

    fwCtx.save();
    fwCtx.globalAlpha = p.life;
    fwCtx.fillStyle = p.color;
    fwCtx.beginPath();
    fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    fwCtx.fill();
    fwCtx.restore();
  }

  requestAnimationFrame(animateFireworks);
}
animateFireworks();

function startAmbientFireworks() {
  if (fwAutoTimer) return;
  fwAutoTimer = setInterval(() => {
    if (document.hidden) return;
    const x = fwCanvas.width * (0.14 + Math.random() * 0.72);
    const y = fwCanvas.height * (0.14 + Math.random() * 0.4);
    launchRocket(x, y, Math.random() < 0.3);
  }, 1900);
}

function fireworkBarrage(waves = 5) {
  for (let i = 0; i < waves; i += 1) {
    setTimeout(() => {
      const x = fwCanvas.width * (0.12 + Math.random() * 0.76);
      const y = fwCanvas.height * (0.12 + Math.random() * 0.42);
      explodeFirework(x, y, i % 2 === 0);
      playPopChime();
    }, i * 240);
  }
}

fwCanvas.addEventListener('pointerdown', (e) => {
  const rect = fwCanvas.getBoundingClientRect();
  explodeFirework(e.clientX - rect.left, e.clientY - rect.top, Math.random() < 0.45);
  playPopChime();
});

/* ============================================================
   CURTAIN REVEAL INTRO
   ============================================================ */
function initCurtain() {
  const overlay = document.getElementById('curtainOverlay');
  const btn = document.getElementById('openGiftBtn');
  if (!overlay || !btn) return;

  btn.addEventListener('click', () => {
    overlay.classList.add('opened');
    document.body.classList.remove('locked');
    soundEnabled = true;
    const soundBtn = document.getElementById('soundToggleBtn');
    if (soundBtn) soundBtn.setAttribute('aria-pressed', 'true');
    ensureAudio();
    playChimeChord();
    startAmbientMusicBox();
    startAmbientFireworks();

    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 110, true);
    setTimeout(() => fireworkBarrage(4), 350);
    setTimeout(() => overlay.remove(), 1450);
  });
}

/* ============================================================
   LIVE COUNTDOWN TO 2027 & TOGETHER SINCE MARCH 10, 2024
   ============================================================ */
let midnightTriggered = false;
let celebLoopTimer = null;

function pad(n) {
  return String(Math.max(0, n)).padStart(2, '0');
}

function getTogetherStats() {
  const start = new Date(CONFIG.proposalDate);
  const now = new Date();
  const diff = Math.max(0, now.getTime() - start.getTime());
  const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();
  if (days < 0) {
    months -= 1;
    const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonthEnd.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  return { totalDays, hours, minutes, seconds, years, months, days };
}

function initTogetherCounter() {
  const dEl = document.getElementById('togDays');
  const hEl = document.getElementById('togHours');
  const mEl = document.getElementById('togMinutes');
  const sEl = document.getElementById('togSeconds');
  const bEl = document.getElementById('togBreakdown');
  if (!dEl) return;

  function render() {
    const s = getTogetherStats();
    dEl.textContent = s.totalDays.toLocaleString();
    hEl.textContent = pad(s.hours);
    mEl.textContent = pad(s.minutes);
    sEl.textContent = pad(s.seconds);
    if (bEl) {
      bEl.textContent = `${s.years} years, ${s.months} months & ${s.days} days of pure love ♥`;
    }
  }
  render();
  setInterval(render, 1000);
}

function updateCountdownValue(id, value) {
  const el = document.getElementById(id);
  if (!el) return;
  const str = pad(value);
  if (el.textContent !== str) {
    el.textContent = str;
    el.classList.remove('tick');
    void el.offsetWidth;
    el.classList.add('tick');
  }
}

const BALLOON_COLORS = ['#ff3e8a', '#ffbe2e', '#2de2c4', '#ff6b5a', '#a855f7', '#ff85b6'];

function spawnBalloons(container, count = 16) {
  if (!container || container.childElementCount > 0) return;
  for (let i = 0; i < count; i += 1) {
    const b = document.createElement('span');
    b.className = 'party-balloon';
    b.style.left = `${4 + Math.random() * 92}%`;
    b.style.setProperty('--b-color', BALLOON_COLORS[i % BALLOON_COLORS.length]);
    b.style.setProperty('--b-dur', `${7 + Math.random() * 6}s`);
    b.style.animationDelay = `${-Math.random() * 8}s`;
    container.appendChild(b);
  }
}

function spawnBubbles(container, count = 24) {
  if (!container || container.childElementCount > 0) return;
  for (let i = 0; i < count; i += 1) {
    const bub = document.createElement('span');
    bub.className = 'champagne-bubble';
    const size = 6 + Math.random() * 14;
    bub.style.width = `${size}px`;
    bub.style.height = `${size}px`;
    bub.style.left = `${Math.random() * 100}%`;
    bub.style.setProperty('--bub-dur', `${4 + Math.random() * 5}s`);
    bub.style.animationDelay = `${-Math.random() * 5}s`;
    container.appendChild(bub);
  }
}

function playCelebrationFanfare() {
  if (!soundEnabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5];
  notes.forEach((f, idx) => {
    playTone(f, 0.75, 0.08, idx % 2 === 0 ? 'triangle' : 'sine', idx * 0.11);
  });
}

function openCelebrationStage(isSneakPeek = false) {
  const modal = document.getElementById('celebrationModal');
  const banner = document.getElementById('midnightBanner');
  const pill = document.getElementById('heroPillText');
  const daysEl = document.getElementById('celebDaysTogether');
  if (banner) banner.classList.remove('hidden');
  if (pill) pill.textContent = isSneakPeek ? 'Celebration Preview • Happy 2027!' : 'Happy New Year 2027!';
  if (daysEl) daysEl.textContent = getTogetherStats().totalDays.toLocaleString();

  spawnBalloons(document.getElementById('heroBalloons'), 12);
  spawnBalloons(document.getElementById('celebBalloons'), 18);
  spawnBubbles(document.getElementById('celebBubbles'), 28);

  if (modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  fireworkBarrage(8);
  launchConfetti(window.innerWidth * 0.12, window.innerHeight * 0.85, 85, true);
  launchConfetti(window.innerWidth * 0.88, window.innerHeight * 0.85, 85, true);
  setTimeout(() => {
    launchConfetti(window.innerWidth * 0.5, window.innerHeight * 0.25, 90, false);
  }, 450);
  playCelebrationFanfare();

  clearInterval(celebLoopTimer);
  celebLoopTimer = setInterval(() => {
    if (modal?.hidden) {
      clearInterval(celebLoopTimer);
      celebLoopTimer = null;
      return;
    }
    launchConfetti(
      window.innerWidth * (0.18 + Math.random() * 0.64),
      window.innerHeight * (0.2 + Math.random() * 0.35),
      40,
      Math.random() < 0.55
    );
  }, 2600);
}

function closeCelebrationStage() {
  const modal = document.getElementById('celebrationModal');
  if (modal) modal.hidden = true;
  document.body.style.overflow = '';
  clearInterval(celebLoopTimer);
  celebLoopTimer = null;
}

function triggerMidnightCelebration(isSneakPeek = false) {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (!isSneakPeek) {
    openCelebrationStage(false);
    return;
  }

  // Dramatic 3 -> 2 -> 1 flash before the full 2027 party!
  const flash = document.getElementById('finalCountFlash');
  const numEl = document.getElementById('finalCountNumber');
  if (!flash || !numEl) {
    openCelebrationStage(true);
    return;
  }

  flash.hidden = false;
  let count = 3;
  numEl.textContent = String(count);
  playTone(587.33, 0.25, 0.08, 'triangle');

  const stepTimer = setInterval(() => {
    count -= 1;
    if (count > 0) {
      numEl.textContent = String(count);
      numEl.style.animation = 'none';
      void numEl.offsetWidth;
      numEl.style.animation = 'countBoom 0.68s cubic-bezier(0.22, 1, 0.36, 1)';
      playTone(count === 2 ? 659.25 : 783.99, 0.28, 0.08, 'triangle');
    } else {
      clearInterval(stepTimer);
      flash.hidden = true;
      openCelebrationStage(true);
    }
  }, 680);
}

function initCountdown() {
  const target = new Date(CONFIG.targetDate).getTime();

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      updateCountdownValue('cdDays', 0);
      updateCountdownValue('cdHours', 0);
      updateCountdownValue('cdMinutes', 0);
      updateCountdownValue('cdSeconds', 0);
      if (!midnightTriggered) {
        midnightTriggered = true;
        triggerMidnightCelebration(false);
      }
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    updateCountdownValue('cdDays', days);
    updateCountdownValue('cdHours', hours);
    updateCountdownValue('cdMinutes', minutes);
    updateCountdownValue('cdSeconds', seconds);
  }

  tick();
  setInterval(tick, 1000);

  document.getElementById('midnightPeekBtn')?.addEventListener('click', () => {
    triggerMidnightCelebration(true);
  });

  document.getElementById('closeCelebrationBtn')?.addEventListener('click', closeCelebrationStage);
  document.getElementById('celebContinueBtn')?.addEventListener('click', () => {
    closeCelebrationStage();
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
  });
  document.getElementById('celebEncoreBtn')?.addEventListener('click', () => {
    fireworkBarrage(7);
    launchConfetti(window.innerWidth * 0.2, window.innerHeight * 0.75, 80, true);
    launchConfetti(window.innerWidth * 0.8, window.innerHeight * 0.75, 80, true);
    playCelebrationFanfare();
  });
  document.getElementById('celebToastBtn')?.addEventListener('click', () => {
    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 95, false);
    playChimeChord();
    showToast('Cheers to Laxmi & Nikhil — forever since March 10, 2024! 🥂💖');
  });
}

/* ============================================================
   LOVE METER
   ============================================================ */
function initLoveMeter() {
  const btn = document.getElementById('meterBtn');
  const readout = document.getElementById('meterReadout');
  const fill = document.getElementById('meterFill');
  const note = document.getElementById('meterNote');
  const status = document.getElementById('meterStatus');
  if (!btn) return;

  let idx = 0;
  btn.addEventListener('click', (e) => {
    idx = (idx + 1) % CONFIG.loveMeterLevels.length;
    const level = CONFIG.loveMeterLevels[idx];
    readout.textContent = level.value;
    fill.style.width = `${level.width}%`;
    note.textContent = level.note;
    status.textContent = level.desc;

    const rect = btn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, idx === CONFIG.loveMeterLevels.length - 1 ? 95 : 40, true);
    playPopChime();
    if (idx === CONFIG.loveMeterLevels.length - 1) {
      btn.textContent = 'Infinite Love Confirmed 💖';
    } else {
      btn.textContent = 'Measure Again 💘';
    }
  });
}

/* ============================================================
   12 WAX-SEALED ENVELOPES + SECRET 13TH BONUS
   ============================================================ */
let openedMonths = new Set(loadJSON(STORAGE_KEYS.openedMonths, []));
let activeMonthIndex = 0;
let bonusPeekClicks = 0;

function updateEnvelopeProgress() {
  const count = openedMonths.size;
  const countEl = document.getElementById('envelopeCountText');
  const fillEl = document.getElementById('envelopeProgressFill');
  const bonusBtn = document.getElementById('bonusEnvelopeBtn');
  const bonusIcon = document.getElementById('bonusIcon');
  const bonusCta = document.getElementById('bonusCta');
  const bonusHint = document.getElementById('envelopeBonusHint');

  if (countEl) countEl.textContent = `${count} of 12 surprises opened`;
  if (fillEl) fillEl.style.width = `${(count / 12) * 100}%`;

  const unlocked = count >= 12;
  if (bonusBtn && unlocked) {
    bonusBtn.classList.remove('locked-bonus');
    bonusBtn.classList.add('unlocked');
    if (bonusIcon) bonusIcon.textContent = '👑';
    if (bonusCta) bonusCta.textContent = 'Open Bonus!';
    if (bonusHint) bonusHint.textContent = 'Golden 13th Envelope Unlocked! ✨';
  }
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = '';
}

function openMonthModal(index) {
  activeMonthIndex = index;
  const isBonus = index === -1;
  const data = isBonus ? CONFIG.bonusEnvelope : CONFIG.months[index];

  document.getElementById('modalMonthBadge').textContent = data.month;
  document.getElementById('modalMonthIcon').textContent = data.icon;
  document.getElementById('modalMonthTitle').textContent = data.title;
  document.getElementById('modalMonthMessage').textContent = data.message;
  document.getElementById('modalDateIdea').textContent = data.idea;

  const prevBtn = document.getElementById('prevMonthBtn');
  const nextBtn = document.getElementById('nextMonthBtn');
  prevBtn.style.visibility = isBonus ? 'hidden' : 'visible';
  nextBtn.textContent = isBonus ? 'Back to Jan →' : index === 11 ? 'Open Bonus 👑' : 'Next Month →';

  if (!isBonus) {
    openedMonths.add(index);
    saveJSON(STORAGE_KEYS.openedMonths, Array.from(openedMonths));
    document.querySelector(`[data-month-idx="${index}"]`)?.classList.add('opened');
    const seal = document.querySelector(`[data-month-idx="${index}"] .env-cta`);
    if (seal) seal.textContent = 'Opened ✓ • Read again';
    updateEnvelopeProgress();
  }

  openModal('envelopeModal');
  launchConfetti(window.innerWidth / 2, window.innerHeight * 0.4, isBonus ? 110 : 48, isBonus);
  playChimeChord();
}

function initEnvelopes() {
  const grid = document.getElementById('envelopesGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.months
    .map((m, idx) => {
      const isOpen = openedMonths.has(idx);
      return `
        <button class="envelope-card ${isOpen ? 'opened' : ''}" type="button" data-month-idx="${idx}" style="--env-bg:${m.bg};--env-ink:${m.ink};">
          <div class="envelope-inner">
            <div class="env-top">
              <span class="env-month">${m.short} 2027</span>
              <span class="env-seal" aria-hidden="true">${m.icon}</span>
            </div>
            <div class="env-title">${m.title}</div>
            <span class="env-cta">${isOpen ? 'Opened ✓ • Read again' : 'Tap to break seal →'}</span>
          </div>
        </button>
      `;
    })
    .join('');

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.envelope-card');
    if (!card) return;
    openMonthModal(Number(card.dataset.monthIdx));
  });

  document.getElementById('prevMonthBtn')?.addEventListener('click', () => {
    const prev = (activeMonthIndex - 1 + 12) % 12;
    openMonthModal(prev);
  });

  document.getElementById('nextMonthBtn')?.addEventListener('click', () => {
    if (activeMonthIndex === -1) openMonthModal(0);
    else if (activeMonthIndex === 11) openMonthModal(-1);
    else openMonthModal(activeMonthIndex + 1);
  });

  document.getElementById('bonusEnvelopeBtn')?.addEventListener('click', () => {
    if (openedMonths.size >= 12) {
      openMonthModal(-1);
    } else {
      bonusPeekClicks += 1;
      if (bonusPeekClicks >= 2) {
        showToast('Curiosity wins! Opening your secret bonus ♥');
        openMonthModal(-1);
      } else {
        showToast(`${12 - openedMonths.size} months left — tap once more if you can't wait!`);
      }
    }
  });

  updateEnvelopeProgress();
}

/* ============================================================
   GOLDEN SCRATCH-OFF VOUCHERS
   ============================================================ */
function paintGoldFoil(canvas, label) {
  const ctx = canvas.getContext('2d');
  const rect = canvas.parentElement.getBoundingClientRect();
  const w = Math.max(260, Math.round(rect.width));
  const h = Math.max(220, Math.round(rect.height));
  canvas.width = w;
  canvas.height = h;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, '#d99a16');
  grad.addColorStop(0.28, '#ffe37a');
  grad.addColorStop(0.55, '#e8a617');
  grad.addColorStop(0.8, '#fff1ad');
  grad.addColorStop(1, '#c9820a');
  ctx.globalCompositeOperation = 'source-over';
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Subtle diagonal sparkle lines
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 2;
  for (let i = -h; i < w + h; i += 24) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + h * 0.6, h);
    ctx.stroke();
  }

  ctx.fillStyle = '#4a2900';
  ctx.font = '800 13px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCRATCH TO REVEAL', w / 2, h / 2 - 12);

  ctx.font = '700 22px "Fraunces", serif';
  ctx.fillText(label, w / 2, h / 2 + 18);

  ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(74,41,0,0.75)';
  ctx.fillText('Use mouse or finger ✨', w / 2, h / 2 + 44);
}

function attachScratchBehavior(canvas, card) {
  const ctx = canvas.getContext('2d');
  let drawing = false;
  let lastCheck = 0;

  function scratchAt(clientX, clientY) {
    if (card.classList.contains('revealed')) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    const now = Date.now();
    if (now - lastCheck > 200) {
      lastCheck = now;
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      const step = 16;
      let total = 0;
      for (let i = 3; i < pixels.length; i += 4 * step) {
        total += 1;
        if (pixels[i] === 0) transparent += 1;
      }
      if (transparent / total > 0.45) {
        card.classList.add('revealed');
        launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 55, true);
        playChimeChord();
        showToast('Voucher unlocked! Redeem anytime in 2027 🎟️');
      }
    }
  }

  canvas.addEventListener('pointerdown', (e) => {
    drawing = true;
    canvas.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drawing) return;
    scratchAt(e.clientX, e.clientY);
  });
  ['pointerup', 'pointercancel'].forEach((evt) => {
    canvas.addEventListener(evt, () => {
      drawing = false;
    });
  });
}

function initScratchCards() {
  const grid = document.getElementById('scratchGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.vouchers
    .map((v, i) => `
      <div class="scratch-card" data-voucher-idx="${i}">
        <div class="scratch-under" style="--voucher-bg:${v.bg};">
          <div>
            <div class="voucher-emoji">${v.emoji}</div>
            <h3 class="voucher-title">${v.title}</h3>
            <p class="voucher-desc">${v.desc}</p>
          </div>
          <span class="voucher-code">${v.code}</span>
        </div>
        <canvas class="scratch-canvas" aria-label="Scratch to reveal voucher ${i + 1}"></canvas>
      </div>
    `)
    .join('');

  const cards = Array.from(grid.querySelectorAll('.scratch-card'));
  requestAnimationFrame(() => {
    cards.forEach((card, i) => {
      const canvas = card.querySelector('.scratch-canvas');
      paintGoldFoil(canvas, `Voucher #${i + 1}`);
      attachScratchBehavior(canvas, card);
    });
  });

  window.addEventListener('load', () => {
    cards.forEach((card, i) => {
      if (!card.classList.contains('revealed')) {
        paintGoldFoil(card.querySelector('.scratch-canvas'), `Voucher #${i + 1}`);
      }
    });
  });

  document.getElementById('revealAllScratchBtn')?.addEventListener('click', () => {
    cards.forEach((c) => c.classList.add('revealed'));
    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 65, true);
    playChimeChord();
  });

  document.getElementById('resetScratchBtn')?.addEventListener('click', () => {
    cards.forEach((c, i) => {
      c.classList.remove('revealed');
      paintGoldFoil(c.querySelector('.scratch-canvas'), `Voucher #${i + 1}`);
    });
    showToast('Fresh gold foil applied! ✨');
  });
}

/* ============================================================
   SPIN THE 2027 DATE WHEEL
   ============================================================ */
function initDateWheel() {
  const svg = document.getElementById('dateWheelSvg');
  const spinBtn = document.getElementById('spinWheelBtn');
  const hubBtn = document.getElementById('wheelHubBtn');
  const lockBtn = document.getElementById('lockDateBtn');
  const pointer = document.getElementById('wheelPointer');
  if (!svg || !spinBtn) return;

  const slices = CONFIG.wheelSlices;
  const count = slices.length;
  const cx = 200;
  const cy = 200;
  const r = 194;
  const step = (Math.PI * 2) / count;

  let paths = '';
  slices.forEach((s, i) => {
    const start = i * step - Math.PI / 2;
    const end = start + step;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const mid = start + step / 2;
    const tx = cx + 118 * Math.cos(mid);
    const ty = cy + 118 * Math.sin(mid);
    const deg = (mid * 180) / Math.PI;
    const textColor = ['#ffbe2e', '#2de2c4'].includes(s.color) ? '#221338' : '#ffffff';

    paths += `
      <path d="M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 0,1 ${x2.toFixed(2)},${y2.toFixed(2)} Z" fill="${s.color}" stroke="#fff" stroke-width="2.5"></path>
      <text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="${textColor}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="13.5" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg.toFixed(1)} ${tx.toFixed(2)} ${ty.toFixed(2)})">${s.label}</text>
    `;
  });
  svg.innerHTML = paths;

  let currentRotation = 0;
  let spinning = false;
  let lastPicked = null;

  const savedDate = loadJSON(STORAGE_KEYS.lockedDate, null);
  if (savedDate) {
    document.getElementById('lockedDateBanner')?.classList.remove('hidden');
    document.getElementById('lockedDateText').textContent = `${savedDate.label} — ${savedDate.desc}`;
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    spinBtn.disabled = true;

    const chosenIndex = Math.floor(Math.random() * count);
    const sliceDeg = 360 / count;
    // Align chosen slice center directly under the top pointer (0 deg)
    const sliceCenterFromTop = chosenIndex * sliceDeg + sliceDeg / 2;
    const extraSpins = 360 * (5 + Math.floor(Math.random() * 2));
    const targetMod = (360 - sliceCenterFromTop) % 360;
    const currentMod = currentRotation % 360;
    const delta = (targetMod - currentMod + 360) % 360;
    currentRotation += extraSpins + delta;

    svg.style.transform = `rotate(${currentRotation}deg)`;

    let ticks = 0;
    const tickTimer = setInterval(() => {
      ticks += 1;
      playTick();
      pointer.classList.toggle('bounce');
      if (ticks > 16) {
        clearInterval(tickTimer);
        pointer.classList.remove('bounce');
      }
    }, 220);

    setTimeout(() => {
      spinning = false;
      spinBtn.disabled = false;
      lastPicked = slices[chosenIndex];
      document.getElementById('wheelResultBadge').textContent = 'Fate Has Spoken!';
      document.getElementById('wheelResultTitle').textContent = lastPicked.label;
      document.getElementById('wheelResultDesc').textContent = lastPicked.desc;
      lockBtn.classList.remove('hidden');
      const rect = svg.getBoundingClientRect();
      launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 60, true);
      playChimeChord();
    }, 4450);
  }

  spinBtn.addEventListener('click', spin);
  hubBtn.addEventListener('click', spin);

  lockBtn.addEventListener('click', () => {
    if (!lastPicked) return;
    saveJSON(STORAGE_KEYS.lockedDate, lastPicked);
    document.getElementById('lockedDateBanner')?.classList.remove('hidden');
    document.getElementById('lockedDateText').textContent = `${lastPicked.label} — ${lastPicked.desc}`;
    showToast(`Locked in: ${lastPicked.label}! It's a date 💌`);
    playPopChime();
  });
}

/* ============================================================
   WISH LANTERN SKY
   ============================================================ */
const LANTERN_THEMES = {
  gold: { c: '#ffbe2e', d: '#c95a00', g: 'rgba(255,190,46,0.75)', gs: 'rgba(255,160,40,0.35)' },
  rose: { c: '#ff5c93', d: '#b5124e', g: 'rgba(255,92,147,0.75)', gs: 'rgba(255,62,138,0.35)' },
  peach: { c: '#ff8c5a', d: '#c2410c', g: 'rgba(255,140,90,0.75)', gs: 'rgba(255,120,70,0.35)' },
  teal: { c: '#2de2c4', d: '#0d7e6c', g: 'rgba(45,226,196,0.75)', gs: 'rgba(15,184,155,0.35)' },
};

function createLanternEl(item, idx, total, animateLaunch = false) {
  const el = document.createElement('div');
  el.className = `wish-lantern${animateLaunch ? ' launching' : ''}`;
  const t = LANTERN_THEMES[item.color] || LANTERN_THEMES.gold;
  const left = 6 + ((idx * 23 + 11) % 82);
  const top = 8 + ((idx * 17 + 7) % 38);
  const dur = 12 + (idx % 5) * 3;
  el.style.cssText = `
    left:${left}%;
    top:${top}%;
    --dur:${dur}s;
    --l-color:${t.c};
    --l-deep:${t.d};
    --l-glow:${t.g};
    --l-glow-soft:${t.gs};
    animation-delay:${animateLaunch ? 0 : -(idx * 2.1)}s;
  `;
  el.innerHTML = `
    <div class="lantern-body"></div>
    <div class="lantern-tag"></div>
  `;
  el.querySelector('.lantern-tag').textContent = item.wish;
  el.addEventListener('click', () => {
    showToast(`"${item.wish}" — ${item.from || 'Laxmi & Nikhil'} 🏮`);
    playPopChime();
  });
  return el;
}

function initLanternSky() {
  const layer = document.getElementById('lanternSkyLayer');
  const form = document.getElementById('lanternForm');
  const input = document.getElementById('lanternInput');
  if (!layer || !form) return;

  // Ambient twinkling stars
  for (let i = 0; i < 48; i += 1) {
    const star = document.createElement('span');
    star.className = 'sky-star';
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 88}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    layer.appendChild(star);
  }

  let selectedColor = 'gold';
  const customLanterns = loadJSON(STORAGE_KEYS.lanterns, []);
  const all = [...CONFIG.defaultLanterns, ...customLanterns];
  all.forEach((item, i) => layer.appendChild(createLanternEl(item, i, all.length, false)));

  document.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.wish;
      input.focus();
    });
  });

  document.querySelectorAll('.color-dot').forEach((dot) => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      selectedColor = dot.dataset.color;
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const wish = input.value.trim();
    if (!wish) return;
    const item = { wish, color: selectedColor, from: 'Laxmi' };
    customLanterns.push(item);
    saveJSON(STORAGE_KEYS.lanterns, customLanterns.slice(-9));
    layer.appendChild(createLanternEl(item, all.length + customLanterns.length, 10, true));
    input.value = '';
    playChimeChord();
    const rect = form.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 42, false);
    showToast('Your wish lantern is glowing in the 2027 sky! 🏮✨');
  });
}

/* ============================================================
   GRAND FINALE: VELVET KEEPSAKE BOX & FOREVER LETTER
   ============================================================ */
function initFinale() {
  const bodyEl = document.getElementById('letterBody');
  if (bodyEl) {
    bodyEl.innerHTML = CONFIG.letterParagraphs.map((p) => `<p>${p}</p>`).join('');
  }

  const boxBtn = document.getElementById('keepsakeBoxBtn');
  const letter = document.getElementById('loveLetter');
  const hint = document.getElementById('keepsakeHint');

  boxBtn?.addEventListener('click', () => {
    if (boxBtn.classList.contains('opened')) return;
    boxBtn.classList.add('opened');
    if (hint) hint.textContent = 'My heart is all yours, Laxmi ♥';
    playChimeChord();
    const rect = boxBtn.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top + 30, 95, true);
    setTimeout(() => {
      letter.classList.remove('hidden');
      letter.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 650);
  });

  const yesBtn = document.getElementById('yesForeverBtn');
  const noBtn = document.getElementById('playfulNoBtn');
  let noCount = 0;

  function celebrateForever() {
    const nowStr = new Date().toLocaleDateString(undefined, {
      month: 'short', day: 'numeric', year: 'numeric',
    });
    document.getElementById('certTimestamp').textContent = nowStr;
    openModal('certificateModal');
    launchConfetti(window.innerWidth * 0.25, window.innerHeight * 0.4, 90, true);
    launchConfetti(window.innerWidth * 0.75, window.innerHeight * 0.4, 90, true);
    fireworkBarrage(6);
    playChimeChord();
  }

  yesBtn?.addEventListener('click', celebrateForever);

  noBtn?.addEventListener('click', () => {
    if (noCount >= CONFIG.playfulNoLines.length) {
      celebrateForever();
      return;
    }
    const msg = CONFIG.playfulNoLines[noCount];
    noBtn.textContent = msg;
    playPopChime();
    noCount += 1;
    if (noCount >= CONFIG.playfulNoLines.length) {
      noBtn.classList.remove('btn-outline-light');
      noBtn.classList.add('btn-pink');
    }
  });

  document.getElementById('certFireworksBtn')?.addEventListener('click', () => {
    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.45, 110, true);
    fireworkBarrage(5);
    playChimeChord();
  });
}

/* ============================================================
   EASTER EGGS, NAV, MODALS & SCROLL REVEAL
   ============================================================ */
function initExtras() {
  // Shooting star Easter egg
  document.getElementById('shootingStarBtn')?.addEventListener('click', () => {
    document.getElementById('secretEyebrow').textContent = 'You Caught the Shooting Star!';
    document.getElementById('secretModalTitle').textContent = 'Bonus Secret Wish Unlocked';
    document.getElementById('secretModalBody').textContent =
      'Out of all the wishes falling across the midnight sky tonight, I already got the luckiest one in the universe: meeting you, loving you, and getting to call you my future wife, Laxmi.';
    openModal('secretModal');
    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 90, true);
    playChimeChord();
  });

  // Triple-tap Laxmi or Nikhil name Easter egg
  let tapCount = 0;
  let tapTimer = null;
  document.querySelectorAll('.easter-name').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      tapCount += 1;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { tapCount = 0; }, 750);
      if (tapCount >= 3) {
        tapCount = 0;
        document.getElementById('secretEyebrow').textContent = 'Secret Name Easter Egg!';
        document.getElementById('secretModalTitle').textContent = 'Laxmi + Nikhil = Always';
        document.getElementById('secretModalBody').textContent =
          'Fun fact: Whenever I hear your name, I still grin like an idiot. Thank you for being my favorite adventure, my home, and my forever person. Happy 2027!';
        openModal('secretModal');
        launchConfetti(window.innerWidth / 2, window.innerHeight * 0.5, 100, true);
        playChimeChord();
      }
    });
  });

  // Floating Celebrate button
  document.getElementById('partyBurstBtn')?.addEventListener('click', (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    launchConfetti(rect.left, rect.top, 85, true);
    playPopChime();
    if (window.scrollY < window.innerHeight * 0.8) {
      fireworkBarrage(3);
    }
  });

  // Modal close handlers
  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => closeModal(el.dataset.closeModal));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach((m) => closeModal(m.id));
      const celeb = document.getElementById('celebrationModal');
      if (celeb && !celeb.hidden) closeCelebrationStage();
    }
  });

  // Navbar scroll state + mobile toggle
  const nav = document.getElementById('siteNav');
  const toggle = document.getElementById('navMenuToggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    nav?.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle?.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  links?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    });
  });

  // Scroll reveal observer
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });
    reveals.forEach((r) => io.observe(r));
  } else {
    reveals.forEach((r) => r.classList.add('visible'));
  }
}

/* ============================================================
   BOOT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initSoundToggle();
  initCurtain();
  initCountdown();
  initTogetherCounter();
  initLoveMeter();
  initEnvelopes();
  initScratchCards();
  initDateWheel();
  initLanternSky();
  initFinale();
  initExtras();
});
