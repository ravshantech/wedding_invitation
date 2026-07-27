// ── i18n Translations ────────────────────────────────────────────
const translations = {
  en: {
    envInv: "You're Invited", envOpen: "Open",
    navHome: "Home", navStory: "Story", navEvents: "Events", navGallery: "Gallery", navRsvp: "RSVP",
    tagline: "In the Name of Allah, Most Gracious, Most Merciful",
    ceremony: "Nikah &amp; Wedding Celebration",
    dateDay: "Wednesday", dateDaySub: "a blessed day",
    dateMonth: "Aug 26", dateYear: "2026",
    dateTime: "2:00 PM", dateTimeSub: "onwards",
    heroBtn: "RSVP Now",
    scrollText: "Scroll to explore",
    cdTitle: "Counting Down to <em>Our Day</em>",
    cdSub: "Every moment brings us closer to forever",
    cdDays: "Days", cdHours: "Hours", cdMins: "Minutes", cdSecs: "Seconds",
    storyTitle: "Our <em>Story</em>",
    storySub: "&#x201C;وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً&#x201D; &mdash; And He placed between you affection and mercy. (Quran 30:21)",
    tl1y: "The Meeting", tl1h: "Two Worlds Collide",
    tl1p: "Under Allah\u2019s perfect plan, two souls were brought together. What began as a simple encounter blossomed into something neither could have imagined.",
    tl2y: "The Journey", tl2h: "Growing Together",
    tl2p: "Through laughter, learning, and the guidance of faith, Ravshan and Xadichaoy discovered that their hearts were meant to walk the same path.",
    tl3y: "The Proposal", tl3h: "A Promise Made",
    tl3p: "With the blessing of family and the grace of Allah \ufdfd, Ravshan asked Xadichaoy to be his partner in this world and the next. She said yes.",
    tl4y: "August 26, 2026", tl4h: "Forever Begins",
    tl4p: "The Nikah ceremony seals their covenant before Allah \ufdfd. A new chapter, written with love, faith, and gratitude \u2014 begins today.",
    evTitle: "Ceremony <em>Details</em>",
    evSub: "We joyfully invite you to celebrate with us",
    ev1name: "Nikah Ceremony",
    ev1d: "<strong>Date:</strong> Wednesday, August 26, 2026",
    ev1t: "<strong>Time:</strong> 2:00 PM &mdash; Nikah",
    ev1v: "<strong>Venue:</strong> Uzun Jome Mosque",
    ev1dr: "<strong>Dress:</strong> Formal / Traditional",
    ev2name: "Walimah Reception",
    ev2d: "<strong>Date:</strong> Wednesday, August 26, 2026",
    ev2t: "<strong>Time:</strong> 5:00 PM &mdash; 10:00 PM",
    ev2v: "<strong>Venue:</strong> Nabi Ota Restaurant (Pochvon makhalla)",
    ev2dr: "<strong>Dress:</strong> Semi-Formal / Smart Elegant",
    ev3name: "Family Dinner",
    ev3d: "<strong>Date:</strong> Thursday, August 27, 2026",
    ev3t: "<strong>Time:</strong> 7:00 PM &mdash; 11:00 PM",
    ev3v: "<strong>Venue:</strong> Family Residence",
    ev3n: "<strong>Note:</strong> Families &amp; Close Friends",
    galTitle: "Moments &amp; <em>Memories</em>",
    galSub: "Snapshots of our beautiful journey",
    gi1: "Our Beginning", gi2: "With Love", gi3: "Family Blessing", gi4: "Our Journey", gi5: "Forever Yours",
    dcTitle: "Dress <em>Code</em>",
    dcSub: "Dress beautifully as we celebrate this blessed occasion",
    dcMenH: "For the Brothers",
    dcMenP: "Elegant sherwanis, thobes, or formal suits in navy, forest green, gold, or rich earth tones. Traditional Islamic attire is warmly encouraged.",
    dcMenTag: "Modest &amp; Elegant",
    dcWomH: "For the Sisters",
    dcWomP: "Flowing abayas, elegant gowns with hijab, or formal modest attire in mauve, gold, blush, or emerald. Modesty is the jewel of the occasion.",
    dcWomTag: "Modest &amp; Graceful",
    dcNote: "\u2736 Please note this is a halal event \u2014 no alcohol, mixed dancing, or music. Let\u2019s celebrate in the most blessed way. \u2736",
    rsvpTitle: "Kindly <em>RSVP</em>",
    rsvpSub: "Please confirm your attendance by July 31, 2026",
    lName: "Full Name", lPhone: "Phone / WhatsApp", lEvent: "Attending", lCount: "Number of Guests", lMsg: "Your Wishes &amp; Du\u2019a",
    phName: "Your full name", phPhone: "+1 (555) 000-0000", phMsg: "Share your heartfelt du\u2019a and wishes for the couple\u2026",
    optDef: "Select event(s)", optNik: "Nikah Ceremony", optWal: "Walimah Reception", optBoth: "Both Events", optDin: "Family Dinner Only",
    rsvpBtn: "Send RSVP &amp; Wishes \uD83D\uDC8C",
    sucTitle: "JazakAllahu Khayran!",
    sucText: "Your RSVP has been received. We are so excited to celebrate with you. May Allah bless your presence.",
    ftDuaTr: "\u201COur Lord, grant us from among our spouses and offspring comfort to our eyes.\u201D &mdash; Quran 25:74",
    ftCopy: "Crafted with love &amp; faith &middot; August 26, 2026",
    docTitle: "Ravshan & Xadichaoy \u2014 Wedding Invitation",
  },
  uz: {
    envInv: "Taklif Etamiz", envOpen: "Ochish",
    navHome: "Asosiy", navStory: "Hikoya", navEvents: "Tadbirlar", navGallery: "Galereya", navRsvp: "RSVP",
    tagline: "Mehribon va Rahmli Alloh nomi bilan",
    ceremony: "Nikoh va To\u2018y Marosimi",
    dateDay: "Chorshanba", dateDaySub: "muborak kun",
    dateMonth: "26-Avg", dateYear: "2026",
    dateTime: "14:00", dateTimeSub: "dan boshlab",
    heroBtn: "Tasdiqlash",
    scrollText: "Pastga Tushish",
    cdTitle: "Bayram <em>Kunimizgacha</em>",
    cdSub: "Har bir lahza bizni abadiyatga yaqinlashtiradi",
    cdDays: "Kun", cdHours: "Soat", cdMins: "Daqiqa", cdSecs: "Soniya",
    storyTitle: "Bizning <em>Hikoyamiz</em>",
    storySub: "&#x201C;وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً&#x201D; &mdash; Va U sizlar o\u2018rtangizga muhabbat va mehr qo\u2018ydi. (Qur\u2018on 30:21)",
    tl1y: "Tanishuv", tl1h: "Ikki Dunyo Uchrashdi",
    tl1p: "Allohning mukammal rejasi bilan ikki ruh bir-biriga uchrashtirilib qo\u2018yildi. Oddiy bir uchrashuvdan boshlangan bu sarguzasht ikkalasi ham tasavvur qila olmagan narsaga aylandi.",
    tl2y: "Birga Yo\u2018l", tl2h: "Birgalikda O\u2018sish",
    tl2p: "Kulgu, o\u2018rganish va imonning yo\u2018l-yo\u2018rig\u2018i orqali Ravshan va Xadichaoy ularning qalblari bir yo\u2018lda yurishga yaratilganini angladi.",
    tl3y: "Nikoh Taklifi", tl3h: "Berilgan Va\u2018da",
    tl3p: "Oila baraka-duo\u2018si va Alloh \ufdfd marhamati bilan Ravshan Xadichaoyga bu dunyoda ham, oxiratda ham yo\u2018ldosh bo\u2018lishni so\u2018radi. U ha dedi.",
    tl4y: "26-Avgust, 2026", tl4h: "Abadiyat Boshlanadi",
    tl4p: "Nikoh marosimi ularning ahdini Alloh \ufdfd huzurida mustahkamlaydi. Muhabbat, imon va shukr bilan yozilgan yangi bob \u2014 bugun boshlanadi.",
    evTitle: "Marosim <em>Tafsilotlari</em>",
    evSub: "Sizni quvonch bilan taklif etamiz!",
    ev1name: "Nikoh Marosimi",
    ev1d: "<strong>Sana:</strong> Chorshanba, 26-Avgust 2026",
    ev1t: "<strong>Vaqt:</strong> 14:00 \u2014 Nikoh",
    ev1v: "<strong>Joy:</strong> Uzun Jome Masjidi",
    ev1dr: "<strong>Kiyim:</strong> Rasmiy / Milliy",
    ev2name: "Valima Ziyofati",
    ev2d: "<strong>Sana:</strong> Chorshanba, 26-Avgust 2026",
    ev2t: "<strong>Vaqt:</strong> 17:00 \u2014 22:00",
    ev2v: "<strong>Joy:</strong> Nabi Ota Restorani (Pochvon mahallasi)",
    ev2dr: "<strong>Kiyim:</strong> Yarim rasmiy / Nafis",
    ev3name: "Oilaviy Kechki Ovqat",
    ev3d: "<strong>Sana:</strong> Payshanba, 27-Avgust 2026",
    ev3t: "<strong>Vaqt:</strong> 19:00 \u2014 23:00",
    ev3v: "<strong>Joy:</strong> Oilaviy Uy",
    ev3n: "<strong>Eslatma:</strong> Oila va Yaqin Do\u2018stlar",
    galTitle: "Lahzalar va <em>Xotiralar</em>",
    galSub: "Go\u2018zal sayohatimizdan suratlar",
    gi1: "Boshlanish", gi2: "Muhabbat Bilan", gi3: "Oila Duo\u2018si", gi4: "Bizning Yo\u2018limiz", gi5: "Abadiy Seniki",
    dcTitle: "Kiyinish <em>Talabimiz</em>",
    dcSub: "Muborak marosimga go\u2018zal kiyinib kelishingizni so\u2018raymiz!",
    dcMenH: "Birodarlar Uchun",
    dcMenP: "To\u2018 ko\u2018ki, to\u2018q yashil, oltin yoki boy yer ranglarida zamonaviy shervani, jubba yoki rasmiy kostyum. An\u2018anaviy islomiy kiyim kiyish tavsiya etiladi.",
    dcMenTag: "Odobli va Muhtasham",
    dcWomH: "Singillar Uchun",
    dcWomP: "Moviy, oltin, shaftoli yoki zangori rangdagi hijobli oqim abaya, nafis ko\u2018ylaklar yoki rasmiy odobli kiyimlar. Hayo \u2014 marosimning bezagidir.",
    dcWomTag: "Odobli va Nafis",
    dcNote: "\u2736 Eslatma: bu halol tadbirdir \u2014 alkogol, aralash raqslar yoki musiqa yo\u2018q. Keling, eng muborak tarzda nishonlaymiz. \u2736",
    rsvpTitle: "Tashrifni <em>Tasdiqlang</em>",
    rsvpSub: "Iltimos, 2026-yil 31-iyulgacha ishtirokingizni tasdiqlang",
    lName: "To\u2018liq Ism", lPhone: "Telefon / WhatsApp", lEvent: "Qatnashish", lCount: "Mehmonlar Soni", lMsg: "Tilak va Du\u2018olaringiz",
    phName: "To\u2018liq ismingiz", phPhone: "+998 (90) 000-0000", phMsg: "Juft uchun samimiy du\u2018o va tilaklaringizni yozing\u2026",
    optDef: "Tadbirni tanlang", optNik: "Nikoh Marosimi", optWal: "Valima Ziyofati", optBoth: "Ikkalasi ham", optDin: "Faqat Oilaviy Kechki Ovqat",
    rsvpBtn: "RSVP va Tilaklar Yuborish \uD83D\uDC8C",
    sucTitle: "JazakAllahu Khayran!",
    sucText: "RSVP qabul qilindi. Siz bilan birga nishonlashdan juda xursandmiz. Alloh sizni muborak qilsin.",
    ftDuaTr: "\u201CEy Rabbimiz, bizga juftlarimiz va zurriyotlarimizdan ko\u2018zlarimizning quvonchi bo\u2018ladigan farzandlar ato et.\u201D \u2014 Qur\u2018on 25:74",
    ftCopy: "Muhabbat va imon bilan yaratildi &middot; 26-Avgust, 2026",
    docTitle: "Ravshan va Xadichaoy \u2014 To\u2018y Taklifi",
  }
};

