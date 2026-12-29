/* ============================================================
   Myngian - working mobile app built from the Figma file "Myngian"
   ============================================================ */
'use strict';

const APP_NAME = 'Myngian';
const WAKE_HEY = 'Hey ' + APP_NAME;
const WAKE_OPEN = 'Open ' + APP_NAME;

/* ---------- icons ---------- */
/* I.* comes from reicon-icons.js, real Reicon artwork (https://reicon.dev, MIT).
   Empty states use the light and dark searching illustrations. Onboarding value screens use illustrated scenes. */
const ILL = {
  ink: '#241C19',
  clay: '#C4624E',
  deep: '#8E3F34',
  blush: '#F3D7CF',
  cream: '#FBF6F1',
  skin: '#E8B48A',
  sage: '#7D9A78',
  ochre: '#E0B15C',
  paper: '#F7F1EA'
};
const illStroke = `stroke="${ILL.ink}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"`;
const emptySearchArt = kind => `<span class="empty-ill empty-search ${kind}" aria-hidden="true"><img class="art-light" src="icons/empty-search.png?v=48" alt=""><img class="art-dark" src="icons/empty-search-dark.png?v=48" alt=""></span>`;
const IL = {
  seeker: emptySearchArt('empty-seeker'),
  binoculars: '',
  /* the icon set's plus is a hairline cross that disappears at button sizes,
     so the add-reminder controls use a properly weighted one */
  plus: s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5.4v13.2M5.4 12h13.2"/></svg>`
};
IL.binoculars = IL.seeker;
IL.vault = emptySearchArt('empty-vault');
IL.onboard = [
  `<span class="onboard-art" aria-hidden="true"><img class="art-light" src="icons/onboard-1-light.png" alt=""><img class="art-dark" src="icons/onboard-1-dark.png" alt=""></span>`,
  `<span class="onboard-art" aria-hidden="true"><img class="art-light" src="icons/onboard-2-light.png" alt=""><img class="art-dark" src="icons/onboard-2-dark.png" alt=""></span>`,
  `<span class="onboard-art" aria-hidden="true"><img class="art-light" src="icons/onboard-3-light.png" alt=""><img class="art-dark" src="icons/onboard-3-dark.png" alt=""></span>`,
  `<svg class="onboard-ill" width="280" height="210" viewBox="0 0 280 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="140" cy="198" rx="104" ry="8" fill="${ILL.blush}"/>
    <path d="M18 192h244" ${illStroke}/>
    <path d="M168 58h78v96h-78z" fill="${ILL.cream}" ${illStroke}/>
    <path d="M184 82h46M184 100h34M184 118h40" stroke="${ILL.clay}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M78 126h24v56H70c0-18 2-38 8-56z" fill="${ILL.deep}" ${illStroke}/>
    <path d="M106 126h26l8 56h-32z" fill="${ILL.ink}" ${illStroke}/>
    <path d="M62 180h38c5 0 8 3 8 8v2H58c0-6 2-10 4-10z" fill="${ILL.clay}" ${illStroke}/>
    <path d="M108 180h42c6 0 10 3 10 8v2h-54c0-6 1-10 2-10z" fill="${ILL.clay}" ${illStroke}/>
    <path d="M66 84c-4-8 2-16 12-16h38c12 0 22 8 22 20v42H70c-6 0-10-6-8-14z" fill="${ILL.clay}" ${illStroke}/>
    <path d="M66 92c-14 10-16 28-10 42" stroke="${ILL.skin}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="56" cy="136" r="7" fill="${ILL.skin}" ${illStroke}/>
    <path d="M138 98c16 2 28 10 34 24" stroke="${ILL.skin}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="174" cy="124" r="8" fill="${ILL.skin}" ${illStroke}/>
    <circle cx="102" cy="52" r="25" fill="${ILL.skin}" ${illStroke}/>
    <path d="M79 50c2-18 15-30 30-28 14 2 23 15 23 28-8-5-17-5-25-2-9 3-18 3-28 2z" fill="${ILL.ink}"/>
    <circle cx="92" cy="54" r="2.4" fill="${ILL.ink}"/>
    <circle cx="112" cy="54" r="2.4" fill="${ILL.ink}"/>
    <path d="M94 66c5 4 12 4 17 0" ${illStroke}/>
  </svg>`,
  `<svg class="onboard-ill" width="280" height="210" viewBox="0 0 280 210" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <ellipse cx="140" cy="198" rx="104" ry="8" fill="${ILL.blush}"/>
    <path d="M18 192h244" ${illStroke}/>
    <path d="M176 46h70v146h-70z" fill="${ILL.cream}" ${illStroke}/>
    <path d="M176 46h70v28h-70z" fill="${ILL.clay}" ${illStroke}/>
    <circle cx="232" cy="120" r="4" fill="${ILL.ink}"/>
    <path d="M70 126h24v56H62c0-18 2-38 8-56z" fill="${ILL.ink}" ${illStroke}/>
    <path d="M98 126h26l8 56H100z" fill="${ILL.deep}" ${illStroke}/>
    <path d="M54 180h38c5 0 8 3 8 8v2H50c0-6 2-10 4-10z" fill="${ILL.clay}" ${illStroke}/>
    <path d="M100 180h42c6 0 10 3 10 8v2H98c0-6 1-10 2-10z" fill="${ILL.clay}" ${illStroke}/>
    <path d="M58 84c-4-8 2-16 12-16h38c12 0 22 8 22 20v42H62c-6 0-10-6-8-14z" fill="${ILL.sage}" ${illStroke}/>
    <path d="M58 92c-14 10-16 28-10 42" stroke="${ILL.skin}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="48" cy="136" r="7" fill="${ILL.skin}" ${illStroke}/>
    <path d="M130 98c18 6 28 18 30 34" stroke="${ILL.skin}" stroke-width="12" stroke-linecap="round"/>
    <circle cx="162" cy="134" r="8" fill="${ILL.skin}" ${illStroke}/>
    <circle cx="94" cy="52" r="25" fill="${ILL.skin}" ${illStroke}/>
    <path d="M71 50c2-18 14-30 28-28 13 2 22 14 22 28-8-5-16-5-24-2-8 3-16 3-26 2z" fill="${ILL.ink}"/>
    <circle cx="84" cy="54" r="2.3" fill="${ILL.ink}"/>
    <circle cx="102" cy="54" r="2.3" fill="${ILL.ink}"/>
    <path d="M86 66c4 3 11 3 15 0" ${illStroke}/>
  </svg>`
];

/* App seal: a cream curly-wave M on a Voice Clay squircle. */
function brandSeal(size) {
  return `<svg class="brand-seal" width="${size}" height="${size}" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="116" fill="#C4624E"/><path d="M154 354 C128 312 180 274 154 230 C132 192 164 160 178 180" fill="none" stroke="#FBF6F1" stroke-width="36" stroke-linecap="round"/><path d="M178 180 C206 188 222 300 256 328 C290 300 306 188 334 180" fill="none" stroke="#FBF6F1" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/><path d="M334 180 C348 160 380 192 358 230 C332 274 384 312 358 354" fill="none" stroke="#FBF6F1" stroke-width="36" stroke-linecap="round"/></svg>`;
}

/* ---------- constants ---------- */
const DAY_MS = 864e5, WEEKDAYS = ['S','M','T','W','T','F','S'], WD_FULL = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const WD3 = ['SUN','MON','TUE','WED','THU','FRI','SAT'];

const WD_FULL_NAMES = {
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  es: ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'],
  fr: ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  pt: ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'],
  yo: ['Ọjọ́ Àìkú', 'Ọjọ́ Ajé', 'Ọjọ́ Ìsẹ́gun', 'Ọjọ́rú', 'Ọjọ́bọ', 'Ọjọ́ Ẹtì', 'Ọjọ́ Àbámẹ́ta'],
  ig: ['Ụbọchị Ụka', 'Mọnde', 'Tuzdee', 'Wenezdee', 'Tọọzdee', 'Fraịdee', 'Satọdee'],
  ha: ['Lahadi', 'Litinin', 'Talata', 'Laraba', 'Alhamis', 'Jumma\'a', 'Asabar']
};

const WD_SHORT = {
  en: ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'],
  es: ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB'],
  fr: ['DIM', 'LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM'],
  de: ['SO',  'MO',  'DI',  'MI',  'DO',  'FR',  'SA'],
  pt: ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'],
  yo: ['ÀÌK', 'AJÉ', 'ÌṢẸ́', 'ỌJR', 'ỌJB', 'ẸTÌ', 'ÀBÁ'],
  ig: ['ỤKA', 'MỌN', 'TUZ', 'WEN', 'TỌỌ', 'FRA', 'SAT'],
  ha: ['LAH', 'LIT', 'TAL', 'LAR', 'ALH', 'JUM', 'ASA']
};

const CAL_DOWS = {
  en: ['S', 'M', 'T', 'W', 'T', 'F', 'S'],
  es: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
  fr: ['D', 'L', 'M', 'M', 'J', 'V', 'S'],
  de: ['S', 'M', 'D', 'M', 'D', 'F', 'S'],
  pt: ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'],
  yo: ['À', 'A', 'Ì', 'Ọ', 'Ọ', 'Ẹ', 'À'],
  ig: ['Ụ', 'M', 'T', 'W', 'T', 'F', 'S'],
  ha: ['L', 'L', 'T', 'L', 'A', 'J', 'A']
};

const MONTH_NAMES = {
  en: ['January','February','March','April','May','June','July','August','September','October','November','December'],
  es: ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'],
  fr: ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre'],
  de: ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'],
  pt: ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'],
  yo: ['Ṣẹ́rẹ́','Èrèlé','Ẹrẹ́na','Ìgbé','Ẹ̀bibi','Òkúdu','Agẹmọ','Ògún','Owewe','Ọ̀wàrà','Bélú','Ọ̀pẹ́'],
  ig: ['Jenụwarị','Febrụwarị','Maachị','Eprel','Mee','Juun','Julaị','Ọgọọst','Septemba','Ọktoba','Novemba','Disemba'],
  ha: ['Janairu','Faburairu','Maris','Afrilu','Mayu','Yuni','Yuli','Agusta','Satumba','Oktoba','Nuwamba','Disamba']
};

function fullDayName(d) {
  const l = state?.settings?.lang || 'en';
  const list = WD_FULL_NAMES[l] || WD_FULL_NAMES.en;
  return list[d] || WD_FULL[d];
}
const LS_KEY = 'recall.v1';
const RANGES = { 'In 30 minutes': 30 * 6e4, 'In 1 hour': 60 * 6e4 };

/* ---------- state ---------- */
const defaults = () => ({
  settings: { name: '', nameChosen: false, accountEmail: '', googleSignedIn: false, voice: true, personality: 'warm', lang: 'en', pace: 'normal', theme: 'system', themeExplicit: false, fontStyle: 'default', fontStep: 1, defaultTiming: 'At the time', headsUpMinutes: 15, deleteAfterRing: false, notifications: false, seenBanner: false, seenPermissionPrompt: false, seenOnboarding: false },
  reminders: [],
  thoughts: [],
  log: [],
  activeId: null
});
let state = defaults();
let hadSavedState = false;
let savedOnboarding;
try {
  const saved = JSON.parse(localStorage.getItem(LS_KEY));
  if (saved && saved.settings) {
    hadSavedState = true;
    savedOnboarding = saved.settings.seenOnboarding;
    state = Object.assign(defaults(), saved);
    if (!Array.isArray(state.thoughts)) state.thoughts = [];
    if (!saved.settings.themeExplicit) {
      state.settings.theme = 'system';
    }
  }
} catch (e) {}
state.settings = Object.assign(defaults().settings, state.settings);
if (hadSavedState && savedOnboarding !== true && savedOnboarding !== false) {
  state.settings.seenOnboarding = true;
}
if (state.settings.theme !== 'light' && state.settings.theme !== 'dark' && state.settings.theme !== 'system') {
  state.settings.theme = 'system';
}
if (state.settings.fontStyle !== 'system') state.settings.fontStyle = 'default';
if (state.settings.nameChosen !== true && String(state.settings.name || '').trim() === 'Kanyinsola') {
  state.settings.name = '';
}
if (typeof state.settings.name !== 'string') state.settings.name = '';
if (typeof state.settings.accountEmail !== 'string') state.settings.accountEmail = '';
if (state.settings.googleSignedIn !== true) state.settings.googleSignedIn = false;
if (![0, 10, 15, 20, 30].includes(Number(state.settings.headsUpMinutes))) state.settings.headsUpMinutes = 15;
{
  const savedStep = Number(state.settings.fontStep);
  state.settings.fontStep = Number.isFinite(savedStep) ? Math.max(0, Math.min(3, Math.round(savedStep))) : 1;
}
const save = () => { try { localStorage.setItem(LS_KEY, JSON.stringify(state)); } catch (e) {} };

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const uid = () => Date.now() + Math.floor(Math.random() * 1e4);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const R = () => state.reminders;
const find = id => state.reminders.find(r => String(r.id) === String(id));

function fmtTime(ts) {
  const d = new Date(ts);
  let h = d.getHours(), m = d.getMinutes(), ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, '0')} ${ap}`;
}
function fmtDay(ts, now) {
  const d = new Date(ts), t = new Date(now);
  if (d.toDateString() === t.toDateString()) return T('today');
  const tm = new Date(t.getTime() + DAY_MS);
  if (d.toDateString() === tm.toDateString()) return T('tomorrow');
  const opts = { weekday: 'long', month: 'long', day: 'numeric' };
  if (d.getFullYear() !== t.getFullYear()) opts.year = 'numeric';
  return d.toLocaleDateString(LANG_BCP[state.settings.lang || 'en'] || undefined, opts);
}
function reminderDueAt(r) {
  if (!r) return 0;
  return r.status === 'snoozed' ? (r.snoozeUntil || r.when) : r.when;
}
function isCycleRepeat(repeat) {
  return !!(repeat && typeof repeat === 'object' && repeat.cycle && Array.isArray(repeat.days) && repeat.days.length);
}
function startOfDay(ts) {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}
function cycleDayIndex(repeat, ts) {
  const len = repeat.days.length;
  const diff = Math.round((startOfDay(ts) - startOfDay(repeat.start || ts)) / DAY_MS);
  return ((diff % len) + len) % len;
}
function cycleOccurrenceAt(repeat, dayTs) {
  const slot = repeat.days[cycleDayIndex(repeat, dayTs)];
  if (!slot || slot.off) return 0;
  const d = new Date(startOfDay(dayTs));
  const mins = Number(slot.minutes);
  d.setHours(Math.floor(mins / 60), mins % 60, 0, 0);
  return d.getTime();
}
function nextCycleWhen(repeat, from = Date.now()) {
  if (!isCycleRepeat(repeat)) return null;
  for (let i = 0; i < repeat.days.length * 2 + 1; i++) {
    const day = startOfDay(from) + i * DAY_MS;
    const at = cycleOccurrenceAt(repeat, day);
    if (at && at > from) return at;
  }
  return null;
}
function defaultCycleRepeat(len = 4) {
  const now = new Date();
  const minutes = now.getHours() * 60 + now.getMinutes();
  return {
    cycle: true,
    start: startOfDay(Date.now()),
    days: Array.from({ length: len }, () => ({ off: false, minutes }))
  };
}
function listingScheduleLabel(r) {
  if (isCycleRepeat(r && r.repeat)) {
    const idx = cycleDayIndex(r.repeat, r.when) + 1;
    return `${T('cycleRepeat')} · ${T('cycleDay', idx)}`;
  }
  if (r && r.repeat && typeof r.repeat === 'object' && Array.isArray(r.repeat.days) && r.repeat.days.length && typeof r.repeat.days[0] === 'number') {
    const days = r.repeat.days.slice().sort((a, b) => a - b).map(d => fullDayName(d)).filter(Boolean);
    return `${T('custom')}: ${days.join(', ')}`;
  }
  if (r && r.repeat === 'Daily') return T('daily');
  if (r && r.repeat === 'Weekly') return T('everyWeekday', fullDayName(new Date(r.when).getDay()));
  if (r && r.repeat === 'Monthly') return T('monthly');
  if (r && r.repeat === 'Yearly') return T('yearly');
  return fmtDay(r.when, Date.now());
}
function fmtWhen(ts) {
  const now = Date.now();
  const sameDay = new Date(ts).toDateString() === new Date(now).toDateString();
  if (sameDay) return fmtTime(ts);
  return `${fmtDay(ts, now)} · ${fmtTime(ts)}`;
}
function greeting() {
  const h = new Date().getHours();
  return (h < 12 ? T('goodMorning') : h < 18 ? T('goodAfternoon') : T('goodEvening'));
}
function greetingLine() {
  const name = String(state.settings.name || '').trim();
  return name ? `${greeting()}, ${esc(name)}` : greeting();
}
function homeTopHTML(now, langBcp) {
  return `<div class="app-header home-top">
    <div class="greeting">${greetingLine()}</div>
    <div class="date-line">${new Date(now).toLocaleDateString(langBcp, { weekday: 'long', month: 'long', day: 'numeric' })}</div>
  </div>`;
}
function weekStart(now = Date.now()) {
  const d = new Date(now); d.setHours(0, 0, 0, 0);
  return new Date(d.getTime() - ((d.getDay() + 6) % 7) * DAY_MS).getTime();
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg) {
  document.querySelectorAll('.toast').forEach(t => t.remove());
  const el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  $('#overlays').appendChild(el);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.remove(), 2400);
}

/* ---------- Web Audio signature earcons for unique voice branding ---------- */
const earconAudio = {
  ctx: null,
  prime() {
    try { this.init(); } catch (e) {}
  },
  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  play(personalityKey) {
    try {
      const ctx = this.init();
      if (!ctx) return;
      const t = ctx.currentTime;
      if (personalityKey === 'warm') {
        // Cocoa: Warm Rhodes/marimba dual chord (soft low-pass acoustic resonance)
        [349.23, 440.0, 523.25].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(1400, t);
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.04);
          gain.gain.setValueAtTime(0, t + idx * 0.04);
          gain.gain.linearRampToValueAtTime(0.12, t + idx * 0.04 + 0.02);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.04 + 0.55);
          osc.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + idx * 0.04);
          osc.stop(t + idx * 0.04 + 0.6);
        });
      } else if (personalityKey === 'buttery') {
        // Oak: Deep resonant cello chime / warm gong
        [146.83, 220.0, 293.66].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t);
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.14 / (idx + 1), t + 0.03);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 0.8);
        });
      } else if (personalityKey === 'airy') {
        // Skye: Bright crystal sparkle bell arpeggio
        [659.25, 830.61, 987.77, 1318.51].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, t + idx * 0.04);
          gain.gain.setValueAtTime(0, t + idx * 0.04);
          gain.gain.linearRampToValueAtTime(0.09, t + idx * 0.04 + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + idx * 0.04 + 0.4);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t + idx * 0.04);
          osc.stop(t + idx * 0.04 + 0.45);
        });
      } else if (personalityKey === 'bold') {
        // Cedar: Crisp modern acoustic snap / woodblock strike
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(587.33, t);
        osc.frequency.exponentialRampToValueAtTime(293.66, t + 0.08);
        gain.gain.setValueAtTime(0.18, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.22);
      } else if (personalityKey === 'mellow') {
        // Willow: Gentle singing bowl / zen resonance
        [392.0, 784.0, 1176.0].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq + (idx === 1 ? 1.5 : 0), t);
          gain.gain.setValueAtTime(0, t);
          gain.gain.linearRampToValueAtTime(0.1 / (idx + 1), t + 0.12);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + 1.0);
        });
      }
    } catch (e) {}
  }
};

/* ---------- voice personalities, languages, pace ---------- */
/* each voice has its own tone + tempo (pitch/rate), a short personality tag, an
   audition line, and a preferred device voice: an accent plus a slot that keeps
   two same-gender characters off the same speaker where the device allows it.
   rate carries the character on phones, since many mobile engines ignore pitch. */
const PERSONALITIES = {
  warm:    { name: 'Cocoa',  gender: 'female', desc: 'Warm calm',    pitch: 1.02, rate: 0.95, color: '#F6D9CE', slot: 0,
             locale: 'en-US', hint: 'samantha|aria|jenny|karen|sonia|ava|allison|susan|joanna|nicky|emily|monica|paulina|helena|laura|carmen|lucia|celine|anna|luciana|tpf|sfg|iob|tpc',
             line: "Hi, I'm Cocoa. Take a breath. I'll keep you on track, gently.",
             due: (t, task) => `Take a gentle breath. It's ${t}, and time to ${task}. Whenever you're ready, let's begin.`,
             ping: task => `Gently checking in: whenever you're ready, remember ${task}.` },
  buttery: { name: 'Oak',    gender: 'male',   desc: 'Deep smooth',  pitch: 0.94, rate: 0.94, color: '#EDE6D8', slot: 0,
             locale: 'en-US', hint: 'alex|daniel|george|thomas|guy|fred|arthur|tom|aaron|rishi|nathan|jorge|diego|carlos|paul|henri|markus|felipe|iol|iom|tpd',
             line: 'Hello. Oak here. I will be the steady voice in the room.',
             due: (t, task) => `Steady now. It's ${t}. Time to focus on ${task}. Let's get it done.`,
             ping: task => `Oak here. Keeping ${task} on your radar.` },
  airy:    { name: 'Skye',   gender: 'female', desc: 'Bright airy',  pitch: 1.04, rate: 1.02, color: '#E4E9F5', slot: 1,
             locale: 'en-GB', hint: 'libby|sonia|hazel|kate|serena|victoria|tessa|amelia|joanna|martha|matilda|stephanie|carmen|lucia|audrey|petra|vitoria|gba|gbc|fis',
             line: "Hey! Skye here. I'll keep things moving, quick, bright, and cheerful!",
             due: (t, task) => `Ding! It's ${t}! Ready to tackle ${task}? Let's do this!`,
             ping: task => `Quick ping! Don't forget about ${task}!` },
  bold:    { name: 'Cedar',  gender: 'male',   desc: 'Bold brisk',   pitch: 0.98, rate: 1.04, color: '#F3E0D3', slot: 1,
             locale: 'en-GB', hint: 'ryan|oliver|james|brian|liam|mark|daniel|arthur|alex|tom|aaron|miguel|javier|nicolas|stefan|thiago|gbb|gbd|rjs|aub|aud',
             line: "Hi, Cedar here. Let's get moving.",
             due: (t, task) => `It's ${t}. Time to ${task}. Let's get straight to it.`,
             ping: task => `Heads up: ${task}.` },
  mellow:  { name: 'Willow', gender: 'female', desc: 'Soft mellow',  pitch: 0.98, rate: 0.92, color: '#E2E8DE', slot: 2,
             locale: 'en-AU', hint: 'natasha|nicole|catherine|moira|fiona|karen|ingrid|matilda|martha|samantha|paulina|sofia|amelie|hedda|ines|aua|auc|sfg',
             line: 'Hi. I am Willow. We can take this slowly, no rush at all.',
             due: (t, task) => `${t} is here. In your own time, ${task} is waiting for you.`,
             ping: task => `A soft reminder: ${task} is still here for you.` },
};
/* the order the cast claims device voices in, so no two characters share one
   while a spare speaker is still free */
const VOICE_ORDER = ['warm', 'buttery', 'airy', 'bold', 'mellow'];
const IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent || '') ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const MALE_HINTS = /\b(male|man|david|mark|daniel|george|fred|alex|alexander|guy|brian|james|diego|jorge|thomas|hans|carlos|paul|ricardo|liam|oliver|ryan|william|eric|arthur|nathan|connor|tom|aaron|rishi|gordon|grandpa|felipe|marcos|thiago|bruno)\b|-(?:iol|iom|tpd|gbb|gbd|rjs|aub|aud|eed|eef|frb|frd|deb|nfh|ptb|ptd)-/i;
const FEMALE_HINTS = /\b(female|woman|samantha|karen|moira|tessa|serena|allison|susan|ava|zira|hazel|fiona|victoria|joanna|amelie|anna|alice|kathy|shelley|nicky|paulina|helena|ingrid|amelia|catherine|sonia|monica|libby|natasha|nicole|kate|jenny|aria|michelle|emily|olivia|zoe|ivy|salli|kimberly|martha|matilda|grandma|amy|emma|stephanie|veena|luciana|joana|vitoria|maria|ines|google us english|google uk english female)\b|-(?:sfg|tpf|tpc|iob|gba|gbc|fis|aua|auc|eea|eec|fra|frc|dea|dec|pta|ptc)-/i;
const LANGUAGES = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  de: 'Deutsch',
  pt: 'Português',
  yo: 'Yorùbá',
  ig: 'Igbo',
  ha: 'Hausa',
};
const PACES = { slow: 'Slow', normal: 'Normal', fast: 'Fast' };
const PACE_RATE = { slow: 0.88, normal: 1, fast: 1.16 };
/* BCP-47 tags so the engine picks/right-voice per chosen language */
const LANG_BCP = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR', yo: 'yo-NG', ig: 'ig-NG', ha: 'ha-NG' };

/* Complete UI translations for supported languages */
const UI_STRINGS = {
  en: {
    home: 'Home',
    reflect: 'Reflect',
    settings: 'Settings',
    goodMorning: 'Good morning',
    goodAfternoon: 'Good afternoon',
    goodEvening: 'Good evening',
    today: 'Today',
    tomorrow: 'Tomorrow',
    emptyTitle: 'Nothing planned yet.',
    emptySub: 'Add something you want Myngian to remember.',
    splashLine: 'Tell it once. Remember it when you need it.',
    onboardSkip: 'Skip',
    onboardBack: 'Back',
    onboardNext: 'Next',
    onboardStart: 'Get started',
    onboard1Title: 'Say it once',
    onboard1Lead: 'Say it',
    onboard1Accent: 'once',
    onboard1Body: 'Tell Myngian what you want to remember. Speak it, or type it.',
    onboard2Title: 'Hear it gently',
    onboard2Lead: 'Hear it',
    onboard2Accent: 'gently',
    onboard2Body: 'At the time you chose, Myngian says the reminder in a calm voice.',
    onboard3Title: 'Keep what matters',
    onboard3Lead: 'Keep what',
    onboard3Accent: 'matters',
    onboard3Body: 'Save a thought for later, and look back on your week when you want.',
    onboardProfileTitle: 'What should we call you?',
    onboardProfileBody: 'Your name stays on this phone. Myngian uses it only when it greets you.',
    onboardNameLabel: 'Your name',
    onboardNamePlaceholder: 'Type your name',
    onboardNameNeeded: 'Add your name to continue.',
    onboardLangLabel: 'Language',
    onboardLangTitle: 'Choose your language',
    onboardLangBody: 'Myngian will use this language on this phone.',
    onboardAccountTitle: 'Keep this on your phone',
    onboardAccountBody: 'Continue with Google, or keep everything on this phone. Reminders stay here either way.',
    onboardSignUp: 'Continue with Google',
    onboardSignIn: 'Sign in',
    onboardGuest: 'Continue without Sign In',
    onboardEmailLabel: 'Email',
    onboardEmailPlaceholder: 'you@email.com',
    onboardEmailNeeded: 'Add an email to continue.',
    onboardAccountSave: 'Save and continue',
    guestWarnTitle: 'Keep this on your phone?',
    guestWarnBody: 'Without signing in, your reminders and thoughts are stored only on this phone. If you lose the phone or uninstall the app, you can lose that data.',
    guestWarnContinue: 'Continue without Sign In',
    profileTitle: 'Profile',
    profileSave: 'Save',
    profileLocalOnly: 'You are not signed in. Your data stays on this phone only.',
    profileLinkGoogle: 'Link Google account',
    profileEmailLabel: 'Email',
    googleSignInUnavailable: 'Google sign-in is not set up on this build yet.',
    googleSignInFailed: 'Google sign-in did not finish.',
    googleSignInCanceled: 'Google sign-in was canceled.',
    deleteAfterRing: 'Remove after it rings',
    deleteAfterRingSub: 'Take a one-time reminder off the list after you finish it.',
    speakReminder: 'Speak the reminder',
    speakShort: 'Speak',
    cycleRepeat: 'Cycle',
    cycleRepeatTitle: 'Rotating cycle',
    cycleLength: 'Cycle length',
    cycleStart: 'Starts',
    cycleDay: n => `Day ${n}`,
    cycleDayToday: n => `Day ${n} · Today`,
    cycleOff: 'Off',
    cycleDays: n => `${n} days`,
    cycleNeedDay: 'Turn on at least one day in the cycle.',
    headsUpTitle: 'Early notice',
    headsUpOff: 'Off',
    headsUpMinutes: n => `${n} min`,
    headsUpBody: (mins, task) => `In ${mins} minutes: ${task}. A little time to get ready.`,
    headsUpSpeech: (mins, task) => `In ${mins} minutes, it will be time to ${task}. You can start getting ready.`,
    reflectWeek: 'Week',
    reflectMonth: 'Month',
    reflectYear: 'Year',
    reflectEarlier: 'Earlier',
    reflectLater: 'Later',
    reflectDoneList: 'Completed',
    reflectNoneDone: 'Nothing completed in this stretch yet.',
    addReminder: 'Add reminder',
    addReminderDesc: 'Spoken nudge at the exact moment you need it',
    startFocus: 'Start Focus',
    startFocusDesc: 'Timed concentration with calming ambient soundscapes',
    saveThoughtOption: 'Save a thought',
    saveThoughtDesc: 'Keep it in Thought Vault until you are ready.',
    createMenuHint: 'Choose what you want to add.',
    thisWeek: 'This week',
    seeHowWent: 'See how things went',
    view: 'View',
    upcoming: 'Upcoming',
    completed: 'Completed',
    allCaughtUp: "You're all caught up. Add what you want to remember.",
    nothingCompleted: 'Nothing completed yet today.',
    missedTap: 'Missed, tap to revisit',
    snoozed: 'Snoozed',
    voice: 'Voice',
    theme: 'Theme',
    appearance: 'Appearance',
    themeSystem: 'System',
    fontStyle: 'Font style',
    fontDefault: 'Default',
    fontSystem: 'System',
    textSize: 'Text size',
    textSmaller: 'Smaller',
    textSmallest: 'Smallest',
    textSizeDefault: 'Default',
    textLarger: 'Larger',
    textLargest: 'Largest',
    language: 'Language',
    notificationAlerts: 'Notification alerts',
    alertsPermissions: 'Alerts & phone permissions',
    aboutRecall: 'About Myngian',
    allowed: 'Allowed',
    howToAllow: 'How to allow',
    notifOffBanner: 'Notifications are off. Tap to view phone setup & permissions.',
    focusMode: 'Focus mode',
    readyToFocus: 'Ready to focus',
    focusDuration: 'Focus duration',
    ambientSoundscape: 'Ambient soundscape',
    startFocusSession: 'Start focus session',
    endFocusSession: 'End focus session',
    focusPaused: 'Focus paused',
    focusComplete: 'Focus session complete',
    focusMindfulTitle: 'Mindful Focus',
    focusMindfulDesc: 'Myngian protects your concentration with synthesized soothing soundscapes. When you finish, you can return to your tasks refreshed.',
    yourWeek: 'Your week',
    remindersCount: 'reminders',
    completedStat: 'COMPLETED',
    snoozedStat: 'SNOOZED',
    missedStat: 'MISSED',
    hearReflection: 'Hear weekly reflection',
    pauseReflection: 'Pause reflection',
    playingReflectionToast: name => `Playing weekly reflection in ${name}’s voice…`,
    reflectionPausedToast: 'Weekly reflection paused.',
    mindfulMomentum: 'Mindful Momentum',
    mindfulMomentumDesc: 'Myngian measures presence, not perfection. Whether you completed, snoozed, or rescheduled, you gave conscious attention to what matters in your life.',
    newReminder: 'New reminder',
    whatToRemember: 'What do you want to remember?',
    when: 'When',
    alert: 'Alert',
    repeat: 'Repeat',
    saveReminder: 'Save reminder',
    cancel: 'Cancel',
    pick: 'Pick',
    never: 'Never',
    daily: 'Daily',
    weekly: 'Weekly',
    monthly: 'Monthly',
    yearly: 'Yearly',
    custom: 'Custom',
    everyWeekday: day => `Every ${day}`,
    customRepeat: 'Custom repeat',
    tryDateLike: 'Try a date like "Mon, Aug 17".',
    atTheTime: 'At the time',
    in30Min: 'In 30 minutes',
    in1Hour: 'In 1 hour',
    pickTime: 'Pick a time',
    voiceDesc_warm: 'Warm calm',
    voiceDesc_buttery: 'Deep smooth',
    voiceDesc_airy: 'Bright airy',
    voiceDesc_bold: 'Bold brisk',
    voiceDesc_mellow: 'Soft mellow',
    aboutTagline: 'Quiet reminders & mindful focus',
    philosophy: 'Philosophy',
    philosophyDesc: 'Myngian is a calm reminder companion designed to protect your attention. Instead of loud alarms, streak counters, or overwhelming task lists, Myngian speaks to you in a human voice at the exact moment you planned, nudging you once, cleanly, without guilt or clutter.',
    coreFeatures: 'Core Features',
    featVoiceTitle: 'Spoken Reminders & Voice Memos',
    featVoiceDesc: 'Phrased with natural cadence and tone, or recorded in your own voice as personal audio memos.',
    featSoundTitle: 'Ambient Soundscapes',
    featSoundDesc: 'Procedurally synthesized audio (Brown Noise, Soft Rain, Lo-Fi Warmth, Forest Stream) to keep you centered while focusing.',
    featReflectTitle: 'Anti-Guilt Reflection',
    featReflectDesc: 'A weekly summary that honors presence rather than perfection, whether you completed, snoozed, or rescheduled.',
    connectSocial: 'Connect With Myngian',
    craftedForCalm: 'Crafted with care for calm minds.',
    minutes: 'minutes',
    soundBrownNoise: 'Brown Noise',
    soundSoftRain: 'Soft Rain',
    soundLoFi: 'Lo-Fi Warmth',
    soundStream: 'Forest Stream',
    soundSilent: 'Silent',
    editReminder: 'Edit reminder',
    reminder: 'Reminder',
    startsWhen: 'Starts when?',
    pickDate: 'Pick a date',
    remindMe: 'Remind me',
    placeholderTask: 'e.g. Call Mom tomorrow at 4pm',
    attachVoiceNote: 'Attach personal voice note',
    personalVoiceNote: 'Personal Voice Note',
    recordingAttached: 's recording attached',
    recordingTapStop: 'Recording',
    tapToStop: 'Tap to stop',
    reminderFiresAt: 'Reminder fires at',
    status: 'Status',
    upcomingSingle: 'Upcoming',
    completedSingle: 'Completed',
    missedSingle: 'Missed',
    snoozedSingle: 'Snoozed',
    playVoiceNote: 'Play voice note',
    hearReminder: 'Hear reminder',
    remindAgain: 'Remind me again',
    notToday: 'Not today',
    done: 'Done',
    deleteReminder: 'Delete reminder',
    deleteConfirmTitle: 'Delete reminder?',
    deleteConfirmDesc: 'This will remove it from your list.',
    deleteThoughtTitle: 'Delete this thought?',
    deleteThoughtDesc: 'This will remove it from Thought Vault.',
    delete: 'Delete',
    snooze: 'Snooze',
    snoozeFor: 'Snooze for',
    orPickTime: 'Or pick a time',
    snooze10m: '10 minutes',
    snooze30m: '30 minutes',
    snooze1h: '1 hour',
    remindAgainTitle: 'Remind me again in',
    itsTime: "It's time",
    listeningBadge: 'Listening: say "Done", "Snooze for 5 mins", or "Not today"',
    autoTheme: 'Auto',
    voiceReminders: 'Voice reminders',
    auditionDelivery: 'Audition reminder delivery',
    pace: 'Pace',
    slow: 'Slow',
    normal: 'Normal',
    fast: 'Fast',
    defaultTiming: 'Default reminder timing',
    whatRecallDoes: 'What Myngian Does',
    aboutRecallDesc: 'Myngian is a calm reminder companion designed to protect your attention. Instead of loud alarms, streak counters, or overwhelming task lists, Myngian speaks to you in a human voice at the exact moment you planned, nudging you once, cleanly, without guilt or clutter.',
    allowReminderAlerts: 'Allow reminder alerts',
    allowAlertsDesc: "Let Myngian wake your screen and alert your phone when it's time for what matters in your day.",
    alertOnLockScreen: 'Alerts on lock screen & over other apps',
    spokenAndVoiceMemos: 'Spoken voice reminders & personal voice memos',
    allowAlertsBtn: 'Allow reminder alerts',
    maybeLater: 'Maybe later',
    phoneStatus: 'Phone Status',
    allowedActive: 'Allowed & Active',
    blockedByBrowser: 'Blocked by browser',
    notEnabled: 'Not enabled',
    allowAlertsNow: 'Allow alerts now',
    sendTestReminder: 'Send test reminder',
    testSoundVoice: 'Test sound & voice',
    doneBtn: 'Done',
    tonight: 'Tonight',
    weekSoFarPlanned: n => `Week so far: ${n} reminders planned.`,
    completedWeekSummary: (done, total) => `You completed ${done} of the ${total} things you planned this week.`,
    completedWeekEmpty: "You haven't completed anything this week yet. Whenever you're ready, let's take on one small task together.",
    spanSoFarPlanned: (n, period) => `${period} so far: ${n} reminders planned.`,
    completedSpanSummary: (done, total, period) => `You completed ${done} of the ${total} things you planned this ${period}.`,
    completedSpanEmpty: period => `You haven't completed anything this ${period} yet. Whenever you're ready, let's take on one small task together.`,
    insightEmpty: 'Complete reminders this week and your rounded-up summary will appear here.',
    insightMorning: 'Your mornings tend to go smoother than your evenings.',
    insightEvening: 'Your evenings tend to go smoother than your mornings.',
    insightEven: 'Mornings and evenings are about even so far.',
    insightFew: 'Steady steps add up. Every reminder you followed through on counts.',
    insightMany: 'You showed up with real consistency this week. Well done.',
    insightManySpan: period => `You showed up with real consistency this ${period}. Well done.`,
    testAlertSpeech: 'This is a test reminder from Myngian. Everything is set up and ready.',
    testAlertTitle: 'Myngian Test Alert',
    testAlertBody: 'Your reminders will alert you like this. Tap to open.',
    saveToVault: 'Save to Thought Vault',
    savedThoughts: 'Thought Vault',
    vaultEmpty: 'Nothing saved here yet.',
    vaultHint: 'Keep a thought here until you are ready for it.',
    vaultPlaceholder: 'Write a thought to keep',
    saveThought: 'Save thought',
    vaultNeedText: 'Write a thought first.',
    vaultCount: n => n === 1 ? '1 saved thought' : `${n} saved thoughts`,
    aiTimed: 'AI timed',
    inSession: 'In session',
    tapTimeToEdit: 'Tap time to edit duration',
    pause: 'Pause',
    resume: 'Resume',
    hour: 'Hour',
    minute: 'Minute',
    soundBrownNoiseDesc: 'Deep soothing low-frequency rumble for deep concentration',
    soundSoftRainDesc: 'Gentle steady rainfall synthesizer to ease mental tension',
    soundLoFiDesc: 'Warm analog chords for creative flow',
    soundStreamDesc: 'Crisp natural babbling water through woodland',
    soundSilentDesc: 'Peaceful silent countdown without ambient audio',
    alertsPermissionsDesc: 'Make sure Myngian has permission to alert you and show reminders on your phone when due.',
    howToAllowAndDraw: 'How to allow & draw over apps',
    androidPermHeading: 'Android (Display Over Apps & Background)',
    ifPromptMissed: 'If prompt was missed',
    androidStep1: 'Tap the lock icon beside the website address in Chrome > Permissions > Notifications > Allow.',
    displayOverApps: 'Display over other apps',
    androidStep2: 'Open phone Settings > Apps > Chrome (or Myngian) > Display over other apps (or Appear on top) > Allow.',
    neverMissAlerts: 'Never miss alerts',
    androidStep3: "In Settings > Apps > Chrome (or Myngian) > Battery, select Unrestricted so Android doesn't sleep Myngian when locked.",
    iosPermHeading: 'iPhone (Lock Screen & Banners)',
    iosStep1: 'Go to iPhone Settings > Safari (or Chrome) > Notifications and enable Allow Notifications.',
    iosStep2: 'Ensure Lock Screen, Notification Center, and Banners are all checked.',
    addToHomeScreen: 'Add to Home Screen',
    iosStep3: 'In Safari, tap the Share button > Add to Home Screen for the best standalone experience.',
    theme_light: 'Light',
    theme_dark: 'Dark',
    detected: 'Detected',
    tapToApply: 'Tap to apply',
    permissions: 'Permissions',
    permDesc: 'Enable permissions to let Myngian alert you on time, listen hands-free, and stay active in the background.',
    permNotifications: 'Notification alerts',
    permNotificationsSub: 'Rings, chimes, and banners when your reminders are due',
    permMic: 'Microphone & voice commands',
    permMicSub: 'Voice typing and hands-free spoken actions (Done, Snooze)',
    permOverlay: 'Display over other apps',
    permOverlaySub: 'Lets Myngian open when you call it, and show reminders over other apps',
    permBattery: 'Unrestricted battery',
    permBatterySub: 'Keeps reminders and focus timers reliable in background',
    manage: 'Manage',
    openingSettings: 'Opening phone settings...'
  },
  es: {
    home: 'Inicio',
    reflect: 'Reflexión',
    settings: 'Ajustes',
    goodMorning: 'Buenos días',
    goodAfternoon: 'Buenas tardes',
    goodEvening: 'Buenas noches',
    today: 'Hoy',
    tomorrow: 'Mañana',
    emptyTitle: 'Nada planeado aún.',
    emptySub: 'Añade algo que quieras que Myngian recuerde.',
    splashLine: 'Dilo una vez. Recuérdalo cuando lo necesites.',
    onboardSkip: 'Saltar',
    onboardBack: 'Atrás',
    onboardNext: 'Siguiente',
    onboardStart: 'Empezar',
    onboard1Title: 'Dilo una vez',
    onboard1Lead: 'Dilo',
    onboard1Accent: 'una vez',
    onboard1Body: 'Cuéntale a Myngian lo que quieres recordar. Habla o escríbelo.',
    onboard2Title: 'Escúchalo con calma',
    onboard2Lead: 'Escúchalo',
    onboard2Accent: 'con calma',
    onboard2Body: 'A la hora que elegiste, Myngian dice el recordatorio con una voz serena.',
    onboard3Title: 'Guarda lo que importa',
    onboard3Lead: 'Guarda lo que',
    onboard3Accent: 'importa',
    onboard3Body: 'Guarda un pensamiento para después y mira tu semana cuando quieras.',
    onboardProfileTitle: '¿Cómo te llamamos?',
    onboardProfileBody: 'Tu nombre se queda en este teléfono. Myngian lo usa solo para saludarte.',
    onboardNameLabel: 'Tu nombre',
    onboardNamePlaceholder: 'Escribe tu nombre',
    onboardNameNeeded: 'Añade tu nombre para continuar.',
    onboardLangLabel: 'Idioma',
    onboardLangTitle: 'Elige tu idioma',
    onboardLangBody: 'Myngian usará este idioma en este teléfono.',
    onboardAccountTitle: 'Guárdalo en tu teléfono',
    onboardAccountBody: 'Sigue con Google o guarda todo en este teléfono. Los recordatorios se quedan aquí de todos modos.',
    onboardSignUp: 'Continuar con Google',
    onboardSignIn: 'Iniciar sesión',
    onboardGuest: 'Continuar sin iniciar sesión',
    onboardEmailLabel: 'Correo',
    onboardEmailPlaceholder: 'tu@correo.com',
    onboardEmailNeeded: 'Añade un correo para continuar.',
    onboardAccountSave: 'Guardar y seguir',
    guestWarnTitle: '¿Guardarlo en este teléfono?',
    guestWarnBody: 'Sin iniciar sesión, tus recordatorios y pensamientos se guardan solo en este teléfono. Si pierdes el teléfono o desinstalas la app, puedes perder esos datos.',
    guestWarnContinue: 'Continuar sin iniciar sesión',
    profileTitle: 'Perfil',
    profileSave: 'Guardar',
    profileLocalOnly: 'No has iniciado sesión. Tus datos se quedan solo en este teléfono.',
    profileLinkGoogle: 'Vincular cuenta de Google',
    profileEmailLabel: 'Correo',
    googleSignInUnavailable: 'El inicio de sesión con Google aún no está configurado en esta versión.',
    googleSignInFailed: 'El inicio de sesión con Google no terminó.',
    googleSignInCanceled: 'Se canceló el inicio de sesión con Google.',
    addReminder: 'Añadir recordatorio',
    addReminderDesc: 'Aviso hablado en el momento exacto que lo necesitas',
    startFocus: 'Iniciar Enfoque',
    startFocusDesc: 'Concentración temporizada con paisajes sonoros relajantes',
    thisWeek: 'Esta semana',
    seeHowWent: 'Mira cómo fue la semana',
    view: 'Ver',
    upcoming: 'Próximos',
    completed: 'Completados',
    allCaughtUp: 'Estás al día. Añade lo que quieras recordar.',
    nothingCompleted: 'Nada completado aún hoy.',
    missedTap: 'Perdido, toca para revisar',
    snoozed: 'Pospuesto',
    voice: 'Voz',
    theme: 'Tema',
    appearance: 'Apariencia',
    themeSystem: 'Sistema',
    fontStyle: 'Estilo de letra',
    fontDefault: 'Predeterminada',
    fontSystem: 'Sistema',
    textSize: 'Tamaño del texto',
    textSmaller: 'Más pequeño',
    textSmallest: 'El más pequeño',
    textSizeDefault: 'Predeterminado',
    textLarger: 'Más grande',
    textLargest: 'El más grande',
    language: 'Idioma',
    notificationAlerts: 'Alertas de notificación',
    alertsPermissions: 'Alertas y permisos del teléfono',
    aboutRecall: 'Acerca de Myngian',
    allowed: 'Permitido',
    howToAllow: 'Cómo activar',
    notifOffBanner: 'Notificaciones desactivadas. Toca para ver permisos.',
    focusMode: 'Modo de enfoque',
    readyToFocus: 'Listo para enfocarte',
    focusDuration: 'Duración de enfoque',
    ambientSoundscape: 'Paisaje sonoro ambiental',
    startFocusSession: 'Iniciar sesión de enfoque',
    endFocusSession: 'Terminar sesión',
    focusPaused: 'Enfoque en pausa',
    focusComplete: 'Sesión de enfoque completada',
    focusMindfulTitle: 'Enfoque consciente',
    focusMindfulDesc: 'Myngian protege tu concentración con paisajes sonoros relajantes. Cuando termines, podrás volver a tus tareas con energía renovada.',
    yourWeek: 'Tu semana',
    remindersCount: 'recordatorios',
    completedStat: 'COMPLETADOS',
    snoozedStat: 'POSPUESTOS',
    missedStat: 'PERDIDOS',
    hearReflection: 'Escuchar reflexión semanal',
    pauseReflection: 'Pausar reflexión',
    playingReflectionToast: name => `Reproduciendo reflexión semanal con la voz de ${name}…`,
    reflectionPausedToast: 'Reflexión semanal pausada.',
    mindfulMomentum: 'Impulso consciente',
    mindfulMomentumDesc: 'Myngian valora la presencia, no la perfección. Ya sea completado, pospuesto o reprogramado, prestaste atención a lo que importa.',
    newReminder: 'Nuevo recordatorio',
    whatToRemember: '¿Qué quieres recordar?',
    when: 'Cuándo',
    alert: 'Alerta',
    repeat: 'Repetir',
    saveReminder: 'Guardar recordatorio',
    cancel: 'Cancelar',
    pick: 'Elegir',
    never: 'Nunca',
    daily: 'Diario',
    weekly: 'Semanal',
    monthly: 'Mensual',
    yearly: 'Anual',
    custom: 'Personalizado',
    everyWeekday: day => `Cada ${day}`,
    customRepeat: 'Repetición personalizada',
    tryDateLike: 'Prueba una fecha como "Lun, 17 ago".',
    atTheTime: 'A la hora',
    in30Min: 'En 30 minutos',
    in1Hour: 'En 1 hora',
    pickTime: 'Elegir hora',
    voiceDesc_warm: 'Cálida y serena',
    voiceDesc_buttery: 'Profunda y firme',
    voiceDesc_airy: 'Luminosa y vivaz',
    voiceDesc_bold: 'Enérgica y directa',
    voiceDesc_mellow: 'Suave y relajada',
    aboutTagline: 'Recordatorios serenos y enfoque consciente',
    philosophy: 'Filosofía',
    philosophyDesc: 'Myngian es un compañero de recordatorios sereno diseñado para proteger tu atención. Sin alarmas estridentes ni listas abrumadoras, te habla con voz humana en el momento exacto.',
    coreFeatures: 'Características principales',
    featVoiceTitle: 'Recordatorios de voz y notas de audio',
    featVoiceDesc: 'Fraseados con ritmo natural o grabados con tu propia voz.',
    featSoundTitle: 'Paisajes sonoros ambientales',
    featSoundDesc: 'Sonidos sintetizados para mantenerte centrado.',
    featReflectTitle: 'Reflexión sin culpas',
    featReflectDesc: 'Un resumen semanal que celebra tu presencia sobre la perfección.',
    connectSocial: 'Conecta con Myngian',
    craftedForCalm: 'Hecho con cuidado para mentes tranquilas.',
    minutes: 'minutos',
    soundBrownNoise: 'Ruido marrón',
    soundSoftRain: 'Lluvia suave',
    soundLoFi: 'Calidez Lo-Fi',
    soundStream: 'Arroyo del bosque',
    soundSilent: 'Silencioso',
    editReminder: 'Editar recordatorio',
    reminder: 'Recordatorio',
    startsWhen: '¿Cuándo empieza?',
    pickDate: 'Elegir fecha',
    remindMe: 'Avisarme',
    placeholderTask: 'ej. Llamar a mamá mañana a las 4pm',
    attachVoiceNote: 'Adjuntar nota de voz personal',
    personalVoiceNote: 'Nota de voz personal',
    recordingAttached: 's de grabación adjunta',
    recordingTapStop: 'Grabando',
    tapToStop: 'Toca para detener',
    reminderFiresAt: 'El recordatorio sonará a las',
    status: 'Estado',
    upcomingSingle: 'Próximo',
    completedSingle: 'Completado',
    missedSingle: 'Perdido',
    snoozedSingle: 'Pospuesto',
    playVoiceNote: 'Reproducir nota de voz',
    hearReminder: 'Escuchar recordatorio',
    remindAgain: 'Recordarme de nuevo',
    notToday: 'Hoy no',
    done: 'Hecho',
    deleteReminder: 'Eliminar recordatorio',
    deleteConfirmTitle: '¿Eliminar recordatorio?',
    deleteConfirmDesc: 'Esto lo eliminará de tu lista.',
    delete: 'Eliminar',
    snooze: 'Posponer',
    snoozeFor: 'Posponer por',
    orPickTime: 'O elige una hora',
    snooze10m: '10 minutos',
    snooze30m: '30 minutos',
    snooze1h: '1 hora',
    remindAgainTitle: 'Recordarme de nuevo en',
    itsTime: 'Es la hora',
    listeningBadge: 'Escuchando: di "Hecho", "Posponer 5 mins" o "Hoy no"',
    autoTheme: 'Automático',
    voiceReminders: 'Recordatorios de voz',
    auditionDelivery: 'Probar entrega de recordatorio',
    pace: 'Ritmo',
    slow: 'Lento',
    normal: 'Normal',
    fast: 'Rápido',
    defaultTiming: 'Horario predeterminado',
    whatRecallDoes: 'Qué hace Myngian',
    aboutRecallDesc: 'Myngian es un compañero de recordatorios sereno diseñado para proteger tu atención. Sin alarmas estridentes ni listas abrumadoras, te habla con voz humana en el momento exacto.',
    allowReminderAlerts: 'Permitir alertas de recordatorio',
    allowAlertsDesc: 'Deja que Myngian active tu pantalla y te avise en tu teléfono a tiempo.',
    alertOnLockScreen: 'Alertas en pantalla de bloqueo y sobre otras apps',
    spokenAndVoiceMemos: 'Recordatorios de voz hablados y notas personales',
    allowAlertsBtn: 'Permitir alertas de recordatorio',
    maybeLater: 'Quizás más tarde',
    phoneStatus: 'Estado del teléfono',
    allowedActive: 'Permitido y activo',
    blockedByBrowser: 'Bloqueado por el navegador',
    notEnabled: 'No activado',
    allowAlertsNow: 'Permitir alertas ahora',
    sendTestReminder: 'Enviar recordatorio de prueba',
    testSoundVoice: 'Probar sonido y voz',
    doneBtn: 'Listo',
    tonight: 'Esta noche',
    weekSoFarPlanned: n => `Semana hasta ahora: ${n} recordatorios planificados.`,
    completedWeekSummary: (done, total) => `Completaste ${done} de las ${total} cosas que planeaste esta semana.`,
    completedWeekEmpty: "Aún no has completado nada esta semana. Cuando quieras, demos un pequeño paso juntos.",
    spanSoFarPlanned: (n, period) => `${period} hasta ahora: ${n} recordatorios planificados.`,
    completedSpanSummary: (done, total, period) => `Completaste ${done} de las ${total} cosas que planeaste este ${period}.`,
    completedSpanEmpty: period => `Aún no has completado nada este ${period}. Cuando quieras, demos un pequeño paso juntos.`,
    insightEmpty: 'Completa recordatorios esta semana y aquí aparecerá tu resumen redondeado.',
    insightMorning: 'Tus mañanas suelen ir más fluidas que tus tardes.',
    insightEvening: 'Tus tardes suelen ir más fluidas que tus mañanas.',
    insightEven: 'Las mañanas y las tardes van bastante parejas hasta ahora.',
    insightFew: 'Los pasos constantes suman. Cada recordatorio que cumpliste cuenta.',
    insightMany: 'Mantuviste una gran constancia esta semana. Muy bien hecho.',
    insightManySpan: period => `Mantuviste una gran constancia este ${period}. Muy bien hecho.`,
    testAlertSpeech: 'Este es un recordatorio de prueba de Myngian. Todo está listo.',
    testAlertTitle: 'Alerta de prueba de Myngian',
    testAlertBody: 'Así te avisarán tus recordatorios. Toca para abrir.',
    saveToVault: 'Guardar en Bóveda de Ideas',
    savedThoughts: 'Bóveda de Ideas',
    vaultEmpty: 'Aún no hay nada guardado aquí.',
    vaultHint: 'Guarda una idea aquí hasta que estés listo para usarla.',
    vaultPlaceholder: 'Escribe una idea para guardar',
    saveThought: 'Guardar idea',
    vaultCount: n => n === 1 ? '1 idea guardada' : `${n} ideas guardadas`,
    aiTimed: 'Programado por IA',
    inSession: 'En sesión',
    tapTimeToEdit: 'Toca la hora para editar la duración',
    pause: 'Pausa',
    resume: 'Reanudar',
    hour: 'Hora',
    minute: 'Minuto',
    soundBrownNoiseDesc: 'Zumbido grave y relajante de baja frecuencia para una concentración profunda',
    soundSoftRainDesc: 'Sintetizador de lluvia suave y constante para aliviar la tensión mental',
    soundLoFiDesc: 'Acordes analógicos cálidos para fluir creativamente',
    soundStreamDesc: 'Agua cristalina que fluye suavemente entre los bosques',
    soundSilentDesc: 'Cuenta regresiva silenciosa y serena sin sonido ambiente',
    alertsPermissionsDesc: 'Asegúrate de que Myngian tenga permiso para avisarte y mostrar recordatorios en tu teléfono a tiempo.',
    howToAllowAndDraw: 'Cómo permitir y mostrar sobre otras apps',
    androidPermHeading: 'Android (Mostrar sobre otras apps y segundo plano)',
    ifPromptMissed: 'Si no viste el aviso',
    androidStep1: 'Toca el icono del candado junto a la dirección web en Chrome > Permisos > Notificaciones > Permitir.',
    displayOverApps: 'Mostrar sobre otras aplicaciones',
    androidStep2: 'Abre Ajustes del teléfono > Aplicaciones > Chrome (o Myngian) > Mostrar sobre otras aplicaciones > Permitir.',
    neverMissAlerts: 'Nunca te pierdas las alertas',
    androidStep3: 'En Ajustes > Aplicaciones > Chrome (o Myngian) > Batería, selecciona Sin restricciones para que Android no suspenda Myngian cuando esté bloqueado.',
    iosPermHeading: 'iPhone (Pantalla de bloqueo y tiras)',
    iosStep1: 'Ve a Ajustes de iPhone > Safari (o Chrome) > Notificaciones y activa Permitir notificaciones.',
    iosStep2: 'Asegúrate de que Pantalla bloqueada, Centro de notificaciones y Tiras estén seleccionados.',
    addToHomeScreen: 'Añadir a la pantalla de inicio',
    iosStep3: 'En Safari, toca el botón Compartir > Añadir a la pantalla de inicio para la mejor experiencia independiente.',
    theme_light: 'Claro',
    theme_dark: 'Oscuro',
    detected: 'Detectado',
    tapToApply: 'Toca para aplicar',
    permissions: 'Permisos',
    permDesc: 'Activa los permisos para que Myngian te avise a tiempo, escuche con manos libres y siga activo en segundo plano.',
    permNotifications: 'Alertas de notificación',
    permNotificationsSub: 'Sonidos, timbres y avisos cuando vencen tus recordatorios',
    permMic: 'Micrófono y comandos de voz',
    permMicSub: 'Dictado por voz y acciones con manos libres (Hecho, Posponer)',
    permOverlay: 'Mostrar sobre otras aplicaciones',
    permOverlaySub: 'Muestra recordatorios a pantalla completa al vencer',
    permBattery: 'Batería sin restricciones',
    permBatterySub: 'Mantiene recordatorios y temporizadores confiables en segundo plano',
    manage: 'Gestionar',
    openingSettings: 'Abriendo ajustes del teléfono...'
  },
  fr: {
    home: 'Accueil',
    reflect: 'Réflexion',
    settings: 'Réglages',
    goodMorning: 'Bonjour',
    goodAfternoon: 'Bon après-midi',
    goodEvening: 'Bonsoir',
    today: "Aujourd'hui",
    tomorrow: 'Demain',
    emptyTitle: 'Rien de prévu pour l’instant.',
    emptySub: 'Ajoutez ce que vous souhaitez que Myngian vous rappelle.',
    splashLine: 'Dites-le une fois. Retenez-le au moment utile.',
    onboardSkip: 'Passer',
    onboardBack: 'Retour',
    onboardNext: 'Suivant',
    onboardStart: 'Commencer',
    onboard1Title: 'Dites-le une fois',
    onboard1Lead: 'Dites-le',
    onboard1Accent: 'une fois',
    onboard1Body: 'Dites à Myngian ce que vous voulez retenir. Parlez, ou écrivez-le.',
    onboard2Title: 'Entendez-le doucement',
    onboard2Lead: 'Entendez-le',
    onboard2Accent: 'doucement',
    onboard2Body: 'À l\'heure choisie, Myngian dit le rappel d\'une voix calme.',
    onboard3Title: 'Gardez ce qui compte',
    onboard3Lead: 'Gardez ce qui',
    onboard3Accent: 'compte',
    onboard3Body: 'Gardez une pensée pour plus tard, et revoyez votre semaine quand vous voulez.',
    onboardProfileTitle: 'Comment vous appeler ?',
    onboardProfileBody: "Votre nom reste sur ce téléphone. Myngian l'utilise seulement pour vous saluer.",
    onboardNameLabel: 'Votre nom',
    onboardNamePlaceholder: 'Écrivez votre nom',
    onboardNameNeeded: 'Ajoutez votre nom pour continuer.',
    onboardLangLabel: 'Langue',
    onboardLangTitle: 'Choisissez votre langue',
    onboardLangBody: 'Myngian utilisera cette langue sur ce téléphone.',
    onboardAccountTitle: 'Gardez ceci sur votre téléphone',
    onboardAccountBody: 'Continuez avec Google, ou gardez tout sur ce téléphone. Les rappels restent ici dans les deux cas.',
    onboardSignUp: 'Continuer avec Google',
    onboardSignIn: 'Se connecter',
    onboardGuest: 'Continuer sans se connecter',
    onboardEmailLabel: 'E-mail',
    onboardEmailPlaceholder: 'vous@email.com',
    onboardEmailNeeded: 'Ajoutez un e-mail pour continuer.',
    onboardAccountSave: 'Enregistrer et continuer',
    guestWarnTitle: 'Garder ceci sur ce téléphone ?',
    guestWarnBody: 'Sans connexion, vos rappels et pensées sont enregistrés uniquement sur ce téléphone. Si vous perdez le téléphone ou désinstallez l\'app, vous pouvez perdre ces données.',
    guestWarnContinue: 'Continuer sans se connecter',
    profileTitle: 'Profil',
    profileSave: 'Enregistrer',
    profileLocalOnly: 'Vous n\'êtes pas connecté. Vos données restent uniquement sur ce téléphone.',
    profileLinkGoogle: 'Lier un compte Google',
    profileEmailLabel: 'E-mail',
    googleSignInUnavailable: 'La connexion Google n\'est pas encore configurée sur cette version.',
    googleSignInFailed: 'La connexion Google n\'a pas abouti.',
    googleSignInCanceled: 'La connexion Google a été annulée.',
    addReminder: 'Ajouter un rappel',
    addReminderDesc: 'Rappel vocal au moment précis où vous en avez besoin',
    startFocus: 'Démarrer Concentration',
    startFocusDesc: 'Concentration minutée avec ambiances sonores apaisantes',
    thisWeek: 'Cette semaine',
    seeHowWent: 'Voir comment s’est passée la semaine',
    view: 'Voir',
    upcoming: 'À venir',
    completed: 'Terminés',
    allCaughtUp: 'Vous êtes à jour. Ajoutez ce que vous souhaitez retenir.',
    nothingCompleted: "Rien de terminé aujourd'hui pour l’instant.",
    missedTap: 'Manqué, appuyez pour revoir',
    snoozed: 'Reporté',
    voice: 'Voix',
    theme: 'Thème',
    appearance: 'Apparence',
    themeSystem: 'Système',
    fontStyle: 'Style de police',
    fontDefault: 'Par défaut',
    fontSystem: 'Système',
    textSize: 'Taille du texte',
    textSmaller: 'Plus petit',
    textSmallest: 'Le plus petit',
    textSizeDefault: 'Par défaut',
    textLarger: 'Plus grand',
    textLargest: 'Le plus grand',
    language: 'Langue',
    notificationAlerts: 'Alertes de notification',
    alertsPermissions: 'Alertes et autorisations téléphone',
    aboutRecall: 'À propos de Myngian',
    allowed: 'Autorisé',
    howToAllow: 'Comment activer',
    notifOffBanner: 'Notifications désactivées. Touchez pour configurer.',
    focusMode: 'Mode concentration',
    readyToFocus: 'Prêt à vous concentrer',
    focusDuration: 'Durée de concentration',
    ambientSoundscape: 'Ambiance sonore',
    startFocusSession: 'Démarrer la session',
    endFocusSession: 'Terminer la session',
    focusPaused: 'Concentration en pause',
    focusComplete: 'Session de concentration terminée',
    focusMindfulTitle: 'Concentration sereine',
    focusMindfulDesc: 'Myngian protège votre attention avec des ambiances sonores apaisantes. À la fin, reprenez vos activités l’esprit serein.',
    yourWeek: 'Votre semaine',
    remindersCount: 'rappels',
    completedStat: 'TERMINÉS',
    snoozedStat: 'REPORTÉS',
    missedStat: 'MANQUÉS',
    hearReflection: 'Écouter la réflexion hebdomadaire',
    pauseReflection: 'Mettre en pause',
    playingReflectionToast: name => `Lecture de la réflexion hebdomadaire avec la voix de ${name}…`,
    reflectionPausedToast: 'Réflexion hebdomadaire mise en pause.',
    mindfulMomentum: 'Élan bienveillant',
    mindfulMomentumDesc: 'Myngian privilégie la présence plutôt que la perfection. Que vous ayez terminé, reporté ou reprogrammé, vous y avez accordé votre attention.',
    newReminder: 'Nouveau rappel',
    whatToRemember: 'Que souhaitez-vous retenir ?',
    when: 'Quand',
    alert: 'Alerte',
    repeat: 'Répéter',
    saveReminder: 'Enregistrer le rappel',
    cancel: 'Annuler',
    pick: 'Choisir',
    never: 'Jamais',
    daily: 'Chaque jour',
    weekly: 'Chaque semaine',
    monthly: 'Chaque mois',
    yearly: 'Chaque année',
    custom: 'Personnalisé',
    everyWeekday: day => `Chaque ${day}`,
    customRepeat: 'Répétition personnalisée',
    tryDateLike: 'Essayez une date comme « Lun, 17 août ».',
    atTheTime: 'À l’heure',
    in30Min: 'Dans 30 minutes',
    in1Hour: 'Dans 1 heure',
    pickTime: 'Choisir l’heure',
    voiceDesc_warm: 'Chaleureuse et sereine',
    voiceDesc_buttery: 'Profonde et rassurante',
    voiceDesc_airy: 'Pétillante et vive',
    voiceDesc_bold: 'Directe et dynamique',
    voiceDesc_mellow: 'Douce et paisible',
    aboutTagline: 'Rappels sereins & concentration bienveillante',
    philosophy: 'Philosophie',
    philosophyDesc: 'Myngian est un compagnon de rappel calme conçu pour préserver votre attention. Sans alarmes agressives ni listes interminables, il vous parle d’une voix humaine au moment opportun.',
    coreFeatures: 'Fonctionnalités clés',
    featVoiceTitle: 'Rappels parlés & mémos vocaux',
    featVoiceDesc: 'Rythme naturel ou enregistrements avec votre propre voix.',
    featSoundTitle: 'Ambiances sonores',
    featSoundDesc: 'Sons apaisants pour rester concentré.',
    featReflectTitle: 'Réflexion sans culpabilité',
    featReflectDesc: 'Un résumé qui honore votre présence plutôt que la perfection.',
    connectSocial: 'Rejoindre Myngian',
    craftedForCalm: 'Conçu avec soin pour les esprits calmes.',
    minutes: 'minutes',
    soundBrownNoise: 'Bruit brun',
    soundSoftRain: 'Pluie douce',
    soundLoFi: 'Douceur Lo-Fi',
    soundStream: 'Ruisseau en forêt',
    soundSilent: 'Silencieux',
    editReminder: 'Modifier le rappel',
    reminder: 'Rappel',
    startsWhen: 'Ça commence quand ?',
    pickDate: 'Choisir une date',
    remindMe: 'Me rappeler',
    placeholderTask: 'ex. Appeler Maman demain à 16h',
    attachVoiceNote: 'Joindre une note vocale personnelle',
    personalVoiceNote: 'Note vocale personnelle',
    recordingAttached: 's d’enregistrement joint',
    recordingTapStop: 'Enregistrement',
    tapToStop: 'Touchez pour arrêter',
    reminderFiresAt: 'Le rappel sonnera à',
    status: 'Statut',
    upcomingSingle: 'À venir',
    completedSingle: 'Terminé',
    missedSingle: 'Manqué',
    snoozedSingle: 'Reporté',
    playVoiceNote: 'Lire la note vocale',
    hearReminder: 'Écouter le rappel',
    remindAgain: 'Me rappeler à nouveau',
    notToday: "Pas aujourd'hui",
    done: 'Fait',
    deleteReminder: 'Supprimer le rappel',
    deleteConfirmTitle: 'Supprimer le rappel ?',
    deleteConfirmDesc: 'Cela le supprimera de votre liste.',
    delete: 'Supprimer',
    snooze: 'Reporter',
    snoozeFor: 'Reporter de',
    orPickTime: 'Ou choisir une heure',
    snooze10m: '10 minutes',
    snooze30m: '30 minutes',
    snooze1h: '1 heure',
    remindAgainTitle: 'Me rappeler dans',
    itsTime: "C'est l'heure",
    listeningBadge: 'À l’écoute : dites "Fait", "Reporter de 5 min" ou "Pas aujourd’hui"',
    autoTheme: 'Automatique',
    voiceReminders: 'Rappels vocaux',
    auditionDelivery: "Tester l'annonce de rappel",
    pace: 'Rythme',
    slow: 'Lent',
    normal: 'Normal',
    fast: 'Rapide',
    defaultTiming: 'Heure de rappel par défaut',
    whatRecallDoes: 'Ce que fait Myngian',
    aboutRecallDesc: "Myngian est un compagnon de rappel calme conçu pour préserver votre attention. Sans alarmes agressives ni listes interminables, il vous parle d'une voix humaine au moment opportun.",
    allowReminderAlerts: 'Autoriser les alertes de rappel',
    allowAlertsDesc: 'Laissez Myngian réveiller votre écran et vous alerter au bon moment.',
    alertOnLockScreen: "Alertes sur écran verrouillé et sur d'autres applications",
    spokenAndVoiceMemos: 'Rappels vocaux et mémos personnels',
    allowAlertsBtn: 'Autoriser les alertes',
    maybeLater: 'Plus tard',
    phoneStatus: 'État du téléphone',
    allowedActive: 'Autorisé et actif',
    blockedByBrowser: 'Bloqué par le navigateur',
    notEnabled: 'Non activé',
    allowAlertsNow: 'Autoriser maintenant',
    sendTestReminder: 'Envoyer un rappel de test',
    testSoundVoice: 'Tester son et voix',
    doneBtn: 'Terminé',
    tonight: 'Ce soir',
    weekSoFarPlanned: n => `Semaine jusqu'ici : ${n} rappels prévus.`,
    completedWeekSummary: (done, total) => `Vous avez terminé ${done} sur les ${total} choses prévues cette semaine.`,
    completedWeekEmpty: "Vous n'avez encore rien terminé cette semaine. Dès que vous le souhaitez, commençons une petite tâche ensemble.",
    spanSoFarPlanned: (n, period) => `${period} jusqu'ici : ${n} rappels prévus.`,
    completedSpanSummary: (done, total, period) => `Vous avez terminé ${done} sur les ${total} choses prévues ce ${period}.`,
    completedSpanEmpty: period => `Vous n'avez encore rien terminé ce ${period}. Dès que vous le souhaitez, commençons une petite tâche ensemble.`,
    insightEmpty: 'Complétez des rappels cette semaine et votre bilan apparaîtra ici.',
    insightMorning: 'Vos matinées ont tendance à être plus fluides que vos soirées.',
    insightEvening: 'Vos soirées ont tendance à être plus fluides que vos matinées.',
    insightEven: 'Matinées et soirées sont à peu près équilibrées jusqu’ici.',
    insightFew: 'Chaque petit pas compte. Bravo pour votre attention cette semaine.',
    insightMany: 'Vous avez fait preuve d’une belle régularité cette semaine. Bravo.',
    insightManySpan: period => `Vous avez fait preuve d’une belle régularité ce ${period}. Bravo.`,
    testAlertSpeech: 'Ceci est un rappel de test de Myngian. Tout est prêt.',
    testAlertTitle: 'Alerte de test Myngian',
    testAlertBody: 'Vos rappels vous préviendront ainsi. Appuyez pour ouvrir.',
    saveToVault: 'Enregistrer dans le Coffre d’Idées',
    savedThoughts: 'Coffre d’Idées',
    vaultEmpty: 'Rien n’est encore enregistré ici.',
    vaultHint: 'Gardez une idée ici jusqu’à ce que vous soyez prêt.',
    vaultPlaceholder: 'Écrire une idée à garder',
    saveThought: 'Enregistrer l’idée',
    vaultCount: n => n === 1 ? '1 idée enregistrée' : `${n} idées enregistrées`,
    aiTimed: 'Planifié par IA',
    inSession: 'En session',
    tapTimeToEdit: 'Touchez l’heure pour modifier la durée',
    pause: 'Pause',
    resume: 'Reprendre',
    hour: 'Heure',
    minute: 'Minute',
    soundBrownNoiseDesc: 'Grondeur apaisant basse fréquence pour une concentration profonde',
    soundSoftRainDesc: 'Synthétiseur de pluie douce et régulière pour apaiser les tensions',
    soundLoFiDesc: 'Accords analogiques chaleureux pour le flux créatif',
    soundStreamDesc: 'Murmure d’eau cristalline s’écoulant à travers la forêt',
    soundSilentDesc: 'Compte à rebours silencieux et paisible sans son d’ambiance',
    alertsPermissionsDesc: 'Assurez-vous que Myngian a la permission de vous alerter et d’afficher des rappels sur votre téléphone au bon moment.',
    howToAllowAndDraw: 'Comment autoriser et afficher par-dessus les applications',
    androidPermHeading: 'Android (Afficher sur d’autres applis & arrière-plan)',
    ifPromptMissed: 'Si l’invite a été manquée',
    androidStep1: 'Appuyez sur le cadenas à côté de l’adresse dans Chrome > Autorisations > Notifications > Autoriser.',
    displayOverApps: 'Afficher par-dessus d’autres applications',
    androidStep2: 'Ouvrez Paramètres du téléphone > Applis > Chrome (ou Myngian) > Afficher par-dessus d’autres applis > Autoriser.',
    neverMissAlerts: 'Ne manquez aucune alerte',
    androidStep3: 'Dans Paramètres > Applis > Chrome (ou Myngian) > Batterie, choisissez Non restreinte pour éviter la mise en veille de Myngian.',
    iosPermHeading: 'iPhone (Écran verrouillé & bannières)',
    iosStep1: 'Allez dans Réglages iPhone > Safari (ou Chrome) > Notifications et activez Autoriser les notifications.',
    iosStep2: 'Vérifiez que Écran verrouillé, Centre de notifications et Bannières soient cochés.',
    addToHomeScreen: 'Sur l’écran d’accueil',
    iosStep3: 'Dans Safari, appuyez sur Partager > Sur l’écran d’accueil pour la meilleure expérience.',
    theme_light: 'Clair',
    theme_dark: 'Sombre',
    detected: 'Détecté',
    tapToApply: 'Appuyez pour appliquer',
    permissions: 'Autorisations',
    permDesc: 'Activez les autorisations pour permettre à Myngian de vous alerter à temps, d’écouter les commandes et de rester actif.',
    permNotifications: 'Alertes de notification',
    permNotificationsSub: 'Sons, carillons et bannières quand vos rappels arrivent à échéance',
    permMic: 'Microphone et commandes vocales',
    permMicSub: 'Dictée vocale et actions mains libres (Fait, Répéter)',
    permOverlay: 'Afficher par-dessus d’autres applications',
    permOverlaySub: 'Affiche les rappels en plein écran au moment voulu',
    permBattery: 'Batterie sans restriction',
    permBatterySub: 'Garde les rappels et minuteurs fiables en arrière-plan',
    manage: 'Gérer',
    openingSettings: 'Ouverture des paramètres du téléphone...'
  },
  de: {
    home: 'Start',
    reflect: 'Rückblick',
    settings: 'Einstellungen',
    goodMorning: 'Guten Morgen',
    goodAfternoon: 'Guten Tag',
    goodEvening: 'Guten Abend',
    today: 'Heute',
    tomorrow: 'Morgen',
    emptyTitle: 'Noch nichts geplant.',
    emptySub: 'Füge etwas hinzu, an das Myngian dich erinnern soll.',
    splashLine: 'Einmal sagen. Behalten, wenn du es brauchst.',
    onboardSkip: 'Überspringen',
    onboardBack: 'Zurück',
    onboardNext: 'Weiter',
    onboardStart: 'Loslegen',
    onboard1Title: 'Sag es einmal',
    onboard1Lead: 'Sag es',
    onboard1Accent: 'einmal',
    onboard1Body: 'Sag Myngian, woran du dich erinnern willst. Sprich es, oder tippe es.',
    onboard2Title: 'Hör es sanft',
    onboard2Lead: 'Hör es',
    onboard2Accent: 'sanft',
    onboard2Body: 'Zur gewählten Zeit sagt Myngian die Erinnerung mit ruhiger Stimme.',
    onboard3Title: 'Behalte, was zählt',
    onboard3Lead: 'Behalte, was',
    onboard3Accent: 'zählt',
    onboard3Body: 'Speichere einen Gedanken für später und sieh dir deine Woche an, wann du willst.',
    onboardProfileTitle: 'Wie sollen wir dich nennen?',
    onboardProfileBody: 'Dein Name bleibt auf diesem Telefon. Myngian nutzt ihn nur zur Begrüßung.',
    onboardNameLabel: 'Dein Name',
    onboardNamePlaceholder: 'Schreib deinen Namen',
    onboardNameNeeded: 'Füge deinen Namen hinzu, um weiterzugehen.',
    onboardLangLabel: 'Sprache',
    onboardLangTitle: 'Wähle deine Sprache',
    onboardLangBody: 'Myngian verwendet diese Sprache auf diesem Telefon.',
    onboardAccountTitle: 'Behalte das auf deinem Telefon',
    onboardAccountBody: 'Fahre mit Google fort oder behalte alles auf diesem Telefon. Erinnerungen bleiben so oder so hier.',
    onboardSignUp: 'Mit Google fortfahren',
    onboardSignIn: 'Anmelden',
    onboardGuest: 'Ohne Anmeldung weiter',
    onboardEmailLabel: 'E-Mail',
    onboardEmailPlaceholder: 'du@email.com',
    onboardEmailNeeded: 'Füge eine E-Mail hinzu, um weiterzugehen.',
    onboardAccountSave: 'Speichern und weiter',
    guestWarnTitle: 'Das auf diesem Telefon behalten?',
    guestWarnBody: 'Ohne Anmeldung werden deine Erinnerungen und Gedanken nur auf diesem Telefon gespeichert. Wenn du das Telefon verlierst oder die App deinstallierst, kannst du diese Daten verlieren.',
    guestWarnContinue: 'Ohne Anmeldung weiter',
    profileTitle: 'Profil',
    profileSave: 'Speichern',
    profileLocalOnly: 'Du bist nicht angemeldet. Deine Daten bleiben nur auf diesem Telefon.',
    profileLinkGoogle: 'Google-Konto verknüpfen',
    profileEmailLabel: 'E-Mail',
    googleSignInUnavailable: 'Die Google-Anmeldung ist in diesem Build noch nicht eingerichtet.',
    googleSignInFailed: 'Die Google-Anmeldung wurde nicht abgeschlossen.',
    googleSignInCanceled: 'Die Google-Anmeldung wurde abgebrochen.',
    addReminder: 'Erinnerung hinzufügen',
    addReminderDesc: 'Gesprochener Hinweis genau dann, wenn du ihn brauchst',
    startFocus: 'Fokus starten',
    startFocusDesc: 'Zeitgesteuerte Konzentration mit beruhigenden Klängen',
    thisWeek: 'Diese Woche',
    seeHowWent: 'Sieh, wie deine Woche war',
    view: 'Ansehen',
    upcoming: 'Bevorstehend',
    completed: 'Erledigt',
    allCaughtUp: 'Alles erledigt. Füge hinzu, was du nicht vergessen möchtest.',
    nothingCompleted: 'Heute noch nichts erledigt.',
    missedTap: 'Verpasst, tippen zum Wiederholen',
    snoozed: 'Verschoben',
    voice: 'Stimme',
    theme: 'Design',
    appearance: 'Darstellung',
    themeSystem: 'System',
    fontStyle: 'Schriftstil',
    fontDefault: 'Standard',
    fontSystem: 'System',
    textSize: 'Textgröße',
    textSmaller: 'Kleiner',
    textSmallest: 'Am kleinsten',
    textSizeDefault: 'Standard',
    textLarger: 'Größer',
    textLargest: 'Am größten',
    language: 'Sprache',
    notificationAlerts: 'Benachrichtigungsalarme',
    alertsPermissions: 'Alarme & Geräteberechtigungen',
    aboutRecall: 'Über Myngian',
    allowed: 'Erlaubt',
    howToAllow: 'Wie aktivieren',
    notifOffBanner: 'Benachrichtigungen aus. Tippen für Berechtigungen.',
    focusMode: 'Fokus-Modus',
    readyToFocus: 'Bereit zum Fokussieren',
    focusDuration: 'Fokusdauer',
    ambientSoundscape: 'Klanglandschaft',
    startFocusSession: 'Fokus-Sitzung starten',
    endFocusSession: 'Sitzung beenden',
    focusPaused: 'Fokus pausiert',
    focusComplete: 'Fokus-Sitzung abgeschlossen',
    focusMindfulTitle: 'Achtsamer Fokus',
    focusMindfulDesc: 'Myngian schützt deine Konzentration mit sanften Klängen. Danach kannst du erfrischt weitermachen.',
    yourWeek: 'Deine Woche',
    remindersCount: 'Erinnerungen',
    completedStat: 'ERLEDIGT',
    snoozedStat: 'VERSCHOBEN',
    missedStat: 'VERPASST',
    hearReflection: 'Wochenrückblick anhören',
    pauseReflection: 'Reflexion pausieren',
    playingReflectionToast: name => `Wochenrückblick wird mit der Stimme von ${name} abgespielt…`,
    reflectionPausedToast: 'Wochenrückblick pausiert.',
    mindfulMomentum: 'Achtsame Dynamik',
    mindfulMomentumDesc: 'Myngian misst Präsenz, nicht Perfektion. Ob erledigt oder verschoben – du hast Wichtigem Aufmerksamkeit geschenkt.',
    newReminder: 'Neue Erinnerung',
    whatToRemember: 'Woran möchtest du dich erinnern?',
    when: 'Wann',
    alert: 'Alarm',
    repeat: 'Wiederholen',
    saveReminder: 'Erinnerung speichern',
    cancel: 'Abbrechen',
    pick: 'Wählen',
    never: 'Nie',
    daily: 'Täglich',
    weekly: 'Wöchentlich',
    monthly: 'Monatlich',
    yearly: 'Jährlich',
    custom: 'Benutzerdefiniert',
    everyWeekday: day => `Jeden ${day}`,
    customRepeat: 'Benutzerdefinierte Wiederholung',
    tryDateLike: 'Versuche ein Datum wie „Mo., 17. Aug.“.',
    atTheTime: 'Zur Zeit',
    in30Min: 'In 30 Minuten',
    in1Hour: 'In 1 Stunde',
    pickTime: 'Zeit wählen',
    voiceDesc_warm: 'Warm und gelassen',
    voiceDesc_buttery: 'Tief und beruhigend',
    voiceDesc_airy: 'Hell und schwungvoll',
    voiceDesc_bold: 'Klar und dynamisch',
    voiceDesc_mellow: 'Sanft und entspannt',
    aboutTagline: 'Ruhige Erinnerungen & achtsamer Fokus',
    philosophy: 'Philosophie',
    philosophyDesc: 'Myngian ist ein ruhiger Begleiter gegen Alltagsstress. Statt lauter Wecker spricht Myngian in menschlicher Stimme zur geplanten Zeit.',
    coreFeatures: 'Hauptfunktionen',
    featVoiceTitle: 'Gesprochene Erinnerungen & Audionotizen',
    featVoiceDesc: 'Natürlicher Tonfall oder eigene Sprachaufnahmen.',
    featSoundTitle: 'Klanglandschaften',
    featSoundDesc: 'Sanfte Töne für tiefe Konzentration.',
    featReflectTitle: 'Rückblick ohne Druck',
    featReflectDesc: 'Ein Wochenrückblick, der Präsenz vor Perfektion stellt.',
    connectSocial: 'Myngian Community',
    craftedForCalm: 'Mit Sorgfalt für ruhige Gedanken gestaltet.',
    minutes: 'Minuten',
    soundBrownNoise: 'Braunes Rauschen',
    soundSoftRain: 'Sanfter Regen',
    soundLoFi: 'Lo-Fi-Wärme',
    soundStream: 'Waldquelle',
    soundSilent: 'Still',
    editReminder: 'Erinnerung bearbeiten',
    reminder: 'Erinnerung',
    startsWhen: 'Wann beginnt es?',
    pickDate: 'Datum wählen',
    remindMe: 'Erinnere mich',
    placeholderTask: 'z.B. Mama morgen um 16 Uhr anrufen',
    attachVoiceNote: 'Persönliche Sprachnotiz anhängen',
    personalVoiceNote: 'Persönliche Sprachnotiz',
    recordingAttached: 's Aufnahme angehängt',
    recordingTapStop: 'Aufnahme',
    tapToStop: 'Tippen zum Stoppen',
    reminderFiresAt: 'Erinnerung ertönt um',
    status: 'Status',
    upcomingSingle: 'Bevorstehend',
    completedSingle: 'Erledigt',
    missedSingle: 'Verpasst',
    snoozedSingle: 'Verschoben',
    playVoiceNote: 'Sprachnotiz abspielen',
    hearReminder: 'Erinnerung anhören',
    remindAgain: 'Erneut erinnern',
    notToday: 'Nicht heute',
    done: 'Erledigt',
    deleteReminder: 'Erinnerung löschen',
    deleteConfirmTitle: 'Erinnerung löschen?',
    deleteConfirmDesc: 'Dadurch wird sie aus der Liste entfernt.',
    delete: 'Löschen',
    snooze: 'Schlummern',
    snoozeFor: 'Schlummern für',
    orPickTime: 'Oder Zeit wählen',
    snooze10m: '10 Minuten',
    snooze30m: '30 Minuten',
    snooze1h: '1 Stunde',
    remindAgainTitle: 'Erneut erinnern in',
    itsTime: 'Es ist Zeit',
    listeningBadge: 'Hört zu: Sage "Erledigt", "5 Min schlummern" oder "Nicht heute"',
    autoTheme: 'Automatisch',
    voiceReminders: 'Sprach-Erinnerungen',
    auditionDelivery: 'Probe-Erinnerung anhören',
    pace: 'Tempo',
    slow: 'Langsam',
    normal: 'Normal',
    fast: 'Schnell',
    defaultTiming: 'Standard-Erinnerungszeit',
    whatRecallDoes: 'Was Myngian macht',
    aboutRecallDesc: 'Myngian ist ein ruhiger Begleiter gegen Alltagsstress. Statt lauter Wecker spricht Myngian in menschlicher Stimme zur geplanten Zeit.',
    allowReminderAlerts: 'Erinnerungsalarme erlauben',
    allowAlertsDesc: 'Lass Myngian deinen Bildschirm aktivieren und dich rechtzeitig erinnern.',
    alertOnLockScreen: 'Alarme auf Sperrbildschirm & über anderen Apps',
    spokenAndVoiceMemos: 'Gesprochene Erinnerungen & persönliche Notizen',
    allowAlertsBtn: 'Erinnerungsalarme erlauben',
    maybeLater: 'Vielleicht später',
    phoneStatus: 'Gerätestatus',
    allowedActive: 'Erlaubt & Aktiv',
    blockedByBrowser: 'Vom Browser blockiert',
    notEnabled: 'Nicht aktiviert',
    allowAlertsNow: 'Alarme jetzt erlauben',
    sendTestReminder: 'Testerinnerung senden',
    testSoundVoice: 'Ton & Stimme testen',
    doneBtn: 'Fertig',
    tonight: 'Heute Abend',
    weekSoFarPlanned: n => `Bisherige Woche: ${n} Erinnerungen geplant.`,
    completedWeekSummary: (done, total) => `Du hast ${done} von ${total} Dingen erledigt, die du diese Woche geplant hast.`,
    completedWeekEmpty: "Du hast diese Woche noch nichts erledigt. Wann immer du bereit bist, lass uns gemeinsam eine kleine Aufgabe angehen.",
    spanSoFarPlanned: (n, period) => `${period} bisher: ${n} Erinnerungen geplant.`,
    completedSpanSummary: (done, total, period) => `Du hast ${done} von ${total} Dingen erledigt, die du in diesem ${period} geplant hast.`,
    completedSpanEmpty: period => `Du hast in diesem ${period} noch nichts erledigt. Wann immer du bereit bist, lass uns gemeinsam eine kleine Aufgabe angehen.`,
    insightEmpty: 'Erledige diese Woche Erinnerungen, und deine Zusammenfassung erscheint hier.',
    insightMorning: 'Deine Vormittage verlaufen meist reibungsloser als deine Abende.',
    insightEvening: 'Deine Abende verlaufen meist reibungsloser als deine Vormittage.',
    insightEven: 'Vormittage und Abende halten sich bisher die Waage.',
    insightFew: 'Kleine Schritte zählen. Jede erledigte Erinnerung ist ein Gewinn.',
    insightMany: 'Du warst diese Woche richtig konsequent. Großartige Arbeit.',
    insightManySpan: period => `Du warst in diesem ${period} richtig konsequent. Großartige Arbeit.`,
    testAlertSpeech: 'Dies ist eine Testerinnerung von Myngian. Alles ist eingerichtet.',
    testAlertTitle: 'Myngian Testalarm',
    testAlertBody: 'So werden dich deine Erinnerungen benachrichtigen. Tippen zum Öffnen.',
    saveToVault: 'Im Gedankenspeicher ablegen',
    savedThoughts: 'Gedankenspeicher',
    vaultEmpty: 'Hier ist noch nichts gespeichert.',
    vaultHint: 'Bewahre einen Gedanken hier auf, bis du bereit bist.',
    vaultPlaceholder: 'Einen Gedanken zum Behalten schreiben',
    saveThought: 'Gedanken speichern',
    vaultCount: n => n === 1 ? '1 gespeicherter Gedanke' : `${n} gespeicherte Gedanken`,
    aiTimed: 'KI-geplant',
    inSession: 'In Sitzung',
    tapTimeToEdit: 'Tippe auf die Zeit, um die Dauer anzupassen',
    pause: 'Pause',
    resume: 'Fortsetzen',
    hour: 'Stunde',
    minute: 'Minute',
    soundBrownNoiseDesc: 'Beruhigendes tiefes Rumpeln für tiefe Konzentration',
    soundSoftRainDesc: 'Sanfter, stetiger Regensynthesizer zur Linderung mentaler Anspannung',
    soundLoFiDesc: 'Warme analoge Akkorde für kreativen Fluss',
    soundStreamDesc: 'Klares, plätscherndes Quellwasser im Wald',
    soundSilentDesc: 'Ruhiger, stiller Countdown ohne Hintergrundklänge',
    alertsPermissionsDesc: 'Stelle sicher, dass Myngian die Berechtigung hat, dich zu erinnern und Alarme auf deinem Telefon anzuzeigen.',
    howToAllowAndDraw: 'So erlaubst du Alarme & das Überlagern anderer Apps',
    androidPermHeading: 'Android (Über anderen Apps anzeigen & Hintergrund)',
    ifPromptMissed: 'Falls Aufforderung verpasst wurde',
    androidStep1: 'Tippe auf das Schlosssymbol neben der Webadresse in Chrome > Berechtigungen > Benachrichtigungen > Zulassen.',
    displayOverApps: 'Über anderen Apps einblenden',
    androidStep2: 'Öffne Einstellungen > Apps > Chrome (oder Myngian) > Über anderen Apps anzeigen > Zulassen.',
    neverMissAlerts: 'Keine Alarme verpassen',
    androidStep3: 'In Einstellungen > Apps > Chrome (oder Myngian) > Akku, wähle Uneingeschränkt, damit Android Myngian im Ruhezustand nicht pausiert.',
    iosPermHeading: 'iPhone (Sperrbildschirm & Banner)',
    iosStep1: 'Gehe zu iPhone Einstellungen > Safari (oder Chrome) > Benachrichtigungen und aktiviere Mitteilungen erlauben.',
    iosStep2: 'Stelle sicher, dass Sperrbildschirm, Mitteilungszentrale und Banner aktiviert sind.',
    addToHomeScreen: 'Zum Home-Bildschirm hinzufügen',
    iosStep3: 'In Safari auf Teilen tippen > Zum Home-Bildschirm für das beste App-Erlebnis.',
    theme_light: 'Hell',
    theme_dark: 'Dunkel',
    detected: 'Erkannt',
    tapToApply: 'Tippen zum Anwenden',
    permissions: 'Berechtigungen',
    permDesc: 'Aktivieren Sie Berechtigungen, damit Myngian Sie pünktlich erinnert, per Sprache gesteuert werden kann und im Hintergrund aktiv bleibt.',
    permNotifications: 'Benachrichtigungsalarme',
    permNotificationsSub: 'Töne, Klänge und Banner, wenn Ihre Erinnerungen fällig sind',
    permMic: 'Mikrofon & Sprachbefehle',
    permMicSub: 'Spracheingabe und freihändige Aktionen (Erledigt, Schlummern)',
    permOverlay: 'Über anderen Apps anzeigen',
    permOverlaySub: 'Zeigt Vollbild-Erinnerungen an, wenn sie fällig sind',
    permBattery: 'Uneingeschränkte Akkunutzung',
    permBatterySub: 'Hält Erinnerungen und Fokus-Timer im Hintergrund zuverlässig',
    manage: 'Verwalten',
    openingSettings: 'Telefoneinstellungen werden geöffnet...'
  },
  pt: {
    home: 'Início',
    reflect: 'Reflexão',
    settings: 'Ajustes',
    goodMorning: 'Bom dia',
    goodAfternoon: 'Boa tarde',
    goodEvening: 'Boa noite',
    today: 'Hoje',
    tomorrow: 'Amanhã',
    emptyTitle: 'Nada planejado ainda.',
    emptySub: 'Adicione algo que você queira que o Myngian lembre.',
    splashLine: 'Diga uma vez. Lembre quando precisar.',
    onboardSkip: 'Pular',
    onboardBack: 'Voltar',
    onboardNext: 'Próximo',
    onboardStart: 'Começar',
    onboard1Title: 'Diga uma vez',
    onboard1Lead: 'Diga uma',
    onboard1Accent: 'vez',
    onboard1Body: 'Conte ao Myngian o que você quer lembrar. Fale, ou digite.',
    onboard2Title: 'Ouça com calma',
    onboard2Lead: 'Ouça',
    onboard2Accent: 'com calma',
    onboard2Body: 'No horário que você escolheu, o Myngian diz o lembrete com uma voz serena.',
    onboard3Title: 'Guarde o que importa',
    onboard3Lead: 'Guarde o que',
    onboard3Accent: 'importa',
    onboard3Body: 'Guarde um pensamento para depois e veja sua semana quando quiser.',
    onboardProfileTitle: 'Como devemos chamar você?',
    onboardProfileBody: 'Seu nome fica neste telefone. O Myngian usa só para cumprimentar você.',
    onboardNameLabel: 'Seu nome',
    onboardNamePlaceholder: 'Digite seu nome',
    onboardNameNeeded: 'Adicione seu nome para continuar.',
    onboardLangLabel: 'Idioma',
    onboardLangTitle: 'Escolha seu idioma',
    onboardLangBody: 'O Myngian usará este idioma neste telefone.',
    onboardAccountTitle: 'Guarde isto no seu telefone',
    onboardAccountBody: 'Continue com o Google ou guarde tudo neste telefone. Os lembretes ficam aqui de qualquer forma.',
    onboardSignUp: 'Continuar com o Google',
    onboardSignIn: 'Entrar',
    onboardGuest: 'Continuar sem entrar',
    onboardEmailLabel: 'E-mail',
    onboardEmailPlaceholder: 'voce@email.com',
    onboardEmailNeeded: 'Adicione um e-mail para continuar.',
    onboardAccountSave: 'Salvar e continuar',
    guestWarnTitle: 'Guardar isto neste telefone?',
    guestWarnBody: 'Sem entrar, seus lembretes e pensamentos ficam só neste telefone. Se você perder o telefone ou desinstalar o app, pode perder esses dados.',
    guestWarnContinue: 'Continuar sem entrar',
    profileTitle: 'Perfil',
    profileSave: 'Salvar',
    profileLocalOnly: 'Você não entrou. Seus dados ficam só neste telefone.',
    profileLinkGoogle: 'Vincular conta do Google',
    profileEmailLabel: 'E-mail',
    googleSignInUnavailable: 'O login do Google ainda não está configurado nesta versão.',
    googleSignInFailed: 'O login do Google não foi concluído.',
    googleSignInCanceled: 'O login do Google foi cancelado.',
    addReminder: 'Adicionar lembrete',
    addReminderDesc: 'Aviso falado no momento exato em que você precisa',
    startFocus: 'Iniciar Foco',
    startFocusDesc: 'Concentração com paisagens sonoras relaxantes',
    thisWeek: 'Esta semana',
    seeHowWent: 'Veja como foi a semana',
    view: 'Ver',
    upcoming: 'Próximos',
    completed: 'Concluídos',
    allCaughtUp: 'Tudo em dia. Adicione o que deseja lembrar.',
    nothingCompleted: 'Nada concluído hoje ainda.',
    missedTap: 'Perdido, toque para revisar',
    snoozed: 'Adiado',
    voice: 'Voz',
    theme: 'Tema',
    appearance: 'Aparência',
    themeSystem: 'Sistema',
    fontStyle: 'Estilo da fonte',
    fontDefault: 'Padrão',
    fontSystem: 'Sistema',
    textSize: 'Tamanho do texto',
    textSmaller: 'Menor',
    textSmallest: 'O menor',
    textSizeDefault: 'Padrão',
    textLarger: 'Maior',
    textLargest: 'O maior',
    language: 'Idioma',
    notificationAlerts: 'Alertas de notificação',
    alertsPermissions: 'Alertas e permissões',
    aboutRecall: 'Sobre o Myngian',
    allowed: 'Permitido',
    howToAllow: 'Como ativar',
    notifOffBanner: 'Notificações desativadas. Toque para configurar.',
    focusMode: 'Modo de foco',
    readyToFocus: 'Pronto para focar',
    focusDuration: 'Duração do foco',
    ambientSoundscape: 'Sons ambientes',
    startFocusSession: 'Iniciar sessão de foco',
    endFocusSession: 'Encerrar sessão',
    focusPaused: 'Foco pausado',
    focusComplete: 'Sessão de foco concluída',
    focusMindfulTitle: 'Foco consciente',
    focusMindfulDesc: 'Myngian protege sua concentração com sons calmantes. Ao terminar, volte às suas tarefas renovado.',
    yourWeek: 'Sua semana',
    remindersCount: 'lembretes',
    completedStat: 'CONCLUÍDOS',
    snoozedStat: 'ADIADOS',
    missedStat: 'PERDIDOS',
    hearReflection: 'Ouvir reflexão semanal',
    pauseReflection: 'Pausar reflexão',
    playingReflectionToast: name => `A reproduzir reflexão semanal na voz de ${name}…`,
    reflectionPausedToast: 'Reflexão semanal em pausa.',
    mindfulMomentum: 'Momento consciente',
    mindfulMomentumDesc: 'Myngian valoriza presença, não perfeição. Quer tenha completado ou adiado, você deu atenção ao que importa.',
    newReminder: 'Novo lembrete',
    whatToRemember: 'O que você quer lembrar?',
    when: 'Quando',
    alert: 'Alerta',
    repeat: 'Repetir',
    saveReminder: 'Salvar lembrete',
    cancel: 'Cancelar',
    pick: 'Escolher',
    never: 'Nunca',
    daily: 'Diário',
    weekly: 'Semanal',
    monthly: 'Mensal',
    yearly: 'Anual',
    custom: 'Personalizado',
    everyWeekday: day => `Cada ${day}`,
    customRepeat: 'Repetição personalizada',
    tryDateLike: 'Tente uma data como "Seg, 17 ago".',
    atTheTime: 'Na hora',
    in30Min: 'Em 30 minutos',
    in1Hour: 'Em 1 hora',
    pickTime: 'Escolher horário',
    voiceDesc_warm: 'Calorosa e serena',
    voiceDesc_buttery: 'Profunda e firme',
    voiceDesc_airy: 'Leve e vivaz',
    voiceDesc_bold: 'Direta e enérgica',
    voiceDesc_mellow: 'Suave e tranquila',
    aboutTagline: 'Lembretes serenos & foco consciente',
    philosophy: 'Filosofia',
    philosophyDesc: 'Myngian é um companheiro sereno feito para proteger sua atenção. Sem alarmes invasivos, fala com voz humana na hora certa.',
    coreFeatures: 'Recursos principais',
    featVoiceTitle: 'Lembretes falados & notas de voz',
    featVoiceDesc: 'Cadência natural ou gravados com sua própria voz.',
    featSoundTitle: 'Sons ambientes',
    featSoundDesc: 'Áudios calmantes para foco profundo.',
    featReflectTitle: 'Reflexão sem culpa',
    featReflectDesc: 'Um resumo que celebra a presença acima da perfeição.',
    connectSocial: 'Conecte-se com o Myngian',
    craftedForCalm: 'Feito com carinho para mentes calmas.',
    minutes: 'minutos',
    soundBrownNoise: 'Ruído marrom',
    soundSoftRain: 'Chuva suave',
    soundLoFi: 'Calor Lo-Fi',
    soundStream: 'Riacho na floresta',
    soundSilent: 'Silencioso',
    editReminder: 'Editar lembrete',
    reminder: 'Lembrete',
    startsWhen: 'Quando começa?',
    pickDate: 'Escolher data',
    remindMe: 'Lembrar-me',
    placeholderTask: 'ex. Ligar para a mãe amanhã às 16h',
    attachVoiceNote: 'Anexar nota de voz pessoal',
    personalVoiceNote: 'Nota de voz pessoal',
    recordingAttached: 's de gravação anexada',
    recordingTapStop: 'Gravando',
    tapToStop: 'Toque para parar',
    reminderFiresAt: 'Lembrete soará às',
    status: 'Status',
    upcomingSingle: 'Próximo',
    completedSingle: 'Concluído',
    missedSingle: 'Perdido',
    snoozedSingle: 'Adiado',
    playVoiceNote: 'Tocar nota de voz',
    hearReminder: 'Ouvir lembrete',
    remindAgain: 'Lembrar novamente',
    notToday: 'Hoje não',
    done: 'Pronto',
    deleteReminder: 'Excluir lembrete',
    deleteConfirmTitle: 'Excluir lembrete?',
    deleteConfirmDesc: 'Isso o removerá da sua lista.',
    delete: 'Excluir',
    snooze: 'Adiar',
    snoozeFor: 'Adiar por',
    orPickTime: 'Ou escolha um horário',
    snooze10m: '10 minutos',
    snooze30m: '30 minutos',
    snooze1h: '1 hora',
    remindAgainTitle: 'Lembrar novamente em',
    itsTime: 'É hora',
    listeningBadge: 'Ouvindo: diga "Pronto", "Adiar 5 minutos" ou "Hoje não"',
    autoTheme: 'Automático',
    voiceReminders: 'Lembretes de voz',
    auditionDelivery: 'Testar anúncio de lembrete',
    pace: 'Ritmo',
    slow: 'Lento',
    normal: 'Normal',
    fast: 'Rápido',
    defaultTiming: 'Horário padrão de lembrete',
    whatRecallDoes: 'O que o Myngian faz',
    aboutRecallDesc: 'Myngian é um companheiro sereno feito para proteger sua atenção. Sem alarmes invasivos, fala com voz humana na hora certa.',
    allowReminderAlerts: 'Permitir alertas de lembrete',
    allowAlertsDesc: 'Deixe o Myngian ativar sua tela e alertá-lo na hora certa.',
    alertOnLockScreen: 'Alertas na tela de bloqueio e sobre outros apps',
    spokenAndVoiceMemos: 'Lembretes falados e notas pessoais',
    allowAlertsBtn: 'Permitir alertas',
    maybeLater: 'Talvez mais tarde',
    phoneStatus: 'Status do telefone',
    allowedActive: 'Permitido e ativo',
    blockedByBrowser: 'Bloqueado pelo navegador',
    notEnabled: 'Não ativado',
    allowAlertsNow: 'Permitir alertas agora',
    sendTestReminder: 'Enviar lembrete de teste',
    testSoundVoice: 'Testar som e voz',
    doneBtn: 'Pronto',
    tonight: 'Hoje à noite',
    weekSoFarPlanned: n => `Semana até agora: ${n} lembretes planejados.`,
    completedWeekSummary: (done, total) => `Você concluiu ${done} das ${total} tarefas que planejou esta semana.`,
    completedWeekEmpty: "Você ainda não completou nada esta semana. Quando estiver pronto, vamos dar um pequeno passo juntos.",
    spanSoFarPlanned: (n, period) => `${period} até agora: ${n} lembretes planejados.`,
    completedSpanSummary: (done, total, period) => `Você concluiu ${done} das ${total} tarefas que planejou neste ${period}.`,
    completedSpanEmpty: period => `Você ainda não completou nada neste ${period}. Quando estiver pronto, vamos dar um pequeno passo juntos.`,
    insightEmpty: 'Conclua lembretes esta semana e seu resumo consolidado aparecerá aqui.',
    insightMorning: 'Suas manhãs costumam fluir melhor do que suas noites.',
    insightEvening: 'Suas noites costumam fluir melhor do que suas manhãs.',
    insightEven: 'Manhãs e noites estão bem equilibradas até agora.',
    insightFew: 'Passos constantes fazem diferença. Cada lembrete concluído importa.',
    insightMany: 'Você manteve uma ótima consistência nesta semana. Parabéns.',
    insightManySpan: period => `Você manteve uma ótima consistência neste ${period}. Parabéns.`,
    testAlertSpeech: 'Este é um lembrete de teste do Myngian. Tudo está pronto.',
    testAlertTitle: 'Alerta de teste do Myngian',
    testAlertBody: 'Seus lembretes vão te avisar assim. Toque para abrir.',
    saveToVault: 'Salvar no Cofre de Ideias',
    savedThoughts: 'Cofre de Ideias',
    vaultEmpty: 'Nada salvo aqui ainda.',
    vaultHint: 'Guarde um pensamento aqui até você estar pronto.',
    vaultPlaceholder: 'Escreva um pensamento para guardar',
    saveThought: 'Salvar pensamento',
    vaultCount: n => n === 1 ? '1 pensamento salvo' : `${n} pensamentos salvos`,
    aiTimed: 'Agendado por IA',
    inSession: 'Em sessão',
    tapTimeToEdit: 'Toque no tempo para editar a duração',
    pause: 'Pausar',
    resume: 'Retomar',
    hour: 'Hora',
    minute: 'Minuto',
    soundBrownNoiseDesc: 'Som grave e relaxante de baixa frequência para concentração profunda',
    soundSoftRainDesc: 'Sintetizador de chuva suave e constante para aliviar a tensão mental',
    soundLoFiDesc: 'Acordes analógicos suaves para fluxo criativo',
    soundStreamDesc: 'Água cristalina correndo suavemente pela floresta',
    soundSilentDesc: 'Contagem regressiva silenciosa e serena sem áudio ambiente',
    alertsPermissionsDesc: 'Verifique se o Myngian tem permissão para alertá-lo e exibir lembretes no seu telefone na hora certa.',
    howToAllowAndDraw: 'Como permitir e exibir sobre outros apps',
    androidPermHeading: 'Android (Exibir sobre outros apps e segundo plano)',
    ifPromptMissed: 'Se perdeu o aviso',
    androidStep1: 'Toque no ícone de cadeado ao lado do endereço no Chrome > Permissões > Notificações > Permitir.',
    displayOverApps: 'Aparecer sobre outros apps',
    androidStep2: 'Abra Ajustes do celular > Aplicativos > Chrome (ou Myngian) > Exibir sobre outros aplicativos > Permitir.',
    neverMissAlerts: 'Nunca perca os alertas',
    androidStep3: 'Em Ajustes > Apps > Chrome (ou Myngian) > Bateria, selecione Irrestrito para que o Android não suspenda o Myngian.',
    iosPermHeading: 'iPhone (Tela bloqueada e banners)',
    iosStep1: 'Vá em Ajustes do iPhone > Safari (ou Chrome) > Notificações e ative Permitir Notificações.',
    iosStep2: 'Certifique-se de que Tela Bloqueada, Central de Notificações e Banners estejam marcados.',
    addToHomeScreen: 'Adicionar à Tela de Início',
    iosStep3: 'No Safari, toque no botão Compartilhar > Adicionar à Tela de Início para ter a melhor experiência.',
    theme_light: 'Claro',
    theme_dark: 'Escuro',
    detected: 'Detectado',
    tapToApply: 'Toque para aplicar',
    permissions: 'Permissões',
    permDesc: 'Ative as permissões para que o Myngian alerte no horário, ouça comandos por voz e continue ativo em segundo plano.',
    permNotifications: 'Alertas de notificação',
    permNotificationsSub: 'Sons, toques e avisos quando seus lembretes chegarem',
    permMic: 'Microfone e comandos de voz',
    permMicSub: 'Digitação por voz e ações com mãos livres (Feito, Adiar)',
    permOverlay: 'Exibir sobre outros aplicativos',
    permOverlaySub: 'Exibe lembretes em tela cheia quando vencerem',
    permBattery: 'Bateria irrestrita',
    permBatterySub: 'Mantém lembretes e timers de foco confiáveis em segundo plano',
    manage: 'Gerenciar',
    openingSettings: 'Abrindo configurações do celular...'
  },
  yo: {
    cycleDay: n => `Ọjọ́ ${n}`,
    cycleDayToday: n => `Ọjọ́ ${n} · Òní`,
    cycleDays: n => `ọjọ́ ${n}`,
    headsUpMinutes: n => `ìṣẹ́jú ${n}`,
    headsUpBody: (mins, task) => `Ní ìṣẹ́jú ${mins}: ${task}. Díẹ̀ nínú àkókò láti múra.`,
    headsUpSpeech: (mins, task) => `Ní ìṣẹ́jú ${mins}, àkókò yóò tó láti ${task}. O lè bẹ̀rẹ̀ sí múra.`,
    everyWeekday: day => `Gbogbo ${day}`,
    playingReflectionToast: name => `Ń ṣeré ìṣàròyé ọ̀sẹ̀ ní ohùn ${name}…`,
    weekSoFarPlanned: n => `Ọ̀sẹ̀ títí di báyìí: ìrántí ${n} tí a ṣètò.`,
    completedWeekSummary: (done, total) => `O parí ${done} nínú ${total} ohun tí o ṣètò ní ọ̀sẹ̀ yìí.`,
    spanSoFarPlanned: (n, period) => `${period} títí di báyìí: ìrántí ${n} tí a ṣètò.`,
    completedSpanSummary: (done, total, period) => `O parí ${done} nínú ${total} ohun tí o ṣètò ní ${period} yìí.`,
    completedSpanEmpty: period => `O kò tíì parí ohunkóhun ní ${period} yìí. Nígbà tí o bá ṣetán, jẹ́ kí a bẹ̀rẹ̀ iṣẹ́ kékeré kan.`,
    insightManySpan: period => `O farahàn pẹ̀lú ìdúróṣinṣin ní ${period} yìí. Ó dára.`,
    vaultCount: n => n === 1 ? 'Èrò 1 tí a fi pamọ́' : `Èrò ${n} tí a fi pamọ́`,
    home: "Ilé",
    reflect: "Ṣàròyé",
    settings: "Ètò",
    goodMorning: "Ẹ káàárọ̀",
    goodAfternoon: "Ẹ káàsán",
    goodEvening: "Ẹ kúùrọ̀lẹ́",
    today: "Òní",
    tomorrow: "Ọ̀la",
    emptyTitle: "Kò sí ohun tí a ṣètò síbẹ̀.",
    emptySub: "Fi ohun tí o fẹ́ kí Myngian rántí kun un.",
    splashLine: "Sọ ọ́ lẹ́ẹ̀kan. Rántí i nígbà tí o bá nílò rẹ̀.",
    onboardSkip: "Fò",
    onboardBack: "Padà",
    onboardNext: "Tẹ̀síwájú",
    onboardStart: "Bẹ̀rẹ̀",
    onboard1Title: "Sọ ọ́ lẹ́ẹ̀kan",
    onboard1Lead: "Sọ ọ́",
    onboard1Accent: "lẹ́ẹ̀kan",
    onboard1Body: "Sọ fún Myngian ohun tí o fẹ́ rántí. Sọ ọ́, tàbí kọ ọ́.",
    onboard2Title: "Gbọ́ ọ pẹ̀lú ìrọ̀rùn",
    onboard2Lead: "Gbọ́ ọ",
    onboard2Accent: "pẹ̀lú ìrọ̀rùn",
    onboard2Body: "Ní àkókò tí o yàn, Myngian yóò sọ ìrántí náà ní ohùn tútù.",
    onboard3Title: "Pa ohun tó ṣe pàtàkì mọ́",
    onboard3Lead: "Pa ohun tó",
    onboard3Accent: "ṣe pàtàkì mọ́",
    onboard3Body: "Fi èrò pamọ́ fún ìgbà míì, kí o sì wo ọ̀sẹ̀ rẹ nígbà tí o bá fẹ́.",
    onboardProfileTitle: "Kí ni kí a máa pè ọ́?",
    onboardProfileBody: "Orúkọ rẹ wà lórí fóònù yìí. Myngian ń lò ó nìkan nígbà tí ó bá kí ọ.",
    onboardNameLabel: "Orúkọ rẹ",
    onboardNamePlaceholder: "Tẹ orúkọ rẹ",
    onboardNameNeeded: "Fi orúkọ rẹ kun un kí o tó tẹ̀síwájú.",
    onboardLangLabel: "Èdè",
    onboardLangTitle: "Yan èdè rẹ",
    onboardLangBody: "Myngian yóò lo èdè yìí lórí fóònù yìí.",
    onboardAccountTitle: "Pa èyí mọ́ lórí fóònù rẹ",
    onboardAccountBody: "Tẹ̀síwájú pẹ̀lú Google, tàbí kí o pa gbogbo rẹ̀ mọ́ lórí fóònù yìí. Ìrántí yóò wà níbí lọ́nà méjèèjì.",
    onboardSignUp: "Tẹ̀síwájú pẹ̀lú Google",
    onboardSignIn: "Wọlé",
    onboardGuest: "Tẹ̀síwájú láìsí Wíwọlé",
    onboardEmailLabel: "Ímeèlì",
    onboardEmailPlaceholder: "you@email.com",
    onboardEmailNeeded: "Fi ímeèlì kun un kí o tó tẹ̀síwájú.",
    onboardAccountSave: "Fi pamọ́ kí o sì tẹ̀síwájú",
    guestWarnTitle: "Pa èyí mọ́ lórí fóònù yìí?",
    guestWarnBody: "Láìsí wíwọlé, a ó pa ìrántí àti èrò rẹ mọ́ lórí fóònù yìí nìkan. Bí o bá sọ fóònù nù tàbí yọ app náà, o lè pàdánù àwọn data náà.",
    guestWarnContinue: "Tẹ̀síwájú láìsí Wíwọlé",
    profileTitle: "Profaili",
    profileSave: "Fi pamọ́",
    profileLocalOnly: "O kò tíì wọlé. Data rẹ wà lórí fóònù yìí nìkan.",
    profileLinkGoogle: "So àkáǹtì Google pọ̀",
    profileEmailLabel: "Ímeèlì",
    googleSignInUnavailable: "Wíwọlé Google kò tíì ṣètò lórí ẹ̀dà yìí.",
    googleSignInFailed: "Wíwọlé Google kò parí.",
    googleSignInCanceled: "A fagilee wíwọlé Google.",
    deleteAfterRing: "Yọ ọ́ kúrò lẹ́yìn tí ó bá dún",
    deleteAfterRingSub: "Yọ ìrántí ẹ̀ẹ̀kan kúrò nínú àtòjọ lẹ́yìn tí o bá parí rẹ̀.",
    speakReminder: "Sọ ìrántí náà",
    speakShort: "Sọ",
    cycleRepeat: "Yíyípo",
    cycleRepeatTitle: "Yíyípo tó ń yípadà",
    cycleLength: "Gígùn yíyípo",
    cycleStart: "Ó bẹ̀rẹ̀",
    cycleOff: "Pípa",
    cycleNeedDay: "Tan ó kéré tán ọjọ́ kan nínú yíyípo.",
    headsUpTitle: "Ìkìlọ̀ ṣáájú",
    headsUpOff: "Pípa",
    reflectWeek: "Ọ̀sẹ̀",
    reflectMonth: "Oṣù",
    reflectYear: "Ọdún",
    reflectEarlier: "Tẹ́lẹ̀",
    reflectLater: "Nígbà míì",
    reflectDoneList: "Tí a parí",
    reflectNoneDone: "Kò sí ohun tí a parí nínú àkókò yìí síbẹ̀.",
    addReminder: "Fi ìrántí kun un",
    addReminderDesc: "Ìkìlọ̀ ohùn ní àkókò gangan tí o nílò rẹ̀",
    startFocus: "Bẹ̀rẹ̀ ìdojúkọ",
    startFocusDesc: "Ìfarabalẹ̀ pẹ̀lú ohùn àyíká tó tútù",
    saveThoughtOption: "Fi èrò pamọ́",
    saveThoughtDesc: "Pa á mọ́ nínú Thought Vault títí o fi ṣetán.",
    createMenuHint: "Yan ohun tí o fẹ́ fi kun un.",
    thisWeek: "Ọ̀sẹ̀ yìí",
    seeHowWent: "Wo bí nǹkan ṣe rí",
    view: "Wo",
    upcoming: "Tó ń bọ̀",
    completed: "Tí a parí",
    allCaughtUp: "O ti dé òpin. Fi ohun tí o fẹ́ rántí kun un.",
    nothingCompleted: "Kò sí ohun tí a parí lónìí síbẹ̀.",
    missedTap: "Ó ti kọjá, tẹ̀ ẹ́ láti tún wo",
    snoozed: "A dá a dúró",
    voice: "Ohùn",
    theme: "Àwọ̀",
    appearance: "Ìrísí",
    themeSystem: "Ètò ẹ̀rọ",
    fontStyle: "Ìrísí lẹ́tà",
    fontDefault: "Àtẹ̀yìnwá",
    fontSystem: "Ètò ẹ̀rọ",
    textSize: "Ìwọ̀n ọ̀rọ̀",
    textSmaller: "Kékeré sí i",
    textSmallest: "Kékeré jùlọ",
    textSizeDefault: "Àtẹ̀yìnwá",
    textLarger: "Tóbi sí i",
    textLargest: "Tóbi jùlọ",
    language: "Èdè",
    notificationAlerts: "Ìkìlọ̀ ìfitónilétí",
    alertsPermissions: "Ìkìlọ̀ àti àṣẹ fóònù",
    aboutRecall: "Nípa Myngian",
    allowed: "A gbà á láàyè",
    howToAllow: "Bí a ṣe lè gbà á láàyè",
    notifOffBanner: "Ìfitónilétí ti pa. Tẹ̀ ẹ́ láti wo ètò fóònù àti àṣẹ.",
    focusMode: "Ipo ìdojúkọ",
    readyToFocus: "Ṣetán láti dojúkọ",
    focusDuration: "Àkókò ìdojúkọ",
    ambientSoundscape: "Ohùn àyíká",
    startFocusSession: "Bẹ̀rẹ̀ ìdojúkọ",
    endFocusSession: "Parí ìdojúkọ",
    focusPaused: "Ìdojúkọ dúró",
    focusComplete: "Ìdojúkọ ti parí",
    focusMindfulTitle: "Ìdojúkọ pẹ̀lẹ́",
    focusMindfulDesc: "Myngian ń dáàbò bo ìdojúkọ rẹ pẹ̀lú ohùn àyíká tó tútù. Nígbà tí o bá parí, o lè padà sí iṣẹ́ rẹ pẹ̀lú agbára tuntun.",
    yourWeek: "Ọ̀sẹ̀ rẹ",
    remindersCount: "ìrántí",
    completedStat: "TÍ A PARÍ",
    snoozedStat: "TÍ A DÁ DÚRÓ",
    missedStat: "TÓ KỌJÁ",
    hearReflection: "Gbọ́ ìṣàròyé ọ̀sẹ̀",
    pauseReflection: "Dá ìṣàròyé dúró",
    reflectionPausedToast: "Ìṣàròyé ọ̀sẹ̀ ti dúró.",
    mindfulMomentum: "Ìtẹ̀síwájú pẹ̀lẹ́",
    mindfulMomentumDesc: "Myngian ń wọn ìfarahàn, kì í ṣe pípé. Bóyá o parí, o dá a dúró, tàbí o tún ṣètò rẹ̀, o fún ohun tó ṣe pàtàkì ní àkíyèsí.",
    newReminder: "Ìrántí tuntun",
    whatToRemember: "Kí ni o fẹ́ rántí?",
    when: "Nígbà wo",
    alert: "Ìkìlọ̀",
    repeat: "Tún un ṣe",
    saveReminder: "Fi ìrántí pamọ́",
    cancel: "Fagilee",
    pick: "Yan",
    never: "Láíláí",
    daily: "Ojoojúmọ́",
    weekly: "Ọ̀sọ̀ọ̀sẹ̀",
    monthly: "Oṣooṣù",
    yearly: "Ọdọọdún",
    custom: "Àṣàyàn",
    customRepeat: "Àtúnṣe àṣàyàn",
    tryDateLike: "Gbìyànjú ọjọ́ bíi \"Ajé, Ògún 17\".",
    atTheTime: "Ní àkókò náà",
    in30Min: "Ní ìṣẹ́jú 30",
    in1Hour: "Ní wákàtí 1",
    pickTime: "Yan àkókò",
    voiceDesc_warm: "Tútù àti rírọ̀",
    voiceDesc_buttery: "Jinlẹ̀ àti dídán",
    voiceDesc_airy: "Mímọ́ àti fífẹ́",
    voiceDesc_bold: "Lágbára àti kíákíá",
    voiceDesc_mellow: "Rírọ̀ àti pẹ̀lẹ́",
    aboutTagline: "Ìrántí dákẹ́ àti ìdojúkọ pẹ̀lẹ́",
    philosophy: "Ìmọ̀ ìpilẹ̀",
    philosophyDesc: "Myngian jẹ́ ọ̀rẹ́ ìrántí tó tútù tí a ṣe láti dáàbò bo àkíyèsí rẹ. Dípò ìró tó ga, kíka ọjọ́, tàbí àtòjọ iṣẹ́ tó pọ̀, Myngian ń bá ọ sọ̀rọ̀ ní ohùn ènìyàn ní àkókò tí o ṣètò, ó ń kì ọ́ lẹ́ẹ̀kan, láìsí ìdàrúdàpọ̀.",
    coreFeatures: "Àwọn ẹ̀yà pàtàkì",
    featVoiceTitle: "Ìrántí ohùn àti àkọsílẹ̀ ohùn",
    featVoiceDesc: "Pẹ̀lú ìlànà àti ohùn àdánidá, tàbí tí a gba sílẹ̀ ní ohùn rẹ gẹ́gẹ́ bí àkọsílẹ̀ ohùn.",
    featSoundTitle: "Ohùn àyíká",
    featSoundDesc: "Ohùn tí a ṣe (Ariwo Brown, Òjò Pẹ̀lẹ́, Lo-Fi Gbona, Odò Igbo) láti jẹ́ kí o dúró ní àárín nígbà ìdojúkọ.",
    featReflectTitle: "Ìṣàròyé pẹ̀lẹ́",
    featReflectDesc: "Àkópọ̀ ọ̀sẹ̀ tó ń bu ọlá fún ìfarahàn ju pípé lọ, bóyá o parí, o dá a dúró, tàbí o tún ṣètò rẹ̀.",
    connectSocial: "Bá Myngian sọ̀rọ̀",
    craftedForCalm: "A ṣe é pẹ̀lú ìtọ́jú fún ọkàn tó tútù.",
    minutes: "ìṣẹ́jú",
    soundBrownNoise: "Ariwo Brown",
    soundSoftRain: "Òjò Pẹ̀lẹ́",
    soundLoFi: "Lo-Fi Gbona",
    soundStream: "Odò Igbo",
    soundSilent: "Dákẹ́",
    editReminder: "Ṣàtúnṣe ìrántí",
    reminder: "Ìrántí",
    startsWhen: "Ó bẹ̀rẹ̀ nígbà wo?",
    pickDate: "Yan ọjọ́",
    remindMe: "Rántí mi",
    placeholderTask: "àpẹẹrẹ Pe Màmá lọ́la ní 4pm",
    attachVoiceNote: "So àkọsílẹ̀ ohùn tirẹ mọ́ ọn",
    personalVoiceNote: "Àkọsílẹ̀ Ohùn Tirẹ",
    recordingAttached: "s àkọsílẹ̀ tí a so mọ́",
    recordingTapStop: "Ń gba sílẹ̀",
    tapToStop: "Tẹ̀ ẹ́ láti dáwọ́ dúró",
    reminderFiresAt: "Ìrántí yóò dún ní",
    status: "Ipò",
    upcomingSingle: "Tó ń bọ̀",
    completedSingle: "Tí a parí",
    missedSingle: "Tó kọjá",
    snoozedSingle: "Tí a dá dúró",
    playVoiceNote: "Ṣeré àkọsílẹ̀ ohùn",
    hearReminder: "Gbọ́ ìrántí",
    remindAgain: "Tún rántí mi",
    notToday: "Kì í ṣe lónìí",
    done: "Ó ti parí",
    deleteReminder: "Pa ìrántí rẹ́",
    deleteConfirmTitle: "Pa ìrántí rẹ́?",
    deleteConfirmDesc: "Èyí yóò yọ ọ́ kúrò nínú àtòjọ rẹ.",
    deleteThoughtTitle: "Pa èrò yìí rẹ́?",
    deleteThoughtDesc: "Èyí yóò yọ ọ́ kúrò nínú Thought Vault.",
    delete: "Pa á rẹ́",
    snooze: "Dá a dúró",
    snoozeFor: "Dá a dúró fún",
    orPickTime: "Tàbí yan àkókò",
    snooze10m: "Ìṣẹ́jú 10",
    snooze30m: "Ìṣẹ́jú 30",
    snooze1h: "Wákàtí 1",
    remindAgainTitle: "Tún rántí mi ní",
    itsTime: "Àkókò ti tó",
    listeningBadge: "Ń gbọ́: sọ \"Ó ti parí\", \"Dá a dúró fún ìṣẹ́jú 5\", tàbí \"Kì í ṣe lónìí\"",
    autoTheme: "Aládàáṣe",
    voiceReminders: "Ìrántí ohùn",
    auditionDelivery: "Gbọ́ bí ìrántí ṣe ń jáde",
    pace: "Ìyára",
    slow: "Lọ́ra",
    normal: "Déédé",
    fast: "Yára",
    defaultTiming: "Àkókò ìrántí àtẹ̀yìnwá",
    whatRecallDoes: "Ohun tí Myngian ń ṣe",
    aboutRecallDesc: "Myngian jẹ́ ọ̀rẹ́ ìrántí tó tútù tí a ṣe láti dáàbò bo àkíyèsí rẹ. Dípò ìró tó ga, kíka ọjọ́, tàbí àtòjọ iṣẹ́ tó pọ̀, Myngian ń bá ọ sọ̀rọ̀ ní ohùn ènìyàn ní àkókò tí o ṣètò, ó ń kì ọ́ lẹ́ẹ̀kan, láìsí ìdàrúdàpọ̀.",
    allowReminderAlerts: "Gba ìkìlọ̀ ìrántí láàyè",
    allowAlertsDesc: "Jẹ́ kí Myngian jí ojú ìwòran rẹ kí ó sì kì fóònù rẹ nígbà tí àkókò bá tó fún ohun tó ṣe pàtàkì.",
    alertOnLockScreen: "Ìkìlọ̀ lórí ojú ìtìbọn àti lórí àwọn ohun èlò míì",
    spokenAndVoiceMemos: "Ìrántí ohùn àti àkọsílẹ̀ ohùn tirẹ",
    allowAlertsBtn: "Gba ìkìlọ̀ ìrántí láàyè",
    maybeLater: "Bóyá nígbà míì",
    phoneStatus: "Ipò fóònù",
    allowedActive: "A gbà á láàyè, ó sì ń ṣiṣẹ́",
    blockedByBrowser: "Aṣàwákiri ti dí i",
    notEnabled: "Kò tíì ṣiṣẹ́",
    allowAlertsNow: "Gba ìkìlọ̀ láàyè báyìí",
    sendTestReminder: "Fi ìrántí ìdánwò ránṣẹ́",
    testSoundVoice: "Dán ohùn àti ohùn wò",
    doneBtn: "Ó ti parí",
    tonight: "Alẹ́ yìí",
    completedWeekEmpty: "O kò tíì parí ohunkóhun ní ọ̀sẹ̀ yìí. Nígbà tí o bá ṣetán, jẹ́ kí a bẹ̀rẹ̀ iṣẹ́ kékeré kan.",
    insightEmpty: "Parí ìrántí ní ọ̀sẹ̀ yìí, àkópọ̀ rẹ yóò farahàn níbí.",
    insightMorning: "Òwúrọ̀ rẹ máa ń rọrùn ju ìrọ̀lẹ́ rẹ lọ.",
    insightEvening: "Ìrọ̀lẹ́ rẹ máa ń rọrùn ju òwúrọ̀ rẹ lọ.",
    insightEven: "Òwúrọ̀ àti ìrọ̀lẹ́ fẹ́rẹ̀ẹ́ dọ́gba títí di báyìí.",
    insightFew: "Ìgbésẹ̀ tó dúró ń kó jọ. Gbogbo ìrántí tí o tẹ̀lé ni ó ṣe pàtàkì.",
    insightMany: "O farahàn pẹ̀lú ìdúróṣinṣin ní ọ̀sẹ̀ yìí. Ó dára.",
    testAlertSpeech: "Èyí ni ìrántí ìdánwò láti ọ̀dọ̀ Myngian. Ohun gbogbo ti ṣetán.",
    testAlertTitle: "Ìkìlọ̀ Ìdánwò Myngian",
    testAlertBody: "Ìrántí rẹ yóò kì ọ́ báyìí. Tẹ̀ ẹ́ láti ṣí i.",
    saveToVault: "Fi pamọ́ sí Thought Vault",
    savedThoughts: "Thought Vault",
    vaultEmpty: "Kò sí ohun tí a fi pamọ́ níbí síbẹ̀.",
    vaultHint: "Pa èrò kan mọ́ níbí títí o fi ṣetán fún un.",
    vaultPlaceholder: "Kọ èrò tí o fẹ́ pa mọ́",
    saveThought: "Fi èrò pamọ́",
    vaultNeedText: "Kọ èrò kan ná.",
    aiTimed: "AI ṣètò àkókò",
    inSession: "Nínú ìpàdé",
    tapTimeToEdit: "Tẹ àkókò láti ṣàtúnṣe gígùn",
    pause: "Dúró",
    resume: "Tẹ̀síwájú",
    hour: "Wákàtí",
    minute: "Ìṣẹ́jú",
    soundBrownNoiseDesc: "Ariwo ìsàlẹ̀ tó tútù fún ìdojúkọ jíjinlẹ̀",
    soundSoftRainDesc: "Òjò pẹ̀lẹ́ láti dín ìdààmú ọkàn kù",
    soundLoFiDesc: "Ohùn analogu tó gbona fún ṣíṣàn ìmọ̀ ẹdá",
    soundStreamDesc: "Omi tó ń sàn nípasẹ̀ igbó",
    soundSilentDesc: "Ìkà àkókò dákẹ́ láìsí ohùn àyíká",
    alertsPermissionsDesc: "Rí i dájú pé Myngian ní àṣẹ láti kì ọ́ kí ó sì fi ìrántí hàn lórí fóònù rẹ nígbà tí àkókò bá tó.",
    howToAllowAndDraw: "Bí a ṣe lè gbà á láàyè kí ó sì farahàn lórí àwọn ohun èlò",
    androidPermHeading: "Android (Ìfihàn Lórí Àwọn Ohun Èlò àti Ẹ̀yìn)",
    ifPromptMissed: "Tí ìbéèrè bá kọjá",
    androidStep1: "Tẹ àmì tìtì lẹ́gbẹ̀ẹ́ àdírẹ́sì ojú òpó nínú Chrome > Àṣẹ > Ìfitónilétí > Gba láàyè.",
    displayOverApps: "Farahàn lórí àwọn ohun èlò míì",
    androidStep2: "Ṣí Ètò fóònù > Àwọn ohun èlò > Chrome (tàbí Myngian) > Farahàn lórí àwọn ohun èlò míì > Gba láàyè.",
    neverMissAlerts: "Má ṣe padà nù ìkìlọ̀",
    androidStep3: "Nínú Ètò > Àwọn ohun èlò > Chrome (tàbí Myngian) > Bátìrì, yan Unrestricted kí Android má bàa sùn Myngian nígbà tí a bá tì í.",
    iosPermHeading: "iPhone (Ojú ìtìbọn àti àmì)",
    iosStep1: "Lọ sí Ètò iPhone > Safari (tàbí Chrome) > Ìfitónilétí kí o sì tan Gba Ìfitónilétí.",
    iosStep2: "Rí i dájú pé Ojú ìtìbọn, Ilé Ìfitónilétí, àti Àmì ni a sàmì sí.",
    addToHomeScreen: "Fi kun Ojú Ìbẹ̀rẹ̀",
    iosStep3: "Nínú Safari, tẹ bọ́tìnì Pín > Fi kun Ojú Ìbẹ̀rẹ̀ fún ìrírí tó dára jùlọ.",
    theme_light: "Ìmọ́lẹ̀",
    theme_dark: "Òkùnkùn",
    detected: "A rí i",
    tapToApply: "Tẹ̀ ẹ́ láti lò ó",
    permissions: "Àṣẹ",
    permDesc: "Tan àṣẹ kí Myngian lè kì ọ́ ní àkókò, gbọ́ láìfọwọ́kan, kí ó sì dúró ní ẹ̀yìn.",
    permNotifications: "Ìkìlọ̀ ìfitónilétí",
    permNotificationsSub: "Ìró, ìdún, àti àmì nígbà tí ìrántí rẹ bá tó",
    permMic: "Gbohùngbohùn àti àṣẹ ohùn",
    permMicSub: "Títẹ ohùn àti ìṣe ohùn láìfọwọ́kan (Ó ti parí, Dá a dúró)",
    permOverlay: "Farahàn lórí àwọn ohun èlò míì",
    permOverlaySub: "Ó ń fi ìrántí ojú ìwòran kíkún hàn nígbà tí ó bá tó",
    permBattery: "Bátìrì láìsí ìdíwọ̀n",
    permBatterySub: "Ó ń jẹ́ kí ìrántí àti aago ìdojúkọ ṣiṣẹ́ dáadáa ní ẹ̀yìn",
    manage: "Ṣàkóso",
    openingSettings: "Ń ṣí ètò fóònù...",
  },
  ig: {
    cycleDay: n => `Ụbọchị ${n}`,
    cycleDayToday: n => `Ụbọchị ${n} · Taa`,
    cycleDays: n => `ụbọchị ${n}`,
    headsUpMinutes: n => `nkeji ${n}`,
    headsUpBody: (mins, task) => `N'ime nkeji ${mins}: ${task}. Obere oge iji kwadebe.`,
    headsUpSpeech: (mins, task) => `N'ime nkeji ${mins}, oge ga-eru ime ${task}. Ị nwere ike ịmalite ịkwadebe.`,
    everyWeekday: day => `Kwa ${day}`,
    playingReflectionToast: name => `Na-akpọ ntụgharị uche izu n'olu ${name}…`,
    weekSoFarPlanned: n => `Izu ruo ugbu a: ncheta ${n} e mere atụmatụ.`,
    completedWeekSummary: (done, total) => `I mechara ${done} n'ime ihe ${total} i mere atụmatụ n'izu a.`,
    spanSoFarPlanned: (n, period) => `${period} ruo ugbu a: ncheta ${n} e mere atụmatụ.`,
    completedSpanSummary: (done, total, period) => `I mechara ${done} n'ime ihe ${total} i mere atụmatụ na ${period} a.`,
    completedSpanEmpty: period => `Ị mechabeghị ihe ọ bụla na ${period} a. Mgbe ị dị njikere, ka anyị malite otu ọrụ nta.`,
    insightManySpan: period => `Ị bịara n'ụzọ kwụsiri ike na ${period} a. Ọ dị mma.`,
    vaultCount: n => n === 1 ? 'Echiche 1 echekwara' : `Echiche ${n} echekwara`,
    home: "Ụlọ",
    reflect: "Tulee",
    settings: "Ntọala",
    goodMorning: "Ụtụtụ ọma",
    goodAfternoon: "Ehihie ọma",
    goodEvening: "Mgbede ọma",
    today: "Taa",
    tomorrow: "Echi",
    emptyTitle: "Ọ dịghị ihe e mere atụmatụ.",
    emptySub: "Tinye ihe ị chọrọ ka Myngian cheta.",
    splashLine: "Kwuo ya otu ugboro. Cheta ya mgbe ị chọrọ ya.",
    onboardSkip: "Mafee",
    onboardBack: "Laghachi",
    onboardNext: "Gaa n'ihu",
    onboardStart: "Malite",
    onboard1Title: "Kwuo ya otu ugboro",
    onboard1Lead: "Kwuo ya",
    onboard1Accent: "otu ugboro",
    onboard1Body: "Gwa Myngian ihe ị chọrọ ichetara. Kwuo ya, ma ọ bụ dee ya.",
    onboard2Title: "Nụ ya nwayọọ",
    onboard2Lead: "Nụ ya",
    onboard2Accent: "nwayọọ",
    onboard2Body: "N'oge ị họọrọ, Myngian na-ekwu ncheta ahụ n'olu dị nwayọọ.",
    onboard3Title: "Debe ihe dị mkpa",
    onboard3Lead: "Debe ihe",
    onboard3Accent: "dị mkpa",
    onboard3Body: "Chekwaa echiche maka emechaa, ma lelee izu gị mgbe ị chọrọ.",
    onboardProfileTitle: "Gịnị ka anyị ga-akpọ gị?",
    onboardProfileBody: "Aha gị na-anọ n'ekwentị a. Myngian na-eji ya naanị mgbe ọ na-ekele gị.",
    onboardNameLabel: "Aha gị",
    onboardNamePlaceholder: "Dee aha gị",
    onboardNameNeeded: "Tinye aha gị ka ị gaa n'ihu.",
    onboardLangLabel: "Asụsụ",
    onboardLangTitle: "Họrọ asụsụ gị",
    onboardLangBody: "Myngian ga-eji asụsụ a n'ekwentị a.",
    onboardAccountTitle: "Debe nke a n'ekwentị gị",
    onboardAccountBody: "Gaa n'ihu na Google, ma ọ bụ debe ihe niile n'ekwentị a. Ncheta ga-anọ ebe a n'ụzọ abụọ ahụ.",
    onboardSignUp: "Gaa n'ihu na Google",
    onboardSignIn: "Banye",
    onboardGuest: "Gaa n'ihu na-enweghị nbanye",
    onboardEmailLabel: "Email",
    onboardEmailPlaceholder: "you@email.com",
    onboardEmailNeeded: "Tinye email ka ị gaa n'ihu.",
    onboardAccountSave: "Chekwaa ma gaa n'ihu",
    guestWarnTitle: "Debe nke a n'ekwentị a?",
    guestWarnBody: "Na-enweghị ịbanye, a na-echekwa ncheta na echiche gị naanị n'ekwentị a. Ọ bụrụ na ekwentị furu efu ma ọ bụ ị wepụ ngwa ahụ, ị nwere ike ịtụfu data ahụ.",
    guestWarnContinue: "Gaa n'ihu na-enweghị nbanye",
    profileTitle: "Profaịlụ",
    profileSave: "Chekwaa",
    profileLocalOnly: "Ị banyeghị. Data gị na-anọ naanị n'ekwentị a.",
    profileLinkGoogle: "Jikọọ akaụntụ Google",
    profileEmailLabel: "Email",
    googleSignInUnavailable: "Ịbanye Google adịbeghị na mbipụta a.",
    googleSignInFailed: "Ịbanye Google emechaghị.",
    googleSignInCanceled: "A kagburu ịbanye Google.",
    deleteAfterRing: "Wepụ mgbe ọ dachara",
    deleteAfterRingSub: "Wepụ ncheta otu ugboro na ndepụta mgbe ị mechara ya.",
    speakReminder: "Kwuo ncheta ahụ",
    speakShort: "Kwuo",
    cycleRepeat: "Okirikiri",
    cycleRepeatTitle: "Okirikiri na-agbanwe",
    cycleLength: "Ogologo okirikiri",
    cycleStart: "Na-amalite",
    cycleOff: "Gbanyụọ",
    cycleNeedDay: "Gbanye opekata mpe otu ụbọchị n'okirikiri.",
    headsUpTitle: "Ọkwa tupu oge",
    headsUpOff: "Gbanyụọ",
    reflectWeek: "Izu",
    reflectMonth: "Ọnwa",
    reflectYear: "Afọ",
    reflectEarlier: "Nke gara aga",
    reflectLater: "Nke ọzọ",
    reflectDoneList: "Emechara",
    reflectNoneDone: "Ọ dịghị ihe emechara n'oge a.",
    addReminder: "Tinye ncheta",
    addReminderDesc: "Ịdọ aka ná ntị n'olu n'oge ị chọrọ ya",
    startFocus: "Malite nlebara anya",
    startFocusDesc: "Ịtụgharị uche n'oge yana ụda gburugburu dị nwayọọ",
    saveThoughtOption: "Chekwaa echiche",
    saveThoughtDesc: "Debe ya na Thought Vault ruo mgbe ị dị njikere.",
    createMenuHint: "Họrọ ihe ị chọrọ itinye.",
    thisWeek: "Izu a",
    seeHowWent: "Lee otú ihe si gaa",
    view: "Lee",
    upcoming: "Na-abịa",
    completed: "Emechara",
    allCaughtUp: "I mechara ihe niile. Tinye ihe ị chọrọ ichetara.",
    nothingCompleted: "Ọ dịghị ihe emechara taa.",
    missedTap: "Oge agafeela, kpatụ ka ị lelee",
    snoozed: "E tinyere n'akụkụ",
    voice: "Olu",
    theme: "Ụcha",
    appearance: "Ọdịdị",
    themeSystem: "Sistemụ",
    fontStyle: "Ụdị mkpụrụedemede",
    fontDefault: "Ndabara",
    fontSystem: "Sistemụ",
    textSize: "Nha ederede",
    textSmaller: "Obere",
    textSmallest: "Kacha nta",
    textSizeDefault: "Ndabara",
    textLarger: "Nnukwu",
    textLargest: "Kacha ukwuu",
    language: "Asụsụ",
    notificationAlerts: "Ịma ọkwa",
    alertsPermissions: "Ịma ọkwa na ikike ekwentị",
    aboutRecall: "Banyere Myngian",
    allowed: "Ekwenyere",
    howToAllow: "Otu esi ekwenye",
    notifOffBanner: "Ịma ọkwa agbanyụọla. Kpatụ ka ị lee ntọala ekwentị na ikike.",
    focusMode: "Ọnọdụ nlebara anya",
    readyToFocus: "Dị njikere ilebara anya",
    focusDuration: "Ogologo nlebara anya",
    ambientSoundscape: "Ụda gburugburu",
    startFocusSession: "Malite nlebara anya",
    endFocusSession: "Kwụsị nlebara anya",
    focusPaused: "Nlebara anya akwụsịla",
    focusComplete: "Nlebara anya agwụla",
    focusMindfulTitle: "Nlebara anya nwayọọ",
    focusMindfulDesc: "Myngian na-echekwa nlebara anya gị site n'ụda gburugburu dị nwayọọ. Mgbe ị mechara, ị nwere ike ịlaghachi n'ọrụ gị n'ike ọhụrụ.",
    yourWeek: "Izu gị",
    remindersCount: "ncheta",
    completedStat: "EMECHARA",
    snoozedStat: "ETINYERE N'AKỤKỤ",
    missedStat: "AGAFELA",
    hearReflection: "Nụ ntụgharị uche izu",
    pauseReflection: "Kwụsịtụ ntụgharị uche",
    reflectionPausedToast: "Ntụgharị uche izu akwụsịla.",
    mindfulMomentum: "Ọganihu nwayọọ",
    mindfulMomentumDesc: "Myngian na-atụ ịnọ, ọ bụghị izuoke. Ma ị mechara, tinyere n'akụkụ, ma ọ bụ hazie ọzọ, i nyere ihe dị mkpa uche.",
    newReminder: "Ncheta ọhụrụ",
    whatToRemember: "Gịnị ka ị chọrọ ichetara?",
    when: "Kedu mgbe",
    alert: "Ịma ọkwa",
    repeat: "Megharịa",
    saveReminder: "Chekwaa ncheta",
    cancel: "Kagbuo",
    pick: "Họrọ",
    never: "Ọ dịghị",
    daily: "Kwa ụbọchị",
    weekly: "Kwa izu",
    monthly: "Kwa ọnwa",
    yearly: "Kwa afọ",
    custom: "Nke ahọpụtara",
    customRepeat: "Nmegharị ahọpụtara",
    tryDateLike: "Nwaa ụbọchị dị ka \"Mọn, Ọgọ 17\".",
    atTheTime: "N'oge ahụ",
    in30Min: "N'ime nkeji 30",
    in1Hour: "N'ime awa 1",
    pickTime: "Họrọ oge",
    voiceDesc_warm: "Dị nwayọọ ma dị ọkụ",
    voiceDesc_buttery: "Miri emi ma dị larịị",
    voiceDesc_airy: "Dị ọkụ ma dị fechaa",
    voiceDesc_bold: "Siri ike ma dị ngwa",
    voiceDesc_mellow: "Dị nro ma dị nwayọọ",
    aboutTagline: "Ncheta dị nwayọọ na nlebara anya",
    philosophy: "Nkà ihe ọmụma",
    philosophyDesc: "Myngian bụ enyi ncheta dị nwayọọ e mere iji chekwaa uche gị. Kama ụda dara ụda, ọnụọgụ ụbọchị, ma ọ bụ ndepụta ọrụ buru ibu, Myngian na-agwa gị okwu n'olu mmadụ n'oge ị haziri, na-akpọ gị otu ugboro, n'enweghị ọgba aghara.",
    coreFeatures: "Atụmatụ ndị bụ isi",
    featVoiceTitle: "Ncheta olu na ndetu olu",
    featVoiceDesc: "N'usoro na olu nkịtị, ma ọ bụ nke e dekọrọ n'olu gị dị ka ndetu olu.",
    featSoundTitle: "Ụda gburugburu",
    featSoundDesc: "Ụda e mere (Ụda Brown, Mmiri Ozuzo Dị Nwayọọ, Lo-Fi Ọkụ, Mmiri Ọhịa) iji mee ka ị nọgide n'etiti mgbe ị na-elebara anya.",
    featReflectTitle: "Ntụgharị uche nwayọọ",
    featReflectDesc: "Nchịkọta izu na-asọpụrụ ịnọ karịa izuoke, ma ị mechara, tinyere n'akụkụ, ma ọ bụ hazie ọzọ.",
    connectSocial: "Soro Myngian kparịta",
    craftedForCalm: "E ji nlekọta mee ya maka uche dị nwayọọ.",
    minutes: "nkeji",
    soundBrownNoise: "Ụda Brown",
    soundSoftRain: "Mmiri Ozuzo Dị Nwayọọ",
    soundLoFi: "Lo-Fi Ọkụ",
    soundStream: "Mmiri Ọhịa",
    soundSilent: "Dị jụụ",
    editReminder: "Dezie ncheta",
    reminder: "Ncheta",
    startsWhen: "Ọ na-amalite ole mgbe?",
    pickDate: "Họrọ ụbọchị",
    remindMe: "Chetara m",
    placeholderTask: "dịka Kpọọ Mama echi n'elekere 4 nke mgbede",
    attachVoiceNote: "Tinye ndetu olu nke gị",
    personalVoiceNote: "Ndetu Olu Nke Gị",
    recordingAttached: "s ndekọ etinyere",
    recordingTapStop: "Na-edekọ",
    tapToStop: "Kpatụ ka ị kwụsị",
    reminderFiresAt: "Ncheta ga-ada na",
    status: "Ọnọdụ",
    upcomingSingle: "Na-abịa",
    completedSingle: "Emechara",
    missedSingle: "Agafeela",
    snoozedSingle: "Etinyere n'akụkụ",
    playVoiceNote: "Kpọọ ndetu olu",
    hearReminder: "Nụ ncheta",
    remindAgain: "Chetara m ọzọ",
    notToday: "Ọ bụghị taa",
    done: "Emechara",
    deleteReminder: "Hichapụ ncheta",
    deleteConfirmTitle: "Hichapụ ncheta?",
    deleteConfirmDesc: "Nke a ga-ewepụ ya na ndepụta gị.",
    deleteThoughtTitle: "Hichapụ echiche a?",
    deleteThoughtDesc: "Nke a ga-ewepụ ya na Thought Vault.",
    delete: "Hichapụ",
    snooze: "Tinye n'akụkụ",
    snoozeFor: "Tinye n'akụkụ maka",
    orPickTime: "Ma ọ bụ họrọ oge",
    snooze10m: "Nkeji 10",
    snooze30m: "Nkeji 30",
    snooze1h: "Awa 1",
    remindAgainTitle: "Chetara m ọzọ na",
    itsTime: "Oge eruola",
    listeningBadge: "Na-ege ntị: kwuo \"Emechara\", \"Tinye n'akụkụ maka nkeji 5\", ma ọ bụ \"Ọ bụghị taa\"",
    autoTheme: "Akpaaka",
    voiceReminders: "Ncheta olu",
    auditionDelivery: "Nụ otú ncheta si apụta",
    pace: "Ọsọ",
    slow: "Nwayọọ",
    normal: "Nkịtị",
    fast: "Ngwa",
    defaultTiming: "Oge ncheta ndabara",
    whatRecallDoes: "Ihe Myngian na-eme",
    aboutRecallDesc: "Myngian bụ enyi ncheta dị nwayọọ e mere iji chekwaa uche gị. Kama ụda dara ụda, ọnụọgụ ụbọchị, ma ọ bụ ndepụta ọrụ buru ibu, Myngian na-agwa gị okwu n'olu mmadụ n'oge ị haziri, na-akpọ gị otu ugboro, n'enweghị ọgba aghara.",
    allowReminderAlerts: "Kwenye ịma ọkwa ncheta",
    allowAlertsDesc: "Kwe ka Myngian kpalie ihuenyo gị ma dọọ ekwentị gị aka ná ntị mgbe oge ruru maka ihe dị mkpa n'ụbọchị gị.",
    alertOnLockScreen: "Ịma ọkwa n'ihu mkpọchi na n'elu ngwa ndị ọzọ",
    spokenAndVoiceMemos: "Ncheta olu na ndetu olu nke gị",
    allowAlertsBtn: "Kwenye ịma ọkwa ncheta",
    maybeLater: "Ma eleghị anya emechaa",
    phoneStatus: "Ọnọdụ ekwentị",
    allowedActive: "Ekwenyere ma na-arụ ọrụ",
    blockedByBrowser: "Ihe nchọgharị gbochiri ya",
    notEnabled: "Agbanyeghị",
    allowAlertsNow: "Kwenye ịma ọkwa ugbu a",
    sendTestReminder: "Zipu ncheta nnwale",
    testSoundVoice: "Nwalee ụda na olu",
    doneBtn: "Emechara",
    tonight: "N'abalị a",
    completedWeekEmpty: "Ị mechabeghị ihe ọ bụla n'izu a. Mgbe ị dị njikere, ka anyị malite otu ọrụ nta.",
    insightEmpty: "Mechaa ncheta n'izu a, nchịkọta gị ga-apụta ebe a.",
    insightMorning: "Ụtụtụ gị na-adịkarị mfe karịa mgbede gị.",
    insightEvening: "Mgbede gị na-adịkarị mfe karịa ụtụtụ gị.",
    insightEven: "Ụtụtụ na mgbede fọrọ nke nta ka ha hà ugbu a.",
    insightFew: "Nzọụkwụ kwụ ọtọ na-agbakọta. Ncheta ọ bụla i sooro dị mkpa.",
    insightMany: "Ị bịara n'ụzọ kwụsiri ike n'izu a. Ọ dị mma.",
    testAlertSpeech: "Nke a bụ ncheta nnwale sitere na Myngian. Ihe niile adịla njikere.",
    testAlertTitle: "Ịma Ọkwa Nnwale Myngian",
    testAlertBody: "Ncheta gị ga-adọ gị aka ná ntị otú a. Kpatụ ka ị mepee.",
    saveToVault: "Chekwaa na Thought Vault",
    savedThoughts: "Thought Vault",
    vaultEmpty: "Ọ dịghị ihe echekwara ebe a.",
    vaultHint: "Debe echiche ebe a ruo mgbe ị dị njikere maka ya.",
    vaultPlaceholder: "Dee echiche ị chọrọ idobe",
    saveThought: "Chekwaa echiche",
    vaultNeedText: "Dee echiche mbụ.",
    aiTimed: "AI haziri oge",
    inSession: "N'ime nnọkọ",
    tapTimeToEdit: "Kpatụ oge iji dezie ogologo",
    pause: "Kwụsịtụ",
    resume: "Gaa n'ihu",
    hour: "Awa",
    minute: "Nkeji",
    soundBrownNoiseDesc: "Ụda ala dị nwayọọ maka nlebara anya miri emi",
    soundSoftRainDesc: "Mmiri ozuzo dị nwayọọ iji belata nsogbu uche",
    soundLoFiDesc: "Ụda analog dị ọkụ maka ịmepụta ihe",
    soundStreamDesc: "Mmiri na-asọ n'ime ọhịa",
    soundSilentDesc: "Ịgụ oge dị jụụ n'enweghị ụda gburugburu",
    alertsPermissionsDesc: "Gbaa mbọ hụ na Myngian nwere ikike ịdọ gị aka ná ntị ma gosi ncheta n'ekwentị gị mgbe oge ruru.",
    howToAllowAndDraw: "Otu esi ekwenye ma gosi n'elu ngwa",
    androidPermHeading: "Android (Ngosi n'elu ngwa na azụ)",
    ifPromptMissed: "Ọ bụrụ na ajụjụ gafere",
    androidStep1: "Kpatụ akara mkpọchi n'akụkụ adreesị weebụ na Chrome > Ikike > Ịma ọkwa > Kwenye.",
    displayOverApps: "Gosi n'elu ngwa ndị ọzọ",
    androidStep2: "Mepee Ntọala ekwentị > Ngwa > Chrome (ma ọ bụ Myngian) > Gosi n'elu ngwa ndị ọzọ > Kwenye.",
    neverMissAlerts: "Echefula ịma ọkwa",
    androidStep3: "Na Ntọala > Ngwa > Chrome (ma ọ bụ Myngian) > Batrị, họrọ Unrestricted ka Android ghara ime ka Myngian rahụ ụra mgbe e kpochiri ya.",
    iosPermHeading: "iPhone (Ihu mkpọchi na ọkwa)",
    iosStep1: "Gaa na Ntọala iPhone > Safari (ma ọ bụ Chrome) > Ịma ọkwa ma gbanye Kwenye Ịma ọkwa.",
    iosStep2: "Gbaa mbọ hụ na Ihu mkpọchi, Ebe Ịma ọkwa, na Ọkwa ka a kara.",
    addToHomeScreen: "Tinye n'Ihu Ụlọ",
    iosStep3: "Na Safari, kpatụ bọtịnụ Kekọrịta > Tinye n'Ihu Ụlọ maka ahụmịhe kacha mma.",
    theme_light: "Ìhè",
    theme_dark: "Ọchịchịrị",
    detected: "Achọpụtara",
    tapToApply: "Kpatụ ka ị tinye",
    permissions: "Ikike",
    permDesc: "Gbanye ikike ka Myngian nwee ike ịdọ gị aka ná ntị n'oge, gee ntị n'aka, ma nọgide n'azụ.",
    permNotifications: "Ịma ọkwa",
    permNotificationsSub: "Ụda, mgbịrịgba, na ọkwa mgbe ncheta gị ruru",
    permMic: "Igwe okwu na iwu olu",
    permMicSub: "Ịpị olu na omume olu n'aka (Emechara, Tinye n'akụkụ)",
    permOverlay: "Gosi n'elu ngwa ndị ọzọ",
    permOverlaySub: "Na-egosi ncheta ihuenyo zuru ezu mgbe oge ruru",
    permBattery: "Batrị na-enweghị mmachi",
    permBatterySub: "Na-eme ka ncheta na elekere nlebara anya rụọ ọrụ nke ọma n'azụ",
    manage: "Jikwaa",
    openingSettings: "Na-emepe ntọala ekwentị...",
  },
  ha: {
    cycleDay: n => `Rana ${n}`,
    cycleDayToday: n => `Rana ${n} · Yau`,
    cycleDays: n => `kwanaki ${n}`,
    headsUpMinutes: n => `minti ${n}`,
    headsUpBody: (mins, task) => `Cikin minti ${mins}: ${task}. Ɗan lokaci don shirya.`,
    headsUpSpeech: (mins, task) => `Cikin minti ${mins}, lokaci zai yi na ${task}. Za ka iya fara shirya.`,
    everyWeekday: day => `Kowane ${day}`,
    playingReflectionToast: name => `Ana kunna tunanin mako da muryar ${name}…`,
    weekSoFarPlanned: n => `Mako har zuwa yanzu: tunatarwa ${n} da aka tsara.`,
    completedWeekSummary: (done, total) => `Ka kammala ${done} daga cikin abubuwa ${total} da ka tsara a wannan makon.`,
    spanSoFarPlanned: (n, period) => `${period} har zuwa yanzu: tunatarwa ${n} da aka tsara.`,
    completedSpanSummary: (done, total, period) => `Ka kammala ${done} daga cikin abubuwa ${total} da ka tsara a wannan ${period}.`,
    completedSpanEmpty: period => `Ba ka kammala komai a wannan ${period} ba tukuna. Lokacin da ka shirya, mu fara ƙaramin aiki ɗaya.`,
    insightManySpan: period => `Ka kasance da daidaito a wannan ${period}. Madalla.`,
    vaultCount: n => n === 1 ? 'Tunani 1 da aka ajiye' : `Tunani ${n} da aka ajiye`,
    home: "Gida",
    reflect: "Tunani",
    settings: "Saituna",
    goodMorning: "Barka da safe",
    goodAfternoon: "Barka da rana",
    goodEvening: "Barka da yamma",
    today: "Yau",
    tomorrow: "Gobe",
    emptyTitle: "Babu abin da aka shirya tukuna.",
    emptySub: "Ƙara abin da kake so Myngian ya tuna.",
    splashLine: "Faɗa sau ɗaya. Tuna shi lokacin da kake buƙata.",
    onboardSkip: "Tsallake",
    onboardBack: "Koma",
    onboardNext: "Ci gaba",
    onboardStart: "Fara",
    onboard1Title: "Faɗa sau ɗaya",
    onboard1Lead: "Faɗa",
    onboard1Accent: "sau ɗaya",
    onboard1Body: "Faɗa wa Myngian abin da kake so ka tuna. Yi magana, ko ka rubuta.",
    onboard2Title: "Ji shi a hankali",
    onboard2Lead: "Ji shi",
    onboard2Accent: "a hankali",
    onboard2Body: "A lokacin da ka zaɓa, Myngian zai faɗi tunatarwar da murya mai natsuwa.",
    onboard3Title: "Ajiye abin da ke da muhimmanci",
    onboard3Lead: "Ajiye abin da ke da",
    onboard3Accent: "muhimmanci",
    onboard3Body: "Ajiye tunani don daga baya, ka kuma duba makonka lokacin da kake so.",
    onboardProfileTitle: "Me za mu kira ka?",
    onboardProfileBody: "Sunanka yana kan wannan wayar. Myngian yana amfani da shi ne kawai lokacin da yake gaishe ka.",
    onboardNameLabel: "Sunanka",
    onboardNamePlaceholder: "Rubuta sunanka",
    onboardNameNeeded: "Ƙara sunanka don ci gaba.",
    onboardLangLabel: "Harshe",
    onboardLangTitle: "Zaɓi harshenka",
    onboardLangBody: "Myngian zai yi amfani da wannan harshen a wannan wayar.",
    onboardAccountTitle: "Ajiye wannan a wayarka",
    onboardAccountBody: "Ci gaba da Google, ko ka ajiye komai a wannan wayar. Tunatarwa za su kasance a nan a kowane hali.",
    onboardSignUp: "Ci gaba da Google",
    onboardSignIn: "Shiga",
    onboardGuest: "Ci gaba ba tare da shiga ba",
    onboardEmailLabel: "Imel",
    onboardEmailPlaceholder: "you@email.com",
    onboardEmailNeeded: "Ƙara imel don ci gaba.",
    onboardAccountSave: "Ajiye ka ci gaba",
    guestWarnTitle: "A ajiye wannan a wannan wayar?",
    guestWarnBody: "Ba tare da shiga ba, ana ajiye tunatarwarka da tunaninka a wannan wayar kawai. Idan ka rasa wayar ko ka cire manhajar, za ka iya rasa wannan bayanan.",
    guestWarnContinue: "Ci gaba ba tare da shiga ba",
    profileTitle: "Bayanan martaba",
    profileSave: "Ajiye",
    profileLocalOnly: "Ba ka shiga ba. Bayananka suna nan a wannan wayar kawai.",
    profileLinkGoogle: "Haɗa asusun Google",
    profileEmailLabel: "Imel",
    googleSignInUnavailable: "Shigar Google ba a saita shi a wannan sigar ba tukuna.",
    googleSignInFailed: "Shigar Google bai kammala ba.",
    googleSignInCanceled: "An soke shigar Google.",
    deleteAfterRing: "Cire bayan ya yi ƙara",
    deleteAfterRingSub: "Cire tunatarwa ta sau ɗaya daga jerin bayan ka gama ta.",
    speakReminder: "Faɗi tunatarwar",
    speakShort: "Yi magana",
    cycleRepeat: "Zagaye",
    cycleRepeatTitle: "Zagaye mai juyawa",
    cycleLength: "Tsawon zagaye",
    cycleStart: "Yana farawa",
    cycleOff: "Kashe",
    cycleNeedDay: "Kunna aƙalla rana ɗaya a zagayen.",
    headsUpTitle: "Faɗakarwa kafin lokaci",
    headsUpOff: "Kashe",
    reflectWeek: "Mako",
    reflectMonth: "Wata",
    reflectYear: "Shekara",
    reflectEarlier: "Da suka gabata",
    reflectLater: "Na gaba",
    reflectDoneList: "An kammala",
    reflectNoneDone: "Ba a kammala komai a wannan lokacin ba tukuna.",
    addReminder: "Ƙara tunatarwa",
    addReminderDesc: "Faɗakarwa da murya a daidai lokacin da kake buƙata",
    startFocus: "Fara mai da hankali",
    startFocusDesc: "Mai da hankali na lokaci tare da sautin kewaye mai natsuwa",
    saveThoughtOption: "Ajiye tunani",
    saveThoughtDesc: "Ajiye shi a Thought Vault har sai ka shirya.",
    createMenuHint: "Zaɓi abin da kake so ka ƙara.",
    thisWeek: "Wannan makon",
    seeHowWent: "Duba yadda abubuwa suka kasance",
    view: "Duba",
    upcoming: "Masu zuwa",
    completed: "An kammala",
    allCaughtUp: "Ka gama komai. Ƙara abin da kake so ka tuna.",
    nothingCompleted: "Ba a kammala komai a yau ba tukuna.",
    missedTap: "Lokaci ya wuce, taɓa don sake dubawa",
    snoozed: "An jinkirta",
    voice: "Murya",
    theme: "Jigo",
    appearance: "Kamanni",
    themeSystem: "Tsarin na'ura",
    fontStyle: "Salon rubutu",
    fontDefault: "Na asali",
    fontSystem: "Tsarin na'ura",
    textSize: "Girman rubutu",
    textSmaller: "Ƙarami",
    textSmallest: "Mafi ƙanƙanta",
    textSizeDefault: "Na asali",
    textLarger: "Babba",
    textLargest: "Mafi girma",
    language: "Harshe",
    notificationAlerts: "Faɗakarwar sanarwa",
    alertsPermissions: "Faɗakarwa da izinin waya",
    aboutRecall: "Game da Myngian",
    allowed: "An yarda",
    howToAllow: "Yadda ake yarda",
    notifOffBanner: "Sanarwa a kashe suke. Taɓa don duba saitin waya da izini.",
    focusMode: "Yanayin mai da hankali",
    readyToFocus: "A shirye don mai da hankali",
    focusDuration: "Tsawon mai da hankali",
    ambientSoundscape: "Sautin kewaye",
    startFocusSession: "Fara mai da hankali",
    endFocusSession: "Ƙare mai da hankali",
    focusPaused: "An dakatar da mai da hankali",
    focusComplete: "An kammala zaman mai da hankali",
    focusMindfulTitle: "Mai da hankali a hankali",
    focusMindfulDesc: "Myngian yana kare mai da hankalinka da sautin kewaye mai natsuwa. Lokacin da ka gama, za ka iya komawa ayyukanka da sabon ƙarfi.",
    yourWeek: "Makonka",
    remindersCount: "tunatarwa",
    completedStat: "AN KAMMALA",
    snoozedStat: "AN JINKIRTA",
    missedStat: "AN RASA",
    hearReflection: "Ji tunanin mako",
    pauseReflection: "Dakatar da tunani",
    reflectionPausedToast: "An dakatar da tunanin mako.",
    mindfulMomentum: "Ci gaba a hankali",
    mindfulMomentumDesc: "Myngian yana auna kasancewa, ba cikakke ba. Ko ka kammala, ka jinkirta, ko ka sake tsarawa, ka ba da hankali ga abin da ke da muhimmanci.",
    newReminder: "Sabuwar tunatarwa",
    whatToRemember: "Me kake so ka tuna?",
    when: "Yaushe",
    alert: "Faɗakarwa",
    repeat: "Maimaita",
    saveReminder: "Ajiye tunatarwa",
    cancel: "Soke",
    pick: "Zaɓa",
    never: "Ba zai taba ba",
    daily: "Kullum",
    weekly: "Kowane mako",
    monthly: "Kowane wata",
    yearly: "Kowace shekara",
    custom: "Na musamman",
    customRepeat: "Maimaitawa ta musamman",
    tryDateLike: "Gwada kwanan wata kamar \"Lit, Agu 17\".",
    atTheTime: "A lokacin",
    in30Min: "Cikin minti 30",
    in1Hour: "Cikin awa 1",
    pickTime: "Zaɓi lokaci",
    voiceDesc_warm: "Mai dumi da natsuwa",
    voiceDesc_buttery: "Mai zurfi da santsi",
    voiceDesc_airy: "Mai haske da sauƙi",
    voiceDesc_bold: "Mai ƙarfi da sauri",
    voiceDesc_mellow: "Mai laushi da natsuwa",
    aboutTagline: "Tunatarwa mai natsuwa da mai da hankali",
    philosophy: "Falsafa",
    philosophyDesc: "Myngian abokin tunatarwa ne mai natsuwa da aka ƙera don kare hankalinka. Maimakon ƙararrawa masu ƙarfi, ƙididdigar jerin kwanaki, ko jerin ayyuka masu yawa, Myngian yana magana da kai da muryar mutum a daidai lokacin da ka tsara, yana tunatar da kai sau ɗaya, ba tare da ruɗani ba.",
    coreFeatures: "Manyan fasali",
    featVoiceTitle: "Tunatarwa da murya da bayanan murya",
    featVoiceDesc: "Da salon magana na yau da kullum, ko an yi rikodin da muryarka a matsayin bayanan murya.",
    featSoundTitle: "Sautin kewaye",
    featSoundDesc: "Sauti da aka ƙirƙira (Ƙarar Brown, Ruwan Sama Mai Laushi, Lo-Fi Mai Dumi, Ruwan Daji) don ka kasance a tsakiya yayin mai da hankali.",
    featReflectTitle: "Tunani mai natsuwa",
    featReflectDesc: "Taƙaitaccen mako da ke girmama kasancewa fiye da cikakke, ko ka kammala, ka jinkirta, ko ka sake tsarawa.",
    connectSocial: "Yi hulɗa da Myngian",
    craftedForCalm: "An ƙera shi da kulawa don zukata masu natsuwa.",
    minutes: "minti",
    soundBrownNoise: "Ƙarar Brown",
    soundSoftRain: "Ruwan Sama Mai Laushi",
    soundLoFi: "Lo-Fi Mai Dumi",
    soundStream: "Ruwan Daji",
    soundSilent: "Shiru",
    editReminder: "Gyara tunatarwa",
    reminder: "Tunatarwa",
    startsWhen: "Yaushe zai fara?",
    pickDate: "Zaɓi kwanan wata",
    remindMe: "Tunatar da ni",
    placeholderTask: "misali Kira Mama gobe da ƙarfe 4 na yamma",
    attachVoiceNote: "Haɗa bayanin muryarka",
    personalVoiceNote: "Bayanin Muryarka",
    recordingAttached: "s rikodin da aka haɗa",
    recordingTapStop: "Ana yin rikodi",
    tapToStop: "Taɓa don tsayawa",
    reminderFiresAt: "Tunatarwa za ta yi ƙara a",
    status: "Matsayi",
    upcomingSingle: "Mai zuwa",
    completedSingle: "An kammala",
    missedSingle: "An rasa",
    snoozedSingle: "An jinkirta",
    playVoiceNote: "Kunna bayanin murya",
    hearReminder: "Ji tunatarwa",
    remindAgain: "Sake tunatar da ni",
    notToday: "Ba yau ba",
    done: "An gama",
    deleteReminder: "Share tunatarwa",
    deleteConfirmTitle: "Share tunatarwa?",
    deleteConfirmDesc: "Wannan zai cire ta daga jerinka.",
    deleteThoughtTitle: "Share wannan tunanin?",
    deleteThoughtDesc: "Wannan zai cire shi daga Thought Vault.",
    delete: "Share",
    snooze: "Jinkirta",
    snoozeFor: "Jinkirta na",
    orPickTime: "Ko zaɓi lokaci",
    snooze10m: "Minti 10",
    snooze30m: "Minti 30",
    snooze1h: "Awa 1",
    remindAgainTitle: "Sake tunatar da ni a",
    itsTime: "Lokaci ya yi",
    listeningBadge: "Yana saurare: faɗi \"An gama\", \"Jinkirta minti 5\", ko \"Ba yau ba\"",
    autoTheme: "Kai tsaye",
    voiceReminders: "Tunatarwa da murya",
    auditionDelivery: "Ji yadda tunatarwa take fita",
    pace: "Gudu",
    slow: "A hankali",
    normal: "Na yau da kullum",
    fast: "Da sauri",
    defaultTiming: "Lokacin tunatarwa na asali",
    whatRecallDoes: "Abin da Myngian ke yi",
    aboutRecallDesc: "Myngian abokin tunatarwa ne mai natsuwa da aka ƙera don kare hankalinka. Maimakon ƙararrawa masu ƙarfi, ƙididdigar jerin kwanaki, ko jerin ayyuka masu yawa, Myngian yana magana da kai da muryar mutum a daidai lokacin da ka tsara, yana tunatar da kai sau ɗaya, ba tare da ruɗani ba.",
    allowReminderAlerts: "Yarda da faɗakarwar tunatarwa",
    allowAlertsDesc: "Bari Myngian ya farkar da allonka kuma ya faɗakar da wayarka lokacin da lokaci ya yi na abin da ke da muhimmanci a ranarka.",
    alertOnLockScreen: "Faɗakarwa a allon kulle da saman wasu manhajoji",
    spokenAndVoiceMemos: "Tunatarwa da murya da bayanan muryarka",
    allowAlertsBtn: "Yarda da faɗakarwar tunatarwa",
    maybeLater: "Wataƙila daga baya",
    phoneStatus: "Matsayin waya",
    allowedActive: "An yarda kuma tana aiki",
    blockedByBrowser: "Mai bincike ya toshe",
    notEnabled: "Ba a kunna ba",
    allowAlertsNow: "Yarda da faɗakarwa yanzu",
    sendTestReminder: "Aika tunatarwar gwaji",
    testSoundVoice: "Gwada sauti da murya",
    doneBtn: "An gama",
    tonight: "Yau da dare",
    completedWeekEmpty: "Ba ka kammala komai a wannan makon ba tukuna. Lokacin da ka shirya, mu fara ƙaramin aiki ɗaya.",
    insightEmpty: "Kammala tunatarwa a wannan makon, taƙaitaccen bayaninka zai bayyana a nan.",
    insightMorning: "Safiyarka tana da sauƙi fiye da yammacin ka.",
    insightEvening: "Yammacin ka yana da sauƙi fiye da safiyarka.",
    insightEven: "Safe da yamma sun kusan daidaita har zuwa yanzu.",
    insightFew: "Ƙananan matakai suna taruwa. Kowace tunatarwa da ka bi tana da muhimmanci.",
    insightMany: "Ka kasance da daidaito a wannan makon. Madalla.",
    testAlertSpeech: "Wannan tunatarwar gwaji ce daga Myngian. Komai ya shirya.",
    testAlertTitle: "Faɗakarwar Gwaji ta Myngian",
    testAlertBody: "Tunatarwarka za ta faɗakar da kai haka. Taɓa don buɗewa.",
    saveToVault: "Ajiye a Thought Vault",
    savedThoughts: "Thought Vault",
    vaultEmpty: "Ba a ajiye komai a nan ba tukuna.",
    vaultHint: "Ajiye tunani a nan har sai ka shirya masa.",
    vaultPlaceholder: "Rubuta tunanin da kake so ka ajiye",
    saveThought: "Ajiye tunani",
    vaultNeedText: "Rubuta tunani da farko.",
    aiTimed: "AI ya saita lokaci",
    inSession: "A cikin zama",
    tapTimeToEdit: "Taɓa lokaci don gyara tsawo",
    pause: "Dakata",
    resume: "Ci gaba",
    hour: "Awa",
    minute: "Minti",
    soundBrownNoiseDesc: "Ƙara mai zurfi da natsuwa don mai da hankali mai zurfi",
    soundSoftRainDesc: "Ruwan sama mai laushi don rage tashin hankali",
    soundLoFiDesc: "Sautin analog mai dumi don ƙirƙira",
    soundStreamDesc: "Ruwa mai gudu ta cikin daji",
    soundSilentDesc: "Ƙidayar lokaci mai shiru ba tare da sautin kewaye ba",
    alertsPermissionsDesc: "Tabbatar Myngian yana da izinin faɗakar da kai da nuna tunatarwa a wayarka lokacin da lokaci ya yi.",
    howToAllowAndDraw: "Yadda ake yarda da nunawa a saman manhajoji",
    androidPermHeading: "Android (Nunawa a saman manhajoji da bango)",
    ifPromptMissed: "Idan an rasa tambayar",
    androidStep1: "Taɓa alamar kulle kusa da adireshin yanar gizo a Chrome > Izini > Sanarwa > Yarda.",
    displayOverApps: "Nuna a saman wasu manhajoji",
    androidStep2: "Buɗe Saitunan waya > Manhajoji > Chrome (ko Myngian) > Nuna a saman wasu manhajoji > Yarda.",
    neverMissAlerts: "Kada ka rasa faɗakarwa",
    androidStep3: "A Saituna > Manhajoji > Chrome (ko Myngian) > Baturi, zaɓi Unrestricted don Android kada ya bar Myngian ya yi barci lokacin da aka kulle.",
    iosPermHeading: "iPhone (Allon kulle da tutoci)",
    iosStep1: "Je Saitunan iPhone > Safari (ko Chrome) > Sanarwa ka kunna Yarda da Sanarwa.",
    iosStep2: "Tabbatar an zaɓi Allon kulle, Cibiyar Sanarwa, da Tutoci.",
    addToHomeScreen: "Ƙara zuwa Allon Gida",
    iosStep3: "A Safari, taɓa maɓallin Raba > Ƙara zuwa Allon Gida don mafi kyawun ƙwarewa.",
    theme_light: "Haske",
    theme_dark: "Duhu",
    detected: "An gano",
    tapToApply: "Taɓa don amfani",
    permissions: "Izini",
    permDesc: "Kunna izini don Myngian ya iya faɗakar da kai a lokaci, saurara ba tare da hannu ba, kuma ya kasance a bango.",
    permNotifications: "Faɗakarwar sanarwa",
    permNotificationsSub: "Ƙararrawa, ƙara, da tutoci lokacin da tunatarwarka ta kai",
    permMic: "Makirufo da umarnin murya",
    permMicSub: "Rubutu da murya da ayyukan murya ba tare da hannu ba (An gama, Jinkirta)",
    permOverlay: "Nuna a saman wasu manhajoji",
    permOverlaySub: "Yana nuna tunatarwa mai cikakken allo lokacin da lokaci ya yi",
    permBattery: "Baturi ba tare da iyaka ba",
    permBatterySub: "Yana sa tunatarwa da agogon mai da hankali su yi aiki da kyau a bango",
    manage: "Sarrafa",
    openingSettings: "Ana buɗe saitunan waya...",
  }
};

function T(key, ...args) {
  const l = state.settings.lang || 'en';
  const val = (UI_STRINGS[l] && UI_STRINGS[l][key] !== undefined)
    ? UI_STRINGS[l][key]
    : (UI_STRINGS.en && UI_STRINGS.en[key]);
  if (typeof val === 'function') return val(...args);
  return val !== undefined ? val : key;
}
function conversationalizeTask(task, lang = 'en') {
  if (!task || typeof task !== 'string') return '';
  let s = task.trim();
  if (lang === 'en') {
    const repls = [
      [/\bmy\b/gi, m => m[0] === 'M' ? 'Your' : 'your'],
      [/\bmine\b/gi, m => m[0] === 'M' ? 'Yours' : 'yours'],
      [/\bmyself\b/gi, m => m[0] === 'M' ? 'Yourself' : 'yourself'],
      [/\bour\b/gi, m => m[0] === 'O' ? 'Your' : 'your'],
      [/\bours\b/gi, m => m[0] === 'O' ? 'Yours' : 'yours'],
      [/\bourselves\b/gi, m => m[0] === 'O' ? 'Yourselves' : 'yourselves'],
      [/\bme\b/gi, m => m[0] === 'M' ? 'You' : 'you'],
      [/\bI'm\b/g, "You're"],
      [/\bi'm\b/g, "you're"],
      [/\bI've\b/g, "You've"],
      [/\bi've\b/g, "you've"],
      [/\bI'll\b/g, "You'll"],
      [/\bi'll\b/g, "you'll"],
      [/\bI'd\b/g, "You'd"],
      [/\bi'd\b/g, "you'd"],
      [/\bI\s+am\b/g, 'you are'],
      [/\bi\s+am\b/g, 'you are'],
      [/\bI\b/g, 'you'],
    ];
    for (const [pattern, replacement] of repls) s = s.replace(pattern, replacement);
  } else if (lang === 'es') {
    const repls = [
      [/\bmi\b/gi, m => m[0] === 'M' ? 'Tu' : 'tu'],
      [/\bmis\b/gi, m => m[0] === 'M' ? 'Tus' : 'tus'],
      [/\bmío\b/gi, m => m[0] === 'M' ? 'Tuyo' : 'tuyo'],
      [/\bmía\b/gi, m => m[0] === 'M' ? 'Tuya' : 'tuya'],
      [/\bmíos\b/gi, m => m[0] === 'M' ? 'Tuyos' : 'tuyos'],
      [/\bmías\b/gi, m => m[0] === 'M' ? 'Tuyas' : 'tuyas'],
      [/\bconmigo\b/gi, m => m[0] === 'C' ? 'Contigo' : 'contigo'],
      [/\b([a-záéíóúñ]+)me\b/gi, '$1te'],
    ];
    for (const [pattern, replacement] of repls) s = s.replace(pattern, replacement);
  } else if (lang === 'fr') {
    const repls = [
      [/\bmon\b/gi, m => m[0] === 'M' ? 'Ton' : 'ton'],
      [/\bma\b/gi, m => m[0] === 'M' ? 'Ta' : 'ta'],
      [/\bmes\b/gi, m => m[0] === 'M' ? 'Tes' : 'tes'],
      [/\bmoi\b/gi, m => m[0] === 'M' ? 'Toi' : 'toi'],
      [/\bme\b/gi, m => m[0] === 'M' ? 'Te' : 'te'],
      [/\bm'/gi, m => m[0] === 'M' ? "T'" : "t'"],
      [/-moi\b/gi, '-toi'],
    ];
    for (const [pattern, replacement] of repls) s = s.replace(pattern, replacement);
  } else if (lang === 'de') {
    const repls = [
      [/\bmein\b/gi, m => m[0] === 'M' ? 'Dein' : 'dein'],
      [/\bmeine\b/gi, m => m[0] === 'M' ? 'Deine' : 'deine'],
      [/\bmeinen\b/gi, m => m[0] === 'M' ? 'Deinen' : 'deinen'],
      [/\bmeiner\b/gi, m => m[0] === 'M' ? 'Deiner' : 'deiner'],
      [/\bmeinem\b/gi, m => m[0] === 'M' ? 'Deinem' : 'deinem'],
      [/\bmeines\b/gi, m => m[0] === 'M' ? 'Deines' : 'deines'],
      [/\bmich\b/gi, m => m[0] === 'M' ? 'Dich' : 'dich'],
      [/\bmir\b/gi, m => m[0] === 'M' ? 'Dir' : 'dir'],
    ];
    for (const [pattern, replacement] of repls) s = s.replace(pattern, replacement);
  } else if (lang === 'pt') {
    const repls = [
      [/\bmeu\b/gi, m => m[0] === 'M' ? 'Seu' : 'seu'],
      [/\bminha\b/gi, m => m[0] === 'M' ? 'Sua' : 'sua'],
      [/\bmeus\b/gi, m => m[0] === 'M' ? 'Seus' : 'seus'],
      [/\bminhas\b/gi, m => m[0] === 'M' ? 'Suas' : 'suas'],
      [/\bmim\b/gi, 'você'],
      [/\bcomigo\b/gi, 'com você'],
      [/\bme\b/gi, 'te'],
      [/-me\b/gi, '-te'],
    ];
    for (const [pattern, replacement] of repls) s = s.replace(pattern, replacement);
  }
  return s;
}

function isActionVerbTask(task, lang = 'en') {
  if (!task || typeof task !== 'string') return false;
  const s = task.trim().toLowerCase();
  if (/^to\s+/i.test(s)) return true;
  if (lang === 'en') {
    return /^(?:call|buy|take|check|pay|send|do|make|write|read|clean|drink|finish|start|go|pick|order|email|text|meet|schedule|prepare|submit|review|book|ask|cancel|leave|wash|feed|walk|cook|exercise|workout|water|post|update|fix|organize|reply|listen|study|learn|pack|stretch|put|set|get|contact|look|see|print|file)\b/i.test(s);
  }
  if (lang === 'es') {
    return /^(?:llamar|comprar|tomar|pagar|enviar|hacer|ir|beber|comer|revisar|limpiar|organizar|estudiar|escribir|leer|terminar|empezar|preparar|pedir|cancelar|cocinar|entrenar|regar|arreglar|responder|recoger|sacar|poner|ver)\b/i.test(s);
  }
  if (lang === 'fr') {
    return /^(?:appeler|acheter|prendre|payer|envoyer|faire|aller|boire|manger|v[eé]rifier|nettoyer|ranger|étudier|écrire|lire|finir|commencer|pr[eé]parer|demander|annuler|cuisiner|arroser|r[eé]pondre|chercher)\b/i.test(s);
  }
  if (lang === 'de') {
    return /(?:anzurufen|anrufen|kaufen|nehmen|zahlen|bezahlen|senden|schreiben|lesen|putzen|trinken|essen|[uü]berpr[uü]fen|vorbereiten|starten|beginnen|gehen|machen)\b/i.test(s);
  }
  if (lang === 'pt') {
    return /^(?:ligar|comprar|tomar|pagar|enviar|fazer|ir|beber|comer|revisar|limpar|organizar|estudar|escrever|ler|terminar|come[çc]ar|preparar|pedir|cancelar|cozinhar|treinar|regar|responder|pegar)\b/i.test(s);
  }
  if (lang === 'yo') {
    return /^(?:pe|ra|mu|san|fi|ṣe|lọ|mu|jẹ|yẹ|fọ|kọ|ka|parí|bẹ̀rẹ̀|múra|béèrè|fagilee|se|dá)\b/i.test(s);
  }
  if (lang === 'ig') {
    return /^(?:kpọọ|zụta|were|kwụọ|zipu|mee|gaa|ṅụọ|rie|lelee|sachaa|dee|gụọ|mechaa|malite|kwadebe|jụọ|kagbuo|sie)\b/i.test(s);
  }
  if (lang === 'ha') {
    return /^(?:kira|saya|sha|biya|aika|yi|tafi|ci|duba|wanke|rubuta|karanta|gama|fara|shirya|tambaya|soke|dafa)\b/i.test(s);
  }
  return false;
}

/* everything spoken aloud to the user, per selected language */
const PERSONALITY_LINES = {
  en: {
    warm: {
      line: "Hi, I'm Cocoa. Take a breath. I'll keep you on track, gently.",
      due: (t, task, lang = 'en') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Take a gentle breath. It's ${t}, and time to ${f}. Whenever you're ready, let's begin.`
          : `Take a gentle breath. It's ${t}. You have ${f}. Whenever you're ready, let's begin.`;
      }
    },
    buttery: {
      line: "Hello. Oak here. I will be the steady voice in the room.",
      due: (t, task, lang = 'en') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Steady now. It's ${t}. Time to ${f}. Let's take care of this.`
          : `Steady now. It's ${t}. Time for ${f}. Let's take care of this.`;
      }
    },
    airy: {
      line: "Hey! Skye here. I'll keep things moving, quick, bright, and cheerful!",
      due: (t, task, lang = 'en') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Ding! It's ${t}! Ready to tackle ${f}? Let's do this!`
          : `Ding! It's ${t}! Ready for ${f}? Let's do this!`;
      }
    },
    bold: {
      line: "Hi, Cedar here. Let's get moving.",
      due: (t, task, lang = 'en') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `It's ${t}. Time to ${f}. Let's get straight to it.`
          : `It's ${t}. Up next: ${f}. Let's get straight to it.`;
      }
    },
    mellow: {
      line: "Hi, I am Willow. We can take this slowly, no rush at all.",
      due: (t, task, lang = 'en') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `${t} is here. In your own time, it's time to ${f}.`
          : `${t} is here. In your own time, ${f} is waiting for you.`;
      }
    }
  },
  es: {
    warm: {
      line: "Hola, soy Cocoa. Respira con calma; te acompañaré paso a paso con tranquilidad.",
      due: (t, task, lang = 'es') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Respira hondo con calma. Son las ${t}, momento de ${f}. Cuando quieras, empezamos.`
          : `Respira hondo con calma. Son las ${t}. Tienes: ${f}. Cuando quieras, empezamos.`;
      }
    },
    buttery: {
      line: "Hola, aquí Oak. Seré tu voz firme y serena en todo momento.",
      due: (t, task, lang = 'es') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Tranquilidad ante todo. Son las ${t}. Hora de ${f}. Vamos a conseguirlo.`
          : `Tranquilidad ante todo. Son las ${t}. Es momento de: ${f}. Vamos a conseguirlo.`;
      }
    },
    airy: {
      line: "¡Hola! Soy Skye. ¡Mantendremos el ritmo con energía, alegría y buen humor!",
      due: (t, task, lang = 'es') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `¡Ding! ¡Son las ${t}! ¿Listo para ${f}? ¡Vamos a por ello!`
          : `¡Ding! ¡Son las ${t}! ¿Todo listo para: ${f}? ¡Vamos a por ello!`;
      }
    },
    bold: {
      line: "Hola, soy Cedar. Vamos directos a lo importante.",
      due: (t, task, lang = 'es') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Son las ${t}. Momento de ${f}. Vamos al grano sin rodeos.`
          : `Son las ${t}. Próxima actividad: ${f}. Vamos al grano sin rodeos.`;
      }
    },
    mellow: {
      line: "Hola, soy Willow. Vamos con tranquilidad y a tu propio ritmo, sin prisas.",
      due: (t, task, lang = 'es') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Ya son las ${t}. A tu propio ritmo, es hora de ${f}.`
          : `Ya son las ${t}. A tu propio ritmo, ${f} te espera con calma.`;
      }
    }
  },
  fr: {
    warm: {
      line: "Bonjour, je suis Cocoa. Prenez une respiration bienveillante, je veille sur vous en douceur.",
      due: (t, task, lang = 'fr') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Prenez un instant pour respirer. Il est ${t}, l’heure de ${f}. Quand vous voulez, on commence.`
          : `Prenez un instant pour respirer. Il est ${t}. Vous avez : ${f}. Quand vous voulez, on commence.`;
      }
    },
    buttery: {
      line: "Bonjour, ici Oak. Je serai votre voix calme et rassurante.",
      due: (t, task, lang = 'fr') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Tout doux. Il est ${t}. C’est le moment de ${f}. Allons-y.`
          : `Tout doux. Il est ${t}. C’est l’heure de : ${f}. Allons-y.`;
      }
    },
    airy: {
      line: "Coucou ! C’est Skye. Gardons le cap avec joie, peps et bonne humeur !",
      due: (t, task, lang = 'fr') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Ding ! Il est ${t} ! Prêt pour ${f} ? On passe à l'action !`
          : `Ding ! Il est ${t} ! Paré pour : ${f} ? On passe à l'action !`;
      }
    },
    bold: {
      line: "Salut, c’est Cedar. Allons droit à l'essentiel.",
      due: (t, task, lang = 'fr') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Il est ${t}. C’est l’heure de ${f}. On y va directement.`
          : `Il est ${t}. Au programme : ${f}. On y va directement.`;
      }
    },
    mellow: {
      line: "Bonjour, je suis Willow. Nous avançons tout en douceur, sans la moindre urgence.",
      due: (t, task, lang = 'fr') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Il est ${t}. À votre rythme et en toute sérénité, c'est l'heure de ${f}.`
          : `Il est ${t}. À votre rythme et en toute sérénité, ${f} vous attend.`;
      }
    }
  },
  de: {
    warm: {
      line: "Hallo, ich bin Cocoa. Atme ruhig durch – ich begleite dich sanft und gelassen.",
      due: (t, task, lang = 'de') => {
        const isAction = isActionVerbTask(task, lang);
        return isAction
          ? `Atme kurz durch. Es ist ${t}, Zeit für: ${task}. Wann immer du bereit bist.`
          : `Atme kurz durch. Es ist ${t}. Anstehend: ${task}. Wann immer du bereit bist.`;
      }
    },
    buttery: {
      line: "Hallo, hier ist Oak. Ich bin deine verlässliche, ruhige Stimme im Alltag.",
      due: (t, task, lang = 'de') => {
        const isAction = isActionVerbTask(task, lang);
        return isAction
          ? `Ganz ruhig. Es ist ${t}. Zeit, dich auf ${task} zu fokussieren. Packen wir es an.`
          : `Ganz ruhig. Es ist ${t}. Zeit für: ${task}. Packen wir es an.`;
      }
    },
    airy: {
      line: "Hey! Hier ist Skye. Fröhlich, aufgeweckt und voller guter Energie!",
      due: (t, task, lang = 'de') => `Ding! Es ist ${t}! Bereit für: ${task}? Los geht's!`
    },
    bold: {
      line: "Hi, hier ist Cedar. Kommen wir direkt zur Sache.",
      due: (t, task, lang = 'de') => {
        const isAction = isActionVerbTask(task, lang);
        return isAction
          ? `Es ist ${t}. Zeit für: ${task}. Gehen wir es direkt an.`
          : `Es ist ${t}. Als Nächstes: ${task}. Gehen wir es direkt an.`;
      }
    },
    mellow: {
      line: "Hallo, ich bin Willow. Wir nehmen uns alle Zeit der Welt, ganz ohne Eile.",
      due: (t, task, lang = 'de') => {
        const isAction = isActionVerbTask(task, lang);
        return isAction
          ? `Es ist ${t}. In aller Ruhe: ${task} wartet ganz entspannt auf dich.`
          : `Es ist ${t}. In aller Ruhe: ${task} steht auf dem Plan.`;
      }
    }
  },
  pt: {
    warm: {
      line: "Olá, aqui é a Cocoa. Respire fundo com calma. Vou te acompanhar com gentileza.",
      due: (t, task, lang = 'pt') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Respire com calma. São ${t}, hora de ${f}. Quando estiver pronto, vamos começar.`
          : `Respire com calma. São ${t}. Você tem: ${f}. Quando estiver pronto, vamos começar.`;
      }
    },
    buttery: {
      line: "Olá, aqui é o Oak. Serei a sua voz firme e tranquila.",
      due: (t, task, lang = 'pt') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Foco e calma. São ${t}. Momento de ${f}. Vamos em frente.`
          : `Foco e calma. São ${t}. Momento de: ${f}. Vamos em frente.`;
      }
    },
    airy: {
      line: "Oi! Aqui é a Skye. Vamos manter o ritmo com energia, leveza e alegria!",
      due: (t, task, lang = 'pt') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `Ding! São ${t}! Tudo pronto para ${f}? Vamos nessa!`
          : `Ding! São ${t}! Tudo pronto para: ${f}? Vamos nessa!`;
      }
    },
    bold: {
      line: "Oi, aqui é o Cedar. Vamos direto ao ponto.",
      due: (t, task, lang = 'pt') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `São ${t}. Hora de ${f}. Direto ao que interessa.`
          : `São ${t}. A seguir: ${f}. Direto ao que interessa.`;
      }
    },
    mellow: {
      line: "Olá, eu sou a Willow. Vamos com calma e sem pressa alguma.",
      due: (t, task, lang = 'pt') => {
        const isAction = isActionVerbTask(task, lang);
        const f = isAction ? task.charAt(0).toLowerCase() + task.slice(1) : task;
        return isAction
          ? `São ${t}. No seu próprio tempo, é hora de ${f}.`
          : `São ${t}. No seu próprio tempo, ${f} está te esperando com tranquilidade.`;
      }
    }
  },
  yo: {
    warm: { line: "Bawo, èmi ni Cocoa. Mí kan. Màá ràn ọ́ lọ́wọ́ pẹ̀lẹ́.", due: (t, task) => `Mí pẹ̀lẹ́. Ó ti di ${t}, àkókò láti ${task}. Nígbà tí o bá ṣetán, jẹ́ kí a bẹ̀rẹ̀.` },
    buttery: { line: "Bawo. Oak nìyí. Èmi ni ohùn tó dúró nínú yàrá.", due: (t, task) => `Dúró ṣinṣin. Ó ti di ${t}. Àkókò láti ${task}. Jẹ́ kí a ṣe é.` },
    airy: { line: "Bawo! Skye nìyí. Màá jẹ́ kí nǹkan máa lọ, kíákíá àti tayọ̀!", due: (t, task) => `Ding! Ó ti di ${t}! Ṣé o ṣetán fún ${task}? Jẹ́ kí a ṣe é!` },
    bold: { line: "Bawo, Cedar nìyí. Jẹ́ kí a bẹ̀rẹ̀.", due: (t, task) => `Ó ti di ${t}. Àkókò láti ${task}. Jẹ́ kí a lọ tààrà sí i.` },
    mellow: { line: "Bawo, èmi ni Willow. A lè lọ pẹ̀lẹ́, kò sí ìkanjú.", due: (t, task) => `Ó ti di ${t}. Ní àkókò rẹ, àkókò láti ${task}.` }
  },
  ig: {
    warm: { line: "Ndewo, abụ m Cocoa. Kuo ume. Aga m enyere gị aka nwayọọ.", due: (t, task) => `Kuo ume nwayọọ. Ọ bụ ${t}, oge ime ${task}. Mgbe ị dị njikere, ka anyị malite.` },
    buttery: { line: "Ndewo. Oak nọ ebe a. Aga m abụ olu kwụ ọtọ n'ime ụlọ.", due: (t, task) => `Kwụrụ nwayọọ. Ọ bụ ${t}. Oge ime ${task}. Ka anyị mee nke a.` },
    airy: { line: "Ndewo! Skye nọ ebe a. Aga m eme ka ihe na-aga, ngwa ngwa na ọṅụ!", due: (t, task) => `Ding! Ọ bụ ${t}! Ị dị njikere maka ${task}? Ka anyị mee ya!` },
    bold: { line: "Ndewo, Cedar nọ ebe a. Ka anyị malite.", due: (t, task) => `Ọ bụ ${t}. Oge ime ${task}. Ka anyị gaa ozugbo.` },
    mellow: { line: "Ndewo, abụ m Willow. Anyị nwere ike ịga nwayọọ, ọ dịghị ngwa ngwa.", due: (t, task) => `Ọ bụ ${t}. N'oge gị, oge ime ${task}.` }
  },
  ha: {
    warm: { line: "Sannu, ni Cocoa ce. Yi numfashi. Zan taimake ka a hankali.", due: (t, task) => `Yi numfashi a hankali. Yanzu ${t} ne, lokaci ya yi na ${task}. Lokacin da ka shirya, mu fara.` },
    buttery: { line: "Sannu. Oak ne. Zan zama murya mai ƙarfi a ɗakin.", due: (t, task) => `Tsaya da kyau. Yanzu ${t} ne. Lokaci ya yi na ${task}. Mu kula da wannan.` },
    airy: { line: "Sannu! Skye ce. Zan sa abubuwa su ci gaba, da sauri da farin ciki!", due: (t, task) => `Ding! Yanzu ${t} ne! Ka shirya don ${task}? Mu yi wannan!` },
    bold: { line: "Sannu, Cedar ne. Mu fara.", due: (t, task) => `Yanzu ${t} ne. Lokaci ya yi na ${task}. Mu je kai tsaye.` },
    mellow: { line: "Sannu, ni Willow ce. Za mu iya tafiya a hankali, babu gaggawa.", due: (t, task) => `Yanzu ${t} ne. A lokacinka, lokaci ya yi na ${task}.` }
  }
};

const SPEECH_PHRASES = {
  en: {
    intro: n => `Hi, I'm ${n}. This is how I'll remind you.`,
    langConfirm: () => "This is how I'll speak to you now.",
    pace: () => 'This is my pace at the moment. It suits me fine.',
    voiceOn: () => 'Voice reminders are on.',
    due: (t, task) => {
      const c = conversationalizeTask(task, 'en');
      const isAction = isActionVerbTask(c, 'en');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Hey, it's ${t}. Time to ${f}. It's time to get started.`
        : `Hey, it's ${t}. Reminder: ${f}. It's time to get started.`;
    },
    ping: task => {
      const c = conversationalizeTask(task, 'en');
      const isAction = isActionVerbTask(c, 'en');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Hey, you wanted to ${f}.`
        : `Hey, reminder for: ${f}.`;
    },
    auditionTask: () => 'take a mindful pause',
  },
  es: {
    intro: n => `Hola, soy ${n}. Así te lo voy a recordar.`,
    langConfirm: () => 'Así es como te hablaré ahora.',
    pace: () => 'Este es mi ritmo en este momento. Me viene bien.',
    voiceOn: () => 'Los recordatorios de voz están activados.',
    due: (t, task) => {
      const c = conversationalizeTask(task, 'es');
      const isAction = isActionVerbTask(c, 'es');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Ey, son las ${t}. Momento de ${f}. Es hora de empezar.`
        : `Ey, son las ${t}. Recordatorio: ${f}. Es hora de empezar.`;
    },
    ping: task => {
      const c = conversationalizeTask(task, 'es');
      const isAction = isActionVerbTask(c, 'es');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Ey, querías ${f}.`
        : `Ey, tienes este recordatorio: ${f}.`;
    },
    auditionTask: () => 'hacer una pausa consciente',
  },
  fr: {
    intro: n => `Salut, je suis ${n}. Voilà comment je vais te le rappeler.`,
    langConfirm: () => 'C’est comme ça que je vais te parler.',
    pace: () => 'Voilà mon rythme en ce moment. Ça me convient.',
    voiceOn: () => 'Les rappels vocaux sont activés.',
    due: (t, task) => {
      const c = conversationalizeTask(task, 'fr');
      const isAction = isActionVerbTask(c, 'fr');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Salut, il est ${t}. C’est l’heure de ${f}.`
        : `Salut, il est ${t}. Rappel : ${f}.`;
    },
    ping: task => {
      const c = conversationalizeTask(task, 'fr');
      const isAction = isActionVerbTask(c, 'fr');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : task;
      return isAction
        ? `Salut, tu voulais ${f}.`
        : `Salut, tu as ce rappel : ${f}.`;
    },
    auditionTask: () => 'faire une pause bienveillante',
  },
  de: {
    intro: n => `Hi, ich bin ${n}. So erinnere ich dich daran.`,
    langConfirm: () => 'So spreche ich jetzt mit dir.',
    pace: () => 'Das ist mein Tempo im Moment. Passt gut für mich.',
    voiceOn: () => 'Sprach-Erinnerungen sind eingeschaltet.',
    due: (t, task) => {
      const c = conversationalizeTask(task, 'de');
      const isAction = isActionVerbTask(c, 'de');
      return isAction
        ? `Hi, es ist ${t}. Zeit für: ${c}. Zeit, loszulegen.`
        : `Hi, es ist ${t}. Erinnerung: ${c}. Zeit, loszulegen.`;
    },
    ping: task => {
      const c = conversationalizeTask(task, 'de');
      const isAction = isActionVerbTask(c, 'de');
      return isAction
        ? `Hi, du wolltest ${c}.`
        : `Hi, hier ist deine Erinnerung für: ${c}.`;
    },
    auditionTask: () => 'eine achtsame Pause einlegen',
  },
  pt: {
    intro: n => `Oi, aqui fala ${n}. É assim que vou te lembrar.`,
    langConfirm: () => 'É assim que eu vou falar com você agora.',
    pace: () => 'Esse é o meu ritmo agora. Fica bom pra mim.',
    voiceOn: () => 'Os lembretes de voz estão ativados.',
    due: (t, task) => {
      const c = conversationalizeTask(task, 'pt');
      const isAction = isActionVerbTask(c, 'pt');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Oi, são ${t}. Hora de ${f}. Hora de começar.`
        : `Oi, são ${t}. Lembrete: ${f}. Hora de começar.`;
    },
    ping: task => {
      const c = conversationalizeTask(task, 'pt');
      const isAction = isActionVerbTask(c, 'pt');
      const f = isAction ? c.charAt(0).toLowerCase() + c.slice(1) : c;
      return isAction
        ? `Oi, você queria ${f}.`
        : `Oi, você tem este lembrete: ${f}.`;
    },
    auditionTask: () => 'fazer uma pausa consciente',
  },
  yo: {
    intro: n => `Bawo, èmi ni ${n}. Báyìí ni màá ṣe rántí ọ.`,
    langConfirm: () => 'Báyìí ni màá ṣe bá ọ sọ̀rọ̀ báyìí.',
    pace: () => 'Èyí ni ìyára mi báyìí. Ó dára fún mi.',
    voiceOn: () => 'Ìrántí ohùn ti ṣiṣẹ́.',
    due: (t, task) => `Bawo, ó ti di ${t}. Àkókò láti ${task}. Àkókò ti tó láti bẹ̀rẹ̀.`,
    ping: task => `Bawo, o fẹ́ ${task}.`,
    auditionTask: () => 'sinmi díẹ̀'
  },
  ig: {
    intro: n => `Ndewo, abụ m ${n}. Otú a ka m ga-esi chetara gị.`,
    langConfirm: () => 'Otú a ka m ga-esi agwa gị okwu ugbu a.',
    pace: () => 'Nke a bụ ọsọ m ugbu a. Ọ dabara m.',
    voiceOn: () => 'Ncheta olu agbanyela.',
    due: (t, task) => `Ndewo, ọ bụ ${t}. Oge ime ${task}. Oge eruola ịmalite.`,
    ping: task => `Ndewo, ị chọrọ ${task}.`,
    auditionTask: () => 'zuru ike nwa oge'
  },
  ha: {
    intro: n => `Sannu, ni ${n} ce. Haka zan tuna maka.`,
    langConfirm: () => 'Haka zan yi magana da kai yanzu.',
    pace: () => 'Wannan shi ne guduna a yanzu. Ya dace da ni.',
    voiceOn: () => 'An kunna tunatarwa da murya.',
    due: (t, task) => `Sannu, yanzu ${t} ne. Lokaci ya yi na ${task}. Lokaci ya yi a fara.`,
    ping: task => `Sannu, kana so ka ${task}.`,
    auditionTask: () => 'ɗan huta'
  }
};

/* Packed offline voices ship with the app. Warm the selected one so a tap can speak immediately. */
function warmPackedVoice(key) {
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  if (!alarmPlugin || typeof alarmPlugin.warmVoice !== 'function') return;
  alarmPlugin.warmVoice({ voiceKey: key || 'warm' }).catch(() => {});
}

const speech = {
  voices: [],
  nativeVoices: [],
  nativeReady: false,
  initNative() {
    const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
    const capTTS = window.Capacitor?.Plugins?.TextToSpeech;

    const handleVoices = (voices) => {
      if (voices && voices.length) {
        this.nativeVoices = voices.map((v, i) => ({ ...v, nativeIndex: i }));
        this.nativeReady = true;
        this.afterVoices();
        return true;
      }
      return false;
    };

    if (alarmPlugin && typeof alarmPlugin.addListener === 'function' && !this._alarmTtsListener) {
      this._alarmTtsListener = true;
      try {
        alarmPlugin.addListener('ttsReady', () => {
          alarmPlugin.getVoices().then(res => handleVoices(res?.voices)).catch(() => {});
        });
      } catch (e) {}
    }

    const fetchVoices = (attempts = 0) => {
      if (alarmPlugin && typeof alarmPlugin.getVoices === 'function') {
        alarmPlugin.getVoices().then(res => {
          if (!handleVoices(res?.voices) && attempts < 6) {
            setTimeout(() => fetchVoices(attempts + 1), (attempts + 1) * 250);
          }
        }).catch(() => {
          if (capTTS && typeof capTTS.getSupportedVoices === 'function') {
            capTTS.getSupportedVoices().then(res => {
              if (!handleVoices(res?.voices) && attempts < 6) {
                setTimeout(() => fetchVoices(attempts + 1), (attempts + 1) * 250);
              }
            }).catch(() => {});
          }
        });
        return;
      }

      if (capTTS && typeof capTTS.getSupportedVoices === 'function') {
        capTTS.getSupportedVoices().then(res => {
          if (!handleVoices(res?.voices) && attempts < 6) {
            setTimeout(() => fetchVoices(attempts + 1), (attempts + 1) * 250);
          }
        }).catch(() => {
          if (attempts < 6) {
            setTimeout(() => fetchVoices(attempts + 1), (attempts + 1) * 250);
          }
        });
      }
    };
    fetchVoices(0);
  },
  refresh() {
    let list = [];
    if (this.nativeVoices && this.nativeVoices.length) {
      list = this.nativeVoices.slice();
    }
    try {
      const webVoices = (speechSynthesis.getVoices() || []).slice();
      if (webVoices.length && !list.length) {
        list = webVoices;
      }
    } catch (e) {}
    this.voices = list;
    return this.voices;
  },
  personality() { return PERSONALITIES[state.settings.personality] || PERSONALITIES.warm; },
  lang() { return state.settings.lang || 'en'; },
  /* the spoken phrase for a key, in the user's chosen language */
  t(key, a, b) {
    const l = this.lang();
    const p = SPEECH_PHRASES[l] || SPEECH_PHRASES.en;
    if (key === 'ping') return p.ping(conversationalizeTask(a, l));
    if (key === 'due') return p.due(a, conversationalizeTask(b, l));
    return p[key](a, b);
  },
  /* the line a personality speaks when it is picked, each one has its own
     wording, so the characters differ in rhythm even on a single-voice device */
  introLine() {
    const p = this.personality();
    const l = this.lang();
    const k = this.key();
    if (PERSONALITY_LINES[l] && PERSONALITY_LINES[l][k]?.line) return PERSONALITY_LINES[l][k].line;
    if (PERSONALITY_LINES.en && PERSONALITY_LINES.en[k]?.line) return PERSONALITY_LINES.en[k].line;
    return this.t('intro', p.name);
  },
  dueLine(t, task) {
    const p = this.personality();
    const l = this.lang();
    const k = this.key();
    const spokenTask = conversationalizeTask(task, l);
    if (PERSONALITY_LINES[l] && PERSONALITY_LINES[l][k]?.due) return PERSONALITY_LINES[l][k].due(t, spokenTask, l);
    if (PERSONALITY_LINES.en && PERSONALITY_LINES.en[k]?.due) return PERSONALITY_LINES.en[k].due(t, spokenTask, 'en');
    return this.t('due', t, spokenTask);
  },
  auditionDue() {
    const times = {
      en: '3:30 PM',
      es: '3:30 de la tarde',
      fr: '15 h 30',
      de: '15:30 Uhr',
      pt: '3:30 da tarde',
      yo: '3:30 ọ̀sán',
      ig: '3:30 nke ehihie',
      ha: '3:30 na rana'
    };
    const t = times[this.lang()] || '3:30 PM';
    const task = this.t('auditionTask') || 'take a mindful pause';
    return this.dueLine(t, task);
  },
  /* the selected personality's key */
  key() { const k = state.settings.personality; return PERSONALITIES[k] ? k : 'warm'; },
  /* male / female / unknown, for named desktop voices and for the gendered ids
     phones expose ("en-us-x-sfg#female_1-local") */
  genderOf(v) {
    const n = ((v.name || '') + ' ' + (v.voiceURI || '') + ' ' + (v.features || '')).toLowerCase();
    if (/\bfemale\b|_female|#female|woman/.test(n)) return 'female';
    if (/\bmale\b|_male|#male/.test(n)) return 'male';
    if (FEMALE_HINTS.test(n)) return 'female';
    if (MALE_HINTS.test(n)) return 'male';
    return null;
  },
  /* every usable device voice for a personality, best first: right gender, a
     voice named for the character, its accent, then better-quality engines */
  candidates(p, list) {
    const lang = this.lang().toLowerCase();
    const inLang = list.filter(v => {
      const vl = (v.lang || '').replace('_', '-').toLowerCase();
      return vl === lang || vl.startsWith(lang + '-');
    });
    if (!inLang.length) return [];

    return inLang.map(v => {
      const n = ((v.name || '') + ' ' + (v.voiceURI || '')).toLowerCase();
      const g = this.genderOf(v);
      let score = 0;
      if (g === p.gender) score += 150; else if (g) score -= 120;
      if (p.locale && (v.lang || '').toLowerCase().replace('_', '-') === p.locale.toLowerCase()) score += 40;
      /* Prioritize fast offline/local voices on mobile to eliminate network speech stalls */
      const isNetworkVoice = v.localService === false || /\bnetwork\b|-network/i.test(n);
      if (isNetworkVoice) score -= 400;
      else if (v.localService === true || /-local\b/i.test(n)) score += 350;
      /* Prioritize modern neural, natural, wavenet, studio, enhanced and siri voices */
      if (/natural|neural|online|enhanced|premium|studio|wavenet|siri/i.test(n) && !isNetworkVoice) score += 300;
      if (/google/i.test(n)) score += 200;
      /* Language-specific native voice matches */
      if (lang === 'es' && /monica|paulina|helena|jorge|diego|carlos|laura|carmen|lucia|jimena|francisca|paloma/i.test(n)) score += 120;
      if (lang === 'fr' && /amelie|aurelie|celine|thomas|audrey|juliette|denise|henri|nicolas|hortense/i.test(n)) score += 120;
      if (lang === 'de' && /anna|marlene|petra|vicki|katja|claudia|hans|markus|stefan|martin|yannick/i.test(n)) score += 120;
      if (lang === 'pt' && /luciana|vitoria|joana|ines|raquel|felipe|ricardo|thiago|bruno|heloisa/i.test(n)) score += 120;
      if (lang === 'en' && /aria|jenny|guy|ryan|samantha|ava|sonia|hazel|oliver|libby/i.test(n)) score += 120;
      if (p.hint && new RegExp(p.hint, 'i').test(n)) score += 70;
      /* Heavily demote legacy robotic desktop synthesizers (Microsoft David, Zira, eSpeak, Sam, robotic) */
      if (/desktop|espeak|zira|david|mark|sample|robotic/i.test(n)) score -= 250;
      return { v, score };
    }).sort((a, b) => b.score - a.score || String(a.v.name).localeCompare(String(b.v.name))).map(x => x.v);
  },
  /* the whole cast resolved at once, so a character only shares a speaker when
     the device has fewer voices than characters */
  assignments() {
    const list = this.refresh();
    const map = {};
    if (!list.length) return map;
    const curLang = this.lang();
    const sig = `${curLang}~` + list.map(v => `${v.name}|${v.lang}|${v.voiceURI}`).join('~');
    if (this._sig === sig && this._map) return this._map;
    const used = new Set();
    VOICE_ORDER.forEach(k => {
      const p = PERSONALITIES[k];
      const cands = this.candidates(p, list);
      const right = cands.filter(v => this.genderOf(v) === p.gender);
      const pool = right.length ? right : cands;
      const free = pool.filter(v => !used.has(v.name + '|' + v.lang));
      const pick = free[0] || pool[0] || null;
      if (pick && pool.length > 1) used.add(pick.name + '|' + pick.lang);
      map[k] = pick;
    });
    this._sig = sig; this._map = map;
    return map;
  },
  current() { return this.assignments()[this.key()] || null; },
  /* phones build their voice list lazily; on iOS it can stay empty until the
     engine has spoken once, so nudge it on the first interaction */
  primed: false,
  prime() {
    if (this.primed) return;
    this.primed = true;
    this.initNative();
    try {
      if (!this.refresh().length) {
        const u = new SpeechSynthesisUtterance(' ');
        u.volume = 0; u.rate = 2;
        speechSynthesis.speak(u);
      }
      this.refresh();
      [80, 300, 800, 1600].forEach(ms => setTimeout(() => this.afterVoices(), ms));
    } catch (e) {}
  },
  afterVoices() {
    this.refresh();
    const cur = navStack[navStack.length - 1];
    if (cur && (cur.name === 'voice' || cur.name === 'settings')) render();
  },
  /* what the main Settings row shows */
  voiceLabel() { return this.personality().name; },
  run: 0,
  stop() {
    this.run++;
    try {
      const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
      if (alarmPlugin && typeof alarmPlugin.stopSpeech === 'function') {
        alarmPlugin.stopSpeech().catch(() => {});
      }
    } catch (e) {}
    try {
      const capTTS = window.Capacitor?.Plugins?.TextToSpeech;
      if (capTTS && typeof capTTS.stop === 'function') {
        capTTS.stop().catch(() => {});
      }
    } catch (e) {}
    try {
      if ('speechSynthesis' in window && speechSynthesis.speaking) {
        speechSynthesis.cancel();
      }
    } catch (e) {}
  },
  say(text, force, onEnd, opts = {}) {
    if (!state.settings.voice && !force) return false;
    try {
      const skipEarcon = !!opts.skipEarcon;
      const overrideAudio = !!opts.overrideAudio;
      if (!skipEarcon) earconAudio.play(this.key());
      const p = this.personality();
      const pace = PACE_RATE[state.settings.pace] || 1;
      const baseRate = Math.min(1.25, Math.max(0.75, p.rate * pace));
      const basePitch = Math.min(1.15, Math.max(0.85, p.pitch));
      const v = this.current();
      const langTag = LANG_BCP[this.lang()] || 'en-US';
      const run = ++this.run;

      let finished = false;
      const finishOnce = () => {
        if (finished || run !== this.run) return;
        finished = true;
        if (typeof onEnd === 'function') onEnd();
      };

      const cleanText = String(text || '').replace(/\u2014/g, ', ').trim();
      if (!cleanText) {
        finishOnce();
        return true;
      }

      // 1. Prefer custom native RecallAlarm TTS (packed neural voice or pre-warmed local Android TTS)
      const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
      if (alarmPlugin && typeof alarmPlugin.speakAlarm === 'function') {
        alarmPlugin.speakAlarm({
          text: cleanText,
          lang: langTag,
          rate: baseRate,
          pitch: basePitch,
          voiceURI: (v && v.voiceURI) ? v.voiceURI : '',
          personalityKey: this.key(),
          overrideAudio: overrideAudio
        }).then(() => finishOnce()).catch(() => {
          this.speakCapacitorFallback(cleanText, v, langTag, baseRate, basePitch, run, finishOnce);
        });
        return true;
      }

      // 2. Fallback to @capacitor-community/text-to-speech with immediate QUEUE_FLUSH (queueStrategy: 0)
      return this.speakCapacitorFallback(cleanText, v, langTag, baseRate, basePitch, run, finishOnce);
    } catch (e) {
      if (typeof onEnd === 'function') onEnd();
    }
    return true;
  },
  speakCapacitorFallback(cleanText, v, langTag, baseRate, basePitch, run, finishOnce) {
    const capTTS = window.Capacitor?.Plugins?.TextToSpeech;
    if (capTTS && typeof capTTS.speak === 'function') {
      const speakOptions = {
        text: cleanText,
        lang: langTag,
        rate: baseRate,
        pitch: basePitch,
        volume: 1.0,
        category: 'playback',
        queueStrategy: 0,
      };
      if (v && typeof v.nativeIndex === 'number' && v.nativeIndex >= 0) {
        speakOptions.voice = v.nativeIndex;
      }
      capTTS.speak(speakOptions).then(() => finishOnce()).catch(() => {
        setTimeout(() => {
          if (run !== this.run) return;
          capTTS.speak(speakOptions).then(() => finishOnce()).catch(() => {
            this.speakWeb(cleanText, v, langTag, baseRate, basePitch, run, finishOnce);
          });
        }, 180);
      });
      return true;
    }
    return this.speakWeb(cleanText, v, langTag, baseRate, basePitch, run, finishOnce);
  },
  speakWeb(cleanText, v, langTag, baseRate, basePitch, run, finishOnce) {
    try {
      if ('speechSynthesis' in window && (speechSynthesis.speaking || speechSynthesis.pending)) {
        speechSynthesis.cancel();
      }
      const u = new SpeechSynthesisUtterance(cleanText);
      u.lang = (v && v.lang) ? v.lang : langTag;
      if (v && typeof SpeechSynthesisVoice !== 'undefined' && v instanceof SpeechSynthesisVoice) {
        u.voice = v;
      } else if (v && !v.nativeIndex && v.voiceURI) {
        const match = (speechSynthesis.getVoices() || []).find(wv => wv.voiceURI === v.voiceURI);
        if (match) u.voice = match;
      }
      u.rate = baseRate;
      u.pitch = basePitch;
      u.volume = 1;

      u.onend = finishOnce;
      u.onerror = finishOnce;

      const speakNow = () => {
        if (run !== this.run) return;
        try {
          speechSynthesis.speak(u);
        } catch (e) {
          finishOnce();
        }
      };

      if (IS_IOS) {
        setTimeout(speakNow, 60);
      } else {
        speakNow();
      }

      const wordCount = cleanText.split(/\s+/).length;
      const estDurationMs = Math.max(1600, (wordCount / (2.0 * baseRate)) * 1000) + 1200;
      setTimeout(() => {
        if (run === this.run) {
          finishOnce();
        }
      }, estDurationMs);

      if (IS_IOS && !this.voices.length) setTimeout(() => {
        if (run === this.run && this.refresh().length) this.say(cleanText, true, finishOnce);
      }, 700);
    } catch (e) {
      finishOnce();
    }
    return true;
  }
};

/* ---------- spoken user-action acknowledgments (buttons & voice) ---------- */
const ACTION_ACKS = {
  en: {
    done: () => 'Got it. Marked as done.',
    snooze: d => d ? `Okay, snoozed ${d.startsWith('until') ? d : 'for ' + d}.` : 'Okay, snoozed.',
    notToday: () => "No problem. Moved off today's list.",
    saved: d => d ? `Got it. Reminder set for ${d}.` : 'Got it. Reminder set.',
    updated: d => d ? `Reminder updated for ${d}.` : 'Reminder updated.',
    deleted: () => 'Reminder deleted.',
    remindAgain: d => d ? `Okay. I'll remind you again ${d}.` : "Okay. I'll remind you again.",
    focusStart: () => 'Focus session started.',
    focusPause: () => 'Focus paused.',
    focusResume: () => 'Focus resumed.',
    focusStop: () => 'Focus session ended.',
  },
  es: {
    done: () => 'Listo. Marcado como completado.',
    snooze: d => d ? `De acuerdo, pospuesto por ${d}.` : 'De acuerdo, pospuesto.',
    notToday: () => 'Sin problema. Movido para otro día.',
    saved: d => d ? `Entendido. Recordatorio guardado para ${d}.` : 'Entendido. Recordatorio guardado.',
    updated: () => 'Recordatorio actualizado.',
    deleted: () => 'Recordatorio eliminado.',
    remindAgain: () => 'De acuerdo, te lo recordaré de nuevo.',
    focusStart: () => 'Sesión de enfoque iniciada.',
    focusPause: () => 'Enfoque en pausa.',
    focusResume: () => 'Enfoque reanudado.',
    focusStop: () => 'Sesión de enfoque finalizada.',
  },
  fr: {
    done: () => 'C’est noté. Marqué comme terminé.',
    snooze: d => d ? `D’accord, reporté de ${d}.` : 'D’accord, reporté.',
    notToday: () => 'Pas de souci. Reporté à un autre jour.',
    saved: d => d ? `C’est noté. Rappel programmé pour ${d}.` : 'C’est noté. Rappel enregistré.',
    updated: () => 'Rappel mis à jour.',
    deleted: () => 'Rappel supprimé.',
    remindAgain: () => 'D’accord, je vous le rappellerai.',
    focusStart: () => 'Session de concentration démarrée.',
    focusPause: () => 'Concentration en pause.',
    focusResume: () => 'Concentration reprise.',
    focusStop: () => 'Session de concentration terminée.',
  },
  de: {
    done: () => 'Alles klar. Als erledigt markiert.',
    snooze: d => d ? `Okay, um ${d} verschoben.` : 'Okay, verschoben.',
    notToday: () => 'Kein Problem. Auf einen anderen Tag verschoben.',
    saved: d => d ? `Verstanden. Erinnerung für ${d} gespeichert.` : 'Verstanden. Erinnerung gespeichert.',
    updated: () => 'Erinnerung aktualisiert.',
    deleted: () => 'Erinnerung gelöscht.',
    remindAgain: () => 'Okay, ich erinnere dich erneut.',
    focusStart: () => 'Fokussitzung gestartet.',
    focusPause: () => 'Fokus pausiert.',
    focusResume: () => 'Fokus fortgesetzt.',
    focusStop: () => 'Fokussitzung beendet.',
  },
  pt: {
    done: () => 'Certo. Marcado como concluído.',
    snooze: d => d ? `Tudo bem, adiado por ${d}.` : 'Tudo bem, adiado.',
    notToday: () => 'Sem problemas. Movido para outro dia.',
    saved: d => d ? `Certo. Lembrete definido para ${d}.` : 'Certo. Lembrete definido.',
    updated: () => 'Lembrete atualizado.',
    deleted: () => 'Lembrete excluído.',
    remindAgain: () => 'Tudo bem, vou te lembrar novamente.',
    focusStart: () => 'Sessão de foco iniciada.',
    focusPause: () => 'Foco pausado.',
    focusResume: () => 'Foco retomado.',
    focusStop: () => 'Sessão de foco encerrada.',
  },
  yo: {
    done: () => 'Ó dára. A ti sàmì sí i pé ó parí.',
    snooze: d => d ? `Ó dára, a dá a dúró ${d}.` : 'Ó dára, a dá a dúró.',
    notToday: () => 'Kò burú. A ti yọ ọ́ kúrò nínú àtòjọ òní.',
    saved: d => d ? `Ó dára. A ṣètò ìrántí fún ${d}.` : 'Ó dára. A ṣètò ìrántí.',
    updated: () => 'A ti ṣàtúnṣe ìrántí.',
    deleted: () => 'A ti pa ìrántí rẹ́.',
    remindAgain: () => 'Ó dára, màá tún rántí ọ.',
    focusStart: () => 'Ìdojúkọ ti bẹ̀rẹ̀.',
    focusPause: () => 'Ìdojúkọ dúró.',
    focusResume: () => 'Ìdojúkọ tẹ̀síwájú.',
    focusStop: () => 'Ìdojúkọ ti parí.'
  },
  ig: {
    done: () => 'Ọ dị mma. E depụtara ya dị ka emechara.',
    snooze: d => d ? `Ọ dị mma, e tinyere ya n'akụkụ ${d}.` : "Ọ dị mma, e tinyere ya n'akụkụ.",
    notToday: () => 'Nsogbu adịghị. E wepụrụ ya na ndepụta taa.',
    saved: d => d ? `Ọ dị mma. E debere ncheta maka ${d}.` : 'Ọ dị mma. E debere ncheta.',
    updated: () => 'E deziri ncheta.',
    deleted: () => 'E hichapụrụ ncheta.',
    remindAgain: () => 'Ọ dị mma, aga m echeta gị ọzọ.',
    focusStart: () => 'Nlebara anya amalitela.',
    focusPause: () => 'Nlebara anya akwụsịla.',
    focusResume: () => "Nlebara anya agaala n'ihu.",
    focusStop: () => 'Nlebara anya agwụla.'
  },
  ha: {
    done: () => 'To. An yiwa alama an gama.',
    snooze: d => d ? `To, an jinkirta ${d}.` : 'To, an jinkirta.',
    notToday: () => 'Babu matsala. An cire shi daga jerin yau.',
    saved: d => d ? `To. An saita tunatarwa don ${d}.` : 'To. An saita tunatarwa.',
    updated: () => 'An sabunta tunatarwa.',
    deleted: () => 'An share tunatarwa.',
    remindAgain: () => 'To, zan sake tuna maka.',
    focusStart: () => 'An fara zaman mai da hankali.',
    focusPause: () => 'An dakatar da mai da hankali.',
    focusResume: () => 'An ci gaba da mai da hankali.',
    focusStop: () => 'An ƙare zaman mai da hankali.'
  }
};

function acknowledgeAction(action, detail = '', forceSpeak = false) {
  const l = state.settings.lang || 'en';
  const pack = ACTION_ACKS[l] || ACTION_ACKS.en;
  const fn = pack[action] || ACTION_ACKS.en[action];
  if (!fn) return;
  const msg = fn(detail);
  if (state.settings.voice || forceSpeak) {
    speech.say(msg, true, null, { skipEarcon: true, overrideAudio: true });
  }
}
function acknowledgeAfterAlarm(action, detail = '', forceSpeak = false) {
  setTimeout(() => acknowledgeAction(action, detail, forceSpeak), 320);
}
if ('speechSynthesis' in window) {
  try {
    speech.refresh();
    speechSynthesis.addEventListener?.('voiceschanged', () => speech.afterVoices());
    /* the phone only fills its voice list after a real interaction */
    ['pointerdown', 'keydown'].forEach(ev =>
      window.addEventListener(ev, () => speech.prime(), { once: true, passive: true }));
  } catch (e) {}
}

/* ---------- themes ---------- */
const THEMES = {
  light:    { name: 'Light',   bg: '#F7F1EA', surface: '#FBF6F1', ink: '#241C19', accent: '#8E3F34', line: '#E7D9D2', soft: '#F3D7CF' },
  dark:     { name: 'Dark',    bg: '#241C19', surface: '#312825', ink: '#FBF6F1', accent: '#E08A78', dark: true },
};
const FONT_SCALES = [0.9, 1, 1.1, 1.2];
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
}
function clamp255(n) { return Math.max(0, Math.min(255, Math.round(n))); }
function relLum(hex) {
  return hexToRgb(hex).map(v => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  }).reduce((s, c, i) => s + c * [0.2126, 0.7152, 0.0722][i], 0);
}
/* WCAG contrast ratio, used to pick readable text on the accent fill */
function contrast(a, b) {
  const [hi, lo] = [relLum(a), relLum(b)].sort((m, n) => n - m);
  return (hi + 0.05) / (lo + 0.05);
}
function shade(hex, f) { // f<0 darken toward black, f>0 lighten toward white
  const [r, g, b] = hexToRgb(hex);
  const t = f < 0 ? 0 : 255, p = Math.abs(f);
  return `rgb(${clamp255(r + (t - r) * p)}, ${clamp255(g + (t - g) * p)}, ${clamp255(b + (t - b) * p)})`;
}
const CUSTOM_TOKENS = ['--bg', '--surface', '--accent', '--ink', '--on-ink', '--ink-60', '--ink-50', '--ink-40', '--ink-30', '--line', '--line-soft', '--shadow', '--press', '--active-bg', '--knob-on'];
function isDeviceDark() {
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  } catch (e) {
    return false;
  }
}

const darkMQ = (typeof window !== 'undefined' && window.matchMedia)
  ? window.matchMedia('(prefers-color-scheme: dark)')
  : null;

function themeDef() {
  const key = state.settings.theme || 'system';
  if (key === 'system') return isDeviceDark() ? THEMES.dark : THEMES.light;
  return THEMES[key] || THEMES.light;
}
function themeLabel(key) {
  const k = key || state.settings.theme || 'system';
  if (k === 'system') return T('themeSystem') || 'System';
  return T('theme_' + k) || (THEMES[k] ? THEMES[k].name : k);
}
function fontStep() {
  const n = Math.round(Number(state.settings.fontStep));
  if (!Number.isFinite(n)) return 1;
  return Math.max(0, Math.min(FONT_SCALES.length - 1, n));
}
let lastTextSizeAction = '';
function applyAppearance() {
  applyTheme();
  const root = document.documentElement;
  root.setAttribute('data-font', state.settings.fontStyle === 'system' ? 'system' : 'default');
  root.style.setProperty('--font-scale', String(FONT_SCALES[fontStep()]));
}
function applyTheme() {
  const el = document.documentElement;
  const def = themeDef();
  const [ir, ig, ib] = hexToRgb(def.ink);
  const rgba = a => `rgba(${ir}, ${ig}, ${ib}, ${a})`;
  const set = (p, v) => el.style.setProperty(p, v);
  el.setAttribute('data-theme', def.dark ? 'dark' : 'light');
  set('--bg', def.bg);
  set('--surface', def.surface);
  set('--accent', def.accent);
  set('--ink', `rgb(${ir}, ${ig}, ${ib})`);
  /* text on accent fills (primary buttons, selected options):
     strictly ensure high contrast: light on dark or dark on light.
     Selects pure white (#FFFFFF) or deep charcoal (#111315)
     based on whichever yields the mathematically superior WCAG contrast. */
  const cWhite = contrast(def.accent, '#FFFFFF');
  const cBlack = contrast(def.accent, '#111315');
  const accentInk = cWhite >= cBlack ? '#FFFFFF' : '#111315';
  set('--on-accent', accentInk);
  set('--active-ink', '#FFFFFF');
  /* tinted accent wash and hairlines derived from the same accent */
  const [ar, ag, ab] = hexToRgb(def.accent);
  const argba = a => `rgba(${ar}, ${ag}, ${ab}, ${a})`;
  set('--accent-soft', def.soft || argba(def.dark ? .24 : .13));
  set('--accent-ring', argba(def.dark ? .55 : .42));
  set('--on-ink', def.dark ? def.bg : '#FFFFFF');
  set('--ink-60', rgba(def.dark ? .78 : .70));
  set('--ink-50', rgba(def.dark ? .68 : .60));
  set('--ink-40', rgba(def.dark ? .58 : .50));
  set('--ink-30', rgba(def.dark ? .52 : .45));
  set('--line', def.line || rgba(def.dark ? .35 : .22));
  set('--line-soft', def.line || rgba(def.dark ? .20 : .12));
  set('--shadow', def.dark ? 'rgba(0,0,0,.60)' : 'rgba(0,0,0,.16)');
  set('--press', rgba(def.dark ? .14 : .08));
  set('--active-bg', def.dark ? shade(def.bg, -.4) : '#241C19');
  set('--knob-on', def.dark ? def.bg : '#FFFFFF');
  set('--danger-bg', def.dark ? 'rgba(239, 68, 68, 0.22)' : '#FEE2E2');
  set('--danger-border', def.dark ? 'rgba(239, 68, 68, 0.40)' : '#FECACA');
  set('--danger-ink', def.dark ? '#F87171' : '#DC2626');
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', def.bg);
}

function handleSystemThemeChange() {
  if ((state.settings.theme || 'system') === 'system') {
    applyAppearance();
    const cur = navStack[navStack.length - 1];
    if (cur && (cur.name === 'theme' || cur.name === 'settings' || cur.name === 'home')) render();
  }
}

if (darkMQ) {
  if (darkMQ.addEventListener) {
    darkMQ.addEventListener('change', handleSystemThemeChange);
  } else if (darkMQ.addListener) {
    darkMQ.addListener(handleSystemThemeChange);
  }
}

window.addEventListener('focus', handleSystemThemeChange);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') handleSystemThemeChange();
});

if (window.Capacitor?.Plugins?.App?.addListener) {
  try {
    window.Capacitor.Plugins.App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) handleSystemThemeChange();
    });
  } catch (e) {}
}

/* ============================================================
   FOCUS MODE & AMBIENT SOUNDSCAPES (Web Audio Synthesizer)
   ============================================================ */
const focusEngine = {
  ctx: null,
  activeType: 'mute',
  nodes: [],
  timerSec: 15 * 60,
  initialSec: 15 * 60,
  timerId: null,
  state: 'stopped',

  initCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  stopAudio() {
    this.nodes.forEach(n => {
      try { n.stop?.(); n.disconnect?.(); } catch (e) {}
    });
    this.nodes = [];
  },

  playSoundscape(type) {
    this.stopAudio();
    this.activeType = type;
    if (this.state === 'running') renderMiniBar();
    if (type === 'mute') return;
    const ctx = this.initCtx();
    if (!ctx) return;

    try {
      if (type === 'rain') {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          data[i] = (b0 + b1 + b2) * 0.09;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1200, ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        this.nodes.push(noise, filter, gain);
      } else if (type === 'brown') {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = data[i];
          data[i] *= 2.8;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(260, ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.55, ctx.currentTime);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        this.nodes.push(noise, filter, gain);
      } else if (type === 'lofi') {
        const freqs = [174.61, 220.00, 261.63, 329.63];
        const gainMaster = ctx.createGain();
        gainMaster.gain.setValueAtTime(0.12, ctx.currentTime);
        gainMaster.connect(ctx.destination);
        freqs.forEach(f => {
          const osc = ctx.createOscillator();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime);
          const fFilter = ctx.createBiquadFilter();
          fFilter.type = 'lowpass';
          fFilter.frequency.setValueAtTime(450, ctx.currentTime);
          osc.connect(fFilter);
          fFilter.connect(gainMaster);
          osc.start();
          this.nodes.push(osc, fFilter);
        });
        this.nodes.push(gainMaster);
      } else if (type === 'stream') {
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.15;
        }
        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(650, ctx.currentTime);
        bp.Q.setValueAtTime(1.8, ctx.currentTime);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        noise.connect(bp);
        bp.connect(gain);
        gain.connect(ctx.destination);
        noise.start();
        this.nodes.push(noise, bp, gain);
      }
    } catch (e) {}
  },

  start(durationMinutes, soundType) {
    this.stopAudio();
    if (typeof durationMinutes === 'number' && durationMinutes > 0) {
      this.initialSec = durationMinutes * 60;
      this.timerSec = this.initialSec;
    } else {
      this.timerSec = this.initialSec;
    }
    if (soundType) this.activeType = soundType;
    this.state = 'running';
    this.playSoundscape(this.activeType);
    clearInterval(this.timerId);
    this.timerId = setInterval(() => this.tick(), 1000);
    renderMiniBar();
  },

  pause() {
    if (this.state === 'running') {
      this.state = 'paused';
      this.stopAudio();
      clearInterval(this.timerId);
      this.timerId = null;
      renderMiniBar();
    }
  },

  resume() {
    if (this.state === 'paused') {
      this.state = 'running';
      this.playSoundscape(this.activeType);
      clearInterval(this.timerId);
      this.timerId = setInterval(() => this.tick(), 1000);
      renderMiniBar();
    }
  },

  stop() {
    this.state = 'stopped';
    this.stopAudio();
    clearInterval(this.timerId);
    this.timerId = null;
    this.timerSec = this.initialSec;
    removeMiniBar();
  },

  tick() {
    if (this.timerSec > 0) {
      this.timerSec--;
      updateMiniBarTime();
      const modalTime = document.getElementById('focusModalTime');
      if (modalTime) modalTime.textContent = this.fmt(this.timerSec);
      const pageTime = document.getElementById('focusPageTime');
      if (pageTime) pageTime.textContent = this.fmt(this.timerSec);
    } else {
      this.stop();
      earconAudio.play(speech.key());
      setTimeout(() => {
        speech.say(`Focus session complete. Great job staying present.`, true);
      }, 300);
      toast('Focus session complete! Take a gentle breath.');
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'focus') render();
    }
  },

  fmt(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }
};

let focusMiniPos = null;
let focusMiniJustDragged = false;

function applyMiniBarPos(el) {
  const dev = document.getElementById('device');
  if (!dev || !el) return;
  const devRect = dev.getBoundingClientRect();
  const barRect = el.getBoundingClientRect();
  const barW = barRect.width || 210;
  const barH = barRect.height || 42;

  if (!focusMiniPos) {
    // Default initial position: compact bottom-left pill, cleanly leaving the bottom-right FAB open
    const defaultLeft = 16;
    const defaultTop = Math.max(16, devRect.height - barH - 84);
    focusMiniPos = { left: defaultLeft, top: defaultTop };
  }

  const minX = 8;
  const maxX = Math.max(8, devRect.width - barW - 8);
  const minY = 8;
  const maxY = Math.max(8, devRect.height - barH - 8);

  focusMiniPos.left = Math.max(minX, Math.min(maxX, focusMiniPos.left));
  focusMiniPos.top = Math.max(minY, Math.min(maxY, focusMiniPos.top));

  el.style.left = `${focusMiniPos.left}px`;
  el.style.top = `${focusMiniPos.top}px`;
  el.style.bottom = 'auto';
  el.style.right = 'auto';
  el.style.transform = 'none';
}

function setupMiniBarDrag(el) {
  if (!el || el._dragBound) return;
  el._dragBound = true;

  el.addEventListener('pointerdown', e => {
    if (e.button !== undefined && e.button !== 0) return;
    const dev = document.getElementById('device');
    if (!dev) return;

    const startX = e.clientX;
    const startY = e.clientY;
    const initLeft = el.offsetLeft;
    const initTop = el.offsetTop;
    let isDragging = false;

    function onPointerMove(ev) {
      const dx = ev.clientX - startX;
      const dy = ev.clientY - startY;
      if (!isDragging) {
        if (Math.hypot(dx, dy) > 5) {
          isDragging = true;
          el.classList.add('is-dragging');
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
        }
      }
      if (isDragging) {
        const devRect = dev.getBoundingClientRect();
        const barRect = el.getBoundingClientRect();
        const minX = 8;
        const maxX = Math.max(8, devRect.width - barRect.width - 8);
        const minY = 8;
        const maxY = Math.max(8, devRect.height - barRect.height - 8);

        const newLeft = Math.max(minX, Math.min(maxX, initLeft + dx));
        const newTop = Math.max(minY, Math.min(maxY, initTop + dy));

        el.style.left = `${newLeft}px`;
        el.style.top = `${newTop}px`;
        focusMiniPos = { left: newLeft, top: newTop };
      }
    }

    function onPointerUp(ev) {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);

      if (isDragging) {
        try { el.releasePointerCapture(e.pointerId); } catch (_) {}
        el.classList.remove('is-dragging');
        focusMiniJustDragged = true;
        setTimeout(() => { focusMiniJustDragged = false; }, 200);
      }
    }

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  });
}

function renderMiniBar() {
  const cur = navStack[navStack.length - 1];
  if (focusEngine.state === 'stopped' || (cur && cur.name === 'focus')) {
    removeMiniBar();
    return;
  }
  const dev = document.getElementById('device');
  if (!dev) return;

  let el = document.getElementById('focusMiniBar');
  const isRunning = focusEngine.state === 'running';
  const soundName = { brown: 'Brown Noise', rain: 'Soft Rain', lofi: 'Lo-Fi Warmth', stream: 'Forest Stream', mute: 'Silent' }[focusEngine.activeType] || 'Focus';

  if (!el) {
    el = document.createElement('div');
    el.id = 'focusMiniBar';
    el.className = `focus-mini-bar ${isRunning ? 'is-running' : 'is-paused'}`;
    el.setAttribute('role', 'region');
    el.setAttribute('aria-label', 'Focus timer');
    dev.appendChild(el);
    setupMiniBarDrag(el);
  } else {
    el.className = `focus-mini-bar ${isRunning ? 'is-running' : 'is-paused'}`;
  }

  el.innerHTML = `
    <div class="focus-mini-drag" title="Drag to move">
      ${I.grip(14)}
    </div>
    <div class="focus-mini-info" data-action="open-focus" title="Tap to expand Focus mode">
      <span class="focus-mini-pulse"></span>
      <span class="focus-mini-time"><strong>${focusEngine.fmt(focusEngine.timerSec)}</strong></span>
      <span class="focus-mini-sound">${soundName}</span>
    </div>
    <div class="focus-mini-actions">
      <button class="focus-mini-btn" data-action="${isRunning ? 'focus-pause' : 'focus-resume'}" aria-label="${isRunning ? 'Pause' : 'Resume'}" title="${isRunning ? 'Pause' : 'Resume'}">
        ${isRunning ? I.pause(13) : I.play(13)}
      </button>
      <button class="focus-mini-btn stop" data-action="focus-stop" aria-label="Stop focus session" title="Stop">
        ${I.x(13)}
      </button>
    </div>
  `;

  applyMiniBarPos(el);
}

function updateMiniBarTime() {
  const el = document.getElementById('focusMiniBar');
  if (!el) return;
  const timeEl = el.querySelector('strong');
  if (timeEl) timeEl.textContent = focusEngine.fmt(focusEngine.timerSec);
}

function removeMiniBar() {
  const el = document.getElementById('focusMiniBar');
  if (el) el.remove();
}

window.addEventListener('resize', () => {
  const el = document.getElementById('focusMiniBar');
  if (el) applyMiniBarPos(el);
});

function openFocusSheet() {
  const currentSound = focusEngine.activeType || 'mute';
  const currentDuration = Math.round(focusEngine.initialSec / 60) || 15;
  const isRunning = focusEngine.state === 'running';
  const sounds = [
    { id: 'mute', label: T('soundSilent'), ic: I.volumeOff(14) },
    { id: 'brown', label: T('soundBrownNoise'), ic: I.waveform(14) },
    { id: 'rain', label: T('soundSoftRain'), ic: I.cloudRain(14) },
    { id: 'lofi', label: T('soundLoFi'), ic: I.music(14) },
    { id: 'stream', label: T('soundStream'), ic: I.waves(14) },
  ];
  const soundChips = sounds.map(s =>
    `<button class="soundscape-chip ${currentSound === s.id ? 'selected' : ''}" data-action="pick-soundscape" data-sound="${s.id}">
      ${s.ic}<span>${s.label}</span>
    </button>`
  ).join('');

  const timeChips = [15, 25, 45].map(m =>
    `<button class="chip ${currentDuration === m ? 'selected' : ''}" data-action="pick-focus-duration" data-min="${m}">
      ${m} mins
    </button>`
  ).join('');

  sheet(`
    <div class="sheet-handle"></div>
    <div style="display:flex;align-items:center;justify-content:space-between;">
      <div class="sheet-title" style="margin:0;display:flex;align-items:center;gap:8px;">${I.focus(20)}<span>Focus Mode</span></div>
      ${focusEngine.state !== 'stopped' ? `<button class="chip" data-action="focus-stop" style="color:#E4537F;border-color:rgba(228,83,127,.3);font-size:12px;">Reset</button>` : ''}
    </div>
    <div class="focus-timer-display" id="focusModalTime">${focusEngine.fmt(focusEngine.timerSec)}</div>
    <div style="font-size:13px;color:var(--ink-40);margin-bottom:8px;">Soundscape</div>
    <div class="soundscape-row">${soundChips}</div>
    <div style="font-size:13px;color:var(--ink-40);margin-top:14px;margin-bottom:8px;">Duration</div>
    <div class="chip-row tight">${timeChips}</div>
    <div style="margin-top:24px;display:flex;gap:10px;">
      ${isRunning ?
        `<button class="btn outline" style="flex:1;" data-action="focus-pause">${I.pause(16)} <span style="margin-left:6px;">Pause</span></button>` :
        focusEngine.state === 'paused' ?
        `<button class="btn primary" style="flex:1;" data-action="focus-resume">${I.play(16)} <span style="margin-left:6px;">Resume</span></button>` :
        `<button class="btn primary" style="flex:1;" data-action="focus-start">${I.play(16)} <span style="margin-left:6px;">Start Focus</span></button>`
      }
    </div>
  `);
}

/* ============================================================
   PERSONAL VOICE NOTES / LOVED ONES VOICE
   ============================================================ */
let recordTimerSec = 0;
let recordInterval = null;
let currentVoiceNoteAudio = null;

const voiceNoteRecorder = {
  recorder: null,
  stream: null,
  chunks: [],
  recording: false,
  start(onUpdate, onFinish, onError) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      toast("Audio recording is not supported in this browser.");
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
      this.stream = stream;
      this.chunks = [];
      const mime = (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported('audio/webm')) ? 'audio/webm' :
                   (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported('audio/mp4')) ? 'audio/mp4' : '';
      this.recorder = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
      this.recording = true;
      recordTimerSec = 0;
      clearInterval(recordInterval);
      recordInterval = setInterval(() => {
        recordTimerSec++;
        onUpdate?.(recordTimerSec);
        render();
      }, 1000);

      this.recorder.ondataavailable = e => {
        if (e.data && e.data.size > 0) this.chunks.push(e.data);
      };
      this.recorder.onstop = () => {
        this.recording = false;
        clearInterval(recordInterval);
        const finalBlob = new Blob(this.chunks, { type: mime || 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (this.stream) {
            this.stream.getTracks().forEach(t => t.stop());
            this.stream = null;
          }
          onFinish?.({ data: reader.result, duration: Math.max(1, recordTimerSec) });
        };
        reader.readAsDataURL(finalBlob);
      };
      this.recorder.start();
      toast("Recording personal voice note... speak now.");
      render();
    }).catch(err => {
      toast("Microphone access needed to record voice note.");
      onError?.(err);
    });
  },
  stop() {
    if (this.recorder && this.recording) {
      try { this.recorder.stop(); } catch (e) {}
    }
  }
};

function playVoiceClip(dataUrl, onEnd) {
  stopVoiceClip();
  try {
    currentVoiceNoteAudio = new Audio(dataUrl);
    currentVoiceNoteAudio.onended = () => {
      currentVoiceNoteAudio = null;
      onEnd?.();
      render();
    };
    currentVoiceNoteAudio.play().catch(() => {});
    render();
  } catch (e) {}
}

function stopVoiceClip() {
  if (currentVoiceNoteAudio) {
    try { currentVoiceNoteAudio.pause(); } catch (e) {}
    currentVoiceNoteAudio = null;
  }
}

function togglePreviewVoiceClip(dataUrl) {
  if (currentVoiceNoteAudio) {
    stopVoiceClip();
    render();
  } else {
    playVoiceClip(dataUrl, () => render());
  }
}

/* ============================================================
   HANDS-FREE ACTIVE VOICE LISTENER (Web Speech API)
   ============================================================ */
const WORD_NUMS = {
  'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
  'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10,
  'eleven': 11, 'twelve': 12, 'thirteen': 13, 'fourteen': 14, 'fifteen': 15,
  'sixteen': 16, 'seventeen': 17, 'eighteen': 18, 'nineteen': 19, 'twenty': 20,
  'twenty-one': 21, 'twenty one': 21,
  'twenty-five': 25, 'twenty five': 25, 'thirty': 30, 'forty': 40,
  'forty-five': 45, 'forty five': 45, 'fifty': 50, 'sixty': 60
};

function parseSnoozeCommand(rawText) {
  if (!rawText) return null;
  let text = rawText.toLowerCase().trim();

  const isSnooze = /\b(snooze|later|posponer|rappeler|plus tard|schlummere|später|adiar|wait|delay)\b/i.test(text);
  if (!isSnooze) return null;

  text = text.replace(/\bhalf\s+(?:an|a)\s+hour\b/gi, '30 minutes');
  text = text.replace(/\b(?:an|a)\s+hour\b/gi, '1 hour');
  text = text.replace(/\b(?:an|a)\s+minute\b/gi, '1 minute');

  for (const [w, n] of Object.entries(WORD_NUMS)) {
    const rx = new RegExp(`\\b${w}\\b`, 'gi');
    text = text.replace(rx, String(n));
  }

  const now = Date.now();

  // 1. Relative minutes: e.g. "5 minutes", "for 5 mins", "in 10 min", "5 min", "15 minutos"
  const minMatch = text.match(/\b(\d+)\s*(?:minutes|minute|mins|min|minutos|minuto|minuten)\b/i);
  if (minMatch) {
    const mins = parseInt(minMatch[1], 10);
    if (mins > 0 && mins < 1440) {
      return {
        ms: mins * 60 * 1000,
        label: `${mins} minute${mins === 1 ? '' : 's'}`,
        speech: `Snoozed for ${mins} minute${mins === 1 ? '' : 's'}.`
      };
    }
  }

  // 2. Direct number after snooze: e.g. "snooze for 5", "snooze 5", "snooze 10", "posponer 5"
  const numAfterSnoozeMatch = text.match(/\b(?:snooze|posponer|adiar|rappeler|schlummere|wait|delay)\s+(?:for\s+|para\s+|pour\s+)?(\d+)\b/i);
  if (numAfterSnoozeMatch) {
    const mins = parseInt(numAfterSnoozeMatch[1], 10);
    if (mins > 0 && mins < 1440) {
      return {
        ms: mins * 60 * 1000,
        label: `${mins} minute${mins === 1 ? '' : 's'}`,
        speech: `Snoozed for ${mins} minute${mins === 1 ? '' : 's'}.`
      };
    }
  }

  // 3. Relative hours: e.g. "1 hour", "2 hours", "in 1 hr", "2 horas"
  const hrMatch = text.match(/\b(\d+)\s*(?:hours|hour|hrs|hr|horas|hora|stunden|stunde)\b/i);
  if (hrMatch) {
    const hrs = parseInt(hrMatch[1], 10);
    if (hrs > 0 && hrs < 24) {
      return {
        ms: hrs * 60 * 60 * 1000,
        label: `${hrs} hour${hrs === 1 ? '' : 's'}`,
        speech: `Snoozed for ${hrs} hour${hrs === 1 ? '' : 's'}.`
      };
    }
  }

  // 4. Specific clock time: e.g. "at 4pm", "until 5:30 pm", "at 16:00"
  const clockMatch = text.match(/\b(?:at|until|a las|jusqu'[aà]|bis)\s+([0-1]?[0-9]|2[0-3])(?::([0-5][0-9]))?\s*(am|pm)?\b/i);
  if (clockMatch) {
    let hours = parseInt(clockMatch[1], 10);
    const mins = parseInt(clockMatch[2] || '0', 10);
    const ampm = (clockMatch[3] || '').toLowerCase();
    if (ampm === 'pm' && hours < 12) hours += 12;
    if (ampm === 'am' && hours === 12) hours = 0;

    const target = new Date(now);
    target.setHours(hours, mins, 0, 0);
    if (target.getTime() <= now) {
      if (!ampm && hours < 12 && target.getTime() + 12 * 3600000 > now) {
        target.setHours(hours + 12);
      } else {
        target.setDate(target.getDate() + 1);
      }
    }
    const diffMs = target.getTime() - now;
    if (diffMs > 0) {
      const timeStr = fmtTime(target.getTime());
      return {
        ms: diffMs,
        label: `until ${timeStr}`,
        speech: `Snoozed until ${timeStr}.`
      };
    }
  }

  // 5. Default plain snooze if no time detected (e.g. user just said "snooze", "posponer")
  return {
    ms: 10 * 60 * 1000,
    label: '10 minutes',
    speech: 'Snoozed for 10 minutes.'
  };
}

let activeVoiceRec = null;
let activePluginListening = false;

function handleVoiceActionCommand(text, r) {
  if (!text || !active || active.id !== r.id) return false;
  const t = text.toLowerCase().trim();
  
  // Explicit "Done" command matching across 5 languages (never triggers on "check" or task nouns)
  const isDone = /\b(?:done|i(?:'m| am) done|mark (?:it |as )?done|all done|finished|completed|hecho|listo|terminado|c'est fait|terminé|erledigt|fertig|pronto|conclu[íi]do)\b/i.test(t);
  if (isDone) {
    stopActiveVoiceListener();
    completeReminder(r.id, false, true);
    return true;
  }
  
  // Explicit "Not today" command matching across 5 languages
  const isNotToday = /\b(?:not today|hoy no|pas aujourd'hui|nicht heute|hoje n[aã]o)\b/i.test(t);
  if (isNotToday) {
    stopActiveVoiceListener();
    notToday(r.id, true);
    return true;
  }
  
  // Flexible "Snooze" command matching
  const snoozeCmd = parseSnoozeCommand(t);
  if (snoozeCmd) {
    stopActiveVoiceListener();
    snoozeReminder(r.id, snoozeCmd.ms, snoozeCmd.label, true);
    return true;
  }
  
  return false;
}

function startActiveVoiceListener(r) {
  stopActiveVoiceListener();
  if (!active || active.id !== r.id) return;
  activePluginListening = true;

  const handleMatches = (matches) => {
    if (!activePluginListening || !active || active.id !== r.id) return;
    if (!matches || !matches.length) return;
    for (const match of matches) {
      if (typeof match === 'string' && match.trim()) {
        const handled = handleVoiceActionCommand(match, r);
        if (handled) break;
      }
    }
  };

  // Try Capacitor native SpeechRecognition plugin first (Android native)
  const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
  if (SRPlugin && typeof SRPlugin.start === 'function') {
    const startNativePlugin = () => {
      if (!activePluginListening || !active || active.id !== r.id) return;
      try {
        SRPlugin.removeAllListeners?.();
        SRPlugin.addListener?.('partialResults', data => {
          if (!activePluginListening || !active || active.id !== r.id) return;
          if (data && data.matches) handleMatches(data.matches);
        });

        SRPlugin.start({
          language: LANG_BCP[state.settings.lang] || 'en-US',
          maxResults: 5,
          prompt: 'Say Done, Snooze, or Not today',
          partialResults: true,
          popup: false,
        }).catch(() => {});
      } catch (e) {}
    };

    const checkAndStartNative = () => {
      if (typeof SRPlugin.checkPermissions === 'function') {
        SRPlugin.checkPermissions().then(status => {
          if (status?.speechRecognition === 'granted') {
            startNativePlugin();
          } else if (typeof SRPlugin.requestPermissions === 'function') {
            SRPlugin.requestPermissions().then(req => {
              if (req?.speechRecognition === 'granted') startNativePlugin();
            }).catch(() => {});
          } else {
            startNativePlugin();
          }
        }).catch(() => startNativePlugin());
      } else if (typeof SRPlugin.requestPermissions === 'function') {
        SRPlugin.requestPermissions().then(req => {
          if (req?.speechRecognition === 'granted') startNativePlugin();
        }).catch(() => {});
      } else {
        startNativePlugin();
      }
    };
    checkAndStartNative();
    return;
  }

  // Fallback to Web Speech API
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return;
  try {
    const rec = new SR();
    activeVoiceRec = rec;
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = LANG_BCP[state.settings.lang] || 'en-US';

    rec.onresult = e => {
      if (!active || active.id !== r.id) return;
      const last = e.results[e.results.length - 1];
      if (!last || !last[0]) return;
      const text = (last[0].transcript || '').toLowerCase().trim();
      handleVoiceActionCommand(text, r);
    };
    rec.onerror = () => { stopActiveVoiceListener(); };
    rec.onend = () => {
      if (active && active.id === r.id) {
        try { rec.start(); } catch (e) {}
      }
    };
    rec.start();
  } catch (e) {}
}

function stopActiveVoiceListener() {
  activePluginListening = false;
  const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
  if (SRPlugin) {
    try {
      if (typeof SRPlugin.stop === 'function') SRPlugin.stop().catch(() => {});
      SRPlugin.removeAllListeners?.();
    } catch (e) {}
  }
  if (activeVoiceRec) {
    try { activeVoiceRec.onend = null; activeVoiceRec.stop(); } catch (e) {}
    activeVoiceRec = null;
  }
}

function snoozeReminder(id, ms = 10 * 6e4, label = null, fromVoice = false) {
  const r = find(id);
  if (!r) return;
  stopActiveVoiceListener();
  stopVoiceClip();
  clearNativeAlarmFlags(id);
  const now = Date.now();
  r.snoozeUntil = now + ms;
  r.status = 'snoozed';
  scheduleNativeReminder(r);
  log(r, 'snoozed');
  if (active) { active = null; state.activeId = null; }
  save();
  scheduleNextInAppAlarm();
  resetTo('home');
  const durLabel = label || `${Math.round(ms / 6e4)} minutes`;
  const toastText = `Snoozed ${durLabel.startsWith('until') ? durLabel : 'for ' + durLabel}.`;
  toast(toastText);
  acknowledgeAfterAlarm('snooze', durLabel, fromVoice);
}

function notToday(id, fromVoice = false) {
  const r = find(id);
  stopActiveVoiceListener();
  stopVoiceClip();
  clearNativeAlarmFlags(id);
  if (r) {
    r.status = 'missed';
    log(r, 'missed');
    cancelNativeReminder(r.id);
  }
  if (active) { active = null; state.activeId = null; }
  save();
  scheduleNextInAppAlarm();
  resetTo('home');
  toast("Okay. It'll stay put for another day.");
  acknowledgeAfterAlarm('notToday', '', fromVoice);
}

/* ============================================================
   NATURAL LANGUAGE SCHEDULE PARSER & TASK PROMPT CLEANER
   ============================================================ */
function cleanTaskPrompt(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw.trim();

  // Command & prompt prefixes to strip across 5 languages
  const prefixRegexes = [
    // English
    /^(?:please\s+)?(?:remind\s+me\s+(?:to\s+)?|remember\s+to\s+|don'?t\s+forget\s+to\s+|i\s+need\s+to\s+|i\s+have\s+to\s+|i\s+want\s+to\s+|i\s+would\s+like\s+to\s+|i'?d\s+like\s+to\s+|set\s+(?:a\s+)?reminder\s+(?:to\s+|for\s+)?|note\s+to\s+self\s*:?\s*|make\s+sure\s+to\s+)/i,
    // Spanish
    /^(?:por\s+favor\s+)?(?:recu[eé]rdame\s+(?:que\s+|de\s+|a\s+)?|recuerdame\s+(?:que\s+|de\s+|a\s+)?|acu[eé]rdate\s+de\s+|no\s+olvidar\s+|tengo\s+que\s+|debo\s+|quiero\s+|nota\s*:?\s*)/i,
    // French
    /^(?:s'il\s+te\s+pla[îi]t\s+)?(?:rappelle[ -]moi\s+(?:de\s+|d'|que\s+)?|penser?\s+[aà]\s+|ne\s+pas\s+oublier\s+de\s+|je\s+dois\s+|je\s+veux\s+|note\s*:?\s*)/i,
    // German
    /^(?:bitte\s+)?(?:erinnere?\s+mich\s+(?:daran\s*,?\s*(?:zu\s+|dass\s+)?|an\s+|dass\s+)?|nicht\s+vergessen\s*,?\s*(?:zu\s+)?|ich\s+muss\s+|ich\s+m[oö]chte\s+|notiz\s*:?\s*)/i,
    // Portuguese
    /^(?:por\s+favor\s+)?(?:lembre[ -]me\s+(?:de\s+|que\s+)?|lembra[ -]me\s+(?:de\s+|que\s+)?|n[aã]o\s+esquecer\s+de\s+|tenho\s+que\s+|preciso\s+|nota\s*:?\s*)/i
  ];

  for (const rx of prefixRegexes) {
    s = s.replace(rx, '').trim();
  }

  // Repeatedly strip dangling trailing prepositions, conjunctions, and punctuation
  let prev = '';
  while (s !== prev) {
    prev = s;
    s = s.replace(/[,;:.!?\-\s]+$/, '').trim();
    s = s.replace(/\b(?:at|on|for|in|by|to|of|the|and|every|each|around|about|from|a|al|à|de|del|en|para|um|zu|daran|por|em|no|na|y|et|und|e)$/i, '').trim();
    s = s.replace(/^[,;:\-\s]+/, '').trim();
  }

  if (!s) return '';
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* Speech engines often write "4 p.m." or "4:00 p.m.". Fold those into "4 pm"
   so the schedule parser can read the half of the day and drop it from the task. */
function normalizeScheduleSpeech(raw) {
  if (!raw || typeof raw !== 'string') return '';
  let s = raw;
  s = s.replace(/(\d)\s*([ap])\s*\.?\s*m\b\.?/gi, '$1 $2m');
  const hourWords = {
    one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
    seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12'
  };
  s = s.replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\s+(am|pm)\b/gi,
    (_, word, ap) => hourWords[word.toLowerCase()] + ' ' + ap.toLowerCase());
  return s;
}

/* ---------- Smart AI Idle-Window Time Picker ---------- */
function pickSmartIdleTime(windowType) {
  const now = new Date();
  const busySlots = (state.reminders || [])
    .filter(r => r.status === 'upcoming' || r.status === 'snoozed')
    .map(r => r.status === 'snoozed' ? (r.snoozeUntil || r.when) : r.when);

  const isFree = (ts) => !busySlots.some(b => Math.abs(b - ts) < 45 * 6e4);

  // Learn user's calmer/more successful period from completion log
  const morningDone = (state.log || []).filter(e => e.type === 'completed' && e.hour < 13).length;
  const eveningDone = (state.log || []).filter(e => e.type === 'completed' && e.hour >= 17).length;
  const preferMorning = morningDone > eveningDone;

  if (windowType === 'tonight' || windowType === 'evening') {
    const candidates = [19, 20, 21, 22];
    for (const hr of candidates) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hr, 0, 0, 0);
      if (d.getTime() > now.getTime() + 15 * 6e4 && isFree(d.getTime())) return d.getTime();
    }
    const fallback = new Date(now.getTime() + 60 * 6e4);
    fallback.setSeconds(0, 0);
    return fallback.getTime();
  }

  if (windowType === 'morning') {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 9, 0, 0, 0);
    if (d.getTime() <= now.getTime() + 15 * 6e4) d.setDate(d.getDate() + 1);
    while (!isFree(d.getTime())) d.setTime(d.getTime() + 30 * 6e4);
    return d.getTime();
  }

  if (windowType === 'afternoon') {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 30, 0, 0);
    if (d.getTime() <= now.getTime() + 15 * 6e4) d.setDate(d.getDate() + 1);
    while (!isFree(d.getTime())) d.setTime(d.getTime() + 30 * 6e4);
    return d.getTime();
  }

  if (windowType === 'nextWeek') {
    const baseHour = preferMorning ? 10 : 18;
    for (let offset = 7; offset <= 11; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, baseHour, 0, 0, 0);
      if (isFree(d.getTime())) return d.getTime();
    }
  }

  if (windowType === 'thisWeek' || windowType === 'free') {
    const baseHour = preferMorning ? 10 : 19;
    const startOffset = windowType === 'free' ? 0 : 1;
    for (let offset = startOffset; offset <= 5; offset++) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + offset, baseHour, 0, 0, 0);
      if (d.getTime() > now.getTime() + 30 * 6e4 && isFree(d.getTime())) return d.getTime();
    }
  }

  const def = new Date(now.getTime() + 2 * 36e5);
  def.setMinutes(0, 0, 0);
  return def.getTime();
}

function parseNaturalSchedule(raw, lang = (state.settings?.lang || 'en')) {
  if (!raw || typeof raw !== 'string' || raw.trim().length < 3) return null;
  const spoken = normalizeScheduleSpeech(raw);
  let cleanTask = cleanTaskPrompt(spoken);
  const s = spoken.toLowerCase().trim();

  let whenDay = null;
  let pickedWhenISO = null;
  let pickedAlert = null;
  let repeat = null;
  let customDays = [];
  let alert = null;
  let aiTimed = false;
  let detected = false;

  const stripFromClean = (matchText) => {
    if (!matchText) return;
    const escaped = matchText.trim().replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&');
    cleanTask = cleanTask.replace(new RegExp(escaped, 'i'), ' ').replace(/\s{2,}/g, ' ').trim();
  };

  // 0. Explicit Calendar Dates WITH optional 4-digit year across 5 languages
  const MONTHS_LOOKUP = {
    january: 0, jan: 0, enero: 0, ene: 0, janvier: 0, janv: 0, januar: 0, janeiro: 0,
    february: 1, feb: 1, febrero: 1, février: 1, fevrier: 1, févr: 1, fevr: 1, februar: 1, fevereiro: 1, fev: 1,
    march: 2, mar: 2, marzo: 2, mars: 2, märz: 2, maerz: 2, março: 2, marco: 2,
    april: 3, apr: 3, abril: 3, abr: 3, avril: 3, avr: 3,
    may: 4, mayo: 4, mai: 4, maio: 4,
    june: 5, jun: 5, junio: 5, juin: 5, juni: 5, junho: 5,
    july: 6, jul: 6, julio: 6, juillet: 6, juil: 6, juli: 6, julho: 6,
    august: 7, aug: 7, agosto: 7, ago: 7, août: 7, aout: 7,
    september: 8, sep: 8, sept: 8, septiembre: 8, septembre: 8, setembro: 8, set: 8,
    october: 9, oct: 9, octubre: 9, octobre: 9, oktober: 9, okt: 9, outubro: 9, out: 9,
    november: 10, nov: 10, noviembre: 10, novembre: 10, novembro: 10,
    december: 11, dec: 11, diciembre: 11, dic: 11, décembre: 11, decembre: 11, dezember: 11, dez: 11, dezembro: 11
  };
  const monthNamesAlt = Object.keys(MONTHS_LOOKUP).sort((a, b) => b.length - a.length).join('|');

  // Pattern A: "on the 13th of December 2027" / "13 December 2027" / "13 de diciembre de 2027"
  const dayFirstDateRx = new RegExp(
    `(?:\\b(?:on\\s+)?(?:the\\s+)?)?(\\d{1,2})(?:st|nd|rd|th|\\.)?\\s+(?:(?:of|de|du)\\s+)?(${monthNamesAlt})\\b(?:\\s*,?\\s*(?:de\\s+|in\\s+)?(\\d{4}))?`,
    'i'
  );
  // Pattern B: "on December 13th, 2027" / "Dec 13 2027"
  const monthFirstDateRx = new RegExp(
    `(?:\\bon\\s+)?\\b(${monthNamesAlt})\\s+(?:the\\s+)?(\\d{1,2})(?:st|nd|rd|th)?\\b(?:\\s*,?\\s*(\\d{4}))?`,
    'i'
  );
  // Pattern C: ISO "2027-12-13" or slash "13/12/2027"
  const isoDateRx = /\b(?:on\s+)?(20\d{2})-(\d{1,2})-(\d{1,2})\b/i;
  const slashDateRx = /\b(?:on\s+)?(\d{1,2})\/(\d{1,2})\/(20\d{2})\b/i;

  let explicitDateFound = false;
  const mDayFirst = s.match(dayFirstDateRx);
  const mMonthFirst = !mDayFirst ? s.match(monthFirstDateRx) : null;
  const mIso = (!mDayFirst && !mMonthFirst) ? s.match(isoDateRx) : null;
  const mSlash = (!mDayFirst && !mMonthFirst && !mIso) ? s.match(slashDateRx) : null;

  const setExplicitDate = (yearVal, monthIdx, dayNum, matchedStr) => {
    const now = new Date();
    let yr = yearVal ? parseInt(yearVal, 10) : now.getFullYear();
    const d = new Date(yr, monthIdx, dayNum, 9, 0, 0, 0);
    if (!yearVal && d.getTime() < new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()) {
      d.setFullYear(yr + 1);
    }
    whenDay = 'Pick';
    pickedWhenISO = d.getTime();
    detected = true;
    explicitDateFound = true;
    stripFromClean(matchedStr);
  };

  if (mDayFirst) {
    const dayNum = parseInt(mDayFirst[1], 10);
    const monthIdx = MONTHS_LOOKUP[mDayFirst[2].toLowerCase()];
    if (dayNum >= 1 && dayNum <= 31 && monthIdx !== undefined) {
      setExplicitDate(mDayFirst[3], monthIdx, dayNum, mDayFirst[0]);
    }
  } else if (mMonthFirst) {
    const monthIdx = MONTHS_LOOKUP[mMonthFirst[1].toLowerCase()];
    const dayNum = parseInt(mMonthFirst[2], 10);
    if (dayNum >= 1 && dayNum <= 31 && monthIdx !== undefined) {
      setExplicitDate(mMonthFirst[3], monthIdx, dayNum, mMonthFirst[0]);
    }
  } else if (mIso) {
    setExplicitDate(mIso[1], parseInt(mIso[2], 10) - 1, parseInt(mIso[3], 10), mIso[0]);
  } else if (mSlash) {
    const a = parseInt(mSlash[1], 10), b = parseInt(mSlash[2], 10);
    const dayNum = a > 12 ? a : b > 12 ? b : a;
    const monthIdx = (a > 12 ? b : b > 12 ? a : b) - 1;
    if (monthIdx >= 0 && monthIdx <= 11 && dayNum >= 1 && dayNum <= 31) {
      setExplicitDate(mSlash[3], monthIdx, dayNum, mSlash[0]);
    }
  }

  // 1. Repeat detection FIRST so weekday lists like "every Tuesday, Thursday, and Sunday" become Custom Repeat!
  const dailyRx = /\b(?:every\s+day|everyday|daily|todos\s+los\s+d[ií]as|cada\s+d[ií]a|diariamente|tous\s+les\s+jours|chaque\s+jour|jeden\s+tag|t[aä]glich|todos\s+os\s+dias)\b/i;
  const weeklyRx = /\b(?:every\s+week|weekly|todas\s+las\s+semanas|cada\s+semana|semanalmente|toutes\s+les\s+semaines|chaque\s+semaine|jede\s+woche|w[oö]chentlich|todas\s+as\s+semanas)\b/i;
  const monthlyRx = /\b(?:every\s+month|monthly|todos\s+los\s+meses|cada\s+mes|mensualmente|tous\s+les\s+mois|chaque\s+mois|jeden\s+monat|monatlich|todo\s+m[eê]s|mensalmente)\b/i;
  const yearlyRx = /\b(?:every\s+year|yearly|annually|todos\s+los\s+a[ñn]os|cada\s+a[ñn]o|anualmente|tous\s+les\s+ans|chaque\s+ann[ée]e|annuellement|jedes\s+jahr|j[aä]hrlich|todo\s+ano)\b/i;
  const weekdaysRx = /\b(?:every\s+weekday|weekdays|monday\s+(?:to|through|-)\s+friday|mon\s*-\s*fri)\b/i;
  const weekendsRx = /\b(?:every\s+weekend|weekends|saturday\s+and\s+sunday)\b/i;

  if (dailyRx.test(s)) {
    repeat = 'Daily';
    detected = true;
    stripFromClean(s.match(dailyRx)[0]);
  } else if (weeklyRx.test(s)) {
    repeat = 'Weekly';
    detected = true;
    stripFromClean(s.match(weeklyRx)[0]);
  } else if (monthlyRx.test(s)) {
    repeat = 'Monthly';
    detected = true;
    stripFromClean(s.match(monthlyRx)[0]);
  } else if (yearlyRx.test(s)) {
    repeat = 'Yearly';
    detected = true;
    stripFromClean(s.match(yearlyRx)[0]);
  } else if (weekdaysRx.test(s)) {
    repeat = 'Custom';
    customDays = [1, 2, 3, 4, 5];
    detected = true;
    stripFromClean(s.match(weekdaysRx)[0]);
  } else if (weekendsRx.test(s)) {
    repeat = 'Custom';
    customDays = [0, 6];
    detected = true;
    stripFromClean(s.match(weekendsRx)[0]);
  }

  // 2. Multi-weekday & single-weekday detection (supports non-consecutive days like "Tuesday, Thursday, and Sunday")
  const weekdayPatterns = [
    { idx: 0, rx: /\b(?:sundays?|sun|domingos?|dimanches?|sonntags?)\b/gi },
    { idx: 1, rx: /\b(?:mondays?|mon|lunes|lundis?|montags?|segundas?(?:-feira)?)\b/gi },
    { idx: 2, rx: /\b(?:tuesdays?|tue|tues|martes|mardis?|dienstags?|ter[çc]as?(?:-feira)?)\b/gi },
    { idx: 3, rx: /\b(?:wednesdays?|wed|mi[eé]rcoles|mercredis?|mittwochs?|quartas?(?:-feira)?)\b/gi },
    { idx: 4, rx: /\b(?:thursdays?|thu|thur|thurs|jueves|jeudis?|donnerstags?|quintas?(?:-feira)?)\b/gi },
    { idx: 5, rx: /\b(?:fridays?|fri|viernes|vendredis?|freitags?|sextas?(?:-feira)?)\b/gi },
    { idx: 6, rx: /\b(?:saturdays?|sat|s[aá]bados?|samedis?|samstags?)\b/gi }
  ];

  const foundDaySet = new Set();
  const hasEveryKeyword = /\b(?:every|each|todos\s+los|cada|tous\s+les|chaque|jeden|todo|toda)\b/i.test(s);
  const hasPluralDay = /\b(?:sundays|mondays|tuesdays|wednesdays|thursdays|fridays|saturdays)\b/i.test(s);

  for (const { idx, rx } of weekdayPatterns) {
    if (rx.test(s)) {
      foundDaySet.add(idx);
    }
  }

  if (foundDaySet.size > 0 && !explicitDateFound) {
    const sortedDays = Array.from(foundDaySet).sort((a, b) => a - b);
    // Strip leading "every/on/this/next" + weekday list tokens cleanly from cleanTask
    cleanTask = cleanTask.replace(
      /\b(?:every|each|on|this|next|todos\s+los|cada|tous\s+les|chaque|jeden|am|el|ce|no|na)\s+(?:(?:sundays?|mondays?|tuesdays?|wednesdays?|thursdays?|fridays?|saturdays?|sun|mon|tue|tues|wed|thu|thur|thurs|fri|sat|domingos?|lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bados?|dimanches?|lundis?|mardis?|mercredis?|jeudis?|vendredis?|samedis?|sonntags?|montags?|dienstags?|mittwochs?|donnerstags?|freitags?|samstags?|segundas?(?:-feira)?|ter[çc]as?(?:-feira)?|quartas?(?:-feira)?|quintas?(?:-feira)?|sextas?(?:-feira)?)(?:[\s,]*(?:and|&|y|et|und|e)?[\s,]*))+/gi,
      ' '
    );
    // Also remove any standalone weekday names left over
    for (const { rx } of weekdayPatterns) {
      cleanTask = cleanTask.replace(rx, ' ');
    }
    cleanTask = cleanTask.replace(/\b(?:every|each)\b/gi, ' ').replace(/\s*,\s*(?:and\s+)?/gi, ' ').replace(/\s{2,}/g, ' ').trim();

    if (sortedDays.length >= 2 || hasEveryKeyword || hasPluralDay) {
      repeat = 'Custom';
      customDays = sortedDays;
      // Pick the next upcoming date matching one of those days
      const now = new Date();
      let bestDiff = 7;
      for (const dIdx of sortedDays) {
        let diff = (dIdx - now.getDay() + 7) % 7;
        if (diff === 0) diff = 0; // today is eligible if time is still ahead
        if (diff < bestDiff) bestDiff = diff;
      }
      const nextD = new Date(now.getFullYear(), now.getMonth(), now.getDate() + bestDiff, 9, 0, 0, 0);
      whenDay = bestDiff === 0 ? 'Today' : bestDiff === 1 ? 'Tomorrow' : 'Pick';
      if (whenDay === 'Pick') pickedWhenISO = nextD.getTime();
      detected = true;
    } else {
      const idx = sortedDays[0];
      whenDay = 'Pick';
      const d = new Date();
      let diff = (idx - d.getDay() + 7) % 7;
      if (diff === 0) diff = 7;
      d.setDate(d.getDate() + diff);
      d.setHours(9, 0, 0, 0);
      pickedWhenISO = d.getTime();
      detected = true;
    }
  }

  // 3. Tomorrow / Today / Fuzzy windows across 5 languages
  let fuzzyWindow = null;
  if (!explicitDateFound) {
    const tomorrowRx = /(?:^|\s)(?:tomorrow|mañana|manana|demain|morgen|amanhã|amanha)(?=\s|$|[.,!?;])/i;
    const tonightRx = /(?:^|\s)(?:tonight|this\s+evening|esta\s+noche|ce\s+soir|heute\s+abend|hoje\s+[aà]\s+noite)(?=\s|$|[.,!?;])/i;
    const todayRx = /(?:^|\s)(?:today|hoy|aujourd'?hui|heute|hoje)(?=\s|$|[.,!?;])/i;
    const nextWeekRx = /\b(?:sometime\s+next\s+week|next\s+week|la\s+pr[oó]xima\s+semana|la\s+semaine\s+prochaine|n[aä]chste\s+woche|pr[oó]xima\s+semana)\b/i;
    const thisWeekRx = /\b(?:sometime\s+this\s+week|this\s+week|later\s+this\s+week|esta\s+semana|cette\s+semaine|diese\s+woche)\b/i;
    const whenFreeRx = /\b(?:when\s+i(?:'m| am)\s+free|whenever\s+i(?:'m| am)\s+free|later\s+today|sometime\s+later)\b/i;

    const mTomorrow = s.match(tomorrowRx);
    const mTonight = s.match(tonightRx);
    const mToday = s.match(todayRx);
    const mNextWeek = s.match(nextWeekRx);
    const mThisWeek = s.match(thisWeekRx);
    const mWhenFree = s.match(whenFreeRx);

    if (mTomorrow) {
      whenDay = 'Tomorrow';
      detected = true;
      stripFromClean(mTomorrow[0]);
    } else if (mTonight) {
      whenDay = 'Today';
      fuzzyWindow = 'tonight';
      detected = true;
      stripFromClean(mTonight[0]);
    } else if (mToday) {
      whenDay = 'Today';
      detected = true;
      stripFromClean(mToday[0]);
    } else if (mNextWeek) {
      fuzzyWindow = 'nextWeek';
      detected = true;
      stripFromClean(mNextWeek[0]);
    } else if (mThisWeek) {
      fuzzyWindow = 'thisWeek';
      detected = true;
      stripFromClean(mThisWeek[0]);
    } else if (mWhenFree) {
      fuzzyWindow = 'free';
      detected = true;
      stripFromClean(mWhenFree[0]);
    }
  }

  // 4. Time: 12-hour or 24-hour (including "by 6pm", "around 6pm", "at 6:30 pm", "18:00")
  const meridiem = '([ap]\\.?\\s*m\\.?)';
  const timeRegexes = [
    new RegExp('(?:^|\\s)(?:(?:at|by|around|for)\\s+|a\\s+las\\s+|[aà]s\\s+)?([0-1]?[0-9]|2[0-3])(?::([0-5][0-9]))?\\s*' + meridiem + '(?![a-z])', 'i'),
    new RegExp('(?:^|\\s)(?:(?:at|by|around)\\s+|a\\s+las\\s+|[aà]\\s+|[aà]s\\s+|um\\s+)?([0-1]?[0-9]|2[0-3])(?:[:h]([0-5][0-9]))\\s*(?:uhr)?(?:\\s*' + meridiem + ')?(?![a-z])', 'i'),
    /(?:^|\s)(?:(?:at|by)\s+|[aà]\s+|[aà]s\s+|um\s+|a\s+las\s+)([0-1]?[0-9]|2[0-3])\s*(?:h|uhr|o'?clock)\b/i
  ];

  let explicitTimeFound = false;
  for (const rx of timeRegexes) {
    const m = s.match(rx);
    if (m) {
      let hours = parseInt(m[1], 10);
      const mins = parseInt(m[2] || '0', 10);
      const ampm = (m[3] || '').replace(/[^apm]/gi, '').toLowerCase();
      if (ampm === 'pm' && hours < 12) hours += 12;
      if (ampm === 'am' && hours === 12) hours = 0;

      const targetDate = pickedWhenISO
        ? new Date(pickedWhenISO)
        : (whenDay === 'Tomorrow' ? new Date(Date.now() + DAY_MS) : new Date());
      targetDate.setHours(hours, mins, 0, 0);
      if (!whenDay && !pickedWhenISO && targetDate.getTime() < Date.now()) {
        targetDate.setTime(targetDate.getTime() + DAY_MS);
        whenDay = 'Tomorrow';
      } else if (!whenDay && !pickedWhenISO) {
        whenDay = 'Today';
      }
      if (pickedWhenISO) pickedWhenISO = targetDate.getTime();
      pickedAlert = targetDate.getTime();
      alert = 'Pick a time';
      explicitTimeFound = true;
      detected = true;
      stripFromClean(m[0]);
      break;
    }
  }

  // 5. Relative time: "in X minutes" / "in X hours" across languages
  if (!explicitTimeFound) {
    const relMinRx = /\b(?:in|en|dans|em)\s+(\d+)\s*(?:mins|min|minutes|minutos|minuten)\b/i;
    const relMinMatch = s.match(relMinRx);
    if (relMinMatch) {
      const mins = parseInt(relMinMatch[1], 10);
      if (mins === 30) alert = 'In 30 minutes';
      else if (mins === 60) alert = 'In 1 hour';
      else {
        pickedAlert = Date.now() + mins * 6e4;
        alert = 'Pick a time';
      }
      whenDay = 'Today';
      explicitTimeFound = true;
      detected = true;
      stripFromClean(relMinMatch[0]);
    }

    const relHrRx = /\b(?:in|en|dans|em)\s+(\d+)\s*(?:hours|hour|hrs|hr|horas|heures|stunden)\b/i;
    const relHrMatch = s.match(relHrRx);
    if (relHrMatch) {
      const hrs = parseInt(relHrMatch[1], 10);
      if (hrs === 1) alert = 'In 1 hour';
      else {
        pickedAlert = Date.now() + hrs * 36e5;
        alert = 'Pick a time';
      }
      whenDay = 'Today';
      explicitTimeFound = true;
      detected = true;
      stripFromClean(relHrMatch[0]);
    }
  }

  // 6. Smart AI Idle-Window timing when user gave a fuzzy window ("tonight", "this week", "when I'm free") without an exact clock time
  if (!explicitTimeFound && fuzzyWindow) {
    const smartTs = pickSmartIdleTime(fuzzyWindow);
    const smartDate = new Date(smartTs);
    const todayStr = new Date().toDateString();
    const tomStr = new Date(Date.now() + DAY_MS).toDateString();
    if (smartDate.toDateString() === todayStr) whenDay = 'Today';
    else if (smartDate.toDateString() === tomStr) whenDay = 'Tomorrow';
    else {
      whenDay = 'Pick';
      pickedWhenISO = smartTs;
    }
    pickedAlert = smartTs;
    alert = 'Pick a time';
    aiTimed = true;
    detected = true;
  }

  cleanTask = cleanTask.replace(/\s{2,}/g, ' ').trim();
  cleanTask = cleanTaskPrompt(cleanTask);

  if (!detected) return null;

  let summary = '';
  if (pickedWhenISO) {
    const dObj = new Date(pickedWhenISO);
    const dOpts = { weekday: 'short', month: 'short', day: 'numeric' };
    if (dObj.getFullYear() !== new Date().getFullYear()) dOpts.year = 'numeric';
    summary += dObj.toLocaleDateString(LANG_BCP[lang] || undefined, dOpts);
  } else if (whenDay) {
    summary += whenDay === 'Tomorrow' ? (T('tomorrow') || 'Tomorrow') : (T('today') || 'Today');
  }
  if (pickedAlert) {
    summary += (summary ? ' · ' : '') + fmtTime(pickedAlert);
  } else if (alert) {
    const alertLabel = alert === 'In 1 hour' ? T('in1Hour') : alert === 'In 30 minutes' ? T('in30Min') : alert;
    summary += (summary ? ' · ' : '') + alertLabel;
  }
  if (repeat === 'Custom' && customDays.length) {
    summary += (summary ? ' · ' : '') + customDays.map(d => (WD_SHORT[lang] || WD_SHORT.en)[d]).join(', ');
  } else if (repeat) {
    const repLabel = repeat === 'Daily' ? T('daily') : repeat === 'Weekly' ? T('weekly') : repeat === 'Monthly' ? T('monthly') : repeat === 'Yearly' ? T('yearly') : repeat;
    summary += (summary ? ' · ' : '') + repLabel;
  }
  if (aiTimed) {
    summary += (summary ? ' · ' : '') + (T('aiTimed') || 'AI timed');
  }

  return { cleanTask: cleanTask || raw, whenDay, alert, pickedWhenISO, pickedAlert, repeat, customDays, aiTimed, summary };
}

let nlpSuggestion = null;
function applyNlpSchedule(parsed, shouldRender = true) {
  if (!parsed) return;
  creating.task = parsed.cleanTask;
  const inp = $('#taskInput');
  if (inp) inp.value = parsed.cleanTask;
  if (parsed.whenDay) creating.whenDay = parsed.whenDay;
  if (parsed.pickedWhenISO) {
    creating.whenDay = 'Pick';
    creating.pickedWhenISO = parsed.pickedWhenISO;
    const dObj = new Date(parsed.pickedWhenISO);
    const opts = { month: 'short', day: 'numeric' };
    if (dObj.getFullYear() !== new Date().getFullYear()) opts.year = 'numeric';
    creating.pickedWhen = dObj.toLocaleDateString(LANG_BCP[state.settings.lang || 'en'] || undefined, opts);
  } else if (parsed.whenDay === 'Today' || parsed.whenDay === 'Tomorrow') {
    creating.pickedWhenISO = null;
    creating.pickedWhen = null;
  }
  if (parsed.pickedAlert != null) {
    creating.alert = 'Pick a time';
    creating.pickedAlert = parsed.pickedAlert;
  } else if (parsed.alert) {
    creating.alert = parsed.alert;
  }
  if (parsed.repeat === 'Custom' && Array.isArray(parsed.customDays) && parsed.customDays.length) {
    creating.repeat = { days: parsed.customDays.slice() };
    creating.customDays = parsed.customDays.slice();
  } else if (parsed.repeat) {
    creating.repeat = parsed.repeat;
  }
  nlpSuggestion = null;
  if (shouldRender) render();
}

let vaultDraft = '';
let vaultComposerOpen = false;

function saveThoughtToVault(rawText) {
  const clean = String(rawText || vaultDraft || '').trim();
  if (!clean) {
    toast(T('vaultNeedText') || 'Write a thought first.');
    return;
  }
  if (!Array.isArray(state.thoughts)) state.thoughts = [];
  state.thoughts.unshift({ id: uid(), text: clean, created: Date.now() });
  vaultDraft = '';
  vaultComposerOpen = false;
  save();
  const cur = navStack[navStack.length - 1];
  if (!cur || cur.name !== 'vault') {
    navStack = [{ name: 'home', data: {} }, { name: 'vault', data: {} }];
    render('push');
    try { history.replaceState({ d: 1 }, ''); } catch (e) {}
  } else {
    render();
  }
  toast(`Saved to ${T('savedThoughts')}.`);
  if (state.settings.voice) {
    speech.say(`Saved to your thought vault: ${clean}.`, false, null, { skipEarcon: true });
  }
}

function scheduleThoughtWithAI(id) {
  if (!Array.isArray(state.thoughts)) return;
  const idx = state.thoughts.findIndex(x => String(x.id) === String(id));
  if (idx < 0) return;
  const th = state.thoughts[idx];
  const smartTs = pickSmartIdleTime('free');
  const newR = {
    id: uid(),
    task: th.text,
    when: smartTs,
    remindLabel: 'At the time',
    repeat: 'Never',
    voiceClip: null,
    status: 'upcoming',
    aiTimed: true,
    created: Date.now()
  };
  state.reminders.push(newR);
  scheduleNativeReminder(newR);
  log({ task: th.text }, 'created');
  save();
  scheduleNextInAppAlarm();
  render();
  toast(`AI scheduled for ${fmtWhen(smartTs)}.`);
  acknowledgeAction('saved', fmtWhen(smartTs));
}

function deleteThought(id) {
  if (!Array.isArray(state.thoughts)) return;
  state.thoughts = state.thoughts.filter(x => String(x.id) !== String(id));
  if (!state.thoughts.length) vaultComposerOpen = false;
  save();
  render();
  toast('Thought removed.');
}
function confirmDeleteThought(id) {
  const el = sheet(`
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 0 6px;">
      <div style="width:56px;height:56px;border-radius:50%;background:var(--danger-bg, #FEE2E2);border:1px solid var(--danger-border, #FECACA);color:var(--danger-ink, #DC2626);display:flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 2px 8px rgba(220,38,38,0.12);">
        ${I.trash(26)}
      </div>
      <div class="sheet-title" style="margin-bottom:6px;font-size:18px;">${T('deleteThoughtTitle')}</div>
      <div style="font-size:14px;color:var(--ink-50);line-height:1.45;max-width:280px;margin-bottom:18px;">${T('deleteThoughtDesc')}</div>
    </div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:6px;">
      <button class="btn ghost" data-sheet="cancel" style="flex:1;height:50px;min-height:50px;border-radius:25px;font-size:16px;font-weight:600;">
        ${T('cancel')}
      </button>
      <button class="btn danger" data-sheet="delete" data-id="${id}" style="flex:1;background:#DC2626;color:#FFFFFF;height:50px;min-height:50px;border-radius:25px;font-size:16px;font-weight:700;">
        ${T('delete')}
      </button>
    </div>`);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-sheet]');
    if (!t) return;
    el.remove();
    if (t.dataset.sheet === 'delete') deleteThought(t.dataset.id);
  });
}
function openSaveThoughtSheet() {
  const el = sheet(`
    <div class="sheet-handle"></div>
    <div class="sheet-title">${esc(T('saveThoughtOption'))}</div>
    <input class="text-input" id="vaultSheetInput" data-action-input="vault-thought" placeholder="${esc(T('vaultPlaceholder'))}" value="${esc(vaultDraft)}" enterkeyhint="done" autocapitalize="sentences" autocomplete="off">
    <button class="btn primary mt-24" data-action="save-vault-thought">${esc(T('saveThought'))}</button>`);
  const inp = el.querySelector('#vaultSheetInput');
  if (inp) setTimeout(() => inp.focus(), 40);
}

let isPlayingWeekReflection = false;

function updateWeekReflectionBtn() {
  const btn = document.querySelector('[data-action="hear-week-reflection"]');
  if (btn) {
    btn.innerHTML = `${isPlayingWeekReflection ? I.pause(16) : I.play(16)}<span>${isPlayingWeekReflection ? T('pauseReflection') : T('hearReflection')}</span>`;
  }
}

function stopWeekReflection() {
  if (!isPlayingWeekReflection) return;
  isPlayingWeekReflection = false;
  speech.stop();
  updateWeekReflectionBtn();
}

function reflectBounds() {
  const now = new Date();
  let start;
  let end;
  if (reflectSpan === 'month') {
    start = new Date(now.getFullYear(), now.getMonth() + reflectOffset, 1);
    end = new Date(now.getFullYear(), now.getMonth() + reflectOffset + 1, 1);
  } else if (reflectSpan === 'year') {
    start = new Date(now.getFullYear() + reflectOffset, 0, 1);
    end = new Date(now.getFullYear() + reflectOffset + 1, 0, 1);
  } else {
    const week = weekStart();
    start = new Date(week + reflectOffset * 7 * DAY_MS);
    end = new Date(start.getTime() + 7 * DAY_MS);
  }
  return { start: start.getTime(), end: Math.min(end.getTime(), Date.now() + 1), startDate: start, endDate: new Date(end.getTime() - DAY_MS) };
}

function speakWeekReflection() {
  const p = speech.personality();
  const start = weekStart();
  const inWeek = e => e.at >= start && e.at <= Date.now();
  const created = state.log.filter(e => e.type === 'created' && inWeek(e)).length;
  const completed = state.log.filter(e => e.type === 'completed' && inWeek(e)).length;
  const name = String(state.settings.name || '').trim();
  const summaryMsg = completed === 0
    ? T('completedWeekEmpty')
    : T('completedWeekSummary', completed, created || completed);
  const insight = completed === 0
    ? ''
    : (completed < 5 ? T('insightFew') : T('insightMany'));
  const hello = name ? `${greeting()}, ${name}.` : `${greeting()}.`;
  const text = `${hello} ${summaryMsg}${insight ? ' ' + insight : ''}`;
  isPlayingWeekReflection = true;
  updateWeekReflectionBtn();
  toast(T('playingReflectionToast', p.name));
  speech.say(text, true, () => {
    isPlayingWeekReflection = false;
    updateWeekReflectionBtn();
  });
}

function toggleWeekReflection() {
  if (isPlayingWeekReflection) {
    stopWeekReflection();
    toast(T('reflectionPausedToast'));
  } else {
    speakWeekReflection();
  }
}

/* ---------- engine ---------- */
let active = null;                    // reminder currently on screen
let activeSpeechStartedAt = 0;
let activeNativeSpeech = false;
let reflectSpan = 'week';
let reflectOffset = 0;
let nextAlarmTimer = null;            // precision timeout for exact-millisecond firing
const GRACE_MS = 20 * 6e4;            // 20 min after alert time -> missed

function getNumericNotifId(idStr) {
  let hash = 0;
  const str = String(idStr || '');
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash) % 2147483647;
}

function clearNativeAlarmFlags(id) {
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  if (alarmPlugin && typeof alarmPlugin.clearAlarmFlags === 'function') {
    try { alarmPlugin.clearAlarmFlags({ id: String(id || '') }).catch(() => {}); } catch (e) {}
  }
}

function headsUpMinutesFor(r) {
  const n = Number(r && r.headsUpMinutes != null ? r.headsUpMinutes : state.settings.headsUpMinutes);
  return [10, 15, 20, 30].includes(n) ? n : 0;
}
function headsUpAt(r, due) {
  const mins = headsUpMinutesFor(r);
  if (!mins) return 0;
  const at = due - mins * 6e4;
  return at > Date.now() + 15000 ? at : 0;
}
function headsUpBody(r) {
  const mins = headsUpMinutesFor(r);
  return mins ? T('headsUpBody', mins, r.task) : '';
}
function headsUpSpeech(r) {
  const mins = headsUpMinutesFor(r);
  let task = conversationalizeTask(r.task, state.settings.lang || 'en');
  if ((state.settings.lang || 'en') === 'en' && task) task = task.charAt(0).toLowerCase() + task.slice(1);
  return mins ? T('headsUpSpeech', mins, task) : '';
}

function scheduleNativeReminder(r) {
  if (!r) return;
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  const LN = window.Capacitor?.Plugins?.LocalNotifications;

  if (r.status !== 'upcoming' && r.status !== 'snoozed') {
    cancelNativeReminder(r.id);
    return;
  }

  const due = r.status === 'snoozed' ? (r.snoozeUntil || r.when) : r.when;
  if (due <= Date.now()) return;

  // 1. Primary: Native RecallAlarm plugin (AlarmManager.setAlarmClock + Foreground Service + Full-Screen Intent takeover)
  if (alarmPlugin && typeof alarmPlugin.scheduleAlarm === 'function') {
    try {
      const p = speech.personality();
      const pace = PACE_RATE[state.settings.pace] || 1;
      const baseRate = Math.min(1.25, Math.max(0.75, p.rate * pace));
      const basePitch = Math.min(1.15, Math.max(0.85, p.pitch));
      const v = speech.current();
      const langTag = LANG_BCP[speech.lang()] || 'en-US';
      alarmPlugin.scheduleAlarm({
        id: String(r.id),
        when: due,
        task: r.task || 'Myngian Reminder',
        body: buildNotificationBody(r),
        speechText: speech.dueLine(fmtTime(due), r.task),
        lang: langTag,
        rate: baseRate,
        pitch: basePitch,
        voiceURI: (v && v.voiceURI) ? v.voiceURI : '',
        personalityKey: speech.key(),
        headsUpWhen: headsUpAt(r, due),
        headsUpSpeech: headsUpSpeech(r),
        headsUpBody: headsUpBody(r)
      }).catch(e => console.warn('RecallAlarm schedule error:', e));
    } catch (e) {}
  }

  // 2. Backup: Capacitor LocalNotifications when RecallAlarm is unavailable
  if ((!alarmPlugin || typeof alarmPlugin.scheduleAlarm !== 'function') && LN && typeof LN.schedule === 'function') {
    const notifId = getNumericNotifId(r.id);
    try {
      LN.schedule({
        notifications: [{
          id: notifId,
          title: 'Myngian',
          body: buildNotificationBody(r),
          schedule: {
            at: new Date(due),
            allowWhileIdle: true
          },
          smallIcon: 'ic_launcher',
          iconColor: '#2D4A3E',
          extra: {
            reminderId: r.id
          }
        }]
      }).catch(e => console.warn('LocalNotifications schedule error:', e));
    } catch (e) {}
  }
}

function cancelNativeReminder(id) {
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  if (alarmPlugin && typeof alarmPlugin.cancelAlarm === 'function') {
    try { alarmPlugin.cancelAlarm({ id: String(id || '') }).catch(() => {}); } catch (e) {}
  }
  const LN = window.Capacitor?.Plugins?.LocalNotifications;
  if (LN && typeof LN.cancel === 'function') {
    try {
      const notifId = getNumericNotifId(id);
      LN.cancel({ notifications: [{ id: notifId }] }).catch(() => {});
    } catch (e) {}
  }
}

function syncAllNativeReminders() {
  if (!Array.isArray(state.reminders)) return;
  state.reminders.forEach(r => {
    if (r.status === 'upcoming' || r.status === 'snoozed') {
      scheduleNativeReminder(r);
    }
  });
  scheduleNextInAppAlarm();
}

function scheduleNextInAppAlarm() {
  if (nextAlarmTimer) {
    clearTimeout(nextAlarmTimer);
    nextAlarmTimer = null;
  }
  if (!Array.isArray(state.reminders)) return;
  const now = Date.now();
  let soonest = Infinity;
  for (const r of state.reminders) {
    if (r.status !== 'upcoming' && r.status !== 'snoozed') continue;
    const due = r.status === 'snoozed' ? (r.snoozeUntil || r.when) : r.when;
    if (due > now && due < soonest) soonest = due;
  }
  if (soonest < Infinity) {
    const delay = Math.min(Math.max(10, soonest - now), 2147483000);
    nextAlarmTimer = setTimeout(() => {
      nextAlarmTimer = null;
      tick();
      scheduleNextInAppAlarm();
    }, delay);
  }
}

function tick() {
  if (active) {
    const curActive = find(active.id);
    if (!curActive || (curActive.status !== 'upcoming' && curActive.status !== 'snoozed')) {
      active = null;
      state.activeId = null;
    } else {
      return;
    }
  }
  const now = Date.now();
  let dirty = false;
  for (const r of state.reminders) {
    if (r.status !== 'upcoming' && r.status !== 'snoozed') continue;
    const due = r.status === 'snoozed' ? (r.snoozeUntil || r.when) : r.when;
    if (now >= due + GRACE_MS) { r.status = 'missed'; log(r, 'missed'); dirty = true; }
    else if (now >= due) { notifyIfNeeded(r); state.activeId = r.id; active = r; openActive(r); dirty = true; break; }
  }
  if (dirty) { save(); if (!active) render(); }
}
setInterval(tick, 1000);
function log(r, type, at = Date.now()) { state.log.push({ type, task: r.task, at, hour: new Date(at).getHours() }); }

function nextWhen(when, repeat, from = when) {
  if (repeat === 'Daily') return from + DAY_MS;
  if (repeat === 'Weekly') return from + 7 * DAY_MS;
  if (repeat === 'Monthly') { const d = new Date(from); d.setMonth(d.getMonth() + 1); return d.getTime(); }
  if (repeat === 'Yearly') { const d = new Date(from); d.setFullYear(d.getFullYear() + 1); return d.getTime(); }
  if (isCycleRepeat(repeat)) return nextCycleWhen(repeat, Math.max(from, Date.now()));
  if (repeat && typeof repeat === 'object' && repeat.days && repeat.days.length && typeof repeat.days[0] === 'number') {
    for (let i = 1; i <= 14; i++) {
      const t = from + i * DAY_MS;
      if (repeat.days.includes(new Date(t).getDay())) return t;
    }
  }
  return null;
}

/* ---------- navigation ---------- */
const screensEl = $('#screens');
let navStack = [{ name: 'home', data: {} }];

/* the browser history mirrors the screen stack, so the Android back button and
   the browser back gesture walk the app instead of leaving it. every entry
   records its own stack depth, so any traversal can put the app back in step. */
try { history.replaceState({ d: 0 }, ''); } catch (e) {}
const histD = () => (history.state && typeof history.state.d === 'number' ? history.state.d : 0);

function pushHist() {
  try { history.pushState({ d: navStack.length - 1 }, ''); } catch (e) {}
}
/* collapse every entry the app pushed, back to the root entry.
   history.go past the first entry closes the Android activity, so only walk
   back when this WebView actually has that many entries. */
function historyRoot() {
  const d = histD();
  if (d > 0 && window.history.length > d) { try { history.go(-d); } catch (e) {} return; }
  try { history.replaceState({ d: 0 }, ''); } catch (e) {}
}

let lastNavAt = 0, lastBackAt = 0;
function go(name, data = {}, dir = 'push') {
  const t = Date.now();
  /* a double-tap on the same target must not stack two identical screens */
  if (t - lastNavAt < 320 && navStack[navStack.length - 1].name === name) return;
  lastNavAt = t;
  navStack.push({ name, data });
  render(dir);
  pushHist();
}
function backTo(name) {
  const before = navStack.length;
  while (navStack.length > 1 && navStack[navStack.length - 1].name !== name) navStack.pop();
  if (navStack.length > 1) navStack.pop();
  else navStack = [{ name: 'home', data: {} }];
  render('back');
  stepHist(before - navStack.length);
}
/* only ever walk back over entries this app pushed; if they are used up,
   relabel the current entry so the browser stays in step */
function stepHist(steps) {
  const n = Math.min(steps, histD());
  if (n > 0 && window.history.length > n) { try { history.go(-n); } catch (e) {} return; }
  try { history.replaceState({ d: Math.max(0, navStack.length - 1) }, ''); } catch (e) {}
}
function back() {
  const t = Date.now();
  if (navStack.length <= 1 || t - lastBackAt < 320) return;
  lastBackAt = t;
  navStack.pop();
  render('back');
  stepHist(1);
}
function resetTo(name, data = {}) {
  navStack = [{ name, data }];
  render('back');
  historyRoot();
}

/* ============================================================
   SCREEN: HOME
   ============================================================ */
let profileDraft = '';
let accountDraft = '';
let accountMode = '';

function onboardHeadline(step) {
  const lead = T(`onboard${step + 1}Lead`) || T(`onboard${step + 1}Title`);
  const accent = T(`onboard${step + 1}Accent`);
  if (!accent || accent === `onboard${step + 1}Accent`) return esc(T(`onboard${step + 1}Title`));
  return `${esc(lead)} <span class="onboard-accent">${esc(accent)}</span>`;
}

const ONBOARD_LAST = 5;

function screenOnboarding() {
  const data = navStack[navStack.length - 1]?.data || {};
  const step = Math.max(0, Math.min(ONBOARD_LAST, Number(data.step) || 0));
  const bodies = [T('onboard1Body'), T('onboard2Body'), T('onboard3Body')];
  const dots = [0, 1, 2].map(i => `<span class="onboard-dot${i === step ? ' on' : ''}"></span>`).join('');
  const langChips = Object.keys(LANGUAGES).map(k => `<button class="chip${(state.settings.lang || 'en') === k ? ' selected' : ''}" data-action="onboard-lang" data-lang="${k}">${esc(LANGUAGES[k])}</button>`).join('');
  let body = '';
  let foot = '';
  if (step <= 2) {
    body = `
      <div class="onboard-slide" id="onboardSlide">
        <div class="ill-plate">${IL.onboard[step]}</div>
        <h1 class="onboard-title">${onboardHeadline(step)}</h1>
        <p class="onboard-copy">${esc(bodies[step])}</p>
      </div>`;
    foot = `
      <div class="onboard-dots" aria-hidden="true">${dots}</div>
      <div class="onboard-actions">
        <button class="btn primary" data-action="onboard-next">${esc(step === 2 ? T('onboardStart') : T('onboardNext'))}</button>
      </div>`;
  } else if (step === 3) {
    body = `
      <div class="ill-plate">${IL.onboard[4]}</div>
      <h1 class="onboard-title">${esc(T('onboardAccountTitle'))}</h1>
      <p class="onboard-copy">${esc(T('onboardAccountBody'))}</p>`;
    foot = `
      <div class="onboard-choice onboard-choice-foot">
        <button class="btn primary" data-action="onboard-google">${esc(T('onboardSignUp'))}</button>
        <button class="btn ghost" data-action="onboard-guest">${esc(T('onboardGuest'))}</button>
      </div>`;
  } else if (step === 4) {
    body = `
      <div class="ill-plate">${IL.onboard[3]}</div>
      <h1 class="onboard-title">${esc(T('onboardProfileTitle'))}</h1>
      <p class="onboard-copy">${esc(T('onboardProfileBody'))}</p>
      <label class="onboard-field">
        <span>${esc(T('onboardNameLabel'))}</span>
        <input class="text-input" id="profileNameInput" data-action-input="profile-name" maxlength="40" autocomplete="name" placeholder="${esc(T('onboardNamePlaceholder'))}" value="${esc(profileDraft)}">
      </label>`;
    foot = `
      <div class="onboard-actions">
        <button class="btn ghost" data-action="onboard-back">${esc(T('onboardBack'))}</button>
        <button class="btn primary" data-action="onboard-profile">${esc(T('onboardNext'))}</button>
      </div>`;
  } else {
    body = `
      <div class="ill-plate">${IL.onboard[3]}</div>
      <h1 class="onboard-title">${esc(T('onboardLangTitle'))}</h1>
      <p class="onboard-copy">${esc(T('onboardLangBody'))}</p>
      <div class="onboard-lang">
        <div class="field-label">${esc(T('onboardLangLabel'))}</div>
        <div class="chip-row">${langChips}</div>
      </div>`;
    foot = `
      <div class="onboard-actions">
        <button class="btn ghost" data-action="onboard-back">${esc(T('onboardBack'))}</button>
        <button class="btn primary" data-action="onboard-lang-next">${esc(T('onboardNext'))}</button>
      </div>`;
  }
  return { label: 'onboarding', html: `
    <div class="screen onboard-screen" data-screen="onboarding">
      <div class="onboard-top">
        ${step >= 3 ? `<button class="round-btn" data-action="onboard-back" aria-label="${esc(T('onboardBack'))}">${I.back(18)}</button>` : '<span></span>'}
        ${step <= 2 ? `<button class="onboard-skip" data-action="onboard-skip">${esc(T('onboardSkip'))}</button>` : '<span></span>'}
      </div>
      <div class="onboard-body${step >= 3 ? ' onboard-form' : ' onboard-swipe'}"${step <= 2 ? ' data-onboard-swipe="1"' : ''}>
        ${body}
      </div>
      <div class="onboard-foot">${foot}</div>
    </div>` };
}

function screenProfile() {
  const signedIn = state.settings.googleSignedIn === true;
  const emailValue = accountDraft || state.settings.accountEmail || '';
  return { label: 'profile', html: `
    <div class="screen" data-screen="profile">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${esc(T('profileTitle'))}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:8px;padding-bottom:40px;">
        <label class="onboard-field profile-field">
          <span>${esc(T('onboardNameLabel'))}</span>
          <input class="text-input" id="profileNameInput" data-action-input="profile-name" maxlength="40" autocomplete="name" placeholder="${esc(T('onboardNamePlaceholder'))}" value="${esc(profileDraft || state.settings.name || '')}">
        </label>
        ${signedIn ? `<label class="onboard-field profile-field">
          <span>${esc(T('profileEmailLabel'))}</span>
          <input class="text-input" id="accountEmailInput" data-action-input="account-email" inputmode="email" autocomplete="email" placeholder="${esc(T('onboardEmailPlaceholder'))}" value="${esc(emailValue)}">
        </label>` : `<p class="profile-note">${esc(T('profileLocalOnly'))}</p>
        <button class="btn outline" data-action="link-google" style="margin-top:18px;width:100%;">${esc(T('profileLinkGoogle'))}</button>`}
        <button class="btn primary" data-action="save-profile" style="margin-top:18px;width:100%;">${esc(T('profileSave'))}</button>
      </div>
    </div>` };
}

let onboardAutoTimer = 0;
let onboardSwipeBound = false;

function stopOnboardAuto() {
  if (onboardAutoTimer) {
    clearTimeout(onboardAutoTimer);
    onboardAutoTimer = 0;
  }
}

function goOnboardStep(next, dir) {
  const step = Math.max(0, Math.min(ONBOARD_LAST, Number(next) || 0));
  navStack[navStack.length - 1] = { name: 'onboarding', data: { step } };
  render(dir || 'push');
}

function startOnboardAuto() {
  stopOnboardAuto();
  const cur = navStack[navStack.length - 1];
  if (!cur || cur.name !== 'onboarding') return;
  const step = Math.max(0, Math.min(ONBOARD_LAST, Number(cur.data?.step) || 0));
  if (step > 2) return;
  onboardAutoTimer = setTimeout(() => {
    const now = navStack[navStack.length - 1];
    if (!now || now.name !== 'onboarding') return;
    const at = Math.max(0, Math.min(ONBOARD_LAST, Number(now.data?.step) || 0));
    if (at >= 2) return;
    goOnboardStep(at + 1, 'push');
  }, 4200);
}

function bindOnboardSwipe() {
  startOnboardAuto();
  const area = document.querySelector('[data-onboard-swipe]');
  if (!area || area.dataset.bound === '1') return;
  area.dataset.bound = '1';
  let startX = 0;
  let startY = 0;
  let tracking = false;
  const point = e => (e.changedTouches && e.changedTouches[0]) || (e.touches && e.touches[0]) || e;
  const onStart = e => {
    const p = point(e);
    startX = p.clientX;
    startY = p.clientY;
    tracking = true;
    stopOnboardAuto();
  };
  const onEnd = e => {
    if (!tracking) return;
    tracking = false;
    const p = point(e);
    const dx = p.clientX - startX;
    const dy = p.clientY - startY;
    const cur = navStack[navStack.length - 1];
    const step = Math.max(0, Math.min(2, Number(cur?.data?.step) || 0));
    if (Math.abs(dx) < 36 && Math.abs(dy) < 36) {
      startOnboardAuto();
      return;
    }
    const forward = Math.abs(dx) >= Math.abs(dy) ? dx < 0 : dy < 0;
    if (forward) goOnboardStep(Math.min(2, step + 1) === step && step === 2 ? 3 : Math.min(2, step + 1), 'push');
    else goOnboardStep(Math.max(0, step - 1), 'back');
  };
  area.addEventListener('pointerdown', onStart);
  area.addEventListener('pointerup', onEnd);
  area.addEventListener('pointercancel', () => { tracking = false; startOnboardAuto(); });
}

function finishOnboarding() {
  state.settings.seenOnboarding = true;
  save();
  navStack = [{ name: 'home', data: {} }];
  render('back');
  historyRoot();
  maybeAskPermissions();
}

function applyGoogleAccount(result, finishAfter) {
  const email = String(result?.email || '').trim();
  const displayName = String(result?.displayName || result?.name || '').trim();
  if (!email) {
    toast(T('googleSignInFailed'));
    return false;
  }
  state.settings.googleSignedIn = true;
  state.settings.accountEmail = email;
  accountDraft = email;
  if (displayName) {
    state.settings.name = displayName;
    state.settings.nameChosen = true;
    profileDraft = displayName;
  }
  save();
  if (finishAfter) finishOnboarding();
  else render();
  return true;
}

async function startGoogleSignIn(finishAfter) {
  const plugin = window.Capacitor?.Plugins?.RecallGoogleAuth;
  if (!plugin || typeof plugin.signIn !== 'function') {
    toast(T('googleSignInUnavailable'));
    return;
  }
  try {
    const result = await plugin.signIn();
    applyGoogleAccount(result, finishAfter);
  } catch (err) {
    const message = String(err?.message || err || '');
    if (/cancel/i.test(message)) toast(T('googleSignInCanceled'));
    else if (/not configured|missing|client id|google-services/i.test(message)) toast(T('googleSignInUnavailable'));
    else toast(T('googleSignInFailed'));
  }
}

function openGuestWarningSheet() {
  const el = sheet(`
    <div class="dlg-head">
      <span class="sheet-title">${esc(T('guestWarnTitle'))}</span>
      <button class="dlg-toggle" data-guest="cancel" type="button" aria-label="${esc(T('cancel'))}">${I.x(16)}</button>
    </div>
    <p class="guest-warn-copy">${esc(T('guestWarnBody'))}</p>
    <button class="btn primary" data-guest="continue" type="button" style="width:100%;margin-top:8px;">${esc(T('guestWarnContinue'))}</button>`);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-guest]');
    if (!t) return;
    el.remove();
    if (t.dataset.guest === 'continue') {
      navStack[navStack.length - 1] = { name: 'onboarding', data: { step: 4 } };
      render('push');
    }
  });
}

function maybeAskPermissions() {
  if (document.getElementById('bootSplash')) return;
  if (!state.settings.seenOnboarding) return;
  if (!state.settings.seenPermissionPrompt && (!('Notification' in window) || Notification.permission !== 'granted')) {
    openPermissionPromptSheet();
  }
}

function screenVault() {
  const thoughts = Array.isArray(state.thoughts) ? state.thoughts : [];
  const items = thoughts.map(th => `
    <div class="thought-item">
      <div class="thought-item-text">${esc(th.text)}</div>
      <div class="thought-item-actions">
        <button class="thought-icon-btn accent" data-action="ai-schedule-thought" data-id="${th.id}" title="${T('aiTimed') || 'AI time this'}" aria-label="AI schedule thought">${I.sparkle(14)}</button>
        <button class="thought-icon-btn" data-action="hear-thought" data-id="${th.id}" title="Hear thought" aria-label="Hear thought">${I.volume(14)}</button>
        <button class="thought-icon-btn" data-action="delete-thought" data-id="${th.id}" title="Delete thought" aria-label="Delete thought">${I.trash(14)}</button>
      </div>
    </div>`).join('');
  const empty = !thoughts.length;
  const showComposer = !empty || vaultComposerOpen;
  const composer = showComposer ? `
      <div class="vault-composer">
        <input class="text-input" id="vaultInput" data-action-input="vault-thought" placeholder="${esc(T('vaultPlaceholder'))}" value="${esc(vaultDraft)}" enterkeyhint="done" autocapitalize="sentences" autocomplete="off">
        <button class="btn primary" data-action="save-vault-thought">${esc(T('saveThought'))}</button>
      </div>` : '';
  const emptyAction = empty && !vaultComposerOpen
    ? `<button class="btn primary empty-btn" data-action="open-vault-composer">${IL.plus(16)}<span>${esc(T('saveThoughtOption') || 'Save a thought')}</span></button>`
    : '';
  const body = empty
    ? `<div class="empty-state vault-empty">
            <span class="empty-ic">${IL.vault}</span>
        <div class="big">${esc(T('vaultEmpty') || 'Nothing saved here yet.')}</div>
        <div class="small">${esc(T('vaultHint') || 'Keep a thought here until you are ready for it.')}</div>
        ${emptyAction}
      </div>`
    : `<div class="thought-vault-section">${items}</div>`;
  return { label: 'vault', html: `
    <div class="screen${empty ? ' is-empty' : ''}" data-screen="vault">
      <div class="app-header">
        <span class="screen-title">${esc(T('savedThoughts') || 'Thought Vault')}</span>
      </div>
      ${composer}
      <div class="screen-scroll${empty ? ' is-empty' : ''}" style="padding-bottom:116px;${empty ? '' : 'padding-top:8px;'}">
        ${body}
      </div>
    </div>` };
}

function screenHome() {
  const now = Date.now();
  const st = state.settings;
  const langBcp = LANG_BCP[st.lang || 'en'] || undefined;
  if (!state.reminders.length) {
    return { label: 'home', html: `
      <div class="screen is-empty" data-screen="home">
        ${homeTopHTML(now, langBcp)}
        <div class="screen-scroll is-empty" style="padding-bottom:116px;">
          <div class="empty-state">
            <span class="empty-ic">${IL.seeker}</span>
            <div class="big">${T('emptyTitle')}</div>
            <div class="small">${T('emptySub')}</div>
            <button class="btn primary empty-btn" data-action="go-new">${IL.plus(16)}<span>${T('addReminder')}</span></button>
          </div>
        </div>
      </div>` };
  }

  const upcoming = state.reminders.filter(r => r.status === 'upcoming' || r.status === 'snoozed' || r.status === 'missed')
    .sort((a, b) => (a.status === 'missed' ? 0 : 1) - (b.status === 'missed' ? 0 : 1) || a.when - b.when);
  const completed = state.reminders.filter(r => r.status === 'completed');

  const row = r => {
    const isMissed = r.status === 'missed', isDone = r.status === 'completed';
    const sub = isMissed ? T('missedTap')
      : r.status === 'snoozed' ? `${T('snoozed')} · ${fmtTime(r.snoozeUntil || r.when)}`
      : listingScheduleLabel(r);
    const vnBadge = r.voiceClip ? `<span style="color:var(--accent);margin-left:5px;vertical-align:middle;display:inline-flex;" title="Personal voice note">${I.heart(12)}</span>` : '';
    const aiBadge = r.aiTimed ? `<span style="color:var(--accent);margin-left:5px;vertical-align:middle;display:inline-flex;" title="${T('aiTimed') || 'AI timed'}">${I.sparkle(12)}</span>` : '';
    return `
      <div class="reminder-row ${r.status === 'upcoming' || r.status === 'snoozed' ? 'pending' : ''}${isDone ? ' off' : ''}" data-action="open-details" data-id="${r.id}" role="button">
        <span class="time">${fmtTime(r.when)}</span>
        <span class="main"><span class="task">${esc(r.task)}${vnBadge}${aiBadge}</span><span class="sub">${esc(sub)}</span></span>
        <button class="check-btn ${isDone ? 'done' : ''}" data-action="${isDone ? 'open-details' : 'quick-done'}" data-id="${r.id}" aria-label="${isDone ? 'View' : 'Mark done'}" ${isDone ? `style="color:var(--ink-60);border-color:var(--ink-60);"` : ''}>${isDone ? I.check(13) : ''}</button>
      </div>`;
  };

  return { label: 'home', html: `
    <div class="screen" data-screen="home">
      ${homeTopHTML(now, langBcp)}
      <div class="screen-scroll" style="padding-bottom:110px;">

        <div class="stack mt-32">
          <div class="section-title">${T('upcoming')}</div>
          ${upcoming.length ? upcoming.map(row).join('') : `<div class="assistant-msg">${T('allCaughtUp')}</div>`}
        </div>
        <div class="stack mt-32">
          <div class="section-title">${T('completed')}</div>
          ${completed.length ? completed.map(row).join('') : `<div class="assistant-msg" style="color:var(--ink-40);">${T('nothingCompleted')}</div>`}
        </div>
      </div>
      <button class="fab" data-action="go-new" aria-label="${T('addReminder')}">${IL.plus(22)}</button>
    </div>` };
}

/* ============================================================
   SCREEN: FOCUS (dedicated page)
   ============================================================ */
function screenFocus() {
  const currentSound = focusEngine.activeType || 'mute';
  const currentDuration = Math.round(focusEngine.initialSec / 60) || 15;
  const isRunning = focusEngine.state === 'running';
  const isPaused = focusEngine.state === 'paused';

  const sounds = [
    { id: 'mute', label: T('soundSilent'), desc: T('soundSilentDesc'), ic: I.volumeOff(14) },
    { id: 'brown', label: T('soundBrownNoise'), desc: T('soundBrownNoiseDesc'), ic: I.waveform(14) },
    { id: 'rain', label: T('soundSoftRain'), desc: T('soundSoftRainDesc'), ic: I.cloudRain(14) },
    { id: 'lofi', label: T('soundLoFi'), desc: T('soundLoFiDesc'), ic: I.music(14) },
    { id: 'stream', label: T('soundStream'), desc: T('soundStreamDesc'), ic: I.waves(14) },
  ];
  const soundChip = (id) => {
    const s = sounds.find(x => x.id === id);
    if (!s) return '';
    return `<button class="chip ${currentSound === id ? 'selected' : ''}" data-action="pick-soundscape" data-sound="${id}" style="display:inline-flex;align-items:center;justify-content:center;gap:6px;">${s.ic}<span>${s.label}</span></button>`;
  };
  const durationChip = mins => `<button class="chip ${currentDuration === mins ? 'selected' : ''}" data-action="pick-focus-duration" data-min="${mins}">${mins} ${T('minutes')}</button>`;

  const activeSoundObj = sounds.find(s => s.id === currentSound) || sounds[0];
  const statusLabel = isRunning ? `${T('inSession')} · ${activeSoundObj.label}`
    : isPaused ? T('focusPaused')
    : T('readyToFocus');

  return { label: 'focus', html: `
    <div class="screen" data-screen="focus">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('focusMode')}</span>
        <span class="header-spacer" style="background:none;border:none;"></span>
      </div>
      <div class="screen-scroll" style="padding-bottom:40px;">
        <div style="text-align:center;padding:14px 0 10px;">
          ${isRunning ? `
            <div class="focus-timer-display" id="focusPageTime" style="margin:0 auto;font-size:52px;font-weight:700;letter-spacing:-1px;font-variant-numeric:tabular-nums;color:var(--ink);">${focusEngine.fmt(focusEngine.timerSec)}</div>
          ` : `
            <input type="text"
                   id="focusPageTimeInput"
                   class="focus-timer-input"
                   value="${focusEngine.fmt(focusEngine.timerSec)}"
                   aria-label="${T('focusDuration')}"
                   title="Click to type duration"
                   autocomplete="off"
                   spellcheck="false" />
            <div style="font-size:12px;color:var(--ink-40);display:flex;align-items:center;justify-content:center;gap:4px;margin-top:2px;">
              ${I.edit(12)}<span>${T('tapTimeToEdit')}</span>
            </div>
          `}
          <div style="font-size:14px;color:${isRunning ? 'var(--accent)' : isPaused ? '#FBBF24' : 'var(--ink-50)'};font-weight:600;margin-top:6px;">
            ${statusLabel}
          </div>
        </div>

        <div class="field-group" style="margin-top:20px;">
          <div class="field-label">${T('focusDuration')}</div>
          <div class="chip-row tight" style="margin-top:12px;">
            ${durationChip(15)}${durationChip(25)}${durationChip(45)}${durationChip(60)}${durationChip(90)}
          </div>
        </div>

        <div class="field-group">
          <div class="field-label">${T('ambientSoundscape')}</div>
          <div class="chip-row tight sound-chips" style="margin-top:12px;">
            ${soundChip('mute')}${soundChip('brown')}${soundChip('rain')}${soundChip('lofi')}${soundChip('stream')}
          </div>
        </div>
      </div>
      <div class="action-dock">
        ${isRunning ? `
          <div style="display:flex;gap:10px;">
            <button class="btn ghost" style="flex:1;height:52px;font-size:15px;display:flex;align-items:center;justify-content:center;" data-action="focus-stop">${T('endFocusSession')}</button>
            <button class="btn primary" style="flex:1;height:52px;font-size:15px;display:flex;align-items:center;justify-content:center;gap:6px;" data-action="focus-pause">${I.pause(16)} <span>${T('pause')}</span></button>
          </div>
        ` : isPaused ? `
          <div style="display:flex;gap:10px;">
            <button class="btn ghost" style="flex:1;height:52px;font-size:15px;display:flex;align-items:center;justify-content:center;" data-action="focus-stop">${T('endFocusSession')}</button>
            <button class="btn primary" style="flex:1;height:52px;font-size:15px;display:flex;align-items:center;justify-content:center;gap:6px;" data-action="focus-resume">${I.play(16)} <span>${T('resume')}</span></button>
          </div>
        ` : `
          <button class="btn primary" data-action="focus-start" style="width:100%;height:52px;font-size:16px;">${T('startFocusSession')}</button>
        `}
      </div>
    </div>` };
}

/* ============================================================
   SCREEN: NEW REMINDER (+ edit mode)
   ============================================================ */
let creating = { task: '', whenDay: 'Today', alert: 'In 30 minutes', pickedWhen: null, pickedWhenISO: null, pickedAlert: null, repeat: 'Never', customDays: [], editId: null, voiceClip: null, headsUpMinutes: 15, deleteAfterRing: false };

function blankCreating() {
  return {
    task: '',
    whenDay: 'Today',
    alert: 'In 30 minutes',
    pickedWhen: null,
    pickedWhenISO: null,
    pickedAlert: null,
    repeat: 'Never',
    customDays: [],
    editId: null,
    voiceClip: null,
    headsUpMinutes: state.settings.headsUpMinutes,
    deleteAfterRing: !!state.settings.deleteAfterRing
  };
}

let cycleSheetPrev = null;

function cycleEditorHTML() {
  const c = creating;
  if (!isCycleRepeat(c.repeat)) return '';
  return `
    <div class="field-label" style="margin-top:8px;">${esc(T('cycleLength'))}</div>
    <div class="chip-row tight" style="margin-top:12px;">
      ${[2, 3, 4, 5, 6, 7, 8].map(n => `<button class="chip${c.repeat.days.length === n ? ' selected' : ''}" data-action="cycle-length" data-len="${n}">${esc(T('cycleDays', n))}</button>`).join('')}
    </div>
    <div class="settings-row" data-action="cycle-start" role="button" style="margin-top:8px;"><span class="label">${esc(T('cycleStart'))}</span><span class="row-end"><span class="value">${esc(new Date(c.repeat.start).toLocaleDateString(LANG_BCP[state.settings.lang || 'en'] || undefined, { month: 'short', day: 'numeric', year: 'numeric' }))}</span>${I.arrow(15)}</span></div>
    <div class="cycle-days">${c.repeat.days.map((slot, idx) => {
      const dayTs = startOfDay(c.repeat.start) + idx * DAY_MS;
      const today = cycleDayIndex(c.repeat, Date.now()) === idx;
      const label = today ? T('cycleDayToday', idx + 1) : T('cycleDay', idx + 1);
      const value = slot.off ? T('cycleOff') : fmtTime(cycleOccurrenceAt(c.repeat, dayTs) || Date.now());
      return `<div class="settings-row" data-action="cycle-day" data-idx="${idx}" role="button"><span class="label">${esc(label)}</span><span class="row-end"><span class="value">${esc(value)}</span>${I.arrow(15)}</span></div>`;
    }).join('')}</div>`;
}

function cycleSheetHTML() {
  return `
    <div class="sheet-handle"></div>
    <div class="sheet-title" style="font-size:18px;">${esc(T('cycleRepeatTitle'))}</div>
    ${cycleEditorHTML()}
    <div class="dlg-row">
      <button class="dlg-btn" data-action="cycle-cancel">${esc(T('cancel'))}</button>
      <button class="dlg-btn" data-action="cycle-save">${esc(T('done'))}</button>
    </div>`;
}

function openCycleSheet(keepPrev = false) {
  if (!keepPrev) cycleSheetPrev = creating.repeat;
  if (!isCycleRepeat(creating.repeat)) creating.repeat = defaultCycleRepeat(4);
  sheet(cycleSheetHTML(), false);
}

function refreshCycleSheet() {
  const overlay = document.querySelector('.sheet-overlay');
  if (!overlay || !overlay.querySelector('[data-action="cycle-save"]')) return false;
  sheet(cycleSheetHTML(), false);
  return true;
}

function screenCreate() {
  const c = creating;
  const whenLabels = { 'Today': T('today'), 'Tomorrow': T('tomorrow'), 'Pick': T('pickDate') };
  const whenChip = (id, label) => `<button class="chip ${c.whenDay === id ? 'selected' : ''}" data-action="pick-when" data-val="${id}">${whenLabels[id] || label || id}</button>`;
  const alertLabels = { 'In 1 hour': T('in1Hour'), 'In 30 minutes': T('in30Min'), 'Pick a time': T('pickTime'), 'At the time': T('atTheTime') };
  const alertChip = (id) => `<button class="chip ${c.alert === id ? 'selected' : ''}" data-action="pick-alert" data-val="${id}">${alertLabels[id] || id}</button>`;
  const isCustomRepeat = !isCycleRepeat(c.repeat) && (typeof c.repeat === 'object' || c.repeat === 'Custom' || c.repeat === 'Customize');
  const isCycle = isCycleRepeat(c.repeat);
  const repLabels = { 'Never': T('never'), 'Daily': T('daily'), 'Weekly': T('weekly'), 'Monthly': T('monthly'), 'Yearly': T('yearly'), 'Custom': T('custom'), 'Cycle': T('cycleRepeat') };
  const repChip = (id, label = id) => {
    const isSelected = (id === 'Custom' || id === 'Customize') ? isCustomRepeat : id === 'Cycle' ? isCycle : (c.repeat === id);
    return `<button class="chip ${isSelected ? 'selected' : ''}" data-action="pick-repeat" data-val="${id}">${repLabels[id] || label}</button>`;
  };
  const cycleSummary = isCycle ? `<div class="field-label" style="margin-top:12px;color:var(--ink-40);font-size:13.5px;" data-action="pick-repeat" data-val="Cycle" role="button">${esc(T('cycleRepeat'))}: ${esc(T('cycleDays', c.repeat.days.length))}</div>` : '';
  const previewTime = previewWhenTime();

  let vnHTML = '';
  if (voiceNoteRecorder.recording) {
    vnHTML = `
      <div class="voice-note-card">
        <span class="vn-record-btn recording" data-action="stop-recording-vn">${I.mic(16)} <span>${T('recordingTapStop')} 0:${String(recordTimerSec).padStart(2, '0')} · ${T('tapToStop')}</span></span>
      </div>`;
  } else if (c.voiceClip) {
    vnHTML = `
      <div class="voice-note-card">
        <div class="vn-player">
          <button class="vn-play-btn" data-action="preview-voice-note" aria-label="${T('playVoiceNote')}">${currentVoiceNoteAudio ? I.stop(14) : I.play(14)}</button>
          <div><div class="vn-label">${I.heart(13)}<span>${T('personalVoiceNote')}</span></div><div class="vn-meta">${c.voiceClip.duration}${T('recordingAttached')}</div></div>
        </div>
        <button class="vn-del-btn" data-action="delete-voice-note" aria-label="Delete voice note">${I.trash(15)}</button>
      </div>`;
  } else {
    vnHTML = `
      <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:8px;">
        <button class="chip" data-action="start-recording-vn" style="font-size:12.5px;padding:7px 14px;border-radius:20px;display:inline-flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--line-soft);">
          ${I.heart(14)} <span>${T('attachVoiceNote')}</span>
        </button>
      </div>`;
  }

  return { label: 'create', html: `
    <div class="screen" data-screen="create">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${c.editId ? T('editReminder') : T('newReminder')}</span>
        <span class="header-spacer" style="background:none;border:none;"></span>
      </div>
      <div class="screen-scroll">
        <div class="field-group" style="margin-top:8px;">
          <div class="field-label">${T('whatToRemember')}</div>
          <div class="input-wrap" style="margin-top:12px;">
            <input class="text-input mt-24-input" id="taskInput" style="margin-top:0;" placeholder="${T('placeholderTask')}" value="${esc(c.task)}" data-action-input="task" enterkeyhint="done" autocapitalize="sentences" autocomplete="off">
            <button class="mic-btn" data-action="start-dictation" aria-label="${esc(T('speakReminder'))}">${I.mic(16)}<span>${esc(T('speakShort'))}</span></button>
          </div>
          <div id="nlpChipWrap">${nlpSuggestion ? `<div class="nlp-suggestion-chip" data-action="apply-nlp">${I.sparkle(13)}<span>${T('detected') || 'Detected'}: <strong>${esc(nlpSuggestion.summary)}</strong> · ${T('tapToApply') || 'Tap to apply'}</span></div>` : ''}</div>
          ${vnHTML}
        </div>
        ${isCycle ? '' : `<div class="field-group">
          <div class="field-label">${T('startsWhen')}</div>
          <div class="chip-row tight" style="margin-top:12px;">
            ${whenChip('Today', 'Today')}${whenChip('Tomorrow', 'Tomorrow')}${whenChip('Pick', 'Pick a date')}
          </div>
          ${c.whenDay === 'Pick' && c.pickedWhen ? `<div class="chip-row compact" style="margin-top:10px;"><span class="chip selected" data-action="pick-date-again">${c.pickedWhen}</span></div>` : ''}
          <div class="field-label" style="margin-top:14px;color:var(--ink-40);font-size:13.5px;">${T('reminderFiresAt')} ${esc(previewTime)}</div>
        </div>`}
        <div class="field-group">
          ${isCycle ? '' : `<div class="field-label">${T('remindMe')}</div>
          <div class="chip-row tight" style="margin-top:12px;">
            ${alertChip('At the time')}${alertChip('In 1 hour')}${alertChip('In 30 minutes')}${alertChip('Pick a time')}
          </div>
          ${c.alert === 'Pick a time' && c.pickedAlert != null ? `<div class="chip-row compact" style="margin-top:10px;"><span class="chip selected" data-action="pick-time-again">${fmtTime(c.pickedAlert)}</span></div>` : ''}`}
          <div class="field-label" style="margin-top:${isCycle ? '0' : '14px'};">${esc(T('headsUpTitle'))}</div>
          <div class="chip-row tight" style="margin-top:12px;">
            ${[0, 10, 15, 20, 30].map(n => `<button class="chip${Number(c.headsUpMinutes) === n ? ' selected' : ''}" data-action="pick-headsup" data-mins="${n}">${esc(n ? T('headsUpMinutes', n) : T('headsUpOff'))}</button>`).join('')}
          </div>
        </div>
        <div class="field-group">
          <div class="field-label">${T('repeat')}</div>
          <div class="chip-row tight" style="margin-top:12px;">
            ${repChip('Never')}${repChip('Daily')}${repChip('Weekly')}${repChip('Monthly')}${repChip('Yearly')}${repChip('Custom')}${repChip('Cycle')}
          </div>
          ${isCustomRepeat && typeof c.repeat === 'object' ? `<div class="field-label" style="margin-top:12px;color:var(--ink-40);font-size:13.5px;">${T('custom')}: ${c.repeat.days.map(d => fullDayName(d)).join(', ')}</div>` : ''}
          ${cycleSummary}
        </div>
        <div class="field-group">
          <div class="settings-row">
            <span class="label">${esc(T('deleteAfterRing'))}</span>
            <button class="toggle ${c.deleteAfterRing ? 'on' : ''}" data-action="toggle-delete-after" aria-label="${esc(T('deleteAfterRing'))}"><span class="knob"></span></button>
          </div>
          <div class="field-label" style="margin-top:8px;color:var(--ink-40);font-size:13.5px;">${esc(T('deleteAfterRingSub'))}</div>
        </div>
      </div>
      <div class="action-dock"><button class="btn primary" data-action="save-reminder">${T('saveReminder')}</button></div>
    </div>` };
}

function previewWhenTime() {
  if (isCycleRepeat(creating.repeat)) {
    const nxt = nextCycleWhen(creating.repeat, Date.now() - 1000);
    return nxt ? fmtWhen(nxt) : '';
  }
  return fmtWhen(computeWhen());
}

function computeWhen() {
  const c = creating;
  if (c.alert === 'Pick a time' && c.pickedAlert != null) {
    const pickedT = new Date(c.pickedAlert);
    if (c.whenDay === 'Pick' && c.pickedWhenISO) {
      const target = new Date(c.pickedWhenISO);
      target.setHours(pickedT.getHours(), pickedT.getMinutes(), 0, 0);
      return target.getTime();
    }
    const day = c.pickedWhenISO ? new Date(c.pickedWhenISO) : (c.whenDay === 'Tomorrow' ? new Date(Date.now() + DAY_MS) : new Date());
    day.setHours(pickedT.getHours(), pickedT.getMinutes(), 0, 0);
    if (day.getTime() < Date.now() && c.whenDay === 'Today') day.setTime(day.getTime() + DAY_MS);
    return day.getTime();
  }
  if (c.whenDay === 'Pick' && c.pickedWhenISO) return new Date(c.pickedWhenISO).getTime() + (RANGES[c.alert] || 0);
  if (c.whenDay === 'Tomorrow') return Date.now() + DAY_MS + (RANGES[c.alert] || 0);
  return Date.now() + (RANGES[c.alert] || 0);
}

function saveReminder() {
  if (nlpSuggestion) {
    applyNlpSchedule(nlpSuggestion);
  }
  const rawInput = ($('#taskInput') ? $('#taskInput').value : creating.task).trim();
  let task = rawInput;
  if (!nlpSuggestion && rawInput) {
    const parsed = parseNaturalSchedule(rawInput, state.settings?.lang || 'en');
    if (parsed) {
      applyNlpSchedule(parsed);
      task = parsed.cleanTask;
    }
  }
  task = cleanTaskPrompt(task) || 'Untitled reminder';
  const repeat = isCycleRepeat(creating.repeat)
    ? creating.repeat
    : ((creating.repeat === 'Custom' || creating.repeat === 'Customize') ? { days: creating.customDays } : creating.repeat);
  const when = isCycleRepeat(repeat) ? nextCycleWhen(repeat, Date.now() - 1000) : computeWhen();
  if (!when) {
    toast(T('cycleNeedDay'));
    return;
  }
  const remindLabel = isCycleRepeat(repeat) ? 'At the time' : (creating.alert === 'Pick a time' ? 'At the time' : creating.alert);
  const voiceClip = creating.voiceClip || null;
  if (creating.editId) {
    const r = find(creating.editId);
    Object.assign(r, { task, when, remindLabel, repeat, voiceClip, headsUpMinutes: creating.headsUpMinutes, deleteAfterRing: !!creating.deleteAfterRing, status: 'upcoming' });
    scheduleNativeReminder(r);
    toast('Reminder updated.');
    acknowledgeAction('updated', fmtTime(when));
  } else {
    const newR = { id: uid(), task, when, remindLabel, repeat, voiceClip, headsUpMinutes: creating.headsUpMinutes, deleteAfterRing: !!creating.deleteAfterRing, status: 'upcoming', created: Date.now() };
    state.reminders.push(newR);
    scheduleNativeReminder(newR);
    log({ task }, 'created');
    toast('Got it. Reminder set.');
    acknowledgeAction('saved', fmtTime(when));
  }
  nlpSuggestion = null;
  save();
  scheduleNextInAppAlarm();
  resetTo('home');
}

/* ============================================================
   SCREEN: DETAILS
   ============================================================ */
function screenDetails(id) {
  const r = find(id);
  if (!r) return screenHome();
  const isMissed = r.status === 'missed';
  const repLabels = { 'Never': T('never'), 'Daily': T('daily'), 'Weekly': T('weekly'), 'Monthly': T('monthly'), 'Yearly': T('yearly'), 'Custom': T('custom') };
  const alertLabels = { 'In 1 hour': T('in1Hour'), 'In 30 minutes': T('in30Min'), 'Pick a time': T('pickTime'), 'At the time': T('atTheTime') };
  const rep = isCycleRepeat(r.repeat) ? listingScheduleLabel(r) : (typeof r.repeat === 'object' ? `${T('custom')}: ` + r.repeat.days.map(d => fullDayName(d)).join(', ') : (repLabels[r.repeat] || r.repeat || T('never')));
  const alertLabel = alertLabels[r.remindLabel] || r.remindLabel;
  const statusLabel = r.status === 'snoozed' ? T('snoozedSingle') : r.status === 'upcoming' ? T('upcomingSingle') : r.status === 'missed' ? T('missedSingle') : T('completedSingle');
  return { label: 'details', html: `
    <div class="screen" data-screen="details">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('reminder')}</span>
        <button class="round-btn" data-action="edit-reminder" data-id="${r.id}" aria-label="Edit">${I.edit(18)}</button>
      </div>
      <div class="screen-scroll" style="padding-bottom:40px;">
        <div class="detail-head" style="padding-top:8px;">
          <div class="status-eyebrow">${statusLabel}</div>
          <h1>${esc(r.task)}</h1>
          <div class="when">${I.calendar(16)}<span>${fmtDay(r.when, Date.now())} · ${fmtTime(r.when)}</span></div>
        </div>
        <div class="detail-rows">
          <div class="detail-row"><span class="label">${T('remindMe')}</span><span class="status-pill">${esc(alertLabel)}</span></div>
          <div class="detail-row"><span class="label">${T('repeat')}</span><span class="status-pill">${esc(rep)}</span></div>
          <div class="detail-row"><span class="label">${T('status')}</span><span class="status-pill">${statusLabel}</span></div>
        </div>
        ${r.voiceClip ? `
          <div class="voice-note-card" style="margin-top:14px;">
            <div class="vn-player">
              <button class="vn-play-btn" data-action="preview-voice-note" data-clip="${esc(r.voiceClip.data)}" aria-label="${T('playVoiceNote')}">${currentVoiceNoteAudio ? I.stop(14) : I.play(14)}</button>
              <div><div class="vn-label">${I.heart(13)}<span>${T('personalVoiceNote')}</span></div><div class="vn-meta">${r.voiceClip.duration}${T('recordingAttached')}</div></div>
            </div>
          </div>
        ` : ''}
        <div class="detail-actions" style="margin-top:24px;">
          <div style="display:flex;gap:10px;align-items:center;">
            <button class="btn primary" style="flex:1;height:52px;min-height:52px;font-size:15px;font-weight:700;padding:0 8px;white-space:nowrap;" data-action="hear-reminder" data-id="${r.id}">${r.voiceClip ? T('playVoiceNote') : T('hearReminder')}</button>
            <button class="btn outline" style="flex:1;height:52px;min-height:52px;font-size:15px;font-weight:600;padding:0 8px;white-space:nowrap;" data-action="confirm-delete" data-id="${r.id}" data-btn="delete">${T('deleteReminder')}</button>
          </div>
          ${isMissed ? `<button class="btn primary" style="margin-top:10px;" data-action="remind-again" data-id="${r.id}">${T('remindAgain')}</button>` : ''}
          ${isMissed ? `<div style="display:flex;gap:10px;margin-top:10px;">
            <button class="btn outline" data-action="not-today" data-id="${r.id}">${T('notToday')}</button>
            <button class="btn primary" data-action="complete" data-id="${r.id}">${T('done')}</button></div>` : ''}
        </div>
      </div>
    </div>` };
}

/* ============================================================
   SCREEN: YOUR WEEK
   ============================================================ */
function screenWeek() {
  const start = weekStart();
  const inWeek = e => e.at >= start && e.at <= Date.now();
  const created = state.log.filter(e => e.type === 'created' && inWeek(e)).length;
  const completed = state.log.filter(e => e.type === 'completed' && inWeek(e)).length;
  const snoozed = state.log.filter(e => e.type === 'snoozed' && inWeek(e)).length;
  const missed = state.log.filter(e => e.type === 'missed' && inWeek(e)).length;
  const end = new Date(start + 6 * DAY_MS);
  const morning = state.log.filter(e => e.type === 'completed' && inWeek(e) && e.hour < 12).length;
  const evening = state.log.filter(e => e.type === 'completed' && inWeek(e) && e.hour >= 18).length;
  const insight = completed === 0 ? T('insightEmpty') :
    morning > evening ? T('insightMorning') :
    evening > morning ? T('insightEvening') :
    T('insightEven');

  const langBcp = LANG_BCP[state.settings.lang || 'en'] || undefined;
  const todayIdx = (new Date().getDay() + 6) % 7;
  const completedDays = new Set(
    state.log.filter(e => e.type === 'completed' && inWeek(e)).map(e => (new Date(e.at).getDay() + 6) % 7)
  );
  const weekDays = [0, 1, 2, 3, 4, 5, 6].map(offset => {
    const d = new Date(start + offset * DAY_MS);
    return d.toLocaleDateString(langBcp, { weekday: 'narrow' }).toUpperCase();
  });
  const momentumDots = weekDays.map((label, idx) => {
    const isDone = completedDays.has(idx);
    const isToday = idx === todayIdx;
    return `
      <div class="momentum-col">
        <div class="momentum-dot ${isDone ? 'active' : ''} ${isToday ? 'today' : ''}">
          ${isDone ? I.check(13) : label}
        </div>
        <span class="momentum-day-label">${label}</span>
      </div>`;
  }).join('');

  const summaryMsg = completed
    ? T('completedWeekSummary', completed, created)
    : T('weekSoFarPlanned', created);

  return { label: 'week', html: `
    <div class="screen" data-screen="week">
      <div class="app-header">
        <span class="screen-title">${T('reflect')}</span>
      </div>
      <div class="screen-scroll" style="padding-bottom:40px;padding-top:8px;">
        <div class="greeting" style="font-size:24px;">${created} ${T('remindersCount')}</div>
        <div class="date-line">${new Date(start).toLocaleDateString(langBcp, { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString(langBcp, { month: 'short', day: 'numeric' })}</div>
        <div class="stat-row mt-24">
          <div class="stat-box"><div class="num">${completed}</div><div class="label">${T('completedStat')}</div></div>
          <div class="stat-box"><div class="num">${snoozed}</div><div class="label">${T('snoozedStat')}</div></div>
          <div class="stat-box"><div class="num">${missed}</div><div class="label">${T('missedStat')}</div></div>
        </div>
        <div class="momentum-row">
          ${momentumDots}
        </div>
        <div class="assistant-msg mt-32">
          ${summaryMsg}<br><br>
          ${insight}
        </div>
        <button class="btn primary mt-24" data-action="hear-week-reflection" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;">
          ${isPlayingWeekReflection ? I.pause(16) : I.play(16)}<span>${isPlayingWeekReflection ? T('pauseReflection') : T('hearReflection')}</span>
        </button>
      </div>
    </div>` };
}

/* ============================================================
   SCREEN: SETTINGS
   ============================================================ */
function screenSettings() {
  const s = state.settings;
  let banner = '';
  if (!s.notifications && s.seenBanner) {
    banner = `<div class="banner" data-action="go-permissions" role="button" style="cursor:pointer;"><span style="flex-shrink:0;">${I.bell(18)}</span><span>${T('notifOffBanner')}</span></div>`;
  }
  return { label: 'settings', html: `
    <div class="screen" data-screen="settings">
      <div class="app-header">
        <span class="screen-title">${T('settings')}</span>
      </div>
      <div class="screen-scroll" style="padding-bottom:40px;padding-top:8px;">
        ${banner}
        <div class="settings-row" data-action="go-profile" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.user(18)}</span><span>${esc(T('profileTitle'))}</span></span><span class="row-end"><span class="value">${esc(s.name || T('onboardNamePlaceholder'))}</span>${I.arrow(15)}</span></div>
        <div class="settings-row" data-action="go-voice" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.volume(18)}</span><span>${T('voice')}</span></span><span class="row-end"><span class="value">${esc(speech.voiceLabel())}</span>${I.arrow(15)}</span></div>
        <div class="settings-row" data-action="go-theme" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.palette(18)}</span><span>${T('appearance') || 'Appearance'}</span></span><span class="row-end"><span class="value">${themeLabel(s.theme || 'system')}</span>${I.arrow(15)}</span></div>
        <div class="settings-row" data-action="go-language" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.globe(18)}</span><span>${T('language')}</span></span><span class="row-end"><span class="value">${LANGUAGES[s.lang || 'en'] || 'English'}</span>${I.arrow(15)}</span></div>
        <div class="settings-row" data-action="go-permissions" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.shield(18)}</span><span>${T('permissions')}</span></span><span class="row-end"><span class="value">${T('manage')}</span>${I.arrow(15)}</span></div>
        <div class="settings-row" data-action="go-about" role="button"><span class="label" style="display:inline-flex;align-items:center;gap:10px;"><span style="color:var(--accent);display:inline-flex;">${I.info(18)}</span><span>${T('aboutRecall')}</span></span><span class="row-end"><span class="value">${I.arrow(15)}</span></span></div>
      </div>
    </div>` };
}

/* ============================================================
   THEME GRID (also rendered on the Theme page)
   ============================================================ */
function themeBodyHTML() {
  const cur = state.settings.theme || 'system';
  const font = state.settings.fontStyle === 'system' ? 'system' : 'default';
  const step = fontStep();
  const sizeLabels = [T('textSmallest'), T('textSizeDefault'), T('textLarger'), T('textLargest')];
  const choice = (action, val, label, selected) => `<button class="appearance-choice ${selected ? 'selected' : ''}" data-action="${action}" data-val="${val}">${esc(label)}</button>`;
  return `
    <div class="appearance-block">
      <div class="field-label">${esc(T('theme'))}</div>
      <div class="appearance-choices">
        ${choice('pick-theme', 'system', themeLabel('system'), cur === 'system')}
        ${choice('pick-theme', 'light', themeLabel('light'), cur === 'light')}
        ${choice('pick-theme', 'dark', themeLabel('dark'), cur === 'dark')}
      </div>
    </div>
    <div class="appearance-block">
      <div class="field-label">${esc(T('fontStyle') || 'Font style')}</div>
      <div class="appearance-choices">
        ${choice('pick-font', 'default', T('fontDefault') || 'Default', font === 'default')}
        ${choice('pick-font', 'system', T('fontSystem') || 'System', font === 'system')}
      </div>
    </div>
    <div class="appearance-block">
      <div class="field-label">${esc(T('textSize') || 'Text size')}</div>
      <div class="text-size-row">
        <button class="text-size-btn${lastTextSizeAction === 'font-smaller' ? ' selected' : ''}" data-action="font-smaller" aria-label="${esc(T('textSmaller') || 'Smaller')}" ${step === 0 ? 'disabled' : ''}>−</button>
        <span class="text-size-value">${esc(sizeLabels[step] || '')}</span>
        <button class="text-size-btn${lastTextSizeAction === 'font-larger' ? ' selected' : ''}" data-action="font-larger" aria-label="${esc(T('textLarger') || 'Larger')}" ${step === FONT_SCALES.length - 1 ? 'disabled' : ''}>+</button>
      </div>
    </div>`;
}

/* ============================================================
   SCREEN: THEME (dedicated page)
   ============================================================ */
function screenTheme() {
  return { label: 'theme', html: `
    <div class="screen" data-screen="theme">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('appearance') || 'Appearance'}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:8px;padding-bottom:40px;">${themeBodyHTML()}</div>
    </div>` };
}

/* ============================================================
   SCREEN: VOICE (dedicated page)
   ============================================================ */
function screenVoice() {
  return { label: 'voice', html: `
    <div class="screen" data-screen="voice">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('voice')}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:8px;padding-bottom:40px;">${voiceBodyHTML()}</div>
    </div>` };
}

/* ============================================================
   SCREEN: LANGUAGE AND DEFAULT REMINDER TIMING
   ============================================================ */
function choiceListHTML(rows) {
  return `<div class="choice-list">${rows}</div>`;
}
function choiceRowHTML(action, attrs, label, selected) {
  return `<button class="choice-row${selected ? ' selected' : ''}" data-action="${action}" ${attrs} aria-pressed="${selected ? 'true' : 'false'}"><span class="label">${esc(label)}</span><span class="choice-mark">${selected ? I.check(16) : ''}</span></button>`;
}

function screenLanguage() {
  const cur = state.settings.lang || 'en';
  const opts = Object.entries(LANGUAGES).map(([k, label]) =>
    choiceRowHTML('pick-lang', `data-lang="${k}"`, label, cur === k)).join('');
  return { label: 'language', html: `
    <div class="screen" data-screen="language">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('language')}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:8px;padding-bottom:40px;">
        ${choiceListHTML(opts)}
      </div>
    </div>` };
}

/* ============================================================
   SCREEN: ABOUT (dedicated page)
   ============================================================ */
function screenAbout() {
  const socIcons = {
    x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    insta: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    discord: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`,
    tiktok: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v3.1c-1.5 0-2.9-.5-4.1-1.3v6.7c0 3.4-2.7 6.1-6.1 6.1S2.7 19.6 2.7 16.2 5.4 10.1 8.8 10.1c.4 0 .8 0 1.2.1v3.2c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.3-3 3s1.3 3 3 3 3-1.3 3-3V3h2.7z"/></svg>`
  };

  return { label: 'about', html: `
    <div class="screen" data-screen="about">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('aboutRecall')}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:6px;padding-bottom:40px;">
        <div class="about-hero">
          <div class="about-app-icon">
            ${brandSeal(64)}
          </div>
          <div class="about-app-title">Myngian</div>
          <div class="about-app-tagline">${T('aboutTagline')}</div>
          <div class="about-badge">
            <span class="about-badge-dot"></span>
            <span>Version 1.0</span>
          </div>
        </div>

        <div class="about-section">
          <div class="about-section-heading">${T('aboutRecall')}</div>
          <p class="about-body-text">
            ${T('aboutRecallDesc')}
          </p>
        </div>

        <div class="about-section">
          <div class="about-section-heading">${T('whatRecallDoes')}</div>
          <div class="about-pillar-list">
            <div class="about-pillar-item">
              <div class="about-pillar-ic">${I.volume(18)}</div>
              <div>
                <div class="about-pillar-title">${T('featVoiceTitle')}</div>
                <div class="about-pillar-desc">${T('featVoiceDesc')}</div>
              </div>
            </div>
            <div class="about-pillar-item">
              <div class="about-pillar-ic">${I.focus(18)}</div>
              <div>
                <div class="about-pillar-title">${T('featSoundTitle')}</div>
                <div class="about-pillar-desc">${T('featSoundDesc')}</div>
              </div>
            </div>
            <div class="about-pillar-item">
              <div class="about-pillar-ic">${I.sparkle(18)}</div>
              <div>
                <div class="about-pillar-title">${T('featReflectTitle')}</div>
                <div class="about-pillar-desc">${T('featReflectDesc')}</div>
              </div>
            </div>
          </div>
        </div>

        <div class="about-section">
          <div class="about-section-heading">${T('connectSocial')}</div>
          <div class="about-social-grid">
            <a class="about-social-card" href="https://x.com/myngian" target="_blank" rel="noopener" aria-label="Myngian on X">
              ${socIcons.x}
              <span class="about-social-label">X</span>
            </a>
            <a class="about-social-card" href="https://www.instagram.com/myngian" target="_blank" rel="noopener" aria-label="Myngian on Instagram">
              ${socIcons.insta}
              <span class="about-social-label">Instagram</span>
            </a>
            <a class="about-social-card" href="https://www.tiktok.com/@myngianapp" target="_blank" rel="noopener" aria-label="Myngian on TikTok">
              ${socIcons.tiktok}
              <span class="about-social-label">TikTok</span>
            </a>
            <a class="about-social-card" href="https://myngian.com" target="_blank" rel="noopener" aria-label="Myngian website">
              ${I.globe(20)}
              <span class="about-social-label">Website</span>
            </a>
            <a class="about-social-card" href="https://discord.com" target="_blank" rel="noopener" aria-label="Myngian Discord Community">
              ${socIcons.discord}
              <span class="about-social-label">Discord</span>
            </a>
          </div>
        </div>

        <div class="about-footer">
          <div>${T('craftedForCalm')}</div>
          <div style="margin-top:4px;font-size:11px;">© 2026 Myngian. All rights reserved.</div>
        </div>
      </div>
    </div>` };
}

/* ============================================================
   SCREEN: PERMISSIONS (dedicated page with direct setting toggles)
   ============================================================ */
function openPhoneSetting(type) {
  togglePermission(type);
}

function refreshNativePermissions() {
  if (!state.settings.perms) state.settings.perms = {};
  let changed = false;
  const finishCheck = () => {
    if (changed) {
      save();
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'permissions') render();
    }
  };

  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  if (alarmPlugin && typeof alarmPlugin.checkSpecialPermissions === 'function') {
    alarmPlugin.checkSpecialPermissions().then(res => {
      if (res) {
        if (state.settings.perms.overlay !== !!res.overlay) { state.settings.perms.overlay = !!res.overlay; changed = true; }
        if (state.settings.perms.battery !== !!res.battery) { state.settings.perms.battery = !!res.battery; changed = true; }
        if (typeof res.exactAlarm === 'boolean' && state.settings.perms.exactAlarm !== !!res.exactAlarm) {
          state.settings.perms.exactAlarm = !!res.exactAlarm;
          changed = true;
        }
        if (typeof res.fullScreenIntent === 'boolean' && state.settings.perms.fullScreenIntent !== !!res.fullScreenIntent) {
          state.settings.perms.fullScreenIntent = !!res.fullScreenIntent;
          changed = true;
        }
        if (typeof res.voiceWake === 'boolean' && state.settings.perms.voiceWake !== !!res.voiceWake) {
          state.settings.perms.voiceWake = !!res.voiceWake;
          changed = true;
        }
        finishCheck();
      }
    }).catch(() => {});
  }

  const LN = window.Capacitor?.Plugins?.LocalNotifications;
  if (LN && typeof LN.checkPermissions === 'function') {
    LN.checkPermissions().then(res => {
      const granted = res?.display === 'granted';
      if (state.settings.perms.notifications !== granted) {
        state.settings.perms.notifications = granted;
        state.settings.notifications = granted;
        changed = true;
        finishCheck();
      }
    }).catch(() => {});
  }

  const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
  if (SRPlugin && typeof SRPlugin.checkPermissions === 'function') {
    SRPlugin.checkPermissions().then(res => {
      const granted = res?.speechRecognition === 'granted';
      if (state.settings.perms.microphone !== granted) {
        state.settings.perms.microphone = granted;
        changed = true;
        finishCheck();
      }
    }).catch(() => {});
  }
}

function togglePermission(type) {
  if (!state.settings.perms) state.settings.perms = {};
  const current = !!state.settings.perms[type];
  const next = !current;
  state.settings.perms[type] = next;

  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;

  if (type === 'notifications') {
    state.settings.notifications = next;
    if (next) {
      const LN = window.Capacitor?.Plugins?.LocalNotifications;
      if (LN && typeof LN.requestPermissions === 'function') {
        LN.requestPermissions().then(res => {
          state.settings.notifications = (res?.display === 'granted');
          state.settings.perms.notifications = state.settings.notifications;
          save();
          render();
          toast(state.settings.notifications ? 'Notification alerts enabled.' : 'Please allow notifications in phone settings.');
        }).catch(() => {});
      } else if ('Notification' in window) {
        try {
          Notification.requestPermission().then(p => {
            state.settings.notifications = (p === 'granted');
            state.settings.perms.notifications = state.settings.notifications;
            save();
            render();
            toast(state.settings.notifications ? 'Notification alerts enabled.' : 'Notifications blocked.');
          });
        } catch (e) {}
      }
    } else {
      toast('Notification alerts disabled.');
    }
  } else if (type === 'microphone') {
    if (next) {
      const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
      if (SRPlugin && (typeof SRPlugin.requestPermissions === 'function' || typeof SRPlugin.requestPermission === 'function')) {
        const reqFn = typeof SRPlugin.requestPermissions === 'function' ? SRPlugin.requestPermissions.bind(SRPlugin) : SRPlugin.requestPermission.bind(SRPlugin);
        reqFn().then(res => {
          const granted = !!(res?.speechRecognition === 'granted' || res?.permission);
          state.settings.perms.microphone = granted;
          save();
          render();
          toast(granted ? 'Microphone & voice commands enabled.' : 'Microphone permission not granted.');
        }).catch(() => {
          if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ audio: true }).then(() => {
              state.settings.perms.microphone = true;
              save();
              render();
              toast('Microphone & voice commands enabled.');
            }).catch(() => {
              state.settings.perms.microphone = false;
              save(); render();
              toast('Microphone permission blocked.');
            });
          }
        });
      } else if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(() => {
          state.settings.perms.microphone = true;
          save();
          render();
          toast('Microphone & voice commands enabled.');
        }).catch(() => {
          state.settings.perms.microphone = false;
          save(); render();
          toast('Microphone permission blocked.');
        });
      }
    } else {
      toast('Microphone disabled.');
    }
  } else if (type === 'overlay') {
    if (alarmPlugin && typeof alarmPlugin.openOverlaySettings === 'function') {
      alarmPlugin.openOverlaySettings().catch(() => {});
      toast('Opening Display over other apps settings...');
    } else {
      toast(next ? 'Display over other apps enabled.' : 'Display over other apps disabled.');
    }
  } else if (type === 'battery') {
    if (alarmPlugin && typeof alarmPlugin.openBatterySettings === 'function') {
      alarmPlugin.openBatterySettings().catch(() => {});
      toast('Opening Unrestricted battery settings...');
    } else {
      toast(next ? 'Unrestricted background battery enabled.' : 'Battery optimization default.');
    }
  } else if (type === 'exactAlarm') {
    if (alarmPlugin && typeof alarmPlugin.openExactAlarmSettings === 'function') {
      alarmPlugin.openExactAlarmSettings().catch(() => {});
      toast('Opening exact alarm settings...');
    } else {
      toast(next ? 'Exact alarms enabled.' : 'Exact alarms disabled.');
    }
  } else if (type === 'fullScreenIntent') {
    if (alarmPlugin && typeof alarmPlugin.openFullScreenIntentSettings === 'function') {
      alarmPlugin.openFullScreenIntentSettings().catch(() => {});
      toast('Opening Full-screen notifications settings...');
    } else {
      toast(next ? 'Full-screen alarm takeover enabled.' : 'Full-screen alarm takeover disabled.');
    }
  } else if (type === 'voiceWake') {
    if (alarmPlugin && typeof alarmPlugin.setVoiceWakeEnabled === 'function') {
      const applyWake = (enable) => {
        alarmPlugin.setVoiceWakeEnabled({ enabled: enable }).then(res => {
          state.settings.perms.voiceWake = !!(res?.enabled ?? enable);
          save();
          render();
          toast(state.settings.perms.voiceWake
            ? `${WAKE_HEY} voice wake is listening in the background.`
            : `${WAKE_HEY} voice wake turned off.`);
          if (state.settings.perms.voiceWake && alarmPlugin && typeof alarmPlugin.checkSpecialPermissions === 'function') {
            alarmPlugin.checkSpecialPermissions().then(perm => {
              if (perm && perm.overlay === false && typeof alarmPlugin.openOverlaySettings === 'function') {
                alarmPlugin.openOverlaySettings().catch(() => {});
                toast('Allow Display over other apps so Myngian can open when you call it.');
              }
            }).catch(() => {});
          }
        }).catch(() => {
          state.settings.perms.voiceWake = false;
          save();
          render();
          toast(`Allow microphone permission first to enable ${WAKE_HEY}.`);
        });
      };
      if (next) {
        const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
        if (SRPlugin && typeof SRPlugin.requestPermissions === 'function') {
          SRPlugin.requestPermissions().then(req => {
            if (req?.speechRecognition === 'granted') {
              state.settings.perms.microphone = true;
              applyWake(true);
            } else {
              state.settings.perms.voiceWake = false;
              save(); render();
              toast(`Microphone permission is needed for ${WAKE_HEY}.`);
            }
          }).catch(() => applyWake(true));
        } else {
          applyWake(true);
        }
      } else {
        applyWake(false);
      }
    } else {
      toast(next ? `${WAKE_HEY} voice wake is available in the Android app.` : `${WAKE_HEY} voice wake turned off.`);
    }
  }

  save();
  render();
}

function screenPermissions() {
  const p = state.settings.perms || {};
  const isNotifGranted = (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted');
  const notifActive = isNotifGranted || !!p.notifications;
  const micActive = !!p.microphone;
  const overlayActive = !!p.overlay;
  const batteryActive = !!p.battery;
  const exactActive = p.exactAlarm !== undefined ? !!p.exactAlarm : true;
  const fsiActive = p.fullScreenIntent !== undefined ? !!p.fullScreenIntent : true;
  const wakeActive = !!p.voiceWake;

  const permRow = (key, iconSvg, title, subtitle, active) => `
    <div class="settings-row" style="padding:15px 14px;border-radius:14px;background:var(--surface);margin-bottom:12px;border:1px solid var(--line-soft);display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;" data-action="toggle-perm" data-perm="${key}" role="button">
      <div style="display:flex;align-items:flex-start;gap:12px;flex:1;">
        <span style="color:var(--accent);display:inline-flex;align-items:center;margin-top:2px;flex-shrink:0;">${iconSvg}</span>
        <div style="flex:1;">
          <div style="font-weight:600;font-size:15px;color:var(--ink);">${title}</div>
          <div style="font-size:12.5px;color:var(--ink-50);margin-top:3px;line-height:1.4;">${subtitle}</div>
        </div>
      </div>
      <button class="toggle ${active ? 'on' : ''}" data-action="toggle-perm" data-perm="${key}" aria-label="${title}" style="flex-shrink:0;">
        <span class="knob"></span>
      </button>
    </div>
  `;

  return { label: 'permissions', html: `
    <div class="screen" data-screen="permissions">
      <div class="app-header">
        <button class="round-btn" data-action="back" aria-label="Back">${I.back(18)}</button>
        <span class="screen-title">${T('permissions')}</span>
        <span class="header-spacer"></span>
      </div>
      <div class="screen-scroll" style="padding-top:12px;padding-bottom:40px;">
        <div style="font-size:13.5px;color:var(--ink-60);margin-bottom:20px;line-height:1.5;padding:0 2px;">
          ${T('permDesc')}
        </div>

        <div style="display:flex;flex-direction:column;">
          ${permRow('notifications', I.bell(20), T('permNotifications'), T('permNotificationsSub'), notifActive)}
          ${permRow('microphone', I.mic(20), T('permMic'), T('permMicSub'), micActive)}
          ${permRow('overlay', I.overlay(20), T('permOverlay'), T('permOverlaySub'), overlayActive)}
          ${permRow('fullScreenIntent', I.maximize(20), 'Full-screen alarm takeover', 'Allows Myngian to wake your screen and appear immediately over the lock screen when a reminder is due.', fsiActive)}
          ${permRow('exactAlarm', I.bell(20), 'Exact reminder times', 'Lets Myngian ring at the minute you chose, even when the phone is resting.', exactActive)}
          ${permRow('battery', I.battery(20), T('permBattery'), T('permBatterySub'), batteryActive)}
          ${permRow('voiceWake', I.radio(20), `Hands-free "${WAKE_HEY}"`, `Listen in the background so you can say "${WAKE_HEY}" or "${WAKE_OPEN}" anytime to open quick voice capture.`, wakeActive)}
        </div>

        <div style="margin-top:16px;">
          <button class="btn primary" data-action="perm-test-alert" style="width:100%;height:50px;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px;">
            ${I.play(16)}<span>${T('testSoundVoice')}</span>
          </button>
        </div>
      </div>
    </div>` };
}

function voiceBodyHTML() {
  const s = state.settings;
  /* female voices first, then male, screen order requested by the user */
  /* fixed carousel order: Cocoa, Oak, Skye, Cedar, Willow (requested) */
  const VOICE_ORDER = ['warm', 'buttery', 'airy', 'bold', 'mellow'];
  const sel = s.personality || 'warm';
  const cards = VOICE_ORDER.map(k => {
    const p = PERSONALITIES[k];
    return `<button class="vp-card ${sel === k ? 'selected' : ''}" data-action="pick-personality" data-val="${k}" aria-label="Voice ${p.name}">
      <span class="vp-name">${p.name}</span>
      <span class="vp-voice">${T('voiceDesc_' + k) || p.desc}</span>
    </button>`;
  }).join('');
  const dots = VOICE_ORDER.map(k => `<span class="vp-dot ${sel === k ? 'on' : ''}"></span>`).join('');
  const paceLabels = { slow: T('slow'), normal: T('normal'), fast: T('fast') };
  const currentPace = paceLabels[s.pace || 'normal'] || PACES[s.pace || 'normal'];

  return `
    <div class="settings-row" style="border-bottom:none;"><span class="label">${T('voiceReminders')}</span><button class="toggle ${s.voice ? 'on' : ''}" data-action="toggle-setting" data-key="voice" aria-label="${T('voiceReminders')}"><span class="knob"></span></button></div>
    <div class="vp-carousel">${cards}</div>
    <div class="vp-dots">${dots}</div>
    <div style="display:flex;justify-content:center;margin:12px 0 14px;">
      <button class="chip" data-action="audition-due" style="font-size:12.5px;padding:8px 16px;border-radius:20px;display:flex;align-items:center;gap:6px;background:var(--surface);border:1px solid var(--line-soft);color:var(--ink);">
        ${I.bell(14)} <span>${T('auditionDelivery')}</span>
      </button>
    </div>
    <div class="voice-rows">
      <div class="settings-row" data-action="open-pace" role="button"><span class="label">${T('pace')}</span><span class="row-end"><span class="value">${currentPace}</span>${I.arrow(15)}</span></div>
    </div>`;
}
/* ---------- Pace stays a sheet; language has its own page ---------- */
function paceSheet() {
  const cur = state.settings.pace || 'normal';
  const paceLabels = { slow: T('slow'), normal: T('normal'), fast: T('fast') };
  /* chip-style options, same look as the Language chips */
  const chips = Object.entries(PACES).map(([k, label]) =>
    `<button class="chip ${cur === k ? 'selected' : ''}" data-action="pick-pace" data-pace="${k}">${paceLabels[k] || label}</button>`).join('');
  sheet(`<div class="sheet-handle"></div><div class="sheet-title">${T('pace')}</div><div class="chip-row" style="margin-top:18px;">${chips}</div>`);
}/* keep the selected voice visible: scroll it smoothly to the middle of the carousel
   without disturbing vertical page scrolling or getting intercepted by intermediate snap points */
function centerSelectedVoice(smooth = true) {
  const c = document.querySelector('.screen-scroll .vp-carousel');
  if (!c) return;
  const sel = c.querySelector('.vp-card.selected');
  if (!sel) return;

  const targetLeft = sel.offsetLeft - (c.clientWidth - sel.offsetWidth) / 2;
  const maxScroll = Math.max(0, c.scrollWidth - c.clientWidth);
  const clamped = Math.max(0, Math.min(maxScroll, targetLeft));

  if (!smooth) {
    c.scrollLeft = clamped;
  } else {
    // Disable scroll snap during glide to avoid intermediate card interception
    c.style.scrollSnapType = 'none';
    c.scrollTo({ left: clamped, behavior: 'smooth' });
    setTimeout(() => {
      c.style.scrollSnapType = '';
    }, 380);
  }
}

let voiceScrollTimer = null;
function setupVoiceCarouselScroll(c) {
  if (!c || c._scrollBound) return;
  c._scrollBound = true;

  c.addEventListener('scroll', () => {
    if (c.style.scrollSnapType === 'none') return; // ignore during animated scroll
    clearTimeout(voiceScrollTimer);
    voiceScrollTimer = setTimeout(() => {
      const carouselCenter = c.scrollLeft + c.clientWidth / 2;
      const cards = Array.from(c.querySelectorAll('.vp-card'));
      let closestCard = null;
      let minDistance = Infinity;

      cards.forEach(card => {
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        const dist = Math.abs(carouselCenter - cardCenter);
        if (dist < minDistance) {
          minDistance = dist;
          closestCard = card;
        }
      });

      if (closestCard && !closestCard.classList.contains('selected')) {
        const key = closestCard.dataset.val;
        if (key && state.settings.personality !== key) {
          state.settings.personality = key;
          save();
          cards.forEach(cd => cd.classList.toggle('selected', cd === closestCard));
          const dotsWrap = c.nextElementSibling;
          if (dotsWrap && dotsWrap.classList.contains('vp-dots')) {
            const VOICE_ORDER = ['warm', 'buttery', 'airy', 'bold', 'mellow'];
            const idx = VOICE_ORDER.indexOf(key);
            dotsWrap.querySelectorAll('.vp-dot').forEach((dot, i) => {
              dot.classList.toggle('on', i === idx);
            });
          }
          speech.stop();
          warmPackedVoice(key);
          try { speech.say(speech.introLine(), true, null, { skipEarcon: true }); } catch (e) {}
        }
      }
    }, 140);
  }, { passive: true });
}
/* ---------- sheet actions (language / pace) ---------- */
document.getElementById('overlays').addEventListener('input', e => {
  if (e.target && e.target.dataset && e.target.dataset.actionInput === 'vault-thought') {
    vaultDraft = e.target.value;
  }
});
document.getElementById('overlays').addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target || !e.target.dataset) return;
  if (e.target.dataset.actionInput === 'vault-thought') {
    e.preventDefault();
    vaultDraft = e.target.value;
    const overlay = e.target.closest('.sheet-overlay');
    if (overlay) overlay.remove();
    saveThoughtToVault(vaultDraft);
  }
});
document.getElementById('overlays').addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  if (a === 'pick-pace') {
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    state.settings.pace = el.dataset.pace; save(); render();
    if (state.settings.voice) speech.say(speech.t('pace'));
    toast(`Pace set to ${PACES[el.dataset.pace]}.`);
  }
  else if (a === 'pick-soundscape') {
    focusEngine.playSoundscape(el.dataset.sound);
    openFocusSheet();
  }
  else if (a === 'pick-focus-duration') {
    const mins = parseInt(el.dataset.min, 10);
    focusEngine.initialSec = mins * 60;
    focusEngine.timerSec = mins * 60;
    openFocusSheet();
  }
  else if (a === 'focus-start') {
    focusEngine.start(Math.round(focusEngine.initialSec / 60), focusEngine.activeType);
    openFocusSheet();
    acknowledgeAction('focusStart');
  }
  else if (a === 'focus-pause') {
    focusEngine.pause();
    openFocusSheet();
    acknowledgeAction('focusPause');
  }
  else if (a === 'focus-resume') {
    focusEngine.resume();
    openFocusSheet();
    acknowledgeAction('focusResume');
  }
  else if (a === 'focus-stop') {
    focusEngine.stop();
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    toast('Focus session ended.');
    acknowledgeAction('focusStop');
  }
  else if (a === 'cycle-length') {
    if (!isCycleRepeat(creating.repeat)) creating.repeat = defaultCycleRepeat(4);
    const len = Math.max(2, Math.min(8, Number(el.dataset.len) || 4));
    const minutes = creating.repeat.days[0] && !creating.repeat.days[0].off ? creating.repeat.days[0].minutes : (new Date().getHours() * 60 + new Date().getMinutes());
    const days = creating.repeat.days.slice(0, len);
    while (days.length < len) days.push({ off: false, minutes });
    creating.repeat = { cycle: true, start: creating.repeat.start || startOfDay(Date.now()), days };
    render();
    refreshCycleSheet();
  }
  else if (a === 'cycle-start') {
    pickDateSheet(ts => {
      if (!isCycleRepeat(creating.repeat)) creating.repeat = defaultCycleRepeat(4);
      creating.repeat.start = startOfDay(ts);
      render();
      openCycleSheet(true);
    }, creating.repeat && creating.repeat.start);
  }
  else if (a === 'cycle-day') {
    const idx = Number(el.dataset.idx);
    if (!isCycleRepeat(creating.repeat) || !creating.repeat.days[idx]) return;
    const slot = creating.repeat.days[idx];
    sheet(`
      <div class="sheet-handle"></div>
      <div class="sheet-title">${esc(T('cycleDay', idx + 1))}</div>
      ${choiceRowHTML('cycle-day-off', `data-idx="${idx}"`, T('cycleOff'), !!slot.off)}
      ${choiceRowHTML('cycle-day-time', `data-idx="${idx}"`, slot.off ? T('pickTime') : fmtTime(cycleOccurrenceAt(creating.repeat, startOfDay(creating.repeat.start) + idx * DAY_MS)), !slot.off)}
    `, false);
  }
  else if (a === 'cycle-cancel') {
    creating.repeat = cycleSheetPrev || 'Never';
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    render();
  }
  else if (a === 'cycle-save') {
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    render();
  }
  else if (a === 'cycle-day-off') {
    const idx = Number(el.dataset.idx);
    if (!isCycleRepeat(creating.repeat) || !creating.repeat.days[idx]) return;
    creating.repeat.days[idx].off = true;
    render();
    openCycleSheet(true);
  }
  else if (a === 'cycle-day-time') {
    const idx = Number(el.dataset.idx);
    if (!isCycleRepeat(creating.repeat) || !creating.repeat.days[idx]) return;
    const slot = creating.repeat.days[idx];
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    const initial = new Date();
    const mins = slot.off ? (initial.getHours() * 60 + initial.getMinutes()) : Number(slot.minutes) || 0;
    initial.setHours(Math.floor(mins / 60), mins % 60, 0, 0);
    clockPickSheet({
      title: T('pickTime'),
      initial: initial.getTime(),
      onSet: ts => {
        const d = new Date(ts);
        creating.repeat.days[idx] = { off: false, minutes: d.getHours() * 60 + d.getMinutes() };
        render();
        openCycleSheet(true);
      },
      onCancel: () => openCycleSheet(true)
    });
    return;
  }
  else if (a === 'save-vault-thought') {
    const sheetInp = $('#vaultSheetInput');
    const inp = sheetInp || $('#vaultInput');
    const overlay = el.closest('.sheet-overlay');
    if (overlay) overlay.remove();
    saveThoughtToVault(inp ? inp.value : vaultDraft);
  }
});

/* ============================================================
   SCREEN: ACTIVE REMINDER (takeover)
   ============================================================ */
function screenActive(r) {
  const dueAt = reminderDueAt(r);
  const speechText = r.voiceClip ? `<span style="color:var(--accent);display:inline-flex;align-items:center;gap:6px;">${I.heart(16)} <span>${T('personalVoiceNote')}</span></span>` : esc(speech.dueLine(fmtTime(dueAt), r.task));
  return { label: 'active', html: `
    <div class="screen" data-screen="active">
      <div class="active-wrap">
        <div class="active-stage">${T('itsTime')}</div>
        <div class="active-task">${esc(r.task)}</div>
        <div class="active-time">${fmtTime(dueAt)}</div>
        <div class="pulse-wrap">
          <div class="pulse-ring r1" style="animation-delay:0s;"></div>
          <div class="pulse-ring r2"></div>
          <div class="pulse-ring r3"></div>
          <div class="pulse-core"></div>
        </div>
        <div class="active-speech">${speechText}</div>
        <div class="active-listener-badge">
          <span class="voice-dot"></span>
          <span>${T('listeningBadge')}</span>
        </div>
        <div class="active-actions" style="margin-top:20px;">
          <div style="display:flex;gap:10px;">
            <button class="btn primary" style="flex:1;height:52px;font-size:15px;font-weight:700;" data-action="complete" data-id="${r.id}">${T('done')}</button>
            <button class="btn outline" style="flex:1;height:52px;font-size:15px;font-weight:600;" data-action="snooze" data-id="${r.id}">${T('snooze')}</button>
            <button class="btn outline" style="flex:1;height:52px;font-size:15px;font-weight:600;" data-action="not-today" data-id="${r.id}">${T('notToday')}</button>
          </div>
        </div>
      </div>
    </div>` };
}
function openActive(r, opts = {}) {
  navStack = [{ name: 'home', data: {} }];
  active = r;
  state.activeId = r.id;
  render('push');
  historyRoot();

  // Stop any listener while speech or audio note plays
  stopActiveVoiceListener();

  const startListeningAfterSpeech = () => {
    // Only begin listening after speech has fully completed, plus 350ms echo cooldown
    setTimeout(() => {
      if (active && active.id === r.id) {
        startActiveVoiceListener(r);
      }
    }, 350);
  };

  activeSpeechStartedAt = Date.now();
  activeNativeSpeech = !!opts.nativeSpeaking;
  if (opts.nativeSpeaking) {
    // Native speech is underway. If it ends almost immediately, the voice did not play.
    setTimeout(() => {
      if (!active || String(active.id) !== String(r.id) || !activeNativeSpeech) return;
      activeNativeSpeech = false;
      speech.say(speech.dueLine(fmtTime(r.when), r.task), true, () => startListeningAfterSpeech(), { overrideAudio: true, skipEarcon: true });
    }, 12000);
    return;
  }

  if (r.voiceClip && r.voiceClip.data) {
    playVoiceClip(r.voiceClip.data, () => startListeningAfterSpeech());
  } else {
    // Speak immediately on the Alarm stream, overriding music/other audio
    const spoken = speech.say(speech.dueLine(fmtTime(r.when), r.task), true, () => {
      startListeningAfterSpeech();
    }, { overrideAudio: true, skipEarcon: true });
    if (!spoken) {
      toast(`It's time: ${r.task}`);
      startListeningAfterSpeech();
    }
  }
}

/* ============================================================
   BOTTOM NAVIGATION BAR
   ============================================================ */
function openCreateMenuSheet() {
  const el = sheet(`
    <div class="sheet-handle"></div>
    <div style="margin-bottom:14px;padding:0 2px;">
      <div class="sheet-title" style="margin-bottom:4px;font-size:17px;">${T('whatToRemember')}</div>
      <div style="font-size:13px;color:var(--ink-40);">${T('createMenuHint')}</div>
    </div>
    <div class="create-options-list">
      <button class="create-opt-card" data-create-action="reminder">
        <div class="co-icon">${I.bell(22, true)}</div>
        <div class="co-info">
          <div class="co-title">${T('addReminder')}</div>
          <div class="co-desc">${T('addReminderDesc')}</div>
        </div>
        <div class="co-arrow">${I.arrow(14)}</div>
      </button>
      <button class="create-opt-card" data-create-action="thought">
        <div class="co-icon">${I.bookmark(22, true)}</div>
        <div class="co-info">
          <div class="co-title">${T('saveThoughtOption')}</div>
          <div class="co-desc">${T('saveThoughtDesc')}</div>
        </div>
        <div class="co-arrow">${I.arrow(14)}</div>
      </button>
      <button class="create-opt-card" data-create-action="focus">
        <div class="co-icon">${I.focus(22, true)}</div>
        <div class="co-info">
          <div class="co-title">${T('startFocus')}</div>
          <div class="co-desc">${T('startFocusDesc')}</div>
        </div>
        <div class="co-arrow">${I.arrow(14)}</div>
      </button>
    </div>
  `);

  el.querySelector('.create-options-list')?.addEventListener('click', ev => {
    const opt = ev.target.closest('[data-create-action]');
    if (!opt) return;
    const act = opt.dataset.createAction;
    el.remove();
    if (act === 'reminder') {
      creating = blankCreating();
      nlpSuggestion = null;
      go('create');
    } else if (act === 'thought') {
      openSaveThoughtSheet();
    } else if (act === 'focus') {
      go('focus');
    }
  });
}

function renderBottomNav() {
  const navEl = document.getElementById('bottomNav');
  if (!navEl) return;
  navEl.innerHTML = `
    <div class="bnav-island">
      <button class="bnav-tab" data-tab="home" data-action="nav-home" aria-label="${T('home')}">
        <span class="bnav-ic bnav-ic-outline">${I.home(20, false)}</span>
        <span class="bnav-ic bnav-ic-filled">${I.home(20, true)}</span>
        <span class="bnav-label">${T('home')}</span>
      </button>
      <button class="bnav-tab" data-tab="vault" data-action="nav-vault" aria-label="${T('savedThoughts') || 'Thought Vault'}">
        <span class="bnav-ic bnav-ic-outline">${I.bookmark(20, false)}</span>
        <span class="bnav-ic bnav-ic-filled">${I.bookmark(20, true)}</span>
        <span class="bnav-label">${T('savedThoughts') || 'Thought Vault'}</span>
      </button>
      <button class="bnav-tab" data-tab="week" data-action="nav-week" aria-label="${T('reflect')}">
        <span class="bnav-ic bnav-ic-outline">${I.reflect(20, false)}</span>
        <span class="bnav-ic bnav-ic-filled">${I.reflect(20, true)}</span>
        <span class="bnav-label">${T('reflect')}</span>
      </button>
      <button class="bnav-tab" data-tab="settings" data-action="nav-settings" aria-label="${T('settings')}">
        <span class="bnav-ic bnav-ic-outline">${I.gear(20, false)}</span>
        <span class="bnav-ic bnav-ic-filled">${I.gear(20, true)}</span>
        <span class="bnav-label">${T('settings')}</span>
      </button>
    </div>
    <button class="bnav-add-btn" data-tab="create" data-action="nav-create" aria-label="${T('addReminder')}">
      ${IL.plus(22)}
    </button>
  `;
}

function updateBottomNav() {
  const navEl = document.getElementById('bottomNav');
  if (!navEl) return;
  if (!navEl.children.length) renderBottomNav();

  const cur = navStack[navStack.length - 1];
  const curName = cur ? cur.name : 'home';

  // Hide bottom nav on any page that has a back icon or is a detail/sub-page (e.g. details, focus, create, theme, voice, etc.)
  const hasBackBtn = typeof document !== 'undefined' && !!document.querySelector('#screens [data-action="back"]');
  const isSubPageWithBack = hasBackBtn ||
                            curName === 'details' ||
                            curName === 'focus' ||
                            curName === 'create' ||
                            curName === 'voice' ||
                            curName === 'theme' ||
                            curName === 'language' ||
                            curName === 'timing' ||
                            curName === 'about' ||
                            curName === 'permissions' ||
                            curName === 'profile' ||
                            curName === 'onboarding' ||
                            curName === 'active' ||
                            !!active;

  if (isSubPageWithBack) {
    navEl.classList.add('nav-hidden');
    return;
  }
  navEl.classList.remove('nav-hidden');

  navEl.querySelectorAll('.bnav-tab').forEach(tab => {
    const tabName = tab.dataset.tab;
    const isActive = (tabName === 'home' && curName === 'home') ||
                     (tabName === 'vault' && curName === 'vault') ||
                     (tabName === 'focus' && curName === 'focus') ||
                     (tabName === 'week' && curName === 'week') ||
                     (tabName === 'settings' && curName === 'settings');
    tab.classList.toggle('active', !!isActive);
  });
}

const bNavEl = document.getElementById('bottomNav');
if (bNavEl) {
  bNavEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const a = btn.dataset.action;
    if (a === 'nav-home') {
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'home') {
        const sc = screensEl.querySelector('.screen-scroll');
        if (sc) sc.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        resetTo('home');
      }
    }
    else if (a === 'open-focus' || a === 'nav-focus') {
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'focus') return;
      go('focus');
    }
    else if (a === 'nav-create') {
      openCreateMenuSheet();
    }
    else if (a === 'nav-vault') {
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'vault') return;
      go('vault');
    }
    else if (a === 'nav-week') {
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'week') return;
      go('week');
    }
    else if (a === 'nav-settings') {
      const cur = navStack[navStack.length - 1];
      if (cur && cur.name === 'settings') return;
      go('settings');
    }
  });
}

/* ============================================================
   RENDER
   ============================================================ */
let lastScreen = null;
function render(dir = 'push') {
  if (active) { // takeover screen
    screensEl.innerHTML = screenActive(active).html;
    lastScreen = 'active';
    updateBottomNav();
    return;
  }
  const cur = navStack[navStack.length - 1];
  const entering = cur.name !== lastScreen;
  if (entering && lastScreen === 'focus' && cur.name !== 'focus' && focusEngine.state !== 'running') {
    focusEngine.stopAudio();
  }
  if (entering && isPlayingWeekReflection && cur.name !== 'week') {
    stopWeekReflection();
  }
  lastScreen = cur.name;
  /* a same-screen re-render (picking a chip, a toggle, a theme) must not throw
     the page back to the top or drop what the user is typing into */
  const prevScroller = screensEl.querySelector('.screen-scroll');
  const keepScroll = !entering && prevScroller ? prevScroller.scrollTop : 0;
  const focused = document.activeElement;
  const focusId = !entering && focused && focused.id && screensEl.contains(focused) ? focused.id : null;
  const caret = focusId ? [focused.selectionStart, focused.selectionEnd] : null;
  let body;
  if (cur.name === 'home') body = screenHome();
  else if (cur.name === 'create') body = screenCreate();
  else if (cur.name === 'focus') body = screenFocus();
  else if (cur.name === 'details') body = screenDetails(cur.data.id);
  else if (cur.name === 'week') body = screenWeek();
  else if (cur.name === 'vault') body = screenVault();
  else if (cur.name === 'settings') body = screenSettings();
  else if (cur.name === 'theme') body = screenTheme();
  else if (cur.name === 'language') body = screenLanguage();
  else if (cur.name === 'voice') body = screenVoice();
  else if (cur.name === 'about') body = screenAbout();
  else if (cur.name === 'permissions') body = screenPermissions();
  else if (cur.name === 'profile') body = screenProfile();
  else if (cur.name === 'onboarding') body = screenOnboarding();
  else body = screenHome();
  screensEl.innerHTML = `<div class="screen-wrap">` + body.html + `</div>`;
  const sc = screensEl.querySelector('.screen');
  if (entering) { sc.classList.add('enter'); if (dir === 'back') sc.classList.add('back'); }
  const scrollEl = screensEl.querySelector('.screen-scroll');
  /* a screen you came back to reopens where you left it */
  if (scrollEl) scrollEl.scrollTop = entering ? (cur.scroll || 0) : keepScroll;
  if (focusId) {
    const f = document.getElementById(focusId);
    if (f) {
      try { f.focus({ preventScroll: true }); if (caret) f.setSelectionRange(caret[0], caret[1]); } catch (e) {}
    }
  }
  if (cur.name === 'voice') {
    requestAnimationFrame(() => {
      centerSelectedVoice(false);
      const carousel = document.querySelector('.screen-scroll .vp-carousel');
      if (carousel) setupVoiceCarouselScroll(carousel);
    });
  }
  if (cur.name === 'onboarding') bindOnboardSwipe();
  else stopOnboardAuto();
  updateBottomNav();
  renderMiniBar();
}
/* remember where each screen was scrolled to */
screensEl.addEventListener('scroll', e => {
  const t = e.target;
  if (!t || !t.classList || !t.classList.contains('screen-scroll')) return;
  const cur = navStack[navStack.length - 1];
  if (cur) cur.scroll = t.scrollTop;
}, true);

/* ---------- sheets & overlays ---------- */
function sheet(html, dismiss = true) {
  let el = document.querySelector('.sheet-overlay');
  if (el) {
    const s = el.querySelector('.sheet');
    if (s) {
      s.innerHTML = html;
      return el;
    }
  }
  el = document.createElement('div');
  el.className = 'sheet-overlay';
  el.innerHTML = `<div class="sheet">${html}</div>`;
  if (dismiss) el.addEventListener('click', e => { if (e.target === el) el.remove(); });
  $('#overlays').appendChild(el);
  return el;
}
function confirmDelete(id) {
  const el = sheet(`
    <div style="display:flex;flex-direction:column;align-items:center;text-align:center;padding:4px 0 6px;">
      <div style="width:56px;height:56px;border-radius:50%;background:var(--danger-bg, #FEE2E2);border:1px solid var(--danger-border, #FECACA);color:var(--danger-ink, #DC2626);display:flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 2px 8px rgba(220,38,38,0.12);">
        ${I.trash(26)}
      </div>
      <div class="sheet-title" style="margin-bottom:6px;font-size:18px;">${T('deleteConfirmTitle')}</div>
      <div style="font-size:14px;color:var(--ink-50);line-height:1.45;max-width:280px;margin-bottom:18px;">${T('deleteConfirmDesc')}</div>
    </div>
    <div style="display:flex;gap:12px;align-items:center;margin-top:6px;">
      <button class="btn ghost" data-sheet="cancel" style="flex:1;height:50px;min-height:50px;border-radius:25px;font-size:16px;font-weight:600;">
        ${T('cancel')}
      </button>
      <button class="btn danger" data-sheet="delete" data-id="${id}" style="flex:1;background:#DC2626;color:#FFFFFF;height:50px;min-height:50px;border-radius:25px;font-size:16px;font-weight:700;">
        ${T('delete')}
      </button>
    </div>`);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-sheet]');
    if (!t) return;
    el.remove();
    if (t.dataset.sheet === 'delete') deleteReminder(t.dataset.id, true);
  });
}
function snoozeSheet(id) {
  const snoozeOptions = [
    { key: '10 minutes', label: T('snooze10m') },
    { key: '30 minutes', label: T('snooze30m') },
    { key: '1 hour', label: T('snooze1h') }
  ];
  const el = sheet(`
    <div class="sheet-handle"></div><div class="sheet-title">${T('snoozeFor')}</div>
    ${snoozeOptions.map(opt => `<button class="sheet-option" data-snooze="${opt.key}" data-id="${id}" style="display:block;width:100%;text-align:left;">${opt.label}</button>`).join('')}
    <div class="field-label" style="margin-top:14px;">${T('orPickTime')}</div>
    <button class="time-field" data-snooze="clock" data-id="${id}" type="button"><span class="tf-value" id="snoozeTimeLabel">--:--</span><span class="tf-ic">${I.clock(20)}</span></button>
    <button class="btn primary mt-24" data-snooze="chosen" data-id="${id}">${T('snooze')}</button>`);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-snooze]');
    if (!t) return;
    const r = find(t.dataset.id); if (!r) { el.remove(); return; }
    const now = Date.now();
    let label = '';
    if (t.dataset.snooze === 'clock') {
      /* open the clock dial on top of this sheet; fill the field once a time is set */
      clockPickSheet({
        title: 'Pick a time',
        initial: el.dataset.picked ? +el.dataset.picked : null,
        onSet: ts => {
          el.dataset.picked = String(ts);
          el.querySelector('#snoozeTimeLabel').textContent = fmtTime(ts);
          el.querySelector('.time-field').classList.add('has-value');
        }
      });
      return;
    }
    if (t.dataset.snooze === '10 minutes') { r.snoozeUntil = now + 10 * 6e4; label = '10 minutes'; }
    else if (t.dataset.snooze === '30 minutes') { r.snoozeUntil = now + 30 * 6e4; label = '30 minutes'; }
    else if (t.dataset.snooze === '1 hour') { r.snoozeUntil = now + 60 * 6e4; label = '1 hour'; }
    else {
      const v = el.dataset.picked; el.remove();
      if (!v) { toast('Pick a snooze time first.'); return; }
      const d = new Date(); const p = new Date(+v);
      d.setHours(+p.getHours(), +p.getMinutes(), 0, 0);
      if (d.getTime() <= now) d.setDate(d.getDate() + 1);
      r.snoozeUntil = d.getTime(); label = 'a chosen time';
    }
    r.status = 'snoozed';
    scheduleNativeReminder(r);
    clearNativeAlarmFlags(r.id);
    log(r, 'snoozed');
    el.remove();
    active = null; state.activeId = null;
    save();
    scheduleNextInAppAlarm();
    render('back');
    toast(`Snoozed for ${label}.`);
    acknowledgeAfterAlarm('snooze', label);
  });
}
function remindAgainSheet(id) {
  const againOptions = [
    { key: 'In 30 minutes', label: T('in30Min') },
    { key: 'In 1 hour', label: T('in1Hour') },
    { key: 'Tonight', label: T('tonight') }
  ];
  const el = sheet(`
    <div class="sheet-handle"></div><div class="sheet-title">${T('remindAgainTitle')}</div>
    ${againOptions.map(opt => `<button class="sheet-option" data-again="${opt.key}" data-id="${id}" style="display:block;width:100%;text-align:left;">${opt.label}</button>`).join('')}`);
  el.addEventListener('click', e => {
    const t = e.target.closest('[data-again]');
    if (!t) return;
    const r = find(t.dataset.id); if (!r) { el.remove(); return; }
    const now = Date.now();
    if (t.dataset.again === 'In 30 minutes') r.when = now + 30 * 6e4;
    else if (t.dataset.again === 'In 1 hour') r.when = now + 60 * 6e4;
    else { const d = new Date(); d.setHours(20, 0, 0, 0); if (d.getTime() <= now) d.setDate(d.getDate() + 1); r.when = d.getTime(); }
    r.status = 'upcoming'; delete r.snoozeUntil;
    scheduleNativeReminder(r);
    el.remove(); save(); scheduleNextInAppAlarm(); render();
    const whenText = t.dataset.again.toLowerCase();
    toast(`Okay. Myngian will remind you again ${whenText}.`);
    acknowledgeAction('remindAgain', whenText);
  });
}
/* ---------- voice dictation into the task field ---------- */
const DICT_LANGS = { en: 'en-US', es: 'es-ES', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR' };
let dictation = null;

function finalizeDictationSchedule(rawText) {
  const text = (rawText || creating.task || '').trim();
  if (!text) return;
  const parsed = parseNaturalSchedule(text, state.settings?.lang || 'en');
  if (parsed) {
    applyNlpSchedule(parsed, true);
    toast(`Scheduled: ${parsed.summary}`);
  } else {
    const cleaned = cleanTaskPrompt(text);
    if (cleaned) {
      creating.task = cleaned;
      const inp = $('#taskInput');
      if (inp) inp.value = cleaned;
    }
  }
}

function stopSpeechPlugin(SRPlugin) {
  if (!SRPlugin || typeof SRPlugin.stop !== 'function') return Promise.resolve();
  return Promise.race([
    Promise.resolve().then(() => SRPlugin.stop()).catch(() => {}),
    new Promise(resolve => setTimeout(resolve, 450))
  ]);
}

function startDictation() {
  const btn = document.querySelector('.mic-btn');
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  const pauseWake = async () => {
    try { await alarmPlugin?.pauseVoiceWake?.(); } catch (e) {}
  };
  const resumeWake = () => { try { alarmPlugin?.resumeVoiceWake?.().catch(() => {}); } catch (e) {} };

  // Support Capacitor native speech recognition on Android
  const SRPlugin = window.Capacitor?.Plugins?.SpeechRecognition;
  if (SRPlugin && typeof SRPlugin.start === 'function') {
    if (dictation) {
      const capturedText = (dictation.latest || creating.task || '').trim();
      dictation = null;
      if (btn) btn.classList.remove('listening');
      try {
        stopSpeechPlugin(SRPlugin);
        SRPlugin.removeAllListeners?.();
      } catch (e) {}
      resumeWake();
      finalizeDictationSchedule(capturedText);
      return;
    }

    const startNativeDictation = async () => {
      await pauseWake();
      await new Promise(resolve => setTimeout(resolve, 280));
      const sessionId = Date.now();
      const base = (creating.task || '').trim();
      dictation = { id: sessionId, base, latest: base, finalized: false };
      if (btn) btn.classList.add('listening');
      toast('Listening... speak your reminder.');

      const finishSession = (finalSpoken) => {
        if (!dictation || dictation.id !== sessionId || dictation.finalized) return;
        dictation.finalized = true;
        const textToApply = (finalSpoken || dictation.latest || creating.task || '').trim();
        dictation = null;
        const curBtn = document.querySelector('.mic-btn');
        if (curBtn) curBtn.classList.remove('listening');
        resumeWake();
        if (textToApply) finalizeDictationSchedule(textToApply);
      };

      try {
        // CRITICAL: Always await removeAllListeners() BEFORE attaching new listeners and starting recognition
        await stopSpeechPlugin(SRPlugin);
        if (typeof SRPlugin.removeAllListeners === 'function') {
          try { await SRPlugin.removeAllListeners(); } catch (e) {}
        }

        if (typeof SRPlugin.addListener === 'function') {
          await SRPlugin.addListener('partialResults', data => {
            if (!dictation || dictation.id !== sessionId) return;
            if (data && data.matches && data.matches.length) {
              const spoken = String(data.matches[0] || '').trim();
              if (!spoken) return;
              const val = (dictation.base ? dictation.base + ' ' : '') + spoken;
              dictation.latest = val;
              creating.task = val;
              const curInput = $('#taskInput');
              if (curInput) curInput.value = val;
              nlpSuggestion = parseNaturalSchedule(val, state.settings?.lang || 'en');
              const wrap = document.getElementById('nlpChipWrap');
              if (wrap) {
                wrap.innerHTML = nlpSuggestion
                  ? `<div class="nlp-suggestion-chip" data-action="apply-nlp">${I.sparkle(13)}<span>${T('detected') || 'Detected'}: <strong>${esc(nlpSuggestion.summary)}</strong> · ${T('tapToApply') || 'Tap to apply'}</span></div>`
                  : '';
              }
            }
          });

          await SRPlugin.addListener('listeningState', stateEv => {
            if (!dictation || dictation.id !== sessionId) return;
            if (stateEv && stateEv.status === 'stopped') {
              finishSession(dictation.latest);
            }
          });
        }

        const result = await SRPlugin.start({
          language: DICT_LANGS[state.settings.lang] || 'en-US',
          maxResults: 3,
          partialResults: true,
          popup: false,
        });

        // If SRPlugin.start resolved with final matches (when partialResults=false or synchronous finish)
        if (result && result.matches && result.matches.length && dictation && dictation.id === sessionId) {
          const spoken = String(result.matches[0] || '').trim();
          if (spoken) {
            const val = (dictation.base ? dictation.base + ' ' : '') + spoken;
            dictation.latest = val;
            creating.task = val;
            const curInput = $('#taskInput');
            if (curInput) curInput.value = val;
          }
        }
      } catch (e) {
        if (dictation && dictation.id === sessionId) {
          const captured = dictation.latest;
          dictation = null;
          const curBtn = document.querySelector('.mic-btn');
          if (curBtn) curBtn.classList.remove('listening');
          resumeWake();
          if (captured && captured !== base) {
            finalizeDictationSchedule(captured);
          } else {
            toast("Didn't catch that. Tap the mic to try again.");
          }
        }
      }
    };

    const checkAndStartDictation = () => {
      if (typeof SRPlugin.checkPermissions === 'function') {
        SRPlugin.checkPermissions().then(status => {
          if (status?.speechRecognition === 'granted') {
            startNativeDictation();
          } else if (typeof SRPlugin.requestPermissions === 'function') {
            SRPlugin.requestPermissions().then(req => {
              if (req?.speechRecognition === 'granted') {
                if (!state.settings.perms) state.settings.perms = {};
                state.settings.perms.microphone = true;
                save();
                startNativeDictation();
              } else {
                toast('Microphone permission required for voice typing.');
              }
            }).catch(() => toast('Could not request mic permission.'));
          } else {
            startNativeDictation();
          }
        }).catch(() => startNativeDictation());
      } else if (typeof SRPlugin.requestPermissions === 'function') {
        SRPlugin.requestPermissions().then(req => {
          if (req?.speechRecognition === 'granted') {
            if (!state.settings.perms) state.settings.perms = {};
            state.settings.perms.microphone = true;
            save();
            startNativeDictation();
          } else {
            toast('Microphone permission required for voice typing.');
          }
        }).catch(() => toast('Could not request mic permission.'));
      } else {
        startNativeDictation();
      }
    };
    checkAndStartDictation();
    return;
  }

  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { toast("Voice typing isn't supported in this browser."); return; }
  if (dictation) { dictation.rec.stop(); return; }
  try {
    const rec = new SR();
    dictation = { rec, base: (creating.task || '').trim() };
    rec.lang = DICT_LANGS[state.settings.lang] || 'en-US';
    rec.interimResults = true;
    rec.onstart = () => btn && btn.classList.add('listening');
    rec.onresult = e => {
      if (!dictation) return;
      let interim = '', final = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        if (e.results[i].isFinal) final += t; else interim += t;
      }
      if (final) dictation.base = (dictation.base ? dictation.base + ' ' : '') + final.trim();
      const val = (dictation.base + (interim ? (dictation.base ? ' ' : '') + interim : '')).trim();
      const curInput = $('#taskInput');
      if (curInput) curInput.value = val;
      creating.task = val;
      nlpSuggestion = parseNaturalSchedule(val, state.settings?.lang || 'en');
      const wrap = document.getElementById('nlpChipWrap');
      if (wrap) {
        wrap.innerHTML = nlpSuggestion
          ? `<div class="nlp-suggestion-chip" data-action="apply-nlp">${I.sparkle(13)}<span>${T('detected') || 'Detected'}: <strong>${esc(nlpSuggestion.summary)}</strong> · ${T('tapToApply') || 'Tap to apply'}</span></div>`
          : '';
      }
    };
    rec.onend = () => {
      const curBtn = document.querySelector('.mic-btn');
      if (curBtn) curBtn.classList.remove('listening');
      dictation = null;
      finalizeDictationSchedule(creating.task);
    };
    rec.onerror = ev => {
      const curBtn = document.querySelector('.mic-btn');
      if (curBtn) curBtn.classList.remove('listening');
      dictation = null;
      if (ev.error === 'not-allowed') toast('Allow microphone access to dictate.');
      else if (ev.error === 'no-speech') toast("I didn't catch anything. Please try again.");
      else if (ev.error !== 'aborted') toast('Voice typing stopped.');
    };
    rec.start();
    toast('Listening... tap the mic to stop.');
  } catch (e) {
    toast("Voice typing isn't available right now.");
    dictation = null;
  }
}
function aboutSheet() {
  sheet(`<div class="sheet-handle"></div><div class="sheet-title">About Myngian</div>
    <p style="font-size:14.5px;line-height:1.6;color:var(--ink-60);margin-top:6px;">
      Myngian is a quiet reminder companion. It says things to you in a human voice at the moment you planned, nudging you once, cleanly, without streaks, points or clutter.<br><br>Version 1.0 · Built from the Myngian design file.</p>`);
}

/* ---------- first-time permission onboarding trigger ---------- */
function openPermissionPromptSheet() {
  if (state.settings.seenPermissionPrompt) return;
  if ('Notification' in window && Notification.permission === 'granted') {
    state.settings.notifications = true;
    state.settings.seenPermissionPrompt = true;
    save();
    return;
  }

  const html = `
    <div class="sheet-handle"></div>
    <div style="text-align:center;padding:12px 6px 14px;">
      <div style="width:60px;height:60px;border-radius:18px;background:var(--accent-soft);color:var(--accent);display:inline-flex;align-items:center;justify-content:center;margin-bottom:14px;box-shadow:0 8px 24px -4px var(--accent-ring);">
        ${I.bell(26)}
      </div>
      <div class="sheet-title" style="margin:0 0 6px;font-size:20px;font-weight:700;">${T('allowReminderAlerts')}</div>
      <div style="font-size:13.5px;line-height:1.55;color:var(--ink-60);max-width:320px;margin:0 auto 16px;">
        ${T('allowAlertsDesc')}
      </div>
      <div style="background:var(--surface);border:1px solid var(--line-soft);border-radius:14px;padding:12px 14px;text-align:left;margin-bottom:20px;display:flex;flex-direction:column;gap:10px;">
        <div style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--ink);">
          <span style="color:var(--accent);display:flex;flex-shrink:0;">${I.check(16)}</span>
          <span>${T('alertOnLockScreen')}</span>
        </div>
        <div style="display:flex;align-items:center;gap:10px;font-size:13px;color:var(--ink);">
          <span style="color:var(--accent);display:flex;flex-shrink:0;">${I.check(16)}</span>
          <span>${T('spokenAndVoiceMemos')}</span>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;">
        <button class="btn primary" data-perm="allow" style="width:100%;font-size:15px;padding:14px 20px;">
          ${T('allowAlertsBtn')}
        </button>
        <button class="btn ghost" data-perm="later" style="width:100%;font-size:14px;padding:10px;">
          ${T('maybeLater')}
        </button>
      </div>
    </div>`;

  const el = sheet(html, true);
  el.addEventListener('click', e => {
    const btn = e.target.closest('[data-perm]');
    if (!btn) return;
    const action = btn.dataset.perm;
    if (action === 'allow') {
      speech.prime();
      earconAudio.prime();

      const finishAllowed = (granted) => {
        state.settings.notifications = granted;
        if (!state.settings.perms) state.settings.perms = {};
        state.settings.perms.notifications = granted;
        state.settings.seenPermissionPrompt = true;
        state.settings.seenBanner = true;
        save();
        render();
        el.remove();
        if (granted) {
          toast('Alerts enabled! Myngian is ready.');
        } else {
          toast('Notifications blocked. You can allow them in Settings.');
        }
      };

      // 1. Capacitor Native LocalNotifications (Android mobile app)
      const LN = window.Capacitor?.Plugins?.LocalNotifications;
      if (LN && typeof LN.requestPermissions === 'function') {
        LN.requestPermissions().then(res => {
          finishAllowed(res?.display === 'granted');
        }).catch(() => {
          finishAllowed(true);
        });
        return;
      }

      // 2. Web Notification API fallback
      if ('Notification' in window) {
        Notification.requestPermission().then(p => {
          finishAllowed(p === 'granted');
        }).catch(() => finishAllowed(true));
        return;
      }

      // 3. Fallback: activate in-app notifications
      finishAllowed(true);
    } else if (action === 'later') {
      state.settings.seenPermissionPrompt = true;
      save();
      el.remove();
      toast('You can enable alerts anytime in Settings.');
    }
  });
}

/* ---------- manual permissions & draw over apps page navigation ---------- */
function openPermissionsGuideSheet() {
  go('permissions');
}
/* ---------- date picker, calendar + typed entry, slides from the bottom ---------- */
let dateState = null;  // { view:'cal'|'input', y, m0, sel }
const MONTHS_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function pickDateSheet(onSet, initialTs) {
  const init = initialTs ? new Date(initialTs) : (creating.pickedWhenISO ? new Date(creating.pickedWhenISO) : new Date());
  dateState = { view: 'cal', y: init.getFullYear(), m0: init.getMonth(), sel: init.getTime(), onSet: typeof onSet === 'function' ? onSet : null };
  let ov = document.querySelector('.clock-overlay');
  if (ov) ov.remove();
  ov = document.createElement('div');
  ov.className = 'clock-overlay';
  ov.addEventListener('click', e => {
    if (e.target === ov) { ov.remove(); dateState = null; return; }
    const c = dateState; if (!c) return;
    if (e.target.closest('[data-date-toggle]')) {
      if (c.view === 'cal') { c.view = 'input'; c._focus = true; }
      else {
        const v = ov.querySelector('#calIn');
        if (v && !applyTypedDate(v.value)) return;      // keep the typed view open
        c.view = 'cal';
      }
      renderDateSheet(); return;
    }
    const day = e.target.closest('[data-cal-day]');
    if (day) { c.sel = new Date(c.y, c.m0, +day.dataset.calDay).getTime(); renderDateSheet(); return; }
    if (e.target.closest('[data-cal-prev]')) { c.m0--; if (c.m0 < 0) { c.m0 = 11; c.y--; } renderDateSheet(); return; }
    if (e.target.closest('[data-cal-next]')) { c.m0++; if (c.m0 > 11) { c.m0 = 0; c.y++; } renderDateSheet(); return; }
    if (e.target.closest('[data-date-cancel]')) { ov.remove(); dateState = null; return; }
    if (e.target.closest('[data-date-set]')) {
      if (c.view === 'input' && !applyTypedDate(ov.querySelector('#calIn')?.value)) return;
      const d = new Date(c.sel); d.setHours(12, 0, 0, 0);
      if (typeof c.onSet === 'function') {
        ov.remove(); dateState = null;
        c.onSet(d.getTime());
        return;
      }
      const langBcp = LANG_BCP[state.settings.lang || 'en'] || undefined;
      creating.pickedWhenISO = d.getTime();
      const dOpts = { month: 'short', day: 'numeric' };
      if (d.getFullYear() !== new Date().getFullYear()) dOpts.year = 'numeric';
      creating.pickedWhen = d.toLocaleDateString(langBcp, dOpts);
      creating.whenDay = 'Pick';
      ov.remove(); dateState = null;
      render();
    }
  });
  ov.addEventListener('change', e => {
    const c = dateState; if (!c) return;
    if (e.target.matches('[data-cal-year]')) { c.y = +e.target.value; renderDateSheet(); }
  });
  $('#overlays').appendChild(ov);
  renderDateSheet();
}
function dateBoxLabel(ts) {
  const d = new Date(ts);
  const lang = state.settings.lang || 'en';
  const langBcp = LANG_BCP[lang] || 'en-US';
  const str = d.toLocaleDateString(langBcp, { weekday: 'short', month: 'short', day: 'numeric' });
  return str.charAt(0).toUpperCase() + str.slice(1);
}
/* parse a typed date like "Mon, Aug 17" into dateState */
function applyTypedDate(text) {
  const c = dateState; if (!c) return true;
  const s = (text || '').trim();
  const mDay = s.match(/(\d{1,2})/);
  const l = state.settings.lang || 'en';
  const monthList = MONTH_NAMES[l] || MONTH_NAMES.en;
  let mi = -1;
  for (let i = 0; i < 12; i++) {
    const enPrefix = MONTH_NAMES.en[i].toLowerCase().slice(0, 3);
    const locPrefix = monthList[i].toLowerCase().slice(0, 3);
    if (s.toLowerCase().includes(enPrefix) || s.toLowerCase().includes(locPrefix)) {
      mi = i;
      break;
    }
  }
  if (!mDay || mi < 0) { toast(T('tryDateLike')); return false; }
  const now = new Date();
  const mYear = s.match(/\b(20\d{2})\b/);
  let yr = mYear ? parseInt(mYear[1], 10) : now.getFullYear();
  let d = new Date(yr, mi, +mDay[1]);
  if (!mYear && d.getTime() < new Date().setHours(0, 0, 0, 0)) d = new Date(now.getFullYear() + 1, mi, +mDay[1]);
  c.sel = d.getTime(); c.y = d.getFullYear(); c.m0 = mi;
  return true;
}
function renderDateSheet() {
  const ov = document.querySelector('.clock-overlay'); if (!ov || !dateState) return;
  const c = dateState;
  const l = state.settings.lang || 'en';
  const monthList = MONTH_NAMES[l] || MONTH_NAMES.en;
  const dowList = CAL_DOWS[l] || CAL_DOWS.en;
  const toggle = `<button class="dlg-toggle" data-date-toggle="1" aria-label="Switch entry mode">${I[c.view === 'cal' ? 'keyboard' : 'calendar'](17)}</button>`;
  const boxLabel = dateBoxLabel(c.sel);
  let body = '';
  if (c.view === 'cal') {
    const daysIn = new Date(c.y, c.m0 + 1, 0).getDate();
    const startDow = new Date(c.y, c.m0, 1).getDay();
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const selD = new Date(c.sel);
    const sameMo = selD.getFullYear() === c.y && selD.getMonth() === c.m0;
    let cells = '';
    for (let i = 0; i < startDow; i++) cells += '<span class="cal-day"></span>';
    for (let d = 1; d <= daysIn; d++) {
      const t = new Date(c.y, c.m0, d).getTime();
      const isSel = sameMo && selD.getDate() === d;
      const isToday = t === today.getTime();
      cells += `<button class="cal-day ${isSel ? 'sel' : ''} ${isToday ? 'today' : ''}" data-cal-day="${d}">${d}</button>`;
    }
    const dows = dowList.map(dd => `<span class="cal-dow">${dd}</span>`).join('');
    const years = [];
    for (let y = c.y - 80; y <= c.y + 20; y++) years.push(`<option value="${y}" ${y === c.y ? 'selected' : ''}>${y}</option>`);
    body = `
      <div class="cal-box">${boxLabel}</div>
      <div class="cal-nav">
        <select class="cal-year" data-cal-year="1">${years.join('')}</select>
        <div class="cal-month">
          <button class="cal-arrow" data-cal-prev="1" aria-label="Previous month">${I.back(13)}</button>
          <span>${monthList[c.m0]}</span>
          <button class="cal-arrow" data-cal-next="1" aria-label="Next month">${I.arrow(13)}</button>
        </div>
      </div>
      <div class="cal-grid">${dows}${cells}</div>`;
  } else {
    body = `<div class="cal-box as-input"><input id="calIn" value="${esc(boxLabel)}"></div>`;
  }
  let sheetEl = ov.querySelector('.sheet.date-sheet');
  if (!sheetEl) {
    sheetEl = document.createElement('div');
    sheetEl.className = 'sheet date-sheet';
    ov.appendChild(sheetEl);
  }
  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="dlg-head"><span class="sheet-title">${T('pickDate')}</span>${toggle}</div>
    ${body}
    <div class="dlg-row">
      <button class="dlg-btn" data-date-cancel="1" type="button">${T('cancel')}</button>
      <button class="dlg-btn" data-date-set="1" type="button">${T('done')}</button>
    </div>`;
  if (c._focus) { c._focus = false; const inp = ov.querySelector('#calIn'); if (inp) { inp.focus(); inp.select(); } }
}
/* ---------- time picker, dial + keyboard entry, slides from the bottom ---------- */
let clockState = null;  // { view:'dial'|'input', mode:'h'|'m', h:1..12, m, ap, title, onSet }
function clockPickSheet({ title = 'Pick a time', initial = null, onSet, onCancel }) {
  const d = initial ? new Date(initial) : new Date();
  clockState = { view: 'dial', mode: 'h', h: d.getHours() % 12 || 12, m: d.getMinutes(), ap: d.getHours() >= 12 ? 'PM' : 'AM', title, onSet, onCancel };
  let ov = document.querySelector('.clock-overlay');
  if (ov) ov.remove();
  ov = document.createElement('div');
  ov.className = 'clock-overlay';
    ov.addEventListener('click', e => {
      if (e.target === ov) { ov.remove(); const cancel = clockState && clockState.onCancel; clockState = null; if (typeof cancel === 'function') cancel(); return; }
      const c = clockState; if (!c) return;
      if (e.target.closest('[data-clock-toggle]')) {
        if (c.view === 'dial') { c.view = 'input'; c._focus = true; }
        else { c.m = Math.round(c.m / 5) * 5 % 60; c.view = 'dial'; }
        renderClockDial(); return;
      }
      const num = e.target.closest('[data-cd]');
      if (num) {
        const v = +num.dataset.cd;
        if (c.mode === 'h') { c.h = v; c.mode = 'm'; }
        else c.m = v;
        renderClockDial();
        return;
      }
      const box = e.target.closest('[data-tm]');
      if (box) { c.mode = box.dataset.tm; renderClockDial(); return; }
      const ap = e.target.closest('[data-ap]');
      if (ap) { c.ap = ap.dataset.ap; renderClockDial(); return; }
      if (e.target.closest('[data-clock-cancel]')) { ov.remove(); const cancel = clockState && clockState.onCancel; clockState = null; if (typeof cancel === 'function') cancel(); return; }
      if (e.target.closest('[data-clock-set]')) {
        const t = new Date(); t.setHours((c.h % 12) + (c.ap === 'PM' ? 12 : 0), c.m, 0, 0);
        ov.remove(); clockState = null;
        if (onSet) onSet(t.getTime());
      }
    });
    /* keyboard-mode hour/minute entry, value syncs into state without re-render */
    ov.addEventListener('input', e => {
      const c = clockState; if (!c) return;
      const v = parseInt(e.target.value, 10);
      if (e.target.value === '' || isNaN(v)) return;
      if (e.target.id === 'clkh' && v >= 1 && v <= 12) c.h = v;
      if (e.target.id === 'clkm' && v >= 0 && v <= 59) c.m = v;
    });
    $('#overlays').appendChild(ov);
  renderClockDial();
}
function clockAPButtons() {
  const c = clockState;
  return `<div class="clock-ap">
    <button class="ap-btn ${c.ap === 'AM' ? 'on' : ''}" data-ap="AM" type="button">AM</button>
    <button class="ap-btn ${c.ap === 'PM' ? 'on' : ''}" data-ap="PM" type="button">PM</button>
  </div>`;
}
function renderClockDial() {
  const ov = document.querySelector('.clock-overlay'); if (!ov || !clockState) return;
  const c = clockState;
  const toggle = `<button class="dlg-toggle" data-clock-toggle="1" aria-label="Switch entry mode">${I[c.view === 'dial' ? 'keyboard' : 'clock'](17)}</button>`;
  const boxes = c.view === 'input'
    ? `<div class="tm-col"><div class="clk-box active"><input id="clkh" inputmode="numeric" maxlength="2" value="${c.h}"></div><span class="tm-label">${T('hour')}</span></div>
       <span class="tm-colon">:</span>
       <div class="tm-col"><div class="clk-box"><input id="clkm" inputmode="numeric" maxlength="2" value="${String(c.m).padStart(2, '0')}"></div><span class="tm-label">${T('minute')}</span></div>`
    : `<div class="tm-col"><button class="clk-box ${c.mode === 'h' ? 'active' : ''}" data-tm="h" type="button">${c.h}</button></div>
       <span class="tm-colon">:</span>
       <div class="tm-col"><button class="clk-box ${c.mode === 'm' ? 'active' : ''}" data-tm="m" type="button">${String(c.m).padStart(2, '0')}</button></div>`;
  let dial = '';
  if (c.view === 'dial') {
    const vals = c.mode === 'h' ? [12,1,2,3,4,5,6,7,8,9,10,11] : [0,5,10,15,20,25,30,35,40,45,50,55];
    const sel = c.mode === 'h' ? c.h : c.m;
    const chips = vals.map((v, i) => {
      const ang = (i * 30 - 90) * Math.PI / 180;           // math angle, i=0 at 12 o'clock
      const x = 50 + 38 * Math.cos(ang);
      const y = 50 + 38 * Math.sin(ang);
      return `<span class="cd-num ${sel === v ? 'on' : ''}" style="left:${x}%;top:${y}%;" data-cd="${v}">${c.mode === 'm' && v === 0 ? '00' : v}</span>`;
    }).join('');
    let idx = vals.indexOf(sel);
    if (idx < 0) idx = Math.round(sel / 5) % 12;           // typed off-grid minute → nearest chip
    const rot = (180 + idx * 30) % 360;                    // hand base points down (6 o'clock)
    dial = `<div class="clock-dial"><span class="cd-hand" style="transform:translateX(-50%) rotate(${rot}deg);"></span>${chips}</div>`;
  }
  let sheetEl = ov.querySelector('.sheet.clock-sheet');
  if (!sheetEl) {
    sheetEl = document.createElement('div');
    sheetEl.className = 'sheet clock-sheet';
    ov.appendChild(sheetEl);
  }
  sheetEl.innerHTML = `
    <div class="sheet-handle"></div>
    <div class="dlg-head"><span class="sheet-title">${esc(c.title)}</span>${toggle}</div>
    <div class="tm-row">${boxes}${clockAPButtons()}</div>
    ${dial}
    <div class="dlg-row">
      <button class="dlg-btn" data-clock-cancel="1" type="button">${T('cancel')}</button>
      <button class="dlg-btn" data-clock-set="1" type="button">${T('done')}</button>
    </div>`;
  if (c._focus) { c._focus = false; const h = ov.querySelector('#clkh'); if (h) { h.focus(); h.select(); } }
}
function pickTimeSheet() {
  clockPickSheet({
    title: T('pickTime'),
    initial: creating.pickedAlert,
    onSet: ts => { creating.pickedAlert = ts; render(); }
  });
}

/* ---------- actions ---------- */
function completeReminder(id, silent = false, fromVoice = false) {
  stopActiveVoiceListener();
  stopVoiceClip();
  cancelNativeReminder(id);
  clearNativeAlarmFlags(id);
  const r = find(id);
  if (r) {
    log(r, 'completed');
    if (r.repeat && r.repeat !== 'Never') {
      const nxt = nextWhen(reminderDueAt(r), r.repeat);
      if (nxt && nxt > Date.now()) {
        const nextR = { id: uid(), task: r.task, when: nxt, remindLabel: r.remindLabel, repeat: r.repeat, voiceClip: r.voiceClip || null, headsUpMinutes: r.headsUpMinutes, deleteAfterRing: r.deleteAfterRing, status: 'upcoming', created: Date.now() };
        state.reminders.push(nextR);
        scheduleNativeReminder(nextR);
        state.log.push({ type: 'created', task: r.task, at: Date.now(), hour: new Date().getHours() });
      }
    }
    const removeAfter = r.deleteAfterRing != null ? !!r.deleteAfterRing : !!state.settings.deleteAfterRing;
    if (removeAfter && (!r.repeat || r.repeat === 'Never')) {
      state.reminders = state.reminders.filter(x => String(x.id) !== String(r.id));
    } else {
      r.status = 'completed';
    }
  }
  if (active) { active = null; state.activeId = null; }
  save(); scheduleNextInAppAlarm(); resetTo('home');
  if (!silent) {
    toast(['Done. You remembered.', "Nice. That's one less thing to carry in your head.", 'You got it done.'][Math.floor(Math.random() * 3)]);
    acknowledgeAfterAlarm('done', '', fromVoice);
  }
}
function deleteReminder(id, _fromSheet = false) {
  stopActiveVoiceListener();
  stopVoiceClip();
  cancelNativeReminder(id);
  clearNativeAlarmFlags(id);
  state.reminders = state.reminders.filter(r => String(r.id) !== String(id));
  if (active && String(active.id) === String(id)) { active = null; state.activeId = null; }
  save(); scheduleNextInAppAlarm(); resetTo('home');
  toast('Reminder deleted.');
  acknowledgeAction('deleted');
}
function quickDone(id) { completeReminder(id); }
function editReminder(id) {
  const r = find(id);
  const d = new Date(r.when), now = new Date();
  const sameDay = d.toDateString() === now.toDateString();
  const tomorrowDay = d.toDateString() === new Date(now.getTime() + DAY_MS).toDateString();
  const dOpts = { month: 'short', day: 'numeric' };
  if (d.getFullYear() !== now.getFullYear()) dOpts.year = 'numeric';
  creating = {
    task: r.task, editId: r.id,
    whenDay: sameDay ? 'Today' : tomorrowDay ? 'Tomorrow' : 'Pick',
    pickedWhen: sameDay || tomorrowDay ? null : d.toLocaleDateString(LANG_BCP[state.settings.lang || 'en'] || undefined, dOpts),
    pickedWhenISO: sameDay || tomorrowDay ? null : d.getTime(),
    alert: r.remindLabel === 'At the time' ? 'Pick a time' : r.remindLabel,
    pickedAlert: r.remindLabel === 'At the time' ? d.getTime() : null,
    repeat: r.repeat, customDays: typeof r.repeat === 'object' && Array.isArray(r.repeat.days) && typeof r.repeat.days[0] === 'number' ? r.repeat.days.slice() : [],
    voiceClip: r.voiceClip || null,
    headsUpMinutes: r.headsUpMinutes != null ? r.headsUpMinutes : state.settings.headsUpMinutes,
    deleteAfterRing: r.deleteAfterRing != null ? !!r.deleteAfterRing : !!state.settings.deleteAfterRing
  };
  go('create');
}

/* ---------- event delegation ---------- */
screensEl.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el || el.closest('#overlays')) return;
  const a = el.dataset.action, id = el.dataset.id;
  // while active takeover is open, only its own controls respond
  const takeoverAllowed = ['complete', 'snooze', 'not-today'];
  if (active && !takeoverAllowed.includes(a)) return;
  if (a === 'onboard-next' || a === 'onboard-back') {
    const cur = navStack[navStack.length - 1];
    const step = Math.max(0, Math.min(ONBOARD_LAST, Number(cur?.data?.step) || 0));
    const next = a === 'onboard-next' ? Math.min(ONBOARD_LAST, step + 1) : Math.max(0, step - 1);
    goOnboardStep(next, a === 'onboard-back' ? 'back' : 'push');
  }
  else if (a === 'onboard-skip') {
    goOnboardStep(3, 'push');
  }
  else if (a === 'onboard-lang') {
    state.settings.lang = el.dataset.lang;
    save();
    render();
  }
  else if (a === 'onboard-profile') {
    const name = String(profileDraft || document.getElementById('profileNameInput')?.value || '').trim();
    if (!name) { toast(T('onboardNameNeeded')); return; }
    profileDraft = name;
    state.settings.name = name;
    state.settings.nameChosen = true;
    save();
    navStack[navStack.length - 1] = { name: 'onboarding', data: { step: 5 } };
    render('push');
  }
  else if (a === 'onboard-lang-next') {
    finishOnboarding();
  }
  else if (a === 'onboard-google' || a === 'link-google') {
    startGoogleSignIn(a === 'onboard-google');
  }
  else if (a === 'onboard-guest') {
    openGuestWarningSheet();
  }
  else if (a === 'go-profile') {
    profileDraft = state.settings.name || '';
    accountDraft = state.settings.accountEmail || '';
    go('profile');
  }
  else if (a === 'save-profile') {
    const name = String(profileDraft || document.getElementById('profileNameInput')?.value || '').trim();
    state.settings.name = name;
    state.settings.nameChosen = !!name;
    if (state.settings.googleSignedIn) {
      const email = String(accountDraft || document.getElementById('accountEmailInput')?.value || '').trim();
      if (email && !email.includes('@')) { toast(T('onboardEmailNeeded')); return; }
      state.settings.accountEmail = email;
    }
    save();
    back();
  }
  else if (a === 'go-new') {
    creating = blankCreating();
    nlpSuggestion = null;
    go('create');
  }
  else if (a === 'open-vault-composer') {
    vaultComposerOpen = true;
    render();
    setTimeout(() => document.getElementById('vaultInput')?.focus(), 40);
  }
  else if (a === 'open-focus') openFocusSheet();
  else if (a === 'go-settings') go('settings');
  else if (a === 'go-voice') { go('voice'); warmPackedVoice(state.settings.personality || 'warm'); }
  else if (a === 'go-theme') go('theme');
  else if (a === 'go-about') go('about');
  else if (a === 'go-permissions' || a === 'open-permissions-guide') { go('permissions'); refreshNativePermissions(); }
  else if (a === 'toggle-perm') {
    const type = el.dataset.perm || el.closest('[data-perm]')?.dataset?.perm;
    if (type) togglePermission(type);
  }
  else if (a === 'open-phone-perm') {
    const type = el.dataset.perm || el.closest('[data-perm]')?.dataset?.perm;
    if (type) openPhoneSetting(type);
  }
  else if (a === 'perm-allow-now') {
    speech.prime();
    earconAudio.prime();
    const LN = window.Capacitor?.Plugins?.LocalNotifications;
    if (LN && typeof LN.requestPermissions === 'function') {
      LN.requestPermissions().then(res => {
        const granted = (res?.display === 'granted');
        state.settings.notifications = granted;
        if (!state.settings.perms) state.settings.perms = {};
        state.settings.perms.notifications = granted;
        state.settings.seenBanner = true;
        state.settings.seenPermissionPrompt = true;
        save();
        render();
        toast(granted ? 'Notifications allowed! Myngian is ready.' : 'Notifications not granted.');
      }).catch(() => {
        if ('Notification' in window) {
          Notification.requestPermission().then(p => {
            const granted = (p === 'granted');
            state.settings.notifications = granted;
            if (!state.settings.perms) state.settings.perms = {};
            state.settings.perms.notifications = granted;
            state.settings.seenBanner = true;
            save(); render();
            toast(granted ? 'Notifications allowed! Myngian is ready.' : 'Notifications blocked.');
          });
        }
      });
    } else if ('Notification' in window) {
      Notification.requestPermission().then(p => {
        const granted = (p === 'granted');
        state.settings.notifications = granted;
        if (!state.settings.perms) state.settings.perms = {};
        state.settings.perms.notifications = granted;
        state.settings.seenBanner = true;
        save();
        render();
        toast(granted ? 'Notifications allowed! Myngian is ready.' : 'Notifications blocked.');
      });
    } else {
      toast('Notifications not supported in this browser.');
    }
  }
  else if (a === 'perm-test-alert') {
    speech.say(T('testAlertSpeech'), true, null, { overrideAudio: true, skipEarcon: true });
    if ('Notification' in window && Notification.permission === 'granted') {
      const title = T('testAlertTitle');
      const options = {
        body: T('testAlertBody'),
        icon: 'icons/icon-192.png',
        badge: 'icons/icon-192.png',
        tag: 'recall-test',
        renotify: true,
        requireInteraction: true,
        vibrate: [200, 100, 200]
      };
      if ('serviceWorker' in navigator && navigator.serviceWorker.controller) {
        navigator.serviceWorker.ready.then(reg => reg.showNotification(title, options)).catch(() => new Notification(title, options));
      } else {
        try { new Notification(title, options); } catch (e) {}
      }
      toast('Test alert sent! Check your notification bar.');
    } else {
      toast('Playing test audio. Allow notifications above for phone popups.');
    }
  }
  else if (a === 'go-week') go('week');
  else if (a === 'go-vault') go('vault');
  else if (a === 'open-details') { if (el.classList.contains('check-btn')) return; go('details', { id }); }
  else if (a === 'quick-done') quickDone(id);
  else if (a === 'back') { stopVoiceClip(); back(); }
  else if (a === 'pick-when') {
    creating.whenDay = el.dataset.val;
    if (el.dataset.val === 'Pick') pickDateSheet(); else { creating.pickedWhen = null; creating.pickedWhenISO = null; render(); }
  }
  else if (a === 'pick-date-again') pickDateSheet();
  else if (a === 'pick-alert') { creating.alert = el.dataset.val; if (el.dataset.val === 'Pick a time') pickTimeSheet(); else { creating.pickedAlert = null; render(); } }
  else if (a === 'pick-time-again') pickTimeSheet();
  else if (a === 'pick-repeat') {
    const v = el.dataset.val;
    if (v === 'Cycle') {
      openCycleSheet();
      render();
    }
    else if (v === 'Custom' || v === 'Customize') {
      const order = [1, 2, 3, 4, 5, 6, 0];      // MON … SUN, like the design
      const l = state.settings.lang || 'en';
      const wdShort = WD_SHORT[l] || WD_SHORT.en;
      const circle = i => `<button class="wd-circle ${creating.customDays.includes(i) ? 'selected' : ''}" data-wd="${i}">${wdShort[i]}</button>`;
      const days0 = creating.customDays.slice();   // Cancel restores these
      const el2 = sheet(`
        <div class="sheet-handle"></div>
        <div class="sheet-title" style="font-size:18px;">${T('customRepeat')}</div>
        <div class="wd-row">${order.slice(0, 4).map(circle).join('')}</div>
        <div class="wd-row" style="margin-top:10px;">${order.slice(4).map(circle).join('')}</div>
        <div class="dlg-row">
          <button class="dlg-btn" data-wd-cancel="1">${T('cancel')}</button>
          <button class="dlg-btn" data-wd-save="1">${T('done')}</button>
        </div>`);
      el2.addEventListener('click', ev => {
        const wd = ev.target.closest('[data-wd]');
        if (wd) {
          const i = +wd.dataset.wd, k = creating.customDays.indexOf(i);
          if (k >= 0) creating.customDays.splice(k, 1); else creating.customDays.push(i);
          wd.classList.toggle('selected'); return;
        }
        if (ev.target.closest('[data-wd-cancel]')) { el2.remove(); creating.customDays = days0; return; }
        if (ev.target.closest('[data-wd-save]')) {
          el2.remove();
          creating.repeat = creating.customDays.length ? { days: creating.customDays.slice() } : 'Never';
          render();
        }
      });
    } else { creating.repeat = v; render(); }
  }
  else if (a === 'start-recording-vn') {
    voiceNoteRecorder.start(
      () => {},
      clip => { creating.voiceClip = clip; render(); },
      () => render()
    );
  }
  else if (a === 'stop-recording-vn') {
    voiceNoteRecorder.stop();
  }
  else if (a === 'preview-voice-note') {
    const clipData = el.dataset.clip || (creating.voiceClip && creating.voiceClip.data);
    if (clipData) togglePreviewVoiceClip(clipData);
  }
  else if (a === 'delete-voice-note') {
    creating.voiceClip = null;
    stopVoiceClip();
    render();
    toast('Voice note removed.');
  }
  else if (a === 'apply-nlp') {
    applyNlpSchedule(nlpSuggestion);
  }
  else if (a === 'hear-week-reflection') {
    toggleWeekReflection();
  }
  else if (a === 'save-reminder') {
    const inp = $('#taskInput');
    creating.task = inp ? inp.value : creating.task;
    saveReminder();
  }
  else if (a === 'edit-reminder') editReminder(id);
  else if (a === 'hear-reminder') {
    const r = find(id);
    if (r && r.voiceClip && r.voiceClip.data) {
      togglePreviewVoiceClip(r.voiceClip.data);
      toast("Playing personal voice note...");
    } else if (r) {
      const spokenPing = speech.t('ping', r.task);
      warmPackedVoice(state.settings.personality || 'warm');
      speech.say(spokenPing);
      toast(spokenPing);
    }
  }
  else if (a === 'complete') completeReminder(id);
  else if (a === 'quick-again') {}
  else if (a === 'remind-again') remindAgainSheet(id);
  else if (a === 'not-today') {
    notToday(id);
  }
  else if (a === 'confirm-delete') confirmDelete(id);
  else if (a === 'snooze') snoozeSheet(id);
  else if (a === 'toggle-delete-after') {
    const inp = $('#taskInput');
    if (inp) creating.task = inp.value;
    creating.deleteAfterRing = !creating.deleteAfterRing;
    state.settings.deleteAfterRing = !!creating.deleteAfterRing;
    save();
    render();
  }
  else if (a === 'toggle-setting') {
    state.settings.voice = !state.settings.voice; save(); render();
    if (state.settings.voice) { speech.say(speech.t('voiceOn')); toast('Voice reminders are on.'); }
    else toast('Voice reminders are off.');
  }
  else if (a === 'toggle-notifications') {
    const turningOn = !state.settings.notifications;
    if (turningOn && 'Notification' in window) {
      Notification.requestPermission().then(p => {
        state.settings.notifications = p === 'granted';
        state.settings.seenBanner = true;
        save(); render();
        toast(p === 'granted' ? 'Notifications are on.' : 'Notifications are blocked in your browser settings.');
      });
    } else {
      state.settings.notifications = false; state.settings.seenBanner = true;
      save(); render();
      if (!('Notification' in window)) toast('Notifications are not supported here.');
    }
  }
  else if (a === 'save-vault-thought') {
    const sheetInp = $('#vaultSheetInput');
    const inp = sheetInp || $('#vaultInput');
    const overlay = sheetInp ? sheetInp.closest('.sheet-overlay') : null;
    if (overlay) overlay.remove();
    saveThoughtToVault(inp ? inp.value : vaultDraft);
  }
  else if (a === 'ai-schedule-thought') {
    scheduleThoughtWithAI(id);
  }
  else if (a === 'hear-thought') {
    const th = (state.thoughts || []).find(x => String(x.id) === String(id));
    if (th) {
      const spoken = speech.t('ping', th.text);
      speech.say(spoken, true, null, { skipEarcon: true });
      toast(spoken);
    }
  }
  else if (a === 'delete-thought') {
    confirmDeleteThought(id);
  }
  else if (a === 'start-dictation') startDictation();
  else if (a === 'go-language' || a === 'open-language') go('language');
  else if (a === 'open-pace') paceSheet();
  else if (a === 'open-permissions-guide' || a === 'go-permissions') go('permissions');
  else if (a === 'about') go('about');
});

/* ---------- screen-side pickers (Theme / Voice / Timing pages) ---------- */
screensEl.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  if (a === 'pick-theme') {
    const nextTheme = el.dataset.val || 'system';
    state.settings.theme = (nextTheme === 'light' || nextTheme === 'dark') ? nextTheme : 'system';
    state.settings.themeExplicit = true;
    save();
    applyAppearance();
    render();
  }
  else if (a === 'pick-font') {
    state.settings.fontStyle = el.dataset.val === 'system' ? 'system' : 'default';
    save();
    applyAppearance();
    render();
  }
  else if (a === 'font-smaller' || a === 'font-larger') {
    const delta = a === 'font-larger' ? 1 : -1;
    lastTextSizeAction = a;
    state.settings.fontStep = Math.max(0, Math.min(FONT_SCALES.length - 1, fontStep() + delta));
    save();
    applyAppearance();
    render();
  }
  else if (a === 'pick-personality') {
    const key = el.dataset.val || 'warm';
    state.settings.personality = key;
    save();
    speech.stop();

    const carousel = el.closest('.vp-carousel');
    if (carousel) {
      carousel.querySelectorAll('.vp-card').forEach(card => {
        card.classList.toggle('selected', card.dataset.val === key);
      });
      const dotsWrap = carousel.nextElementSibling;
      if (dotsWrap && dotsWrap.classList.contains('vp-dots')) {
        const VOICE_ORDER = ['warm', 'buttery', 'airy', 'bold', 'mellow'];
        const idx = VOICE_ORDER.indexOf(key);
        dotsWrap.querySelectorAll('.vp-dot').forEach((dot, i) => {
          dot.classList.toggle('on', i === idx);
        });
      }
      centerSelectedVoice(true);
    } else {
      render();
      requestAnimationFrame(() => centerSelectedVoice(true));
    }
    warmPackedVoice(key);
    /* auditioning a character always plays immediately, even with reminders muted */
    try { speech.say(speech.introLine(), true, null, { skipEarcon: true }); } catch (e) {}
  }
  else if (a === 'pick-lang') {
    try {
      state.settings.lang = el.dataset.lang; save();
      renderBottomNav();
      render();
      toast(`Language set to ${LANGUAGES[el.dataset.lang]}.`);
      if (state.settings.voice) {
        setTimeout(() => {
          try { speech.say(speech.t('langConfirm'), true, null, { skipEarcon: true }); } catch (e) {}
        }, 140);
      }
    } catch (e) {}
  }
  else if (a === 'cycle-length') {
    if (!isCycleRepeat(creating.repeat)) creating.repeat = defaultCycleRepeat(4);
    const len = Math.max(2, Math.min(8, Number(el.dataset.len) || 4));
    const minutes = creating.repeat.days[0] && !creating.repeat.days[0].off ? creating.repeat.days[0].minutes : (new Date().getHours() * 60 + new Date().getMinutes());
    const days = creating.repeat.days.slice(0, len);
    while (days.length < len) days.push({ off: false, minutes });
    creating.repeat = { cycle: true, start: creating.repeat.start || startOfDay(Date.now()), days };
    render();
    refreshCycleSheet();
  }
  else if (a === 'cycle-start') {
    pickDateSheet(ts => {
      if (!isCycleRepeat(creating.repeat)) creating.repeat = defaultCycleRepeat(4);
      creating.repeat.start = startOfDay(ts);
      render();
      openCycleSheet(true);
    }, creating.repeat && creating.repeat.start);
  }
  else if (a === 'cycle-day') {
    const idx = Number(el.dataset.idx);
    if (!isCycleRepeat(creating.repeat) || !creating.repeat.days[idx]) return;
    const slot = creating.repeat.days[idx];
    sheet(`
      <div class="sheet-handle"></div>
      <div class="sheet-title">${esc(T('cycleDay', idx + 1))}</div>
      ${choiceRowHTML('cycle-day-off', `data-idx="${idx}"`, T('cycleOff'), !!slot.off)}
      ${choiceRowHTML('cycle-day-time', `data-idx="${idx}"`, slot.off ? T('pickTime') : fmtTime(cycleOccurrenceAt(creating.repeat, startOfDay(creating.repeat.start) + idx * DAY_MS)), !slot.off)}
    `);
  }
  else if (a === 'cycle-cancel') {
    creating.repeat = cycleSheetPrev || 'Never';
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    render();
  }
  else if (a === 'cycle-save') {
    const ov = el.closest('.sheet-overlay'); if (ov) ov.remove();
    render();
  }
  else if (a === 'pick-headsup') {
    creating.headsUpMinutes = Number(el.dataset.mins) || 0;
    render();
  }
  else if (a === 'reflect-span') {
    reflectSpan = el.dataset.span || 'week';
    reflectOffset = 0;
    render();
  }
  else if (a === 'reflect-earlier') {
    reflectOffset -= 1;
    render();
  }
  else if (a === 'reflect-later') {
    if (reflectOffset < 0) reflectOffset += 1;
    render();
  }
  else if (a === 'audition-due') {
    speech.say(speech.auditionDue(), true, null, { skipEarcon: true });
    toast(`Auditioning ${speech.personality().name}'s reminder style`);
  }
  else if (a === 'pick-soundscape') {
    focusEngine.playSoundscape(el.dataset.sound);
    render();
  }
  else if (a === 'pick-focus-duration') {
    const mins = parseInt(el.dataset.min, 10);
    focusEngine.initialSec = mins * 60;
    if (focusEngine.state === 'stopped') focusEngine.timerSec = mins * 60;
    render();
  }
  else if (a === 'focus-start') {
    const input = document.getElementById('focusPageTimeInput');
    if (input) commitFocusInputTime(input);
    focusEngine.start(null, focusEngine.activeType);
    render();
    acknowledgeAction('focusStart');
  }
  else if (a === 'focus-pause') {
    focusEngine.pause();
    render();
    acknowledgeAction('focusPause');
  }
  else if (a === 'focus-resume') {
    focusEngine.resume();
    render();
    acknowledgeAction('focusResume');
  }
  else if (a === 'focus-stop') {
    focusEngine.stop();
    render();
    toast('Focus session ended.');
    acknowledgeAction('focusStop');
  }
});

// input binding (task field survives re-renders)
screensEl.addEventListener('input', e => {
  if (e.target.dataset.actionInput === 'profile-name') {
    profileDraft = e.target.value;
    return;
  }
  if (e.target.dataset.actionInput === 'account-email') {
    accountDraft = e.target.value;
    return;
  }
  if (e.target.dataset.actionInput === 'vault-thought') {
    vaultDraft = e.target.value;
    return;
  }
  if (e.target.dataset.actionInput === 'task') {
    creating.task = e.target.value;
    nlpSuggestion = parseNaturalSchedule(e.target.value);
    const wrap = document.getElementById('nlpChipWrap');
    if (wrap) {
      wrap.innerHTML = nlpSuggestion ?
        `<div class="nlp-suggestion-chip" data-action="apply-nlp">${I.sparkle(13)}<span>${T('detected') || 'Detected'}: <strong>${esc(nlpSuggestion.summary)}</strong> · ${T('tapToApply') || 'Tap to apply'}</span></div>` : '';
    }
  }
});

function parseDurationInput(val) {
  if (!val) return null;
  val = String(val).trim().toLowerCase();
  if (val.includes('h')) {
    const hrs = parseFloat(val.replace(/[^0-9.]/g, ''));
    if (!isNaN(hrs) && hrs > 0) return Math.round(hrs * 3600);
  }
  if (val.includes(':')) {
    const parts = val.split(':');
    const mins = parseInt(parts[0], 10) || 0;
    const secs = parseInt(parts[1], 10) || 0;
    const total = mins * 60 + secs;
    return total > 0 ? total : 60;
  }
  const num = parseFloat(val.replace(/[^0-9.]/g, ''));
  if (!isNaN(num) && num > 0) {
    return Math.round(num * 60);
  }
  return null;
}

function commitFocusInputTime(input) {
  if (!input) return;
  const parsed = parseDurationInput(input.value);
  if (parsed && parsed > 0) {
    focusEngine.initialSec = parsed;
    if (focusEngine.state === 'stopped') {
      focusEngine.timerSec = parsed;
    }
    input.value = focusEngine.fmt(focusEngine.timerSec);
    const curMin = Math.round(parsed / 60);
    document.querySelectorAll('[data-action="pick-focus-duration"]').forEach(chip => {
      const m = parseInt(chip.dataset.min, 10);
      chip.classList.toggle('selected', m === curMin && parsed % 60 === 0);
    });
  } else {
    input.value = focusEngine.fmt(focusEngine.timerSec);
  }
}

screensEl.addEventListener('focusin', e => {
  if (e.target && e.target.id === 'focusPageTimeInput') {
    e.target.select();
    e.target.addEventListener('blur', () => commitFocusInputTime(e.target), { once: true });
  }
});

screensEl.addEventListener('change', e => {
  if (e.target && e.target.id === 'focusPageTimeInput') {
    commitFocusInputTime(e.target);
  }
});

screensEl.addEventListener('keydown', e => {
  if (e.target && e.target.id === 'focusPageTimeInput' && e.key === 'Enter') {
    commitFocusInputTime(e.target);
    e.target.blur();
  }
});

const devEl = document.getElementById('device');
if (devEl) {
  devEl.addEventListener('click', e => {
    if (focusMiniJustDragged) return;
    const mini = e.target.closest('#focusMiniBar');
    if (!mini) return;
    const el = e.target.closest('[data-action]');
    if (el && mini.contains(el)) {
      const a = el.dataset.action;
      if (a === 'open-focus' || a === 'nav-focus') go('focus');
      else if (a === 'focus-pause') focusEngine.pause();
      else if (a === 'focus-resume') focusEngine.resume();
      else if (a === 'focus-stop') {
        focusEngine.stop();
        toast('Focus session ended.');
      }
    } else {
      go('focus');
    }
  });
}

// active takeover screen actions handled by the main delegation above

function buildNotificationBody(r) {
  const l = state.settings.lang || 'en';
  const isAction = isActionVerbTask(r.task, l);
  const t = fmtTime(r.when);
  const f = isAction ? r.task.charAt(0).toLowerCase() + r.task.slice(1) : r.task;
  if (l === 'es') {
    return isAction ? `Son las ${t}. Hora de ${f}.` : `Son las ${t}. ${r.task}.`;
  }
  if (l === 'fr') {
    return isAction ? `Il est ${t}. L'heure de ${f}.` : `Il est ${t}. ${r.task}.`;
  }
  if (l === 'de') {
    return isAction ? `Es ist ${t}. Zeit für: ${r.task}.` : `Es ist ${t}. ${r.task}.`;
  }
  if (l === 'pt') {
    return isAction ? `São ${t}. Hora de ${f}.` : `São ${t}. ${r.task}.`;
  }
  return isAction ? `Hey, it's ${t}. Time to ${f}.` : `Hey, it's ${t}. ${r.task}.`;
}

function notifyIfNeeded(r) {
  if (!state.settings.notifications) return;
  if (document.visibilityState === 'visible') return;

  const LN = window.Capacitor?.Plugins?.LocalNotifications;
  if (LN && typeof LN.schedule === 'function') {
    scheduleNativeReminder(r);
    return;
  }

  const title = 'Myngian';
  const options = {
    body: buildNotificationBody(r),
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    tag: `reminder-${r.id}`,
    renotify: true,
    requireInteraction: true,
    vibrate: [200, 100, 200],
    data: { id: r.id }
  };

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready.then(reg => {
      reg.showNotification(title, options).catch(() => fallbackNotif(title, options, r));
    }).catch(() => fallbackNotif(title, options, r));
  } else {
    fallbackNotif(title, options, r);
  }
}

function fallbackNotif(title, options, r) {
  try {
    const notif = new Notification(title, options);
    notif.onclick = () => {
      window.focus();
      state.activeId = r.id;
      active = r;
      openActive(r);
    };
  } catch (e) {}
}

if ('serviceWorker' in navigator) {
  const nativeShell = !!(window.Capacitor && (typeof window.Capacitor.isNativePlatform !== 'function' || window.Capacitor.isNativePlatform()));
  if (nativeShell) {
    /* A stale worker inside the Android WebView can keep serving an old shell
       and make a fresh install look like it never opened. */
    navigator.serviceWorker.getRegistrations().then(regs => {
      regs.forEach(reg => { try { reg.unregister(); } catch (e) {} });
    }).catch(() => {});
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
  navigator.serviceWorker.addEventListener('message', e => {
    if (e.data && e.data.type === 'OPEN_REMINDER' && e.data.id) {
      const r = find(e.data.id);
      if (r) {
        state.activeId = r.id;
        active = r;
        openActive(r);
      }
    }
  });
}

/* ---------- hardware back, swipe back, keyboard & typing feel ---------- */
function closeTopOverlay() {
  const ovs = Array.from(document.querySelectorAll('#overlays > .sheet-overlay, #overlays > .clock-overlay'));
  if (!ovs.length) return false;
  const el = ovs[ovs.length - 1];
  el.remove();
  if (el.classList.contains('clock-overlay')) { dateState = null; clockState = null; }
  return true;
}
window.addEventListener('popstate', () => {
  const d = histD();
  if (closeTopOverlay()) {            // back closes a sheet before leaving the screen
    pushHist();                       // stay here, and keep back working
    return;
  }
  if (d < navStack.length - 1) {      // land exactly on the screen that entry owns
    while (navStack.length - 1 > d) navStack.pop();
    render('back');
  } else if (d > navStack.length - 1) {
    /* a forward jump into a stale entry: keep the entry honest */
    try { history.replaceState({ d: navStack.length - 1 }, ''); } catch (e) {}
  }
  /* at home there is nothing left to pop, the browser leaves the app */
});

/* swipe in from the left edge to go back, like a native gesture */
let swipe = null;
document.addEventListener('touchstart', e => {
  if (navStack.length <= 1 || active || document.querySelector('#overlays > *')) { swipe = null; return; }
  const t = e.touches[0];
  if (!t || t.clientX > 32) { swipe = null; return; }
  swipe = { x0: t.clientX, y0: t.clientY, dx: 0, el: screensEl.querySelector('.screen') };
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (!swipe) return;
  const t = e.touches[0]; if (!t) return;
  const dx = t.clientX - swipe.x0, dy = t.clientY - swipe.y0;
  if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 12) { swipe = null; return; }   // that was a scroll
  if (dx <= 0) return;
  swipe.dx = dx;
  if (swipe.el) { swipe.el.style.transition = 'none'; swipe.el.style.transform = `translateX(${dx}px)`; }
}, { passive: true });
document.addEventListener('touchend', () => {
  if (!swipe) return;
  const s = swipe; swipe = null;
  const el = s.el; if (!el) return;
  if (s.dx > 90) {
    el.style.transition = 'transform .16s ease-out, opacity .16s ease-out';
    el.style.transform = 'translateX(100%)';
    el.style.opacity = '.7';
    setTimeout(() => { el.style.cssText = ''; back(); }, 150);
  } else {
    el.style.transition = 'transform .18s ease-out';
    el.style.transform = 'translateX(0)';
  }
}, { passive: true });
document.addEventListener('touchcancel', () => { swipe = null; }, { passive: true });

/* keep the save dock, sheets and toasts above the on-screen keyboard */
function syncKeyboard() {
  const vv = window.visualViewport;
  const kb = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;
  document.documentElement.style.setProperty('--kb', Math.round(kb) + 'px');
  const dev = document.getElementById('device');
  if (dev) dev.classList.toggle('kb-open', kb > 90);
}
if (window.visualViewport) {
  visualViewport.addEventListener('resize', syncKeyboard);
  visualViewport.addEventListener('scroll', syncKeyboard);
}
screensEl.addEventListener('focusin', e => {
  const t = e.target;
  if (!t || !t.matches || !t.matches('input,textarea')) return;
  setTimeout(() => {
    syncKeyboard();
    if (t.closest('.screen-scroll') && t.scrollIntoView) t.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, 260);
});
screensEl.addEventListener('focusout', () => setTimeout(syncKeyboard, 140));
/* return saves the reminder, like the keyboard's Done key */
screensEl.addEventListener('keydown', e => {
  if (e.key !== 'Enter' || !e.target.dataset) return;
  if (e.target.dataset.actionInput === 'vault-thought') {
    e.preventDefault();
    vaultDraft = e.target.value;
    e.target.blur();
    saveThoughtToVault(vaultDraft);
    return;
  }
  if (e.target.dataset.actionInput !== 'task') return;
  e.preventDefault();
  creating.task = e.target.value;
  e.target.blur();
  saveReminder();
});

/* ---------- boot ---------- */
try {
  if ('Notification' in window && Notification.permission === 'granted') state.settings.notifications = true;
  applyAppearance();
  speech.initNative();
  syncAllNativeReminders();
  restoreVoiceWakeListening();
  refreshNativePermissions();
  if (state.activeId) {
    const savedActive = find(state.activeId);
    if (savedActive && (savedActive.status === 'upcoming' || savedActive.status === 'snoozed')) {
      active = savedActive;
    } else {
      state.activeId = null;
      active = null;
    }
  }
  if (!state.settings.seenOnboarding && !active) {
    navStack = [{ name: 'onboarding', data: { step: 0 } }];
  }
  render();
  syncKeyboard();
  startSplash();
} catch (e) {
  try { render(); } catch (e2) {}
}

function startSplash() {
  let splash = document.getElementById('bootSplash');
  if (!splash) {
    splash = document.createElement('div');
    splash.id = 'bootSplash';
    splash.className = 'splash-screen';
    splash.innerHTML = `${brandSeal(120)}`;
    document.getElementById('device')?.appendChild(splash);
  } else {
    splash.innerHTML = `${brandSeal(120)}`;
  }
  const hold = active ? 400 : 1400;
  setTimeout(() => {
    splash.classList.add('leaving');
    setTimeout(() => {
      splash.remove();
      maybeAskPermissions();
      warmPackedVoice(state.settings.personality || 'warm');
    }, 280);
  }, hold);
}

function restoreVoiceWakeListening() {
  const alarmPlugin = window.Capacitor?.Plugins?.RecallAlarm;
  if (!alarmPlugin || !state.settings?.perms?.voiceWake) return;
  if (typeof alarmPlugin.setVoiceWakeEnabled === 'function') {
    alarmPlugin.setVoiceWakeEnabled({ enabled: true }).catch(() => {});
  }
  if (!dictation) {
    try { alarmPlugin.resumeVoiceWake?.().catch(() => {}); } catch (e) {}
  }
}

function openWakeVoiceCapture() {
  try { window.Capacitor?.Plugins?.RecallAlarm?.ackVoiceWake?.(); } catch (e) {}
  creating = blankCreating();
  nlpSuggestion = null;
  go('create');
  setTimeout(() => startDictation(), 380);
}

// Setup native RecallAlarm full-screen alarm takeover, voice wake, and speech completion listeners
if (window.Capacitor?.Plugins?.RecallAlarm) {
  try {
    const alarmPlugin = window.Capacitor.Plugins.RecallAlarm;
    if (typeof alarmPlugin.addListener === 'function') {
      alarmPlugin.addListener('alarmFired', data => {
        const reminderId = data?.reminderId;
        const quickAction = data?.quickAction || '';
        const nativeSpeaking = !!data?.nativeSpeaking;
        if (reminderId) {
          const r = find(reminderId);
          if (r) {
            if (quickAction === 'done') {
              completeReminder(r.id);
              return;
            }
            if (quickAction === 'snooze') {
              snoozeReminder(r.id, 10 * 6e4, '10 minutes');
              return;
            }
            if (r.status === 'upcoming' || r.status === 'snoozed') {
              if (!active || String(active.id) !== String(r.id)) {
                openActive(r, { nativeSpeaking });
              }
              return;
            }
          }
        }
        tick();
      });

      alarmPlugin.addListener('alarmSpeechDone', data => {
        const reminderId = data?.reminderId;
        if (active && (!reminderId || String(active.id) === String(reminderId))) {
          const spokeTooBriefly = activeNativeSpeech && (Date.now() - activeSpeechStartedAt < 900);
          activeNativeSpeech = false;
          if (spokeTooBriefly) {
            speech.say(speech.dueLine(fmtTime(active.when), active.task), true, () => {
              if (active) startActiveVoiceListener(active);
            }, { overrideAudio: true, skipEarcon: true });
            return;
          }
          setTimeout(() => {
            if (active && (!reminderId || String(active.id) === String(reminderId))) {
              startActiveVoiceListener(active);
            }
          }, 350);
        }
      });

      alarmPlugin.addListener('voiceWakeTriggered', () => {
        openWakeVoiceCapture();
      });
    }
    if (typeof alarmPlugin.consumePendingAlarm === 'function') {
      alarmPlugin.consumePendingAlarm().then(res => {
        if (res?.voiceWake) {
          openWakeVoiceCapture();
          return;
        }
        const reminderId = res?.reminderId;
        const quickAction = res?.quickAction || '';
        const nativeSpeaking = !!res?.nativeSpeaking;
        if (reminderId) {
          const r = find(reminderId);
          if (r) {
            if (quickAction === 'done') {
              completeReminder(r.id);
              return;
            }
            if (quickAction === 'snooze') {
              snoozeReminder(r.id, 10 * 6e4, '10 minutes');
              return;
            }
            if (r.status === 'upcoming' || r.status === 'snoozed') {
              openActive(r, { nativeSpeaking });
            }
          }
        }
      }).catch(() => {});
    }
  } catch (e) {}
}

// Setup Capacitor native notifications click listener
if (window.Capacitor?.Plugins?.LocalNotifications) {
  try {
    window.Capacitor.Plugins.LocalNotifications.addListener('localNotificationActionPerformed', notificationAction => {
      const reminderId = notificationAction?.notification?.extra?.reminderId;
      if (reminderId) {
        const r = find(reminderId);
        if (r) {
          openActive(r);
          return;
        }
      }
      tick();
    });
  } catch (e) {}
}

// First-time permission trigger waits until splash and onboarding are done.
setTimeout(() => { maybeAskPermissions(); }, 1900);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState !== 'visible') return;
  tick();
  restoreVoiceWakeListening();
  refreshNativePermissions();
  warmPackedVoice(state.settings.personality || 'warm');
  if (!active && !document.querySelector('#overlays > *')) render();
});
if (window.Capacitor?.Plugins?.App?.addListener) {
  try {
    window.Capacitor.Plugins.App.addListener('appStateChange', ({ isActive }) => {
      if (isActive) {
        handleSystemThemeChange();
        restoreVoiceWakeListening();
        refreshNativePermissions();
        tick();
        if (!active && !document.querySelector('#overlays > *')) render();
      }
    });
  } catch (e) {}
}
/* keep the greeting / Today / Tomorrow labels honest while the app sits open */
setInterval(() => {
  if (document.visibilityState !== 'visible' || active) return;
  const cur = navStack[navStack.length - 1];
  if (cur && cur.name === 'home' && !document.querySelector('#overlays > *')) render();
}, 30000);
