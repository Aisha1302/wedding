
/* =====================================================
   EDIT THIS BLOCK ONLY — everything else updates itself
   ===================================================== */
const CONFIG = {
  // Event moment (Cairo time is UTC+2 in December)
  eventStart: "2026-12-13T20:00:00+02:00",
  eventEnd: "2026-12-13T23:59:00+02:00",

  names: {
    en: { groom: "Ahmad", bride: "Omnia" },
    ar: { groom: "أحمد", bride: "أمنية" }
  },

  place: { en: "Elysee", ar: "إليزيه" },

  // Google Maps link
  mapUrl: "https://maps.app.goo.gl/aQ2DpEdt9Mk5AP9L6?g_st=aw",

  // WhatsApp number (optional)
  whatsappNumber: "",

  // Gallery photos
  gallery: ["02","01","04","03","06","08","07","10","09","11","12","14","16","17","15","18"]
};


/* ---------- Texts ---------- */
const T = {
  en: {
    intro: "TOGETHER WITH THEIR FAMILIES",
    invite: "invite you to celebrate their wedding",

    countdownTitle: "Counting down to our day",
    days: "Days",
    hours: "Hours",
    minutes: "Minutes",
    seconds: "Seconds",
    today: "The celebration begins tonight ♥",

    saveTitle: "Save the date",
    when: "Date",
    time: "Time",
    where: "Place",

    addCal: "Add to calendar",
    openMap: "Open in Maps",

    galleryTitle: "Our moments",
    gallerySub: "A few memories on the way to forever",

    messageTitle: "Your presence is the greatest gift",
    messageBody: "As we begin this beautiful new chapter together, having you by our side would make our happiness even more complete. We can't wait to share this special day with you and create memories that will last forever.",
    messageSignoff: "With love,",

    thanks: "We can’t wait to celebrate with you",
    langBtn: "العربية",
    locale: "en-GB",
    title: "Wedding Invitation"
  },

  ar: {
    intro: "بكل الحب ندعوكم",
    invite: "لحضور حفل زفافهما",

    countdownTitle: "العد التنازلي ليومنا",
    days: "يوم",
    hours: "ساعة",
    minutes: "دقيقة",
    seconds: "ثانية",
    today: "تبدأ الفرحة الليلة ♥",

    saveTitle: "موعد الحكاية",
    when: "التاريخ",
    time: "الوقت",
    where: "المكان",

    addCal: "أضف إلى التقويم",
    openMap: "افتح الخريطة",

    galleryTitle: "لحظاتنا",
    gallerySub: "بعض ذكرياتنا",

    messageTitle: "وجودكم يجعل يومنا أجمل",
    messageBody: "في بداية حكايتنا الجديدة، نتمنى أن تكونوا معنا لتشاركونا أجمل لحظات العمر، فوجودكم بجانبنا يجعل فرحتنا أكبر واكتمال سعادتنا. ننتظركم بكل الحب لنحتفل معًا بذكرى لا تُنسى.",
    messageSignoff: "بكل الحب،",

    thanks: "في انتظاركم لنحتفل معًا",
    langBtn: "English",
    locale: "ar-EG",
    title: "دعوة زفاف"
  }
};


/* ---------- State ---------- */
let lang = "en";

try {
  lang = localStorage.getItem("lang") || "en";
} catch(e) {}

const $ = s => document.querySelector(s);
const start = new Date(CONFIG.eventStart);


/* ---------- Language ---------- */
function applyLang() {
  const t = T[lang];
  const n = CONFIG.names[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  document.title = `${n.groom} & ${n.bride} — ${t.title}`;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = t[el.dataset.i18n];
  });

  document.querySelectorAll("[data-i18n-ph]").forEach(el => {
    el.placeholder = t[el.dataset.i18nPh];
  });

  $("#groomName").textContent = n.groom;
  $("#brideName").textContent = n.bride;
  $("#footNames").textContent = `${n.groom} & ${n.bride}`;
  $("#langBtn").textContent = t.langBtn;

  const dateFmt = new Intl.DateTimeFormat(t.locale, {
    dateStyle: "full",
    timeZone: "Africa/Cairo"
  });

  const dShort = new Intl.DateTimeFormat(t.locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Cairo"
  });

  const timeFmt = new Intl.DateTimeFormat(t.locale, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Africa/Cairo"
  });

  $("#dateText").textContent = dateFmt.format(start);
  $("#heroDate").textContent = dShort.format(start);
  $("#timeText").textContent = timeFmt.format(start);
  $("#placeText").textContent = CONFIG.place[lang];
  $("#mapBtn").href = CONFIG.mapUrl;

  tick();
}