let currentLang = 'uz';

function setLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  const q = (sel) => document.querySelector(sel);
  const qa = (sel) => document.querySelectorAll(sel);

  document.documentElement.lang = lang === 'uz' ? 'uz' : 'en';
  document.title = t.docTitle;

  // Envelope Overlay
  const envOpenEl = q('#env-open-text');
  if (envOpenEl) envOpenEl.textContent = t.envOpen;

  // Hero
  q('.hero-tagline').textContent = t.tagline;
  q('.ceremony-title').innerHTML = t.ceremony;
  const dateItems = qa('.date-item');
  dateItems[0].querySelector('.date-num').textContent = t.dateDay;
  dateItems[0].querySelector('.date-sub').textContent = t.dateDaySub;
  dateItems[1].querySelector('.date-num').textContent = t.dateMonth;
  dateItems[1].querySelector('.date-sub').textContent = t.dateYear;
  dateItems[2].querySelector('.date-num').textContent = t.dateTime;
  dateItems[2].querySelector('.date-sub').textContent = t.dateTimeSub;
  q('.hero-cta').textContent = t.heroBtn;
  const scrollTextEl = q('#scroll-text');
  if (scrollTextEl) scrollTextEl.textContent = t.scrollText;

  // Countdown
  q('#countdown .section-title').innerHTML = t.cdTitle;
  q('#countdown .section-sub').textContent = t.cdSub;
  const cdLabels = qa('.cd-label');
  cdLabels[0].textContent = t.cdDays; cdLabels[1].textContent = t.cdHours;
  cdLabels[2].textContent = t.cdMins; cdLabels[3].textContent = t.cdSecs;

  // Story
  q('#story .section-title').innerHTML = t.storyTitle;
  q('#story .section-sub').innerHTML = t.storySub;
  const tl = qa('.tl-content');
  tl[0].querySelector('.tl-year').textContent = t.tl1y;
  tl[0].querySelector('h3').textContent = t.tl1h;
  tl[0].querySelector('p').textContent = t.tl1p;
  tl[1].querySelector('.tl-year').textContent = t.tl2y;
  tl[1].querySelector('h3').textContent = t.tl2h;
  tl[1].querySelector('p').textContent = t.tl2p;
  tl[2].querySelector('.tl-year').textContent = t.tl3y;
  tl[2].querySelector('h3').textContent = t.tl3h;
  tl[2].querySelector('p').textContent = t.tl3p;
  tl[3].querySelector('.tl-year').textContent = t.tl4y;
  tl[3].querySelector('h3').textContent = t.tl4h;
  tl[3].querySelector('p').textContent = t.tl4p;

  // Events
  q('#events .section-title').innerHTML = t.evTitle;
  q('#events .section-sub').textContent = t.evSub;
  const ev = qa('.event-card');
  ev[0].querySelector('.event-name').textContent = t.ev1name;
  const ev1d = ev[0].querySelectorAll('.event-detail');
  ev1d[0].innerHTML = t.ev1d; ev1d[1].innerHTML = t.ev1t; ev1d[2].innerHTML = t.ev1v; ev1d[3].innerHTML = t.ev1dr;
  ev[1].querySelector('.event-name').textContent = t.ev2name;
  const ev2d = ev[1].querySelectorAll('.event-detail');
  ev2d[0].innerHTML = t.ev2d; ev2d[1].innerHTML = t.ev2t; ev2d[2].innerHTML = t.ev2v; ev2d[3].innerHTML = t.ev2dr;
  ev[2].querySelector('.event-name').textContent = t.ev3name;
  const ev3d = ev[2].querySelectorAll('.event-detail');
  ev3d[0].innerHTML = t.ev3d; ev3d[1].innerHTML = t.ev3t; ev3d[2].innerHTML = t.ev3v; ev3d[3].innerHTML = t.ev3n;

  // Wishes Wall — titles updated via window.setLanguage patch in wishes section
  // Dress Code
  q('#dresscode .section-title').innerHTML = t.dcTitle;
  q('#dresscode .section-sub').textContent = t.dcSub;
  const dc = qa('.dresscode-card');
  dc[0].querySelector('h3').textContent = t.dcMenH;
  dc[0].querySelector('p').textContent = t.dcMenP;
  dc[0].querySelector('.dc-tag').innerHTML = t.dcMenTag;
  dc[1].querySelector('h3').textContent = t.dcWomH;
  dc[1].querySelector('p').textContent = t.dcWomP;
  dc[1].querySelector('.dc-tag').innerHTML = t.dcWomTag;
  q('.dc-note').textContent = t.dcNote;

  // RSVP
  q('#rsvp .section-title').innerHTML = t.rsvpTitle;
  q('#rsvp .section-sub').textContent = t.rsvpSub;
  const labels = qa('.form-group label');
  labels[0].textContent = t.lName; labels[1].textContent = t.lPhone;
  labels[2].textContent = t.lEvent; labels[3].textContent = t.lCount; labels[4].textContent = t.lMsg;
  q('#guest-name').placeholder = t.phName;
  q('#guest-phone').placeholder = t.phPhone;
  q('#guest-message').placeholder = t.phMsg;
  const opts = q('#guest-event').options;
  opts[0].text = t.optDef; opts[1].text = t.optNik; opts[2].text = t.optWal;
  opts[3].text = t.optBoth; opts[4].text = t.optDin;
  q('.rsvp-btn').innerHTML = t.rsvpBtn;
  q('.rsvp-success h3').textContent = t.sucTitle;
  q('.rsvp-success p').textContent = t.sucText;

  // Footer
  q('.footer-dua-trans').innerHTML = t.ftDuaTr;
  q('.footer-copy').innerHTML = t.ftCopy;

  // Button active state
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-uz').classList.toggle('active', lang === 'uz');

  // Persist choice
  localStorage.setItem('wedding-lang', lang);

  // Bottom Nav
  const nh = document.getElementById('nav-text-home');
  const ns = document.getElementById('nav-text-story');
  const ne = document.getElementById('nav-text-events');
  const ng = document.getElementById('nav-text-gallery');
  const nr = document.getElementById('nav-text-rsvp');

  if (nh) nh.textContent = t.navHome;
  if (ns) ns.textContent = t.navStory;
  if (ne) ne.textContent = t.navEvents;
  if (ng) ng.textContent = t.navGallery;
  if (nr) nr.textContent = t.navRsvp;
}

