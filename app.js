(() => {
'use strict';
const D = window.DATA;
const app = document.getElementById('app');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* Le contenu du professeur contient seulement des <b> : on les garde, on échappe le reste. */
const rich = s => esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>');
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Icônes (tracés lucide, licence ISC) ---------- */
const I = {
  home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  zap:'<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>',
  trophy:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  right:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  left:'<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  chev:'<path d="m9 18 6-6-6-6"/>',
  chevd:'<path d="m6 9 6 6 6-6"/>',
  play:'<path d="M6 4v16l14-8Z" fill="currentColor"/>',
  replay:'<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
  euro:'<path d="M4 10h12"/><path d="M4 14h9"/><path d="M19 6a7.7 7.7 0 0 0-5.2-2A7.9 7.9 0 0 0 6 12c0 4.4 3.5 8 7.8 8 2 0 3.8-.8 5.2-2"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  factory:'<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>',
  landmark:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  vault:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M12 9V7"/><path d="M12 17v-2"/><path d="M9 12H7"/><path d="M17 12h-2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
  layers:'<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  map:'<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>',
  alert:'<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
  clock:'<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  flame:'<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  star:'<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
  sparkles:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>',
  bookmark:'<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  cap:'<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  box:'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  wrench:'<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  store:'<path d="M2 7h20"/><path d="m2 7 2.4-4h15.2L22 7"/><path d="M4 7v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7"/><path d="M15 21v-5a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v5"/>',
  scale:'<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  link:'<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
  repeat:'<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  cycle:'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  tag:'<path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  search:'<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  piggy:'<path d="M11 17h3v2a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a3.16 3.16 0 0 0 2-2h1a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-1a5 5 0 0 0-2-4V3a4 4 0 0 0-3.2 1.6l-.3.4H11a6 6 0 0 0-6 6v1a5 5 0 0 0 2 4v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1z"/><path d="M16 10h.01"/><path d="M2 8v1a2 2 0 0 0 2 2h1"/>',
  swap:'<path d="M8 3 4 7l4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/>',
  briefcase:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
  rocket:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  gem:'<path d="M6 3h12l4 6-10 13L2 9Z"/><path d="M11 3 8 9l4 13 4-13-3-6"/><path d="M2 9h20"/>',
  crown:'<path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z"/><path d="M5 21h14"/>',
  target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  grid:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  lock:'<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  hand:'<path d="M18 11V6a2 2 0 0 0-4 0v1"/><path d="M14 10V4a2 2 0 0 0-4 0v2"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/>',
  up:'<path d="M22 7 13.5 15.5 8.5 10.5 2 17"/><path d="M16 7h6v6"/>',
  down:'<path d="M22 17 13.5 8.5 8.5 13.5 2 7"/><path d="M16 17h6v-6"/>',
  equal:'<path d="M5 9h14"/><path d="M5 15h14"/>',
  eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/>',
  pen:'<path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  award:'<path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"/><circle cx="12" cy="8" r="6"/>',
};
const ic = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || I.sparkles}</svg>`;
const hydrateIcons = root => $$('i[data-icon]', root).forEach(el => { el.outerHTML = ic(el.dataset.icon); });

/* Icône adaptée à chaque notion du cours */
function notionIcon(t) {
  const s = t.toLowerCase();
  const map = [[/besoin/, 'target'], [/ressource/, 'layers'], [/rareté/, 'alert'], [/arbitrage|choisir|contrainte/, 'scale'], [/bien libre/, 'globe'], [/bien économique|bien matériel/, 'box'],
    [/institution/, 'vault'], [/association|isblsm/, 'hand'], [/acteur|agent/, 'users'], [/rationalit/, 'bulb'], [/utilit|consommat/, 'star'], [/marginal|recette|profit/, 'up'], [/état/, 'landmark'], [/service marchand|service non/, 'tag'],
    [/ménage|personne|demande|cliente/, 'users'], [/entreprise|produc/, 'factory'], [/administration|public|impôt/, 'landmark'],
    [/banque|crédit|dépôt/, 'vault'], [/monde|pays|export|import/, 'globe'], [/unité de compte|prix/, 'tag'], [/réserve|épargn|pouvoir d/, 'piggy'],
    [/intermédiaire|paiement|monnaie|monétaire|€/, 'euro'], [/troc|coïncidence/, 'swap'], [/circuit|échanges et transferts/, 'cycle'],
    [/interdépend/, 'link'], [/coût d|opportunit/, 'scale'], [/spécialis/, 'wrench'], [/marché/, 'store'], [/offre/, 'tag'],
    [/flux réel|réel/, 'box'], [/sens/, 'right'], [/travail/, 'briefcase']];
  for (const [re, k] of map) if (re.test(s)) return k;
  return 'sparkles';
}

/* ---------- Sauvegarde locale (aucune donnée personnelle) ---------- */
const KEY = 'ecoSTMG.v1';
const fresh = () => ({ v: 2, cur: 1, xp: 0, avatar: 'sparkles', welcomed: false, lessons: {}, defis: {}, answers: {}, cards: {}, quizBest: {}, missions: {}, cas: {} });
const RAW = (() => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; } })();
let S = Object.assign(fresh(), RAW || {});
/* Version 1 (chapitre 3 seul) : on préfixe les clés par le numéro de chapitre. */
if (RAW && RAW.v !== 2) {
  const pre = o => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => ['3-' + k, v]));
  const used = Object.keys(S.lessons || {}).length || Object.keys(S.answers || {}).length;
  S.lessons = pre(S.lessons); S.defis = pre(S.defis);
  S.quizBest = typeof S.quizBest === 'number' ? { 3: S.quizBest } : (S.quizBest || {});
  S.answers = Object.fromEntries(Object.entries(S.answers || {}).map(([k, v]) => [/^L\d$/.test(k) ? 'L3-' + k.slice(1) : k, v]));
  S.cas = S.cas || {}; S.cur = used ? 3 : 1; S.v = 2;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {}
}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

/* ---------- Niveaux et avatar évolutif ---------- */
const LEVELS = [{ xp: 0, name: 'Curieux·se' }, { xp: 60, name: 'Apprenti·e' }, { xp: 180, name: 'Analyste' }, { xp: 360, name: 'Stratège' }, { xp: 600, name: 'Économiste' }, { xp: 900, name: 'Expert·e' }];
const AVATARS = [
  { k: 'sparkles', n: 'Étincelle', lvl: 0, bg: '#eeedff', fg: '#6157e8' }, { k: 'zap', n: 'Éclair', lvl: 0, bg: '#e3f8ee', fg: '#0fa968' }, { k: 'star', n: 'Étoile', lvl: 0, bg: '#fff4dc', fg: '#d98a00' },
  { k: 'flame', n: 'Flamme', lvl: 1, bg: '#ffe9e0', fg: '#f05a28' }, { k: 'rocket', n: 'Fusée', lvl: 2, bg: '#e2f3fc', fg: '#0b95d6' }, { k: 'gem', n: 'Diamant', lvl: 3, bg: '#fde8f2', fg: '#e0458f' },
  { k: 'cap', n: 'Toque de diplômé·e', lvl: 4, bg: '#0f1b2d', fg: '#ffd166' }, { k: 'crown', n: 'Couronne', lvl: 5, bg: '#fff1c1', fg: '#b7791f' }];
/* Ce qui change à chaque niveau : le cadre (gris, bronze, argent, or, violet, arc-en-ciel), un halo dès le niveau 4, une couronne au niveau 6. */
const FRAMES = ['Cadre gris', 'Cadre bronze', 'Cadre argent', 'Cadre or + halo', 'Cadre violet + orbite', 'Cadre arc-en-ciel + couronne'];
const levelOf = xp => { let i = 0; LEVELS.forEach((l, j) => { if (xp >= l.xp) i = j; }); return i; };
const avatar = (k = S.avatar, lvl = levelOf(S.xp), badge = true) => {
  const a = AVATARS.find(x => x.k === k) || AVATARS[0];
  return `<span class="av l${lvl}" style="--avbg:${a.bg};--avfg:${a.fg}">${lvl >= 4 ? '<i class="av-orbit"></i>' : ''}<span>${ic(a.k)}</span>${lvl >= 5 ? `<i class="av-crown">${ic('crown')}</i>` : ''}${badge ? `<i class="av-lvl">${lvl + 1}</i>` : ''}</span>`;
};
const nextReward = (lvl = levelOf(S.xp)) => AVATARS.find(a => a.lvl === lvl + 1);

function addXP(n) {
  const before = levelOf(S.xp); S.xp += n; save();
  const after = levelOf(S.xp);
  if (after > before) {
    const unlocked = AVATARS.filter(a => a.lvl === after);
    setTimeout(() => levelUp(before, after, unlocked[0]), 700);
  }
}

/* ---------- Effets ---------- */
/* Fenêtre de passage de niveau : avant → après, et l'avatar gagné */
function levelUp(before, after, gift) {
  const el = document.createElement('div'); el.className = 'lvlup'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Nouveau niveau');
  el.innerHTML = `<div class="lvlup-card"><small>Nouveau niveau</small><h2>Niveau ${after + 1} · ${LEVELS[after].name}</h2>
    <div class="lvlup-evo">${avatar(S.avatar, before)}${ic('right')}${avatar(S.avatar, after)}</div>
    <p>Ton avatar change : <b>${FRAMES[after].toLowerCase()}</b>.</p>
    ${gift ? `<div class="lvlup-gift">${avatar(gift.k, after, false)}<div><b>Avatar débloqué</b><span>${esc(gift.n)}</span></div></div>` : ''}
    <div class="lvlup-btns">${gift ? `<button class="btn green full" type="button" data-equip>${ic('check')} L’équiper</button>` : ''}<button class="btn ${gift ? 'ghost' : 'brand full'}" type="button" data-ok>${gift ? 'Plus tard' : 'Continuer'}</button></div></div>`;
  document.body.appendChild(el); burst(innerWidth / 2, innerHeight / 3, 50);
  const shut = () => { el.classList.add('out'); setTimeout(() => el.remove(), 250); };
  el.querySelector('[data-ok]').onclick = shut;
  el.querySelector('[data-equip]')?.addEventListener('click', () => { S.avatar = gift.k; save(); shut(); $$('.lvl-chip .av, .me-card > .av').forEach(a => { a.outerHTML = avatar(); }); });
  el.addEventListener('click', e => { if (e.target === el) shut(); });
}
let toastT;
function toast(html) { const t = $('#toast'); t.innerHTML = html; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function burst(x, y, n = 18) {
  if (reduceMotion()) return;
  const colors = ['#e63946', '#ff7a59', '#ffd166', '#0fa968', '#6157e8', '#0b95d6', '#e0458f'];
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span'); p.className = 'burst';
    const a = Math.random() * Math.PI * 2, d = 60 + Math.random() * 110;
    p.style.cssText = `left:${x}px;top:${y}px;background:${colors[i % colors.length]};--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d + 40}px;--rot:${Math.random() * 720}deg`;
    document.body.appendChild(p); setTimeout(() => p.remove(), 1000);
  }
}
const burstAt = el => { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2); };
function ring(value, total, label = '') {
  const C = 2 * Math.PI * 70, pct = total ? value / total : 0;
  const html = `<div class="ring"><svg viewBox="0 0 170 170"><circle class="bg" cx="85" cy="85" r="70"/><circle class="fg" cx="85" cy="85" r="70" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-off="${C * (1 - pct)}"/></svg><div class="val">${value}/${total}<small>${label}</small></div></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.ring .fg').forEach(c => { c.style.strokeDashoffset = c.dataset.off; })));
  return html;
}
const medalSVG = rank => {
  const c = { 3: ['#ffe08a', '#d99a00'], 2: ['#f1f5f9', '#8e9aab'], 1: ['#f3c59b', '#a8643a'] }[rank];
  if (!c) return '';
  return `<svg class="medal" viewBox="0 0 96 96" aria-hidden="true"><path d="M30 6h16l-8 30H22z" fill="#6157e8"/><path d="M66 6H50l8 30h16z" fill="#e63946"/><circle cx="48" cy="58" r="30" fill="${c[0]}" stroke="${c[1]}" stroke-width="4"/><circle cx="48" cy="58" r="21" fill="none" stroke="${c[1]}" stroke-width="2" opacity=".6"/><path d="m48 44 4.3 8.7 9.6 1.4-7 6.8 1.7 9.5-8.6-4.5-8.6 4.5 1.7-9.5-7-6.8 9.6-1.4z" fill="${c[1]}"/></svg>`;
};