$("#langBtn").addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";

  try {
    localStorage.setItem("lang", lang);
  } catch(e) {}

  applyLang();
});


/* ---------- Countdown ---------- */
const nf = n => new Intl.NumberFormat(T[lang].locale).format(n);

function tick() {
  let diff = start - new Date();

  if (diff <= 0) {
    $("#cd").hidden = true;
    $("#cdDone").hidden = false;
    return;
  }

  $("#cd").hidden = false;
  $("#cdDone").hidden = true;

  const s = Math.floor(diff / 1000);

  $("#cdD").textContent = nf(Math.floor(s / 86400));
  $("#cdH").textContent = nf(Math.floor(s % 86400 / 3600));
  $("#cdM").textContent = nf(Math.floor(s % 3600 / 60));
  $("#cdS").textContent = nf(s % 60);
}

setInterval(tick, 1000);


/* ---------- Gallery + lightbox ---------- */
const grid = $("#galleryGrid");
const srcs = CONFIG.gallery.map(n => `images/${n}.jpg`);

srcs.forEach((src, i) => {
  const fig = document.createElement("figure");
  fig.className = "reveal";

  fig.innerHTML = `<img src="${src}" alt="" loading="lazy">`;

  fig.addEventListener("click", () => openLb(i));

  grid.appendChild(fig);
});

let cur = 0;

const lb = $("#lb");
const lbImg = $("#lbImg");

function openLb(i) {
  cur = (i + srcs.length) % srcs.length;
  lbImg.src = srcs[cur];
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeLb() {
  lb.hidden = true;
  document.body.style.overflow = "";
}

$("#lbClose").onclick = closeLb;

$("#lbPrev").onclick = e => {
  e.stopPropagation();
  openLb(cur - 1);
};

$("#lbNext").onclick = e => {
  e.stopPropagation();
  openLb(cur + 1);
};

lb.addEventListener("click", e => {
  if (e.target === lb) closeLb();
});

document.addEventListener("keydown", e => {
  if (lb.hidden) return;

  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowRight") openLb(cur + 1);
  if (e.key === "ArrowLeft") openLb(cur - 1);
});

let sx = null;

lb.addEventListener("touchstart", e => {
  sx = e.touches[0].clientX;
}, { passive: true });

lb.addEventListener("touchend", e => {
  if (sx === null) return;

  const dx = e.changedTouches[0].clientX - sx;

  if (Math.abs(dx) > 50) {
    openLb(cur + (dx < 0 ? 1 : -1));
  }

  sx = null;
});


/* ---------- Scroll reveal ---------- */
const io = new IntersectionObserver(es => {
  es.forEach(x => {
    if (x.isIntersecting) {
      x.target.classList.add("in");
      io.unobserve(x.target);
    }
  });
}, { threshold: .15 });

document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay =
    (el.closest(".hero") ? i * 0.18 : 0) + "s";

  io.observe(el);
});


/* ---------- Falling petals ---------- */
(function() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const c = $("#petals");
  const x = c.getContext("2d");

  let W, H, P = [];

  const resize = () => {
    W = c.width = innerWidth;
    H = c.height = innerHeight;
  };

  addEventListener("resize", resize);
  resize();

  const make = init => ({
    x: Math.random() * W,
    y: init ? Math.random() * H : -20,
    s: 6 + Math.random() * 10,
    v: .4 + Math.random() * .9,
    sw: Math.random() * 2 * Math.PI,
    r: Math.random() * Math.PI,
    a: .35 + Math.random() * .4
  });

  for (let i = 0; i < 28; i++) {
    P.push(make(true));
  }

  (function loop() {
    x.clearRect(0, 0, W, H);

    P.forEach((p, i) => {
      p.y += p.v;
      p.sw += .02;
      p.x += Math.sin(p.sw) * .6;
      p.r += .01;

      if (p.y > H + 20) {
        P[i] = make(false);
      }

      x.save();
      x.translate(p.x, p.y);
      x.rotate(p.r);
      x.globalAlpha = p.a;
      x.fillStyle = "#fff";

      x.beginPath();
      x.ellipse(0, 0, p.s * .55, p.s, 0, 0, Math.PI * 2);
      x.fill();

      x.restore();
    });

    requestAnimationFrame(loop);
  })();
})();


/* ---------- Initialize ---------- */
applyLang();