// Auto-initialize default language on load
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('wedding-lang');
  setLanguage(saved ? saved : currentLang);
});

// ── Particle System ──────────────────────────────────────────────

const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let W, H;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

function randomBetween(a, b) { return a + Math.random() * (b - a); }

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = randomBetween(0, W);
    this.y = randomBetween(0, H);
    this.size = randomBetween(0.5, 2.5);
    this.speedX = randomBetween(-0.3, 0.3);
    this.speedY = randomBetween(-0.6, -0.1);
    this.opacity = randomBetween(0.1, 0.7);
    this.opacityDir = randomBetween(-0.005, 0.005);
    this.gold = Math.random() > 0.6;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    this.opacity += this.opacityDir;
    if (this.opacity <= 0.05 || this.opacity >= 0.75) this.opacityDir *= -1;
    if (this.y < -10 || this.x < -10 || this.x > W + 10) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.gold
      ? `rgba(201,149,42,${this.opacity})`
      : `rgba(245,208,110,${this.opacity * 0.5})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function animateParticles() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animateParticles);
}
animateParticles();


// ── Countdown Timer ──────────────────────────────────────────────
const weddingDate = new Date('2026-08-26T14:00:00');

function updateCountdown() {
  const now = new Date();
  const diff = weddingDate - now;
  if (diff <= 0) {
    document.getElementById('cd-days').textContent = '00';
    document.getElementById('cd-hours').textContent = '00';
    document.getElementById('cd-mins').textContent = '00';
    document.getElementById('cd-secs').textContent = '00';
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(d).padStart(2, '0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
}
updateCountdown();
setInterval(updateCountdown, 1000);


// ── Scroll Reveal ────────────────────────────────────────────────
const revealEls = document.querySelectorAll(
  '.event-card, .timeline-item, .countdown-card, .dresscode-card, .rsvp-form, .tl-content'
);
revealEls.forEach(el => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ── RSVP Form ────────────────────────────────────────────────────
const form = document.getElementById('rsvpForm');
const successMsg = document.getElementById('rsvpSuccess');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = form.querySelector('.rsvp-btn');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    form.style.display = 'none';
    successMsg.classList.add('show');
  }, 1200);
});


// ── Smooth active nav highlight ───────────────────────────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    const bottom = top + sec.offsetHeight;
    if (scrollY >= top && scrollY < bottom) {
      document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.classList.toggle('active-link', a.getAttribute('href') === '#' + sec.id);
      });
    }
  });
}, { passive: true });

// ── Init language from localStorage ─────────────────────────────
const savedLang = localStorage.getItem('wedding-lang') || 'en';
setLanguage(savedLang);

// ════════════════════════════════════════════════════════════════
//  INTERACTIVITY
// ════════════════════════════════════════════════════════════════

// ── 1. Scroll Progress Bar ───────────────────────────────────────
const progressBar = document.createElement('div');
progressBar.className = 'scroll-progress';
document.body.prepend(progressBar);
window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight) * 100;
  progressBar.style.width = Math.min(pct, 100) + '%';
}, { passive: true });

// ── 2. Gold Cursor Sparkle Trail ─────────────────────────────────
let lastSparkle = 0;
document.addEventListener('mousemove', (e) => {
  const now = Date.now();
  if (now - lastSparkle < 40) return;
  lastSparkle = now;
  const size = Math.random() * 7 + 3;
  const dot = document.createElement('div');
  dot.className = 'cursor-sparkle';
  dot.style.cssText = `left:${e.clientX - size / 2}px;top:${e.clientY - size / 2}px;width:${size}px;height:${size}px`;
  document.body.appendChild(dot);
  setTimeout(() => dot.remove(), 820);
});

// ── 3. Hero Parallax on Mouse Move ───────────────────────────────
const heroEl = document.querySelector('.hero');
const nameLeft = document.querySelectorAll('.name-block')[0];
const nameRight = document.querySelectorAll('.name-block')[1];
const bismWrap = document.querySelector('.bismillah-wrap');
const crescentEl = document.querySelector('.crescent-star svg');

heroEl.addEventListener('mousemove', (e) => {
  const cx = window.innerWidth / 2, cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;
  nameLeft.style.transform = `translateX(${-dx * 14}px) translateY(${dy * 7}px)`;
  nameRight.style.transform = `translateX(${dx * 14}px) translateY(${dy * 7}px)`;
  bismWrap.style.transform = `translateY(${dy * -10}px)`;
  if (crescentEl) crescentEl.style.transform = `rotate(${dx * 20}deg) scale(${1 + Math.abs(dy) * 0.1})`;
});
heroEl.addEventListener('mouseleave', () => {
  nameLeft.style.transform = nameRight.style.transform = bismWrap.style.transform = '';
  if (crescentEl) crescentEl.style.transform = '';
});

// ── 4. 3D Tilt on Cards ──────────────────────────────────────────
function addTilt(sel, intensity = 10) {
  document.querySelectorAll(sel).forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * intensity}deg) rotateX(${-y * intensity}deg) translateZ(8px)`;
      card.style.transition = 'transform 0.1s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.5s ease, border-color 0.35s, box-shadow 0.35s';
      card.style.transform = '';
    });
  });
}
addTilt('.event-card', 10);
addTilt('.countdown-card', 8);
addTilt('.dresscode-card', 8);