/* ---------- Chapitres ---------- */
const CH = n => D.chapters[n - 1];
const SHORT = { 1: 'La rareté', 2: 'Les décisions', 3: 'Les échanges' };
let C = CH(S.cur) || CH(1);
const key = n => `${C.n}-${n}`;
const href = p => `#/${C.n}/${p}`;
const coverImg = (cv, cls = '', lazy = false) => {
  const img = `<img class="${cls}" src="img/${cv.img}" alt="" style="object-position:${cv.pos || 'center'}${cv.zoom ? `;transform:scale(${cv.zoom});transform-origin:${cv.pos}` : ''}" ${lazy ? 'loading="lazy"' : 'decoding="async"'}>`;
  return cv.zoom ? `<span class="cv">${img}</span>` : img;
};

/* ---------- Calculs de progression ---------- */
const allQ = (c = C) => [...c.qcm, ...c.vf];
const lessonsDone = (c = C) => c.lessons.filter(l => S.lessons[`${c.n}-${l.n}`]).length;
const nextLesson = (c = C) => c.lessons.find(l => !S.lessons[`${c.n}-${l.n}`]);
const misses = (c = C) => allQ(c).filter(q => S.answers[q.id] && !S.answers[q.id].ok);
const cardsKnown = (c = C) => c.cards.filter(k => S.cards[k.id] === 'know').length;
const gaugeScore = g => { const ok = g.q.filter(id => S.answers[id]?.ok).length; return g.q.length ? Math.round(ok / g.q.length * 100) : 0; };
function chapterPct(c = C) {
  const nl = c.lessons.length;
  const parts = [lessonsDone(c) / nl, c.lessons.filter(l => S.defis[`${c.n}-${l.n}`] !== undefined).length / nl,
    allQ(c).filter(q => S.answers[q.id]?.ok).length / allQ(c).length, cardsKnown(c) / c.cards.length];
  return Math.round(parts.reduce((a, b) => a + b, 0) / parts.length * 100);
}

/* ---------- Routeur ---------- */
let cleanups = [];
const onCleanup = f => cleanups.push(f);
let lastTabHash = '#/';
const routes = [
  [/^\/$/, () => home(), 'home', false, true], [/^\/([1-3])$/, () => home(), 'home', false, true],
  [/^\/([1-3])\/lecons$/, () => lessonsView(), 'lecons', false, true], [/^\/([1-3])\/lecon\/(\d)$/, (c, n) => lessonPlayer(n), 'lecons', true],
  [/^\/([1-3])\/defi\/(\d)$/, (c, n) => defiPlayer(n), 'lecons', true], [/^\/([1-3])\/retenir$/, () => recapView(), 'lecons'],
  [/^\/([1-3])\/entrainement$/, () => trainView(), 'entrainement', false, true], [/^\/([1-3])\/quiz\/(rapide|qcm|vf|erreurs|chapitre)$/, (c, m) => quizPlayer(m), 'entrainement', true],
  [/^\/([1-3])\/cartes(?:\/(revoir))?$/, (c, m) => cardsPlayer(m), 'entrainement', true], [/^\/([1-3])\/cas$/, () => casView(), 'entrainement'],
  [/^\/(3)\/ville$/, () => cityView(), 'entrainement'],
  [/^\/([1-3])\/progres$/, () => progressView(), 'progres', false, true], [/^\/programme$/, () => programView(), 'home']];
function route() {
  cleanups.forEach(f => f()); cleanups = [];
  const h = location.hash.slice(1) || '/';
  if (!S.welcomed) { setChrome('home', true); return welcome(); }
  for (const [re, fn, tab, immersive, root] of routes) {
    const m = h.match(re);
    if (!m) continue;
    if (m[1] && /^[1-3]$/.test(m[1]) && re.source.startsWith('^\\/(')) { S.cur = +m[1]; save(); }
    C = CH(S.cur) || CH(1);
    if (!immersive) lastTabHash = location.hash || '#/';
    if (root) lastRootHash = location.hash || '#/';
    setChrome(tab, immersive); window.scrollTo(0, 0); fn(...m.slice(1)); hydrateIcons(app);
    app.focus({ preventScroll: true }); return;
  }
  location.hash = '#/';
}
function setChrome(tab, immersive) {
  document.body.classList.toggle('immersive', !!immersive);
  const n = S.cur || 1, links = { home: '#/', lecons: `#/${n}/lecons`, entrainement: `#/${n}/entrainement`, progres: `#/${n}/progres` };
  $$('.nav-item').forEach(a => { a.classList.toggle('on', a.dataset.tab === tab); a.setAttribute('href', links[a.dataset.tab]); });
}
const close = () => { location.hash = lastTabHash; };
/* Bouton « Retour » des pages secondaires : revient à l'onglet d'où l'on vient */
let lastRootHash = '';
const goBack = () => { location.hash = lastRootHash && lastRootHash !== location.hash ? lastRootHash : `#/${S.cur || 1}`; };
app.addEventListener('click', e => { if (e.target.closest('[data-back]')) goBack(); });
addEventListener('hashchange', route);
hydrateIcons(document);

/* Glisser gauche / droite dans les lecteurs */
function onSwipe(next, prev) {
  let x0 = null, y0 = 0;
  const start = e => { if (e.target.closest('.scenes,.city-svg,.tablewrap')) return; x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; };
  const end = e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
  };
  app.addEventListener('touchstart', start, { passive: true }); app.addEventListener('touchend', end);
  onCleanup(() => { app.removeEventListener('touchstart', start); app.removeEventListener('touchend', end); });
}
function onKeys(map) {
  const h = e => { if (e.target.closest('input,select,textarea')) return; const f = map[e.key]; if (f && f() !== false) e.preventDefault(); };
  addEventListener('keydown', h); onCleanup(() => removeEventListener('keydown', h));
}

const topBar = () => `<header class="top"><a class="brand" href="#/"><span class="logo">É</span><span>Éco <b>STMG</b></span></a>
  <a class="lvl-chip" href="${href('progres')}" aria-label="Mon niveau">${avatar()}<span>${S.xp} XP</span></a></header>`;
const backBar = () => `<header class="top"><button class="back" type="button" data-back>${ic('left')} Retour</button>
  <a class="lvl-chip" href="${href('progres')}" aria-label="Mon niveau">${avatar()}<span>${S.xp} XP</span></a></header>`;
const chSwitch = (path = '') => `<p class="ch-label">Chapitre</p><nav class="ch-switch" aria-label="Changer de chapitre">${D.chapters.map(c => `<a href="#/${c.n}${path ? '/' + path : ''}" class="${c.n === C.n ? 'on' : ''}" ${c.n === C.n ? 'aria-current="page"' : ''}><b>Chapitre ${c.n}</b><span>${SHORT[c.n]}</span></a>`).join('')}</nav>`;
/* Carte « Mon avatar » : niveau, XP et prochaine récompense */
function meCard() {
  const lvl = levelOf(S.xp), cur = LEVELS[lvl], nxt = LEVELS[lvl + 1], gift = nextReward(lvl);
  const pct = nxt ? (S.xp - cur.xp) / (nxt.xp - cur.xp) * 100 : 100;
  return `<a class="me-card" href="${href('progres')}">${avatar()}
    <div class="grow"><b>Niveau ${lvl + 1} · ${cur.name}</b><span class="xpbar light"><i style="width:${pct}%"></i></span>
    <small>${nxt ? `Encore <b>${nxt.xp - S.xp} XP</b> : nouvel avatar et ${FRAMES[lvl + 1].toLowerCase()}` : 'Niveau maximum atteint'}</small></div>
    ${gift ? `<span class="me-next" aria-label="Prochaine récompense">${avatar(gift.k, lvl + 1, false)}${ic('lock')}</span>` : ''}</a>`;
}