// ── 5. Wishes Wall ───────────────────────────────────────────────

/* ── Pre-seeded family blessings ── */
const SEED_WISHES = [
  {
    name: 'Madina xola',
    relation: { en: "Groom's Mother", uz: "Kuyovning onasi" },
    text: {
      en: 'My dearest Ravshan, watching you grow into this magnificent man has been the greatest honour of my life. And Xadichaoy, from the moment I met you I felt Allah ﷻ had chosen someone truly precious for my son. May He fill your home with unwavering faith, endless laughter, and the sweetest love that deepens with every sunrise. You are in every du\'a I make — always.',
      uz: 'Aziz o\'g\'lim Ravshan, sening bu ulug\'vor insonga aylanishingni kuzatish hayotimning eng buyuk sharafidir. Xadichaoy, seni birinchi ko\'rganimda Alloh ﷻ o\'g\'lim uchun chinakam qadrli jufti halol bo\'lishingni his qildim. Alloh uyingizni to\'liq imon, cheksiz baxt va go\'zal muhabbat bilan to\'ldirsin. Sizni haqqingizga doimo duodaman.'
    },
    emoji: '🤍',
    time: 'Aug 20, 2026',
  },
  {
    name: 'Shukrulloh',
    relation: { en: "Groom's Brother", uz: "Kuyovning akasi" },
    text: {
      en: 'Little bro, I\'ve watched you navigate life with quiet strength and grace — and I couldn\'t be more proud to stand beside you today. Xadichaoy, welcome to our wonderful family. You bring out the very best in him, and that\'s all a brother could ever ask for. May Allah ﷻ bless this union with barakah that echoes through generations. To forever, brother.',
      uz: 'Ukaginam, sen hayotni viqor va halimlik bilan bosib o\'tishingni ko\'rib keldim — va bugun yoningda turishdan faxrlanmoqdaman. Xadichaoy, bizning ajoyib oilamizga xush kelibsiz. Alloh ﷻ bu nikohni avlodlarga yang\'raydigan baraka bilan siylasın. Abadiyatga, uka.'
    },
    emoji: '🎉',
    time: 'Aug 21, 2026',
  },
  {
    name: 'Mushtariy',
    relation: { en: "Groom's Niece", uz: "Kuyovning jiyani" },
    text: {
      en: 'Uncle Ravshan, you are the coolest uncle in the whole world!! And Xadichaoy xola, you are SO beautiful and so kind 🌸 I am SO happy you are joining our family! Inshallah I will dance at your walimah and make everyone smile. I love you both SO much! 💛⭐',
      uz: 'Ravshan amaki, siz dunyodagi eng zo\'r amakisiz!! Xadichaoy xola esa, siz JUDA chiroylisiz va mehribonsiz 🌸 Siz oilamizga qo\'shilayotganingizdan JUDA xursandman! Inshallah valimangizda raqsga tushib hammani kuldiraman. Sizlarni JUDA yaxshi ko\'raman! 💛⭐'
    },
    emoji: '🌸',
    time: 'Aug 22, 2026',
  },
  {
    name: 'Rahima',
    relation: { en: "Groom's Aunt", uz: "Kuyovning xolasi" },
    text: {
      en: 'SubhanAllah, what a blessed day this is. Ravshan, we have watched you since you were a child running through this family with your big heart — and today that heart has found its home. Xadichaoy, may you be the light that guides him and the peace he returns to every evening. May Allah ﷻ grant you righteous children, a home full of mercy, and a bond that only grows stronger until Jannah. Ameen.',
      uz: 'SubhanAllah, qanday muborak kun. Ravshan, seni bolaligingdan keng qalbing bilan oila ichida yugurib yurganingni ko\'rib keldik — va bugun o\'sha qalb o\'z uyini topdi. Xadichaoy, sen uni kunduzi yorituvchi nuri va kechasi sakinati bo\'lgaysan. Alloh ﷻ sizlarga solih farzandlar, rahmatga to\'la uy va jannatga yetaklab boruvchi muhabbat nasib etsin. Omin 🤲.'
    },
    emoji: '🌹',
    time: 'Aug 22, 2026',
  },
  {
    name: 'Mohigul',
    relation: { en: "Bride's Aunt", uz: "Kelinning xolasi" },
    text: {
      en: 'My Xadichaoy jaan, from the day you were born you carried a light that warmed every room you entered. Ravshan, you are receiving not just a wife but a treasure this family has cherished and prayed over for years. Guard her heart with gentleness, honour her with patience, and together walk the sirat that leads to Allah ﷻ. This aunt\'s du\'a is always with you — may your love be a garden that never stops blooming. ',
      uz: 'Xadichaoyim jonim, tug\'ilgan kuningdan boshlab kirib kelgan har xonani isituvchi nur olib yurding. Ravshan, sen nafaqat soliha rafiqani, balki bu oilani yillar davomida ardoqlab, duo qiladigan xazinani olayapsiz. Uning qalbini muloyimlik bilan asra, sabr bilan izzatlа, va birgalikda Alloh ﷻ ga eltuvchi sirotdan yuring. Xolaning duosi har doim siz bilan — muhabbatingiz hech gullashni to\'xtamaydigan bog\'cha bo\'lsin. '
    },
    emoji: '🪷',
    time: 'Aug 23, 2026',
  },
];

/* ── Expand modal (singleton) ── */
const wishExpand = document.createElement('div');
wishExpand.className = 'wish-expand';
wishExpand.id = 'wishExpand';
wishExpand.innerHTML = `
  <div class="wish-expand-inner">
    <button class="wish-expand-close" id="weClose">✕</button>
    <span class="wish-expand-quote">\u201C</span>
    <div class="wish-expand-avatar" id="weAvatar"></div>
    <div class="wish-expand-name" id="weName"></div>
    <div class="wish-expand-relation" id="weRelation"></div>
    <p class="wish-expand-text" id="weText"></p>
    <div class="wish-expand-emoji" id="weEmoji"></div>
    <p class="wish-expand-close-hint">Press Esc or click outside to close</p>
  </div>`;
document.body.appendChild(wishExpand);

document.getElementById('weClose').addEventListener('click', () => wishExpand.classList.remove('open'));
wishExpand.addEventListener('click', e => { if (e.target === wishExpand) wishExpand.classList.remove('open'); });

/* ── Build and render a single wish card ── */
function buildWishCard(wish, animDelay = 0) {
  const card = document.createElement('div');
  card.className = 'wish-card reveal';
  card.style.animationDelay = animDelay + 'ms';

  const initials = wish.name.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const relation = typeof wish.relation === 'object'
    ? (wish.relation[currentLang] || wish.relation.en)
    : wish.relation;
  const text = typeof wish.text === 'object'
    ? (wish.text[currentLang] || wish.text.en)
    : wish.text;

  card.innerHTML = `
    <span class="wish-quote-mark">\u201C</span>
    <div class="wish-card-top">
      <div class="wish-avatar">${initials}</div>
      <div class="wish-meta">
        <span class="wish-name">${wish.name}</span>
        <span class="wish-relation">${relation}</span>
      </div>
    </div>
    <p class="wish-text">${text}</p>
    <div class="wish-footer">
      <span class="wish-emoji">${wish.emoji}</span>
      <span class="wish-time">${wish.time}</span>
    </div>`;

  /* Mouse-tracking glow */
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
    card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
  });

  /* Click → expand modal */
  card.addEventListener('click', () => {
    const rel = typeof wish.relation === 'object'
      ? (wish.relation[currentLang] || wish.relation.en) : wish.relation;
    const txt = typeof wish.text === 'object'
      ? (wish.text[currentLang] || wish.text.en) : wish.text;
    document.getElementById('weAvatar').textContent = initials;
    document.getElementById('weName').textContent = wish.name;
    document.getElementById('weRelation').textContent = rel;
    document.getElementById('weText').textContent = txt;
    document.getElementById('weEmoji').textContent = wish.emoji;
    wishExpand.classList.add('open');
    if (navigator.vibrate) navigator.vibrate(20);
  });

  return card;
}