/* ---------- Bienvenue (1 écran, une phrase qui dit le bénéfice) ---------- */
function welcome() {
  let pick = S.avatar;
  const draw = () => {
    app.innerHTML = `<section class="welcome step">
      <span class="logo">É</span>
      <h1 class="promise">Comprends l’éco <em>en 10&nbsp;min</em> par&nbsp;jour.</h1>
      <p class="promise-sub">Première STMG · Chapitres 1 à 3 du programme d’économie.</p>
      <div class="perks">
        <div class="perk"><span class="ico" style="background:var(--learn-bg);color:var(--learn)">${ic('book')}</span>Des leçons de 3 à 5 minutes</div>
        <div class="perk" style="animation-delay:.08s"><span class="ico" style="background:var(--quiz-bg);color:var(--quiz)">${ic('zap')}</span>Des quiz corrigés tout de suite</div>
        <div class="perk" style="animation-delay:.16s"><span class="ico" style="background:var(--cards-bg);color:var(--cards)">${ic('trophy')}</span>Un avatar qui évolue avec toi</div>
      </div>
      <b>Choisis ton avatar</b>
      <div class="pick">${AVATARS.filter(a => a.lvl === 0).map(a => `<button type="button" data-av="${a.k}" class="${a.k === pick ? 'on' : ''}" aria-label="Avatar ${a.k}">${avatar(a.k, 0, false)}</button>`).join('')}</div>
      <button class="btn brand full" data-go type="button">C’est parti ${ic('right')}</button>
      <p class="foot">Aucun compte. Ta progression reste sur cet appareil.</p>
    </section>`;
    $$('[data-av]').forEach(b => b.onclick = () => { pick = b.dataset.av; draw(); });
    $('[data-go]').onclick = () => { S.avatar = pick; S.welcomed = true; save(); location.hash = '#/'; route(); };
  };
  draw();
}

/* ---------- Accueil ---------- */
function home() {
  const next = nextLesson(), done = lessonsDone(), errs = misses().length, nl = C.lessons.length;
  const resume = next
    ? { href: href(`lecon/${next.n}`), cover: next.cover, tag: `${ic('book')} Chapitre ${C.n} · Leçon ${next.n}/${nl}`, title: next.title, sub: `${ic('clock')} ${next.min} min · ${done}/${nl} leçons faites`, cta: done ? 'Reprendre' : 'Commencer' }
    : { href: href('quiz/chapitre'), cover: { img: C.img, pos: 'center' }, tag: `${ic('trophy')} Chapitre ${C.n} · Bilan`, title: 'Quiz du chapitre', sub: `${ic('check')} ${nl}/${nl} leçons faites`, cta: 'Lancer' };
  const best = S.quizBest[C.n] || 0;
  app.innerHTML = `${topBar()}
  <h1 class="promise">Comprends l’éco <em>en 10&nbsp;min</em> par&nbsp;jour.</h1>
  <a class="resume step" href="${resume.href}">
    ${coverImg(resume.cover)}
    <div class="resume-in"><div class="resume-txt"><span class="tag">${resume.tag}</span><h2>${esc(resume.title)}</h2><p>${resume.sub}</p></div>
    <span class="go" aria-label="${resume.cta}">${ic('play')}</span></div>
  </a>
  ${meCard()}
  <div class="section-h">Les 3 chapitres</div>
  <p class="hint-line">Un chapitre du programme = plusieurs leçons courtes. Touche un chapitre pour l’ouvrir.</p>
  <div class="chapters">${D.chapters.map(c => `<a class="chap ${c.n === C.n ? 'on' : ''}" href="#/${c.n}" ${c.n === C.n ? 'aria-current="page"' : ''}>
    <span class="chap-img">${coverImg({ img: c.img, pos: 'center' }, '', true)}<span class="chap-n">Chapitre ${c.n}</span>${c.n === C.n ? `<span class="chap-on">${ic('check')} Ouvert</span>` : ''}</span>
    <span class="chap-txt"><span class="chap-k">Chapitre ${c.n}${c.n === C.n ? `<em>${ic('check')} Ouvert</em>` : ''}</span><b>${esc(c.title)}</b><small>${c.lessons.length} leçons · ${chapterPct(c)} % fait</small><span class="mini-bar" style="color:var(--brand)"><i style="width:${chapterPct(c)}%"></i></span></span></a>`).join('')}</div>
  <div class="section-h">Les ${nl} leçons du chapitre ${C.n} <a href="${href('lecons')}">Tout voir ${ic('chev')}</a></div>
  <div class="trail">${C.lessons.map(l => `<a class="stop" href="${href('lecon/' + l.n)}">${coverImg(l.cover, '', true)}<div>
    <span class="n">${S.lessons[key(l.n)] ? `<span class="ok">${ic('check')}</span>` : ''}Leçon ${l.n}</span><b>${esc(l.title)}</b></div></a>`).join('')}</div>
  <div class="section-h">S’entraîner sur le chapitre ${C.n}</div>
  <div class="bento">
    <a class="tile wide t-quiz" href="${href('quiz/rapide')}"><span class="ico">${ic('zap')}</span><span class="grow"><b>Quiz rapide</b><small>10 questions · record ${best}/10</small></span><span class="arrow">${ic('chev')}</span></a>
    <a class="tile t-cards" href="${href('cartes')}"><span class="ico">${ic('layers')}</span><span><b>Cartes mémo</b><small>${cardsKnown()}/${C.cards.length} sues</small></span><span class="mini-bar" style="color:var(--cards)"><i style="width:${cardsKnown() / C.cards.length * 100}%"></i></span></a>
    ${C.city
      ? `<a class="tile t-city" href="#/3/ville"><span class="ico">${ic('map')}</span><span><b>La ville</b><small>Suis l’argent</small></span><span class="mini-bar" style="color:var(--city)"><i style="width:${Object.keys(S.missions).length / 2 * 100}%"></i></span></a>`
      : casTile(false)}
    <a class="tile wide t-recap" href="${href('retenir')}"><span class="ico">${ic('bookmark')}</span><span class="grow"><b>L’essentiel du chapitre</b><small>Tout revoir en 2 minutes</small></span><span class="arrow">${ic('chev')}</span></a>
    ${C.city ? casTile(true) : ''}
    ${errs ? `<a class="tile wide t-ko" href="${href('quiz/erreurs')}"><span class="ico">${ic('replay')}</span><span class="grow"><b>Refaire mes erreurs</b><small>${errs} question${errs > 1 ? 's' : ''} à retravailler</small></span><span class="arrow">${ic('chev')}</span></a>` : ''}
  </div>
  <p class="foot"><a href="#/programme">Programme complet · 11 chapitres</a><br>Proposition de refonte d’ÉduVision · chapitres 1 à 3</p>`;
}
function casTile(wide) {
  const done = C.cas.questions.filter((_, i) => S.cas[`${C.n}-${i}`] !== undefined).length;
  return `<a class="tile ${wide ? 'wide' : ''} t-bac" href="${href('cas')}"><span class="ico">${ic('file')}</span><span class="${wide ? 'grow' : ''}"><b>Cas type BAC</b><small>${done}/${C.cas.questions.length} questions</small></span>${wide ? `<span class="arrow">${ic('chev')}</span>` : `<span class="mini-bar" style="color:#7c3aed"><i style="width:${done / C.cas.questions.length * 100}%"></i></span>`}</a>`;
}

/* ---------- Leçons : parcours en chemin ---------- */
function lessonsView() {
  const next = nextLesson(), nl = C.lessons.length;
  app.innerHTML = `${topBar()}<h1 class="page-title">Leçons</h1>${chSwitch('lecons')}<p class="page-sub"><b>Chapitre ${C.n} · ${esc(C.title)}</b><br>${nl} leçons courtes, chacune suivie d’un défi.</p>
  <a class="tile wide t-recap" href="${href('retenir')}"><span class="ico">${ic('bookmark')}</span><span class="grow"><b>L’essentiel du chapitre</b><small>Pour réviser vite</small></span><span class="arrow">${ic('chev')}</span></a>
  <div class="path">${C.lessons.map(l => {
    const done = S.lessons[key(l.n)], best = S.defis[key(l.n)], tot = C.defis[l.n - 1].length;
    return `<div class="node ${done ? 'done' : ''} ${next && next.n === l.n ? 'next' : ''}">
      <a class="dot" href="${href('lecon/' + l.n)}" aria-label="Leçon ${l.n}">${done ? ic('check') : l.n}</a>
      <a class="txt" href="${href('lecon/' + l.n)}"><b>${esc(l.title)}</b><small>${ic('clock')} ${l.min} min${done ? ' · faite' : ''}</small></a>
      <a class="defi ${best === tot ? 'won' : ''}" href="${href('defi/' + l.n)}">${ic('star')}${best !== undefined ? best + '/' + tot : 'Défi'}</a></div>`;
  }).join('')}</div>
  <a class="path-end" href="${href('quiz/chapitre')}"><span class="ico">${ic('trophy')}</span><span class="grow" style="flex:1"><b>Quiz du chapitre</b><br><small style="opacity:.8">${Math.min(15, allQ().length)} questions mélangées</small></span>${ic('chev')}</a>`;
}