/* ── Load wishes from localStorage + seed ── */
function loadUserWishes() {
  try { return JSON.parse(localStorage.getItem('wedding-wishes') || '[]'); }
  catch { return []; }
}

function saveUserWishes(wishes) {
  localStorage.setItem('wedding-wishes', JSON.stringify(wishes));
}

/* ── Render all wishes into the grid ── */
function renderWishes() {
  const grid = document.getElementById('wishesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const userWishes = loadUserWishes();
  const all = [...SEED_WISHES, ...userWishes];
  all.forEach((wish, i) => {
    const card = buildWishCard(wish, i * 80);
    grid.appendChild(card);
    revealObserver.observe(card);
  });
}

renderWishes();

/* ── Language switch: re-render cards with correct lang ── */
const _origSetLang = setLanguage;
window.setLanguage = function (lang) {
  _origSetLang(lang);
  /* Cal button */
  const calText = document.getElementById('calBtnText');
  if (calText) calText.textContent = lang === 'uz' ? 'Kalendarga qo\u2018shish' : 'Add to Calendar';
  /* Wish button */
  const wishBtn = document.getElementById('wishBtnText');
  if (wishBtn) wishBtn.textContent = lang === 'uz' ? 'Tilak qoldiring' : 'Leave Your Blessing';
  /* Section titles */
  const wt = document.getElementById('wishes-title');
  const ws = document.getElementById('wishes-sub');
  const wm = document.getElementById('wishModalTitle');
  const wms = document.getElementById('wishModalSub');
  if (lang === 'uz') {
    if (wt) wt.innerHTML = 'Tabriklar va <em>Tilaklar</em>';
    if (ws) ws.textContent = 'Yaqinlarimizning samimiy duo\'lari';
    if (wm) wm.textContent = 'Tilak qoldiring';
    if (wms) wms.textContent = 'Duoingiz eng katta sovg\'a';
  } else {
    if (wt) wt.innerHTML = 'Blessings &amp; <em>Wishes</em>';
    if (ws) ws.textContent = "Heartfelt du'as from those we love most";
    if (wm) wm.textContent = 'Leave a Blessing';
    if (wms) wms.textContent = "Your du'a is the greatest gift";
  }
  /* Re-render cards for new lang */
  renderWishes();
};

/* ── Wish submission modal ── */
const wishModal = document.getElementById('wishModal');
const openWishModal = document.getElementById('openWishModal');
const wishModalClose = document.getElementById('wishModalClose');
const wishForm = document.getElementById('wishForm');
const wishMessage = document.getElementById('wish-message');
const wishCharCount = document.getElementById('wishCharCount');

function openWishDialog() {
  wishModal.classList.add('open');
  document.getElementById('wish-name').focus();
  if (navigator.vibrate) navigator.vibrate(15);
}

openWishModal.addEventListener('click', openWishDialog);
wishModalClose.addEventListener('click', () => wishModal.classList.remove('open'));
wishModal.addEventListener('click', e => { if (e.target === wishModal) wishModal.classList.remove('open'); });

wishMessage.addEventListener('input', () => {
  wishCharCount.textContent = wishMessage.value.length + ' / 220';
});

wishForm.addEventListener('submit', e => {
  e.preventDefault();
  const nameVal = document.getElementById('wish-name').value.trim();
  const relVal = document.getElementById('wish-relation').value.trim();
  const msgVal = wishMessage.value.trim();
  if (!nameVal || !msgVal) return;

  const btn = document.getElementById('wishSubmitBtn');
  btn.disabled = true;
  btn.textContent = currentLang === 'uz' ? 'Yuborilmoqda…' : 'Sending…';

  setTimeout(() => {
    const now = new Date();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const newWish = {
      name: nameVal,
      relation: relVal || (currentLang === 'uz' ? 'Mehmon' : 'Guest'),
      text: msgVal,
      emoji: ['🌸', '💛', '✨', '🤍', '🌿', '💫', '⭐', '🕌'][Math.floor(Math.random() * 8)],
      time: monthNames[now.getMonth()] + ' ' + now.getDate() + ', ' + now.getFullYear(),
    };

    const userWishes = loadUserWishes();
    userWishes.push(newWish);
    saveUserWishes(userWishes);

    renderWishes();

    /* Scroll to new card */
    setTimeout(() => {
      const cards = document.querySelectorAll('.wish-card');
      if (cards.length) {
        const last = cards[cards.length - 1];
        last.classList.add('new-wish');
        last.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 120);

    /* Reset form */
    wishForm.reset();
    wishCharCount.textContent = '0 / 220';
    btn.disabled = false;
    btn.textContent = currentLang === 'uz' ? 'Tilak yuborish 💛' : 'Send Blessing 💛';
    wishModal.classList.remove('open');

    showToast(currentLang === 'uz' ? '🤲 Tilagingiz qabul bo\'ldi!' : '🤲 Your blessing was added!');
    setTimeout(burstPetals, 200);
  }, 900);
});

/* Escape closes all modals */
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    wishModal.classList.remove('open');
    wishExpand.classList.remove('open');
  }
});

// ── 6. Rose Petal / Star Burst on RSVP Success ───────────────────
const petalEmojis = ['🌸', '✨', '🌹', '⭐', '💫', '🌙', '🕌', '🤍', '💛', '🌿'];
function burstPetals() {
  for (let i = 0; i < 45; i++) {
    setTimeout(() => {
      const p = document.createElement('div');
      p.className = 'petal';
      p.textContent = petalEmojis[Math.floor(Math.random() * petalEmojis.length)];
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = (Math.random() * 2.5 + 2) + 's';
      p.style.fontSize = (Math.random() * 16 + 10) + 'px';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 5000);
    }, i * 70);
  }
}
document.getElementById('rsvpForm').addEventListener('submit', () => {
  setTimeout(burstPetals, 1250);
});

// ── 7. Venue Copy to Clipboard ───────────────────────────────────
const toast = document.createElement('div');
toast.className = 'copy-toast';
document.body.appendChild(toast);

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('.event-card').forEach(card => {
  const details = card.querySelectorAll('.event-detail');
  if (details[2]) {
    details[2].classList.add('venue-copy');
    details[2].addEventListener('click', () => {
      const raw = details[2].textContent.replace(/^(Venue|Joy)\s*:\s*/i, '').trim();
      navigator.clipboard.writeText(raw).then(() => {
        showToast(currentLang === 'uz' ? '📋 Manzil nusxalandi!' : '📋 Venue copied to clipboard!');
      }).catch(() => showToast('📋 ' + raw));
    });
  }
});

// ── 8. Add to Calendar (ICS Download) ───────────────────────────
function buildICS() {
  return [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ravshan & Xadichaoy Wedding//EN',
    'BEGIN:VEVENT',
    'UID:ravshan-xadichaoy-2026@wedding',
    'DTSTART:20260826T090000Z',
    'DTEND:20260826T170000Z',
    'SUMMARY:Ravshan & Xadichaoy — Nikah & Walimah',
    'DESCRIPTION:You are invited to the Nikah and Walimah of Ravshan and Xadichaoy.',
    'LOCATION:Uzun Jome Mosque',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
}

const calWrap = document.createElement('div');
calWrap.className = 'add-cal-wrap';
const calBtn = document.createElement('button');
calBtn.className = 'add-cal-btn';
calBtn.id = 'addCalBtn';
calBtn.innerHTML = `
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0">
    <rect x="3" y="4" width="18" height="18" rx="2"/>
    <line x1="16" y1="2" x2="16" y2="6"/>
    <line x1="8" y1="2" x2="8" y2="6"/>
    <line x1="3" y1="10" x2="21" y2="10"/>
    <line x1="8" y1="14" x2="8" y2="14" stroke-width="2.5"/>
    <line x1="12" y1="14" x2="12" y2="14" stroke-width="2.5"/>
    <line x1="16" y1="14" x2="16" y2="14" stroke-width="2.5"/>
    <line x1="8" y1="18" x2="8" y2="18" stroke-width="2.5"/>
    <line x1="12" y1="18" x2="12" y2="18" stroke-width="2.5"/>
  </svg>
  <span id="calBtnText">Add to Calendar</span>`;
calWrap.appendChild(calBtn);
document.querySelector('#events .container').appendChild(calWrap);

calBtn.addEventListener('click', () => {
  const blob = new Blob([buildICS()], { type: 'text/calendar;charset=utf-8' });
  const a = Object.assign(document.createElement('a'), {
    href: URL.createObjectURL(blob), download: 'ravshan-xadichaoy-wedding.ics'
  });
  a.click();
  showToast(currentLang === 'uz' ? '🗓 Kalendar yuklab olindi!' : '🗓 Calendar event downloaded!');
});


// ── 9. Background Music ──────────────────────────────────────────
const bgMusic = document.getElementById('bg-music');
const musicToggle = document.getElementById('music-toggle');
let isMusicPlaying = false;
let userInteracted = false;

function toggleMusic() {
  if (isMusicPlaying) {
    bgMusic.pause();
    isMusicPlaying = false;
    musicToggle.classList.remove('playing');
  } else {
    bgMusic.play().then(() => {
      isMusicPlaying = true;
      musicToggle.classList.add('playing');
    }).catch(err => console.log('Autoplay blocked', err));
  }
}

musicToggle.addEventListener('click', () => {
  userInteracted = true; // User manually toggled, so don't auto-trigger anymore
  toggleMusic();
});

// ── 10. Envelope Reveal Logic ──────────────────────────────────────
const envelopeOverlay = document.getElementById('envelope-overlay');
const envContainer = document.querySelector('.env-container');
const envSealBtn = document.getElementById('env-seal-btn');

// Lock body initially
document.body.classList.add('locked');

envSealBtn.addEventListener('click', () => {
  // 1. Play music immediately on click (satisfies browser policy)
  userInteracted = true;
  if (!isMusicPlaying) {
    bgMusic.play().then(() => {
      isMusicPlaying = true;
      musicToggle.classList.add('playing');
    }).catch(e => console.log('Audio error:', e));
  }

  // 2. Start envelope animation
  envSealBtn.classList.add('fade-out');
  envContainer.classList.add('is-opening');

  // 3. Wait briefly for flap to open, then fade out overlay
  setTimeout(() => {
    envelopeOverlay.classList.add('hidden');
    // Unlock body scrolling
    document.body.classList.remove('locked');
  }, 900); // 0.9 seconds for seal to fade and flap to open

  // 4. Remove overlay from DOM entirely after fade out
  setTimeout(() => {
    envelopeOverlay.style.display = 'none';
  }, 2400);
});

// ════════════════════════════════════════════════════════════════
//  MOBILE-FIRST TOUCH INTERACTIONS
// ════════════════════════════════════════════════════════════════

const heartEmojis2 = ['💛', '❤️', '🤍', '💫', '✨', '🌙', '🤲', '🌸', '🕌', '⭐'];

function spawnHearts(x, y, count) {
  count = count || 6;
  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'floating-heart';
      h.textContent = heartEmojis2[Math.floor(Math.random() * heartEmojis2.length)];
      const spread = (Math.random() - 0.5) * 90;
      h.style.cssText = 'left:' + (x + spread) + 'px;top:' + (y - 10) + 'px;font-size:' + (Math.random() * 14 + 18) + 'px';
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 1600);
    }, i * 55);
  }
}