/* ---------- Lecteur de leçon : une idée par écran ---------- */
function lessonPlayer(nStr) {
  const L = C.lessons[+nStr - 1];
  if (!L) { location.hash = href('lecons'); return; }
  const STEPS = ['intro', ...L.blocks, 'fin'];
  let idx = 0, back = false, answered = false;
  const kind = s => typeof s === 'string' ? s : s.type;
  const go = d => {
    if (d > 0 && kind(STEPS[idx]) === 'quiz' && !answered) return false;
    const n = idx + d; if (n < 0 || n >= STEPS.length) return false;
    back = d < 0; idx = n; draw(); window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  onSwipe(() => go(1), () => go(-1));
  onKeys({ ArrowRight: () => go(1), ArrowLeft: () => go(-1) });
  const nl = C.lessons.length, screens = L.blocks.filter(b => b.type !== 'quiz').length;
  let firstTime = !S.lessons[key(L.n)];

  function body(b) {
    const k = kind(b);
    if (k === 'intro') return `<div class="cover">${coverImg(L.cover)}</div>
      <span class="kicker">${ic('book')} Chapitre ${C.n} · Leçon ${L.n}/${nl}</span><h1>${esc(L.title)}</h1><p class="lead">${esc(L.goal)}</p>
      <div class="meta"><span class="pill">${ic('clock')} ${L.min} min</span><span class="pill">${ic('layers')} ${screens} écrans</span><span class="pill">${ic('zap')} 1 question</span></div>
      <p style="margin-top:18px;color:var(--ink-2)">${esc(L.intro)}</p>`;
    if (k === 'notions') return `<span class="kicker">${ic('sparkles')} ${esc(b.kicker || 'Les mots clés')}</span><h2>${esc(b.title || 'À connaître')}</h2>
      <div class="notions">${b.items.map((x, i) => `<div class="notion" style="animation-delay:${i * .07}s"><span class="ico">${ic(notionIcon(x.t))}</span><div><b>${esc(x.t)}</b><p>${esc(x.d)}</p>${x.ex ? `<p class="ex">${ic('chev')}${esc(x.ex)}</p>` : ''}</div></div>`).join('')}</div>`;
    if (k === 'situation') return `<span class="kicker">${ic('users')} En situation</span><h2>${esc(b.title)}</h2>
      <div class="scenes">${b.scenes.map((s, i) => `<article class="scene"><img src="img/${s.img}" alt="${esc(s.alt)}" loading="lazy"><div><span class="num">${i + 1}</span><b>${esc(s.t)}</b><p>${rich(s.d)}</p></div></article>`).join('')}</div>
      <p class="swipe-hint">${ic('hand')} Fais glisser les images</p>
      <div class="learn-box">${ic('bulb')}<span>${esc(b.learn)}</span></div>`;
    if (k === 'flux') return `<span class="kicker">${ic('swap')} Les flux</span><h2>Qui donne quoi à qui ?</h2>
      ${b.text ? `<p class="lead" style="margin-bottom:12px">${esc(b.text)}</p>` : ''}
      <div class="legend"><span class="r">${ic('box')} Flux réel : bien, service, travail</span><span class="m">${ic('euro')} Flux monétaire : argent</span></div>
      <div data-flows>${flowsHTML(b.flows)}</div>
      <button class="replay" type="button" data-replay>${ic('replay')} Rejouer les flux</button>`;
    if (k === 'formula') return `<span class="kicker">${ic('pen')} À savoir écrire</span><h2>${esc(b.title)}</h2>
      <div class="formula">${b.lines.map((l, i) => `<p style="animation-delay:${i * .12}s">${fmt(l)}</p>`).join('')}</div>`;
    if (k === 'bars') {
      const max = Math.max(...b.items.map(x => x.v));
      return `<span class="kicker">${ic('star')} Exemple</span><h2>${esc(b.title)}</h2><p class="lead" style="margin-bottom:14px">${esc(b.text)}</p>
      <div class="bars">${b.items.map((x, i) => `<div class="bar-row"><span>${esc(x.l)}</span><div class="bar-track"><i style="--w:${x.v / max * 100}%;animation-delay:${i * .25}s"></i></div><b>+${x.v}</b></div>`).join('')}</div>
      <p class="card-count" style="margin-top:6px">en ${esc(b.unit)} de satisfaction</p><div class="learn-box">${ic('bulb')}<span>${esc(b.learn)}</span></div>`;
    }
    if (k === 'budget') return `<span class="kicker">${ic('euro')} Exemple</span><h2>${esc(b.title)}</h2>
      <div class="budget"><div class="budget-row"><span>Ce qu’on a</span><div class="budget-track"><i class="have" style="--w:${b.budget / b.cost * 100}%">${b.budget} €</i></div></div>
      <div class="budget-row"><span>Ce qu’on voudrait</span><div class="budget-track"><i class="want" style="--w:100%">${b.cost} €</i></div></div>
      <div class="budget-gap">${ic('alert')} Il manque ${b.cost - b.budget} € : il faut choisir.</div></div>
      <p class="lead" style="margin-top:14px">${esc(b.text)}</p><div class="learn-box">${ic('bulb')}<span>${esc(b.learn)}</span></div>`;
    if (k === 'compare') return `<span class="kicker">${ic('scale')} À comparer</span><h2>${esc(b.title)}</h2>
      <div class="compare">${b.rows.map((r, i) => `<div class="cmp ${r.tone}" style="animation-delay:${i * .1}s"><span class="ico">${ic(r.icon)}</span><div><b>${fmt(r.k)}</b><p>${esc(r.v)}</p></div></div>`).join('')}</div>
      ${b.note ? `<div class="learn-box">${ic('bulb')}<span>${esc(b.note)}</span></div>` : ''}`;
    if (k === 'retenir') {
      const e = b.expert;
      return `<span class="kicker">${ic('bookmark')} À retenir</span><h2>L’idée à garder</h2>
      <div class="big-idea">${ic('bulb')}<div>${esc(b.text)}</div></div>
      ${b.vigilance ? `<div class="warn">${ic('alert')}<span><b>Piège à éviter.</b> ${esc(b.vigilance)}</span></div>` : ''}
      ${e ? `<details class="more"><summary>${ic('cap')} Pour aller plus loin <span class="chev">${ic('chevd')}</span></summary>
        <div class="more-body"><div class="def"><b>${esc(e.word)}</b> : ${esc(e.def)}</div><p><b>Exemple.</b> ${esc(e.ex)}</p>
        <div class="chips">${e.vocab.map(v => `<span class="chip">${esc(v)}</span>`).join('')}</div>
        ${e.paras.map(p => `<p>${rich(p)}</p>`).join('')}</div></details>` : ''}`;
    }
    if (k === 'quiz') return `<span class="kicker">${ic('zap')} Vérifie</span><div data-q></div>`;
    const nextL = C.lessons[L.n];
    return `<div class="result">${medalSVG(3)}<h1>Leçon terminée !</h1><p class="lead">${esc(L.title)}</p><span class="xp-gain">${ic('star')} +${firstTime ? 30 : 5} XP</span>
      <p style="color:var(--ink-2)">${nextL ? `Prochaine leçon : <b>${esc(nextL.title)}</b>` : (lessonsDone() === nl ? `Tu as fini les ${nl} leçons du chapitre ${C.n}.` : `C’était la dernière leçon du chapitre ${C.n}.`)}</p></div>`;
  }
  function draw() {
    const step = STEPS[idx], k = kind(step);
    if (k === 'fin' && !app.dataset.finished) {
      firstTime = !S.lessons[key(L.n)];
      S.lessons[key(L.n)] = { done: true, t: Date.now() }; save(); addXP(firstTime ? 30 : 5);
      app.dataset.finished = '1';
    }
    const segs = STEPS.map((_, i) => `<i class="${i <= idx ? 'on' : ''} ${i === idx && !back ? 'cur' : ''}"></i>`).join('');
    const nextL = C.lessons[L.n];
    let dock;
    if (k === 'fin') dock = `<a class="btn ghost" href="${href('defi/' + L.n)}">${ic('star')} Défi</a><a class="btn brand full" href="${nextL ? href('lecon/' + nextL.n) : href('quiz/chapitre')}">${nextL ? 'Leçon suivante' : 'Quiz du chapitre'} ${ic('right')}</a>`;
    else dock = `${idx > 0 ? `<button class="btn ghost" type="button" data-prev aria-label="Écran précédent">${ic('left')}</button>` : ''}
      <button class="btn full ${k === 'intro' ? 'brand' : ''}" type="button" data-next ${k === 'quiz' && !answered ? 'disabled' : ''}>${k === 'intro' ? 'C’est parti' : 'Suivant'} ${ic('right')}</button>`;
    app.innerHTML = `<div class="player-top"><button class="x-btn" type="button" data-close aria-label="Fermer">${ic('x')}</button><div class="segs">${segs}</div></div>
      <section class="step ${back ? 'back' : ''}">${body(step)}</section><div class="dock"><div class="dock-in">${dock}</div></div>`;
    $('[data-close]').onclick = close;
    $('[data-next]')?.addEventListener('click', () => go(1));
    $('[data-prev]')?.addEventListener('click', () => go(-1));
    if (k === 'flux') $('[data-replay]').onclick = () => { $('[data-flows]').innerHTML = flowsHTML(step.flows); };
    if (k === 'quiz') {
      const q = { id: `L${C.n}-${L.n}`, q: step.q, o: step.o, a: step.a, why: step.why };
      renderQuestion($('[data-q]'), q, ok => { answered = true; if (ok) addXP(10); const b = $('[data-next]'); b.disabled = false; b.innerHTML = `Continuer ${ic('right')}`; b.classList.add(ok ? 'green' : 'red'); });
    }
    if (k === 'fin') setTimeout(() => burst(innerWidth / 2, 160, 36), 250);
  }
  delete app.dataset.finished;
  onCleanup(() => delete app.dataset.finished);
  draw();
}
/* Met en valeur les sigles des formules (CA, Rm, Cm) */
const fmt = s => esc(s).replace(/\b(CA|Rm|Cm)\b/g, '<b class="sig">$1</b>').replace(/ (&gt;|&lt;|=|×|−) /g, ' <span class="op">$1</span> ');

/* Diagramme d'échange : deux agents, des jetons qui voyagent */
function flowsHTML(flows) {
  let k = 0;
  const who = a => `<div class="agent">${a.img ? `<img src="img/${a.img}" alt="">` : `<span class="agent-ico">${ic(a.icon)}</span>`}<b>${esc(a.n)}</b><small>${esc(a.r)}</small></div>`;
  return flows.map(f => `<div class="flow"><div class="flow-agents">${who(f.left)}${who(f.right)}</div>
    ${f.links.map(l => {
      const delay = (k++) * 0.7;
      const from = l.dir === 'd' ? f.left.n : f.right.n, to = l.dir === 'd' ? f.right.n : f.left.n;
      return `<div class="lane ${l.k} ${l.dir}"><div class="lane-track"><span class="token" style="animation-delay:${delay}s">${ic(l.k === 'm' ? 'euro' : (/travail/i.test(l.what) ? 'briefcase' : /répar|révision|service/i.test(l.what) ? 'wrench' : 'box'))}</span></div>
      <div class="lane-label">${esc(l.what)} <small>· ${l.k === 'm' ? 'monétaire' : 'réel'}</small></div><span class="sr">${esc(from)} vers ${esc(to)}</span></div>`;
    }).join('')}</div>`).join('');
}

/* ---------- Une question (QCM, vrai/faux, association) ---------- */
function renderQuestion(host, q, onDone) {
  const L = q.lesson ? C.lessons[q.lesson - 1] : null;
  const fb = (ok, extra = '') => `<div class="feedback ${ok ? 'ok' : 'ko'}"><h3>${ic(ok ? 'check' : 'x')} ${ok ? pick(['Bien joué !', 'Exact !', 'Parfait !', 'Bravo !']) : 'Pas tout à fait'}</h3>
    ${extra}<p>${esc(q.why)}</p>${!ok && L ? `<a href="${href('lecon/' + L.n)}">${ic('book')} Revoir la leçon ${L.n}</a>` : ''}</div>`;
  const finish = (ok, el, extra) => {
    S.answers[q.id] = { ok, t: Date.now() }; save();
    host.insertAdjacentHTML('beforeend', fb(ok, extra)); if (ok && el) burstAt(el);
    onDone(ok);
    setTimeout(() => host.lastElementChild?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  };
  if (q.pairs) {
    const rights = shuffle(q.pairs.map(p => p[1])); const chosen = {};
    host.innerHTML = `<p class="q-text">${esc(q.q)}</p><div class="pairs">${q.pairs.map((p, i) => `<div class="pair"><b>${esc(p[0])}</b><div class="opts">${rights.map(r => `<button class="opt" type="button" data-i="${i}" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div></div>`).join('')}</div>`;
    $$('.opt', host).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; chosen[i] = b.dataset.r;
      $$(`.opt[data-i="${i}"]`, host).forEach(x => x.classList.toggle('sel', x === b));
      if (Object.keys(chosen).length === q.pairs.length) {
        const ok = q.pairs.every((p, j) => chosen[j] === p[1]);
        $$('.pair', host).forEach((pair, j) => { $$('.opt', pair).forEach(x => { if (x.dataset.r === q.pairs[j][1]) x.classList.add('good'); else if (x.classList.contains('sel')) x.classList.add('bad'); }); $('.opts', pair).classList.add('locked'); });
        finish(ok, b);
      }
    });
    return;
  }
  if (q.vf) {
    host.innerHTML = `<p class="q-text">${esc(q.q)}</p>
      <div class="opts vf"><button class="opt v" type="button" data-v="1">${ic('check')}Vrai</button><button class="opt f" type="button" data-v="0">${ic('x')}Faux</button></div>`;
    $$('.opt', host).forEach(b => b.onclick = () => {
      const val = b.dataset.v === '1', ok = val === q.a;
      $$('.opt', host).forEach(x => { if ((x.dataset.v === '1') === q.a) x.classList.add('good'); });
      if (!ok) b.classList.add('bad'); $('.opts', host).classList.add('locked');
      finish(ok, b, `<p><b>C’est ${q.a ? 'vrai' : 'faux'}.</b></p>`);
    });
    return;
  }
  const order = shuffle(q.o.map((_, i) => i));
  host.innerHTML = `${q.level ? `<span class="level-tag">${ic('target')} ${esc(q.level)}</span>` : ''}<p class="q-text" ${q.level ? 'style="margin-top:10px"' : ''}>${esc(q.q)}</p>
    <div class="opts">${order.map((oi, i) => `<button class="opt" type="button" data-oi="${oi}"><span class="k">${'ABCD'[i]}</span><span>${esc(q.o[oi])}</span></button>`).join('')}</div>`;
  $$('.opt', host).forEach(b => b.onclick = () => {
    const ok = +b.dataset.oi === q.a;
    $$('.opt', host).forEach(x => { if (+x.dataset.oi === q.a) x.classList.add('good'); });
    if (!ok) b.classList.add('bad'); $('.opts', host).classList.add('locked');
    finish(ok, b);
  });
}
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- Série de questions (quiz et défis) ---------- */
function series({ items, accent, title, onEnd, endExtra }) {
  let idx = 0, score = 0, streak = 0, xp = 0, answered = false; const missed = [];
  const next = () => { if (!answered) return false; idx++; answered = false; idx < items.length ? draw() : end(); window.scrollTo({ top: 0 }); };
  onKeys({ Enter: next, ArrowRight: next });
  function draw() {
    app.innerHTML = `<div class="player-top" style="--accent:${accent}"><button class="x-btn" type="button" data-close aria-label="Fermer">${ic('x')}</button>
      <div class="bar"><i style="width:${idx / items.length * 100}%"></i></div><span class="streak ${streak >= 3 ? 'hot' : ''}" title="Bonnes réponses d’affilée">${ic('flame')}${streak}</span></div>
      <section class="step"><span class="kicker" style="--accent:${accent}">${esc(title)} · ${idx + 1}/${items.length}</span><div data-q style="margin-top:8px"></div></section>
      <div class="dock"><div class="dock-in"><button class="btn full" type="button" data-next disabled>Continuer ${ic('right')}</button></div></div>`;
    $('[data-close]').onclick = close;
    const b = $('[data-next]'); b.onclick = next;
    renderQuestion($('[data-q]'), items[idx], ok => {
      answered = true; b.disabled = false; b.classList.add(ok ? 'green' : 'red');
      if (ok) { score++; streak++; xp += 10; addXP(10); if (streak === 3 || streak === 5 || streak === 10) toast(`${ic('flame')} ${streak} d’affilée !`); }
      else { streak = 0; missed.push(items[idx]); }
      const s = $('.streak'); s.innerHTML = ic('flame') + streak; s.classList.toggle('hot', streak >= 3);
      $('.bar i').style.width = ((idx + 1) / items.length * 100) + '%';
    });
  }
  function end() {
    const r = score / items.length, rank = r === 1 ? 3 : r >= .75 ? 2 : r >= .5 ? 1 : 0;
    const extra = onEnd ? onEnd(score, missed) : '';
    app.innerHTML = `<div class="player-top"><button class="x-btn" type="button" data-close aria-label="Fermer">${ic('x')}</button><div class="bar" style="--accent:${accent}"><i style="width:100%"></i></div></div>
      <section class="result step" style="--accent:${accent}">${rank ? medalSVG(rank) : ''}
      <h1>${['Continue, ça vient !', 'Pas mal !', 'Très bien !', 'Sans faute !'][rank]}</h1>
      ${ring(score, items.length, 'bonnes réponses')}<span class="xp-gain">${ic('star')} +${xp} XP</span>
      ${missed.length ? `<div class="miss-list"><div class="section-h" style="margin-top:6px">À revoir</div>${missed.map(q => missRow(q)).join('')}</div>` : ''}
      ${extra || ''}</section>
      <div class="dock"><div class="dock-in">${endExtra ? endExtra(missed) : `<button class="btn ghost" type="button" data-close2>${ic('home')}</button><button class="btn full" style="background:${accent};box-shadow:0 5px 0 rgba(0,0,0,.25)" type="button" data-again>${ic('replay')} Rejouer</button>`}</div></div>`;
    $('[data-close]').onclick = close; $('[data-close2]')?.addEventListener('click', close);
    $('[data-again]')?.addEventListener('click', () => route());
    if (rank >= 2) setTimeout(() => burst(innerWidth / 2, 200, 50), 400);
  }
  draw();
}
const missRow = q => `<div class="miss"><span class="ico">${ic('x')}</span><p>${esc(q.q.length > 110 ? q.q.slice(0, 107) + '…' : q.q)}</p>${q.lesson ? `<a href="${href('lecon/' + q.lesson)}">Leçon ${q.lesson}</a>` : ''}</div>`;

function quizPlayer(mode) {
  let items, title = 'Quiz', accent = 'var(--quiz)';
  const Q = allQ();
  if (mode === 'rapide') { items = shuffle(Q).slice(0, 10); title = 'Quiz rapide'; }
  else if (mode === 'qcm') { items = shuffle(C.qcm); title = 'QCM'; }
  else if (mode === 'vf') { items = shuffle(C.vf); title = 'Vrai ou faux'; accent = 'var(--learn)'; }
  else if (mode === 'chapitre') { items = shuffle(Q).slice(0, 15); title = 'Quiz du chapitre'; accent = 'var(--brand)'; }
  else { items = shuffle(misses()); title = 'Mes erreurs'; accent = 'var(--ko)'; }
  if (!items.length) {
    setChrome('entrainement', false);
    app.innerHTML = `${backBar()}<div class="empty">${ic('check')} Aucune erreur à refaire. Lance un quiz pour t’entraîner.</div><p style="margin-top:14px"><a class="btn brand" href="${href('quiz/rapide')}">${ic('zap')} Quiz rapide</a></p>`;
    return;
  }
  series({ items, accent, title: `Ch. ${C.n} · ${title}`, onEnd: score => { if (mode === 'rapide' && score > (S.quizBest[C.n] || 0)) { S.quizBest[C.n] = score; save(); return `<p class="xp-gain" style="background:var(--quiz-bg);color:#08704a">${ic('trophy')} Nouveau record : ${score}/10</p>`; } return ''; } });
}

function defiPlayer(nStr) {
  const n = +nStr, items = C.defis[n - 1];
  if (!items) { location.hash = href('lecons'); return; }
  const nl = C.lessons.length;
  series({ items, accent: 'var(--cards)', title: `Défi · Leçon ${n}`,
    onEnd: score => { const k = key(n), prev = S.defis[k]; if (prev === undefined || score > prev) { S.defis[k] = score; save(); } if (score === items.length && prev !== items.length) addXP(20); return ''; },
    endExtra: () => `<a class="btn ghost" href="${href('lecon/' + n)}">${ic('book')}</a><a class="btn full" style="background:var(--cards);box-shadow:0 5px 0 #b36f00" href="${n < nl ? href('lecon/' + (n + 1)) : href('quiz/chapitre')}">${n < nl ? 'Leçon suivante' : 'Quiz du chapitre'} ${ic('right')}</a>` });
}

/* ---------- Cartes mémo qui se retournent ---------- */
function cardsPlayer(mode) {
  const deck = shuffle(mode === 'revoir' ? C.cards.filter(c => S.cards[c.id] === 'again') : C.cards);
  if (!deck.length) { location.hash = href('cartes'); return; }
  let idx = 0, flipped = false, known = 0; const again = [];
  const flip = () => { flipped = !flipped; $('.flip').classList.toggle('on', flipped); dock(); };
  const rate = k => {
    if (!flipped) return false;
    const c = deck[idx]; S.cards[c.id] = k; save();
    if (k === 'know') { known++; addXP(2); } else again.push(c);
    const el = $('.flip'); el.style.transition = 'transform .35s,opacity .35s'; el.style.transform = `translateX(${k === 'know' ? 120 : -120}%) rotateY(180deg) rotate(${k === 'know' ? 12 : -12}deg)`; el.style.opacity = 0;
    setTimeout(() => { idx++; flipped = false; idx < deck.length ? draw() : end(); }, reduceMotion() ? 0 : 320);
  };
  onKeys({ ' ': () => flip(), ArrowRight: () => rate('know'), ArrowLeft: () => rate('again') });
  onSwipe(() => rate('know'), () => rate('again'));
  function dock() {
    $('.dock-in').innerHTML = flipped
      ? `<button class="btn red full" type="button" data-k="again">${ic('replay')} À revoir</button><button class="btn green full" type="button" data-k="know">${ic('check')} Je sais</button>`
      : `<button class="btn full" style="background:var(--cards);box-shadow:0 5px 0 #b36f00" type="button" data-flip>${ic('replay')} Retourner la carte</button>`;
    $$('[data-k]').forEach(b => b.onclick = () => rate(b.dataset.k)); $('[data-flip]')?.addEventListener('click', flip);
  }
  function draw() {
    const c = deck[idx], term = c.kind === 'term';
    app.innerHTML = `<div class="player-top" style="--accent:var(--cards)"><button class="x-btn" type="button" data-close aria-label="Fermer">${ic('x')}</button><div class="bar"><i style="width:${idx / deck.length * 100}%"></i></div><span class="card-count">${idx + 1}/${deck.length}</span></div>
      <section class="step"><span class="kicker" style="--accent:var(--cards)">${ic('layers')} Cartes mémo · Ch. ${C.n}</span>
      <div class="flip-zone"><div class="flip" role="button" tabindex="0" aria-label="Retourner la carte">
        <div class="face front">${term ? '<p class="small-k">Donne la définition</p>' : ''}<p class="q ${term ? 'term' : ''}">${esc(c.q)}</p><span class="hint">${ic('replay')} Touche pour retourner</span></div>
        <div class="face back">${term ? `<p class="small-k" style="color:var(--muted)">${esc(c.q)}</p>` : ''}<p class="ans">${esc(c.a)}</p>${c.more ? `<p class="ans-more">${esc(c.more)}</p>` : ''}${c.ex ? `<p class="ex"><b>Exemple.</b> ${esc(c.ex)}</p>` : ''}</div>
      </div></div><p class="card-count">Réponds dans ta tête, puis retourne.</p></section>
      <div class="dock"><div class="dock-in"></div></div>`;
    $('[data-close]').onclick = close; $('.flip').onclick = flip; dock();
  }
  function end() {
    app.innerHTML = `<div class="player-top"><button class="x-btn" type="button" data-close aria-label="Fermer">${ic('x')}</button><div class="bar" style="--accent:var(--cards)"><i style="width:100%"></i></div></div>
      <section class="result step" style="--accent:var(--cards)"><h1>${again.length ? 'Paquet terminé' : 'Tout est su !'}</h1>${ring(known, deck.length, 'cartes sues')}
      <p style="color:var(--ink-2)">${again.length ? `${again.length} carte${again.length > 1 ? 's' : ''} à revoir. Reviens-y demain pour bien les ancrer.` : 'Bravo, tu connais toutes les notions de ce paquet.'}</p></section>
      <div class="dock"><div class="dock-in"><button class="btn ghost" type="button" data-close2>${ic('home')}</button>${again.length ? `<a class="btn full" style="background:var(--cards);box-shadow:0 5px 0 #b36f00" href="${href('cartes/revoir')}" data-again>${ic('replay')} Revoir les ${again.length}</a>` : `<a class="btn full brand" href="${href('quiz/rapide')}">${ic('zap')} Quiz rapide</a>`}</div></div>`;
    $('[data-close]').onclick = close; $('[data-close2]').onclick = close;
    if (mode === 'revoir') $('[data-again]')?.addEventListener('click', e => { e.preventDefault(); route(); });
    if (!again.length) setTimeout(() => burst(innerWidth / 2, 200, 50), 300);
  }
  draw();
}

/* ---------- S'entraîner ---------- */
function trainView() {
  const errs = misses().length, again = C.cards.filter(c => S.cards[c.id] === 'again').length;
  app.innerHTML = `${topBar()}<h1 class="page-title">S’entraîner</h1>${chSwitch('entrainement')}<p class="page-sub">Chaque réponse est corrigée tout de suite.</p>
  <div class="bento">
    <a class="tile wide t-quiz" href="${href('quiz/rapide')}"><span class="ico">${ic('zap')}</span><span class="grow"><b>Quiz rapide</b><small>10 questions au hasard · 3 min</small></span><span class="arrow">${ic('chev')}</span></a>
    <a class="tile t-learn" href="${href('quiz/qcm')}"><span class="ico">${ic('target')}</span><span><b>QCM</b><small>${C.qcm.length} questions</small></span></a>
    <a class="tile t-learn" href="${href('quiz/vf')}" style="--learn:#e0458f;--learn-bg:#fde8f2"><span class="ico">${ic('swap')}</span><span><b>Vrai ou faux</b><small>${C.vf.length} affirmations</small></span></a>
    <a class="tile t-cards" href="${href('cartes')}"><span class="ico">${ic('layers')}</span><span><b>Cartes mémo</b><small>${C.cards.length} cartes${again ? ` · ${again} à revoir` : ''}</small></span></a>
    ${C.city ? `<a class="tile t-city" href="#/3/ville"><span class="ico">${ic('map')}</span><span><b>La ville</b><small>Flux et scénarios</small></span></a>` : casTile(false)}
    ${C.city ? casTile(true) : ''}
    ${errs ? `<a class="tile wide t-ko" href="${href('quiz/erreurs')}"><span class="ico">${ic('replay')}</span><span class="grow"><b>Mes erreurs</b><small>${errs} question${errs > 1 ? 's' : ''} ratée${errs > 1 ? 's' : ''}</small></span><span class="arrow">${ic('chev')}</span></a>` : ''}
  </div>
  <div class="section-h">Défis des leçons</div>
  <div class="trail">${C.lessons.map(l => `<a class="stop" href="${href('defi/' + l.n)}">${coverImg(l.cover, '', true)}<div><span class="n" style="color:#9a6200">${ic('star')} ${S.defis[key(l.n)] !== undefined ? S.defis[key(l.n)] + '/' + C.defis[l.n - 1].length : C.defis[l.n - 1].length + ' questions'}</span><b>${esc(l.title)}</b></div></a>`).join('')}</div>`;
}

/* ---------- Cas type BAC : documents, questions, correction à révéler ---------- */
function casView() {
  const K = C.cas, done = K.questions.filter((_, i) => S.cas[`${C.n}-${i}`] !== undefined).length, ok = K.questions.filter((_, i) => S.cas[`${C.n}-${i}`] === 1).length;
  const table = t => `<div class="tablewrap"><table><tr>${t.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr>${t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table></div>`;
  app.innerHTML = `${backBar()}<h1 class="page-title">Cas type BAC</h1>${chSwitch('cas')}
  <p class="page-sub">${esc(K.title)} · ${done}/${K.questions.length} questions faites${done ? ` · ${ok} réussie${ok > 1 ? 's' : ''}` : ''}</p>
  ${K.context ? `<p class="lead" style="margin-bottom:14px">${esc(K.context)}</p>` : ''}
  ${K.method.length ? `<details class="more" style="margin:0 0 14px"><summary>${ic('bulb')} La méthode <span class="chev">${ic('chevd')}</span></summary><div class="more-body">${K.method.map((m, i) => `<p><b>${i + 1}.</b> ${esc(m)}</p>`).join('')}</div></details>` : ''}
  <div class="docs">${K.docs.map(d => `<article class="doc"><h3>${ic('file')} ${esc(d.title)}</h3>${d.paras.map(p => `<p>${esc(p)}</p>`).join('')}${d.table ? table(d.table) : ''}</article>`).join('')}</div>
  <div class="section-h">Les questions</div>
  <p class="card-count" style="text-align:left;margin:-6px 0 12px">Réponds sur ta feuille, puis compare avec la correction.</p>
  ${K.questions.map((q, i) => { const st = S.cas[`${C.n}-${i}`]; return `<article class="casq ${st === 1 ? 'ok' : st === 0 ? 'ko' : ''}" data-i="${i}">
    <div class="casq-h"><span class="n">${i + 1}</span>${q.pts ? `<span class="pts">${q.pts} pts</span>` : ''}${st !== undefined ? `<span class="st">${ic(st ? 'check' : 'replay')}</span>` : ''}</div>
    <p class="casq-q">${esc(q.q)}</p>
    <button class="btn ghost small" type="button" data-show>${ic('eye')} Voir la correction</button>
    <div class="casq-a" hidden><p><b>${esc(q.answer)}</b></p>${q.more ? `<p>${esc(q.more)}</p>` : ''}
      <div class="casq-eval"><span>Ta réponse était…</span><button type="button" class="btn small green" data-ev="1">${ic('check')} Juste</button><button type="button" class="btn small red" data-ev="0">${ic('replay')} À revoir</button></div></div></article>`; }).join('')}`;
  $$('.casq').forEach(el => {
    const i = +el.dataset.i;
    $('[data-show]', el).onclick = e => { e.currentTarget.hidden = true; $('.casq-a', el).hidden = false; };
    $$('[data-ev]', el).forEach(b => b.onclick = () => {
      const v = +b.dataset.ev, k = `${C.n}-${i}`, first = S.cas[k] === undefined;
      S.cas[k] = v; save(); if (v && first) { addXP(10); burstAt(b); }
      el.classList.toggle('ok', v === 1); el.classList.toggle('ko', v === 0);
      $('.casq-eval', el).innerHTML = `<span>${v ? `${ic('check')} Noté, bien joué.` : `${ic('replay')} Noté : à retravailler.`}</span>`;
    });
  });
}
/* ---------- La ville : circuit interactif + scénarios ---------- */
const AG = { h: { x: 180, y: 46, i: 'users' }, e: { x: 58, y: 158, i: 'factory' }, a: { x: 302, y: 158, i: 'landmark' }, b: { x: 92, y: 304, i: 'vault' }, r: { x: 268, y: 304, i: 'globe' } };
const shortName = k => ({ a: 'Administrations', r: 'Reste du monde' }[k] || D.agents[k].name);
function citySVG({ sel = [], flows = [], dim = false }) {
  const keys = Object.keys(AG), pairs = [];
  for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) pairs.push([keys[i], keys[j]]);
  const active = new Set(flows.flatMap(f => [f.from, f.to]));
  const lines = pairs.map(([p, q]) => { const on = flows.some(f => (f.from === p && f.to === q) || (f.from === q && f.to === p)); return `<line class="link ${on ? 'on' : ''}" x1="${AG[p].x}" y1="${AG[p].y}" x2="${AG[q].x}" y2="${AG[q].y}"/>`; }).join('');
  const dots = reduceMotion() ? '' : flows.map((f, i) => {
    const A = AG[f.from], B = AG[f.to], dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy), nx = -dy / len * 9, ny = dx / len * 9;
    const sx = A.x + dx / len * 38 + nx, sy = A.y + dy / len * 38 + ny, ex = B.x - dx / len * 40 + nx, ey = B.y - dy / len * 40 + ny;
    return `<g><path d="M${sx} ${sy}L${ex} ${ey}" style="stroke:${f.type === 'm' ? 'var(--money)' : 'var(--real)'}" stroke-width="2.5" stroke-linecap="round" opacity=".55" marker-end="url(#ar-${f.type})"/>
      <circle r="8" class="dot-${f.type}"><animateMotion dur="1.8s" begin="${i * .45}s" repeatCount="indefinite" path="M${sx} ${sy}L${ex} ${ey}"/></circle></g>`;
  }).join('');
  const nodes = keys.map(k => {
    const a = AG[k], on = sel.includes(k), dm = dim && !active.has(k) && !on;
    return `<g class="ag ${on ? 'on' : ''} ${dm ? 'dim' : ''}" data-ag="${k}" role="button" tabindex="0" aria-label="${esc(D.agents[k].name)}">
      <circle class="b" cx="${a.x}" cy="${a.y}" r="33"/><g transform="translate(${a.x - 15} ${a.y - 15}) scale(1.25)" fill="none" style="stroke:var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[a.i]}</g>
      <text x="${a.x}" y="${a.y + 52}">${esc(shortName(k))}</text></g>`;
  }).join('');
  return `<svg class="city-svg" viewBox="0 0 360 366" role="group" aria-label="Circuit économique : cinq agents">
    <defs>${['r', 'm'].map(t => `<marker id="ar-${t}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:${t === 'm' ? 'var(--money)' : 'var(--real)'}"/></marker>`).join('')}</defs>
    ${lines}${dots}${nodes}</svg>`;
}
const flowRow = (f, i = 0) => `<div class="flow-row ${f.type}" style="animation-delay:${i * .06}s"><span class="ico">${ic(f.type === 'm' ? 'euro' : 'box')}</span><div><b>${esc(f.label)}</b><small>${esc(shortName(f.from))} → ${esc(shortName(f.to))} · flux ${f.type === 'm' ? 'monétaire' : 'réel'}</small>${f.why ? `<p style="font-size:14px;color:var(--ink-2);margin-top:4px">${esc(f.why)}</p>` : ''}</div></div>`;

function cityView() {
  let tab = 'explore', sel = [], sc = 0, st = 0;
  const allFlows = Object.values(D.ops).flatMap(o => o.flows);
  function draw() {
    let inner;
    if (tab === 'explore') {
      let flows = [], info;
      if (sel.length === 1) { flows = allFlows.filter(f => f.from === sel[0] || f.to === sel[0]); const ag = D.agents[sel[0]]; info = `<div class="scen-card"><h3>${esc(ag.name)}</h3><p>${esc(ag.text)}</p><div class="chips">${ag.roles.map(r => `<span class="chip">${esc(r)}</span>`).join('')}</div><p style="font-weight:700">Touche un 2<sup>e</sup> agent pour voir ce qui circule entre eux.</p></div>`; }
      else if (sel.length === 2) { flows = allFlows.filter(f => sel.includes(f.from) && sel.includes(f.to)); }
      const missionOK = sel.length === 2 && sel.includes('h') && sel.includes('a');
      if (missionOK && !S.missions.ha) { S.missions.ha = 1; save(); addXP(15); setTimeout(() => toast(`${ic('check')} Mission réussie · +15 XP`), 200); }
      inner = `<div class="hint-box">${ic('target')}<span>${S.missions.ha ? 'Mission réussie. Explore les autres agents.' : 'Mission : trouve un échange entre les <u>ménages</u> et les <u>administrations</u>.'}</span></div>
        <div class="legend" style="margin-top:12px"><span class="r">${ic('box')} Flux réel</span><span class="m">${ic('euro')} Flux monétaire</span></div>
        ${citySVG({ sel, flows: sel.length === 2 ? flows : [], dim: sel.length === 2 })}
        ${info || ''}${sel.length === 2 ? (flows.length ? `<div class="flows-list">${flows.map(flowRow).join('')}</div>` : `<div class="empty">${ic('search')} Pas d’exemple entre ces deux agents dans ce chapitre. Essaie une autre paire.</div>`) : ''}
        ${!sel.length ? `<p class="swipe-hint" style="margin-top:8px">${ic('hand')} Touche un agent</p>` : `<p style="text-align:center;margin-top:12px"><button class="replay" type="button" data-reset>${ic('replay')} Effacer</button></p>`}`;
    } else {
      const s = D.stories[sc], p = s.steps[st];
      inner = `<div class="scen-chips">${D.stories.map((x, i) => `<button type="button" class="${i === sc ? 'on' : ''}" data-sc="${i}">${esc(x.title)}</button>`).join('')}</div>
        <p style="color:var(--ink-2);font-weight:600">${esc(s.summary)}</p>
        <div class="stepper">${s.steps.map((_, i) => `<button type="button" class="${i <= st ? 'on' : ''}" data-st="${i}" aria-label="Étape ${i + 1}"></button>`).join('')}</div>
        <div class="scen-card step"><span class="kicker" style="--accent:var(--city)">Étape ${st + 1}/${s.steps.length}</span>${p.cond ? '<span class="hyp">Hypothèse</span>' : ''}<h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>
        <div class="story-map">${citySVG({ sel: p.hl, flows: p.flows, dim: true })}</div>
        ${p.flows.length ? `<div class="flows-list">${p.flows.map(flowRow).join('')}</div>` : `<div class="empty" style="margin-top:12px">${ic('clock')} Aucun flux à cette étape : rien n’a encore circulé.</div>`}
        <div style="display:flex;gap:10px;margin-top:16px"><button class="btn ghost small" type="button" data-sp ${st ? '' : 'disabled'}>${ic('left')}</button>
        <button class="btn small full" style="background:var(--city);box-shadow:0 5px 0 #06709f" type="button" data-sn>${st < s.steps.length - 1 ? `Étape suivante ${ic('right')}` : `Scénario suivant ${ic('right')}`}</button></div>`;
    }
    app.innerHTML = `${backBar()}<h1 class="page-title">La ville</h1><p class="page-sub">Qui donne quoi à qui ? Suis les flèches.</p>
      <div class="seg-ctl" role="tablist"><button type="button" role="tab" class="${tab === 'explore' ? 'on' : ''}" data-tab2="explore">Explorer</button><button type="button" role="tab" class="${tab === 'story' ? 'on' : ''}" data-tab2="story">Scénarios</button></div>${inner}`;
    $$('[data-tab2]').forEach(b => b.onclick = () => { tab = b.dataset.tab2; draw(); });
    $$('[data-ag]').forEach(g => { const f = () => { if (tab !== 'explore') return; const k = g.dataset.ag; if (sel.includes(k)) sel = sel.filter(x => x !== k); else sel = sel.length >= 2 ? [k] : [...sel, k]; draw(); }; g.onclick = f; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }; });
    $('[data-reset]')?.addEventListener('click', () => { sel = []; draw(); });
    $$('[data-sc]').forEach(b => b.onclick = () => { sc = +b.dataset.sc; st = 0; draw(); });
    $$('[data-st]').forEach(b => b.onclick = () => { st = +b.dataset.st; draw(); });
    $('[data-sp]')?.addEventListener('click', () => { st--; draw(); });
    $('[data-sn]')?.addEventListener('click', () => {
      const s = D.stories[sc];
      if (st < s.steps.length - 1) st++;
      else { if (s.title.includes('vélo') && !S.missions.velo) { S.missions.velo = 1; save(); addXP(15); toast(`${ic('check')} Scénario terminé · +15 XP`); } sc = (sc + 1) % D.stories.length; st = 0; }
      draw();
    });
  }
  draw();
}

/* ---------- L'essentiel ---------- */
function recapView() {
  const para = p => {
    if (p.includes('→') && p.length < 170 && !p.includes(':')) return `<div class="chain">${p.replace(/\.$/, '').split('→').map((x, i) => `${i ? ic('right') : ''}<span style="animation-delay:${i * .08}s">${esc(x.trim())}</span>`).join('')}</div>`;
    const m = p.match(/^([^:]{3,40}) :\s*(.*)$/);
    return m ? `<p><b>${esc(m[1])}</b> : ${esc(m[2])}</p>` : `<p>${esc(p)}</p>`;
  };
  app.innerHTML = `${backBar()}<h1 class="page-title">L’essentiel</h1>${chSwitch('retenir')}<p class="page-sub">À relire la veille du contrôle.</p>
    ${C.syn.map((s, i) => `<article class="syn step" style="animation-delay:${i * .08}s"><h3><span class="n">${i + 1}</span>${esc(s.title)}</h3>
      ${s.points ? `<ol class="points">${s.points.map((p, j) => `<li style="animation-delay:${j * .07}s"><span>${ic('check')}</span>${esc(p)}</li>`).join('')}</ol>` : ''}
      ${(s.paras || []).map(para).join('')}${s.retenir ? `<div class="key">${ic('bulb')}<span>${esc(s.retenir)}</span></div>` : ''}</article>`).join('')}
    <div class="syn"><h3><span class="n">${ic('layers')}</span>Les définitions</h3><div class="defs">${C.cards.filter(c => c.kind === 'term').map(c => `<p><b>${esc(c.q)}</b> : ${esc(c.a)}</p>`).join('') || C.lessons.map(l => l.blocks.filter(b => b.type === 'notions').flatMap(b => b.items)).flat().slice(0, 12).map(x => `<p><b>${esc(x.t)}</b> : ${esc(x.d)}</p>`).join('')}</div></div>
    <a class="tile wide t-quiz" href="${href('quiz/rapide')}"><span class="ico">${ic('zap')}</span><span class="grow"><b>Vérifie avec un quiz rapide</b><small>10 questions</small></span><span class="arrow">${ic('chev')}</span></a>`;
}

/* ---------- Progrès (passeport) ---------- */
function progressView() {
  const lvl = levelOf(S.xp), cur = LEVELS[lvl], nxt = LEVELS[lvl + 1];
  const pctLvl = nxt ? (S.xp - cur.xp) / (nxt.xp - cur.xp) * 100 : 100;
  const M = misses(), nl = C.lessons.length;
  const colors = ['var(--learn)', 'var(--quiz)', 'var(--city)', 'var(--recap)', 'var(--cards)', 'var(--brand)'];
  app.innerHTML = `${topBar()}<h1 class="page-title">Mes progrès</h1>
  <section class="hero-prog step">${avatar()}<div style="flex:1;min-width:0"><small>Niveau ${lvl + 1}</small><h2>${cur.name}</h2>
    <div class="xpbar"><i style="width:0" data-w="${pctLvl}"></i></div><small>${nxt ? `${S.xp} / ${nxt.xp} XP · encore ${nxt.xp - S.xp} XP pour « ${nxt.name} »` : `${S.xp} XP · niveau maximum`}</small></div></section>
  <div class="section-h">L’évolution de ton avatar</div>
  <div class="evo">${LEVELS.map((l, i) => `<div class="evo-i ${i === lvl ? 'cur' : ''} ${i > lvl ? 'locked' : ''}">${avatar(S.avatar, i, false)}<b>Niv. ${i + 1}</b><small>${i > lvl ? l.xp + ' XP' : l.name}</small></div>`).join('')}</div>
  <div class="section-h">Mes chapitres</div>
  <div class="ch-prog">${D.chapters.map((c, i) => `<a href="#/${c.n}/progres" class="${c.n === C.n ? 'on' : ''}"><span class="mini-ring" style="--p:${chapterPct(c)};--c:${colors[i]}"><b>${chapterPct(c)}%</b></span><span><b>Ch. ${c.n}</b><small>${SHORT[c.n]}</small></span></a>`).join('')}</div>
  <div class="stats"><div class="stat"><b>${lessonsDone()}/${nl}</b><small>leçons</small></div><div class="stat"><b>${S.quizBest[C.n] || 0}/10</b><small>record quiz</small></div><div class="stat"><b>${cardsKnown()}/${C.cards.length}</b><small>cartes sues</small></div></div>
  <div class="section-h">Chapitre ${C.n} · par notion</div>
  <div class="gauges">${C.gauges.map((g, i) => { const p = gaugeScore(g); return `<a class="gauge" href="${href('lecon/' + (g.lesson || 1))}"><span class="ico" style="background:color-mix(in srgb,${colors[i % 6]} 14%,#fff);color:${colors[i % 6]}">${ic(notionIcon(g.t))}</span><span class="grow"><b>${esc(g.t)} <span>${p} %</span></b><span class="mini-bar" style="color:${colors[i % 6]}"><i style="width:0" data-w="${p}"></i></span></span></a>`; }).join('')}</div>
  <div class="section-h">À retravailler ${M.length ? `<a href="${href('quiz/erreurs')}">Tout refaire ${ic('chev')}</a>` : ''}</div>
  ${M.length ? M.slice(0, 8).map(missRow).join('') + (M.length > 8 ? `<p class="card-count">+ ${M.length - 8} autres</p>` : '') : `<div class="empty">${ic('check')} Aucune erreur enregistrée dans ce chapitre. Lance un quiz pour remplir tes jauges.</div>`}
  <div class="section-h">À quoi sert l’avatar ?</div>
  <div class="xp-how"><p>Chaque révision rapporte des XP. À chaque niveau, ton avatar change de cadre et tu débloques un nouvel avatar.</p>
    <ul>${[['book', 'Leçon terminée', 30], ['star', 'Défi sans faute', 20], ['check', 'Bonne réponse', 10], ['file', 'Question de cas BAC réussie', 10], ['layers', 'Carte mémo sue', 2]].map(([i, t, x]) => `<li>${ic(i)}<span>${t}</span><b>+${x} XP</b></li>`).join('')}</ul></div>
  <div class="section-h">Avatars à débloquer</div>
  <div class="rewards">${AVATARS.map(a => { const ok = lvl >= a.lvl; return `<div class="reward ${ok ? '' : 'locked'} ${S.avatar === a.k ? 'cur' : ''}"><button type="button" ${ok ? `data-av="${a.k}"` : 'disabled'} aria-label="${ok ? 'Choisir cet avatar' : 'Bloqué'}">${avatar(a.k, Math.max(lvl, a.lvl), false)}</button><span class="rw-n">${esc(a.n)}</span>${ok ? (S.avatar === a.k ? 'Actuel' : 'Choisir') : `${ic('lock')} Niv. ${a.lvl + 1} · ${LEVELS[a.lvl].xp} XP`}</div>`; }).join('')}</div>
  <div class="section-h">Recommencer</div>
  <button class="btn ghost small" type="button" data-reset>${ic('replay')} Remettre ma progression à zéro</button>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $$('[data-w]').forEach(el => el.style.width = el.dataset.w + '%')));
  $$('[data-av]').forEach(b => b.onclick = () => { S.avatar = b.dataset.av; save(); route(); });
  $('[data-reset]').onclick = () => { if (confirm('Effacer toute ta progression sur cet appareil ?')) { const av = S.avatar, c = S.cur; S = fresh(); S.avatar = av; S.cur = c; S.welcomed = true; save(); toast(`${ic('replay')} Progression remise à zéro`); route(); } };
}

/* ---------- Programme ---------- */
function programView() {
  const T = [['Les grandes questions économiques', [[1, 'L’économie, science de la rareté'], [2, 'Les décisions du consommateur et du producteur'], [3, 'Les échanges économiques']]],
    ['La création et la répartition des richesses', [[4, 'La combinaison des facteurs de production'], [5, 'La mesure de la production'], [6, 'La répartition des revenus']]],
    ['L’utilisation du revenu des ménages', [[7, 'L’utilisation du revenu des ménages']]],
    ['Le financement de l’activité économique', [[8, 'La situation financière des agents économiques'], [9, 'Les modalités de financement de l’activité économique']]],
    ['La concurrence sur les marchés', [[10, 'L’intensité de la concurrence selon les marchés'], [11, 'Les stratégies pour dépasser l’intensité concurrentielle']]]];
  app.innerHTML = `${backBar()}<h1 class="page-title">Programme</h1><p class="page-sub">5 thèmes · 11 chapitres. Les chapitres 1 à 3 sont disponibles.</p>
  ${T.map((t, i) => `<div class="theme"><h3>Thème ${i + 1} · ${esc(t[0])}</h3>${t[1].map(([n, title]) => CH(n)
    ? `<a class="ch open" href="#/${n}"><span class="num">${n}</span><p>${esc(title)}<small>Disponible · ${chapterPct(CH(n))} %</small></p>${ic('chev')}</a>`
    : `<div class="ch locked"><span class="num">${n}</span><p>${esc(title)}<small>Bientôt</small></p>${ic('lock')}</div>`).join('')}</div>`).join('')}`;
}

route();
})();