// ── A. Double-Tap / Double-Click → Floating Hearts ───────────────
let lastTapM = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTapM < 300 && now - lastTapM > 0) {
    const t = e.changedTouches[0];
    spawnHearts(t.clientX, t.clientY, 8);
    if (navigator.vibrate) navigator.vibrate(25);
  }
  lastTapM = now;
}, { passive: true });
document.addEventListener('dblclick', (e) => { spawnHearts(e.clientX, e.clientY, 6); });

// ── B. Device Orientation Parallax (mobile gyro) ─────────────────
if (window.DeviceOrientationEvent) {
  window.addEventListener('deviceorientation', (e) => {
    if (!nameLeft || !nameRight || !bismWrap) return;
    const gamma = Math.max(-25, Math.min(25, e.gamma || 0));
    const beta = Math.max(-10, Math.min(30, (e.beta || 15) - 15));
    const dx = gamma / 25, dy = beta / 20;
    nameLeft.style.transform = 'translateX(' + (-dx * 10) + 'px) translateY(' + (dy * 5) + 'px)';
    nameRight.style.transform = 'translateX(' + (dx * 10) + 'px) translateY(' + (dy * 5) + 'px)';
    bismWrap.style.transform = 'translateY(' + (dy * -7) + 'px)';
    if (crescentEl) crescentEl.style.transform = 'rotate(' + (dx * 12) + 'deg)';
  }, { passive: true });
}

// ── C. Long-Press Names → Blessing Modal ─────────────────────────
const blessingModal = document.getElementById('blessingModal');
const blessingClose = document.getElementById('blessingClose');
const blessingEnEl = document.querySelector('.blessing-en');
const blessingUzEl = document.querySelector('.blessing-uz');
const namesEl = document.querySelector('.names-container');
let lpTimer = null;

function openBlessing() {
  if (currentLang === 'uz') {
    blessingEnEl.style.display = 'none';
    blessingUzEl.style.display = 'block';
  } else {
    blessingEnEl.style.display = 'block';
    blessingUzEl.style.display = 'none';
  }
  blessingModal.classList.add('open');
  if (navigator.vibrate) navigator.vibrate([20, 60, 20]);
  spawnHearts(window.innerWidth / 2, window.innerHeight / 2, 14);
}

if (namesEl) {
  namesEl.addEventListener('touchstart', () => { lpTimer = setTimeout(openBlessing, 550); }, { passive: true });
  namesEl.addEventListener('touchend', () => clearTimeout(lpTimer), { passive: true });
  namesEl.addEventListener('touchmove', () => clearTimeout(lpTimer), { passive: true });
  namesEl.addEventListener('mousedown', () => { lpTimer = setTimeout(openBlessing, 700); });
  namesEl.addEventListener('mouseup', () => clearTimeout(lpTimer));
  namesEl.addEventListener('mouseleave', () => clearTimeout(lpTimer));
}
if (blessingClose) blessingClose.addEventListener('click', () => blessingModal.classList.remove('open'));
if (blessingModal) blessingModal.addEventListener('click', (e) => { if (e.target === blessingModal) blessingModal.classList.remove('open'); });

// ── D. Swipe Down to Dismiss Wish Expand ─────────────────────────
let lbTouchY = 0;
wishExpand.addEventListener('touchstart', (e) => { lbTouchY = e.touches[0].clientY; }, { passive: true });
wishExpand.addEventListener('touchend', (e) => {
  if (e.changedTouches[0].clientY - lbTouchY > 70) {
    wishExpand.classList.remove('open');
    if (navigator.vibrate) navigator.vibrate(18);
  }
}, { passive: true });

// ── E. Gold Ripple on Buttons ────────────────────────────────────
function addButtonRipple(selector) {
  document.querySelectorAll(selector).forEach(btn => {
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.addEventListener('touchstart', (e) => {
      const r = btn.getBoundingClientRect();
      const t = e.touches[0];
      const rip = document.createElement('span');
      rip.className = 'touch-ripple';
      rip.style.left = (t.clientX - r.left) + 'px';
      rip.style.top = (t.clientY - r.top) + 'px';
      btn.appendChild(rip);
      setTimeout(() => rip.remove(), 700);
    }, { passive: true });
  });
}
addButtonRipple('.hero-cta');
addButtonRipple('.rsvp-btn');
addButtonRipple('.add-cal-btn');
addButtonRipple('.wishes-add-btn');

// ── F. Bottom Nav Active State ────────────────────────────────────
const navSectionIds = ['home', 'story', 'events', 'gallery', 'rsvp'];
const navObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.mob-nav-item').forEach(l => l.classList.remove('active'));
      const lnk = document.getElementById('nav-' + entry.target.id);
      if (lnk) lnk.classList.add('active');
    }
  });
}, { rootMargin: '-35% 0px -35% 0px', threshold: 0 });
navSectionIds.forEach(id => { const el = document.getElementById(id); if (el) navObs.observe(el); });

// ── G. Wishes Swipe Hint Auto-Hide ───────────────────────────────
const swipeHint = document.getElementById('gallerySwipeHint');
const galSection = document.querySelector('.wishes-section');
if (swipeHint && galSection) {
  const hintObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      swipeHint.style.transition = 'opacity 0.5s';
      swipeHint.style.opacity = '1';
      setTimeout(() => { swipeHint.style.opacity = '0'; }, 3000);
    }
  }, { threshold: 0.4 });
  hintObs.observe(galSection);
}

