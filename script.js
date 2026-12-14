// ========== HELPERS ==========
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;
const itemById = Object.fromEntries(ITEMS.map((it) => [it.id, it]));
const navHeight = () => $("#nav").offsetHeight;
const plain = (html) => (html || "").replace(/<[^>]*>/g, "");

let currentLang = "en";
let lenis = null;        // smooth scrolling (set up in initMotion)

// Text for the current language, falling back to English
const t = (key) => LANG[currentLang]?.[key] ?? LANG.en[key];

function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.4 });
  else window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
}

// ========== BUILD: JOURNEY TIMELINE ==========
// Year panels come from YEARS + ITEMS in data.js
// Each card shows its photo as a thumbnail once the file loads; a missing file just leaves the card text-only
function mileHTML(it) {
  const thumb = it.img
    ? `<img class="mile__thumb" src="${it.img}" alt="" onload="this.parentNode.classList.add('has-thumb')" onerror="this.remove()">`
    : "";
  return `<li><button class="mile" type="button" data-item="${it.id}">
    ${thumb}
    <span class="mile__cat" data-i18n="cat.${it.cat}"></span>
    <span class="mile__title" data-i18n="${it.id}.title"></span>
    <span class="mile__plus" aria-hidden="true">+</span>
  </button></li>`;
}

function ticketHTML(year, isNext) {
  const to = isNext
    ? `<div><span data-i18n="ticket.next"></span><b data-i18n="ticket.nextValue"></b></div>`
    : `<div><span data-i18n="ticket.to"></span><b data-i18n="ticket.toValue"></b></div>`;
  return `<div class="ticket ${isNext ? "ticket--next" : ""}">
    <div class="ticket__main">
      <div class="ticket__head mono"><span data-i18n="ticket.boarding"></span><span>${year}</span></div>
      <div class="ticket__route">
        <span class="ticket__code">${isNext ? "PUS" : "LAO"}</span>
        <span class="ticket__plane"></span>
        <span class="ticket__code">${isNext ? "???" : "KOR"}</span>
      </div>
      <div class="ticket__fields">
        <div><span data-i18n="ticket.passenger"></span><b>A. Xayyakham</b></div>
        <div><span data-i18n="ticket.class"></span><b data-i18n="ticket.classValue"></b></div>
        ${isNext ? "" : `<div><span data-i18n="ticket.from"></span><b data-i18n="ticket.fromValue"></b></div>`}
        ${to}
      </div>
    </div>
    <div class="ticket__stub"></div>
  </div>`;
}

function buildTimeline() {
  const track = $("#tlTrack");
  const end = $("#tlEnd");
  const rail = $("#tlRail");

  YEARS.forEach((year, i) => {
    const items = ITEMS.filter((it) => it.year === year);
    const isFirst = i === 0;
    const isLast = i === YEARS.length - 1;
    const feature = items.find((it) => it.img);

    let visual = "";
    if (isFirst || isLast) visual = ticketHTML(year, isLast);
    else if (feature) visual = `<div class="photo photo--portrait" data-src="${feature.img}" data-label="${plain(t(feature.id + ".title"))}"></div>`;

    const panel = document.createElement("article");
    panel.className = "tl__panel";
    panel.id = `year-${year}`;
    panel.dataset.year = year;
    panel.innerHTML = `
      <div class="tl__ghost" aria-hidden="true">${year}</div>
      <div class="tl__year-panel reveal">
        <div class="tl__copy">
          <p class="tl__chapter mono"><span data-i18n="journey.chapter"></span> ${String(i + 1).padStart(2, "0")}</p>
          <h3 class="tl__year">${year}</h3>
          <h4 class="tl__title" data-i18n="year.${year}.title"></h4>
          <p class="tl__text" data-i18n="year.${year}.text"></p>
          <ul class="tl__miles">${items.map(mileHTML).join("")}</ul>
        </div>
        <div class="tl__visual">${visual}</div>
      </div>`;
    track.insertBefore(panel, end);

    const tick = document.createElement("button");
    tick.className = "tl__tick";
    tick.type = "button";
    tick.dataset.year = year;
    tick.textContent = year;
    rail.appendChild(tick);
  });

  rail.addEventListener("click", (e) => {
    const tick = e.target.closest(".tl__tick");
    if (tick) goToYear(tick.dataset.year);
  });
}

function goToYear(year) {
  const panel = $(`#year-${year}`);
  if (!panel) return;
  scrollToY(panel.getBoundingClientRect().top + window.scrollY - navHeight() + 1);
}

let activeYear = null;
function setActiveYear(year) {
  if (year === activeYear) return;
  activeYear = year;
  $$(".tl__tick").forEach((tick) => {
    const on = tick.dataset.year === String(year);
    tick.classList.toggle("is-active", on);
    if (on) tick.setAttribute("aria-current", "step");
    else tick.removeAttribute("aria-current");
  });
}

// Highlight the year that is on screen
function watchYearsVertical() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveYear(entry.target.dataset.year);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  $$(".tl__panel[data-year]").forEach((p) => io.observe(p));
}

// ========== BUILD: EXPERIENCE, PROJECTS, AWARDS ==========
function buildRoles() {
  $("#roles").innerHTML = EXPERIENCE_GROUPS.map((group) => {
    const items = ITEMS.filter((it) => group.cats.includes(it.cat)).sort((a, b) => a.year - b.year);
    if (!items.length) return "";
    return `<div class="roles__group reveal">
      <h3><span data-i18n="group.${group.key}"></span><small>${String(items.length).padStart(2, "0")}</small></h3>
      <ul class="roles__list">${items.map((it) => `
        <li><button class="role" type="button" data-item="${it.id}" data-img="${it.img || ""}">
          <span class="role__year">${it.year}</span>
          <span class="role__title" data-i18n="${it.id}.title"></span>
          <span class="role__meta" data-i18n="${it.id}.meta"></span>
          <span class="role__arrow" aria-hidden="true">↗</span>
        </button></li>`).join("")}
      </ul>
    </div>`;
  }).join("");
}

function pointsHTML(id) {
  return [1, 2, 3]
    .filter((n) => t(`${id}.point${n}`))
    .map((n) => `<li data-i18n="${id}.point${n}"></li>`)
    .join("");
}

// A YouTube link/ID becomes a thumbnail with a play button; a file path (.mp4/.webm/.mov) becomes a video player
const isVideoFile = (value) => /\.(mp4|webm|mov)$/i.test(value);

function youtubeId(value) {
  const m = value.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return m ? m[1] : value.trim();
}

// poster: optional picture to show instead of the video's own thumbnail
function videoHTML(value, label, poster = "") {
  if (isVideoFile(value)) {
    return `<video src="${value}" controls playsinline preload="metadata"${poster ? ` poster="${poster}"` : ""} aria-label="${label}"></video>`;
  }
  const id = youtubeId(value);
  return `<button class="yt" type="button" data-yt="${id}" aria-label="Play video: ${label}">
    <img src="${poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`}" alt="" loading="lazy">
    <span class="yt__play" aria-hidden="true"></span>
  </button>`;
}

// The YouTube player only loads after a click. YouTube blocks embedded players on pages opened
// straight from the computer (file://), so there the video opens on YouTube instead.
document.addEventListener("click", (e) => {
  const cover = e.target.closest(".yt");
  if (!cover) return;
  const id = cover.dataset.yt;
  if (location.protocol === "file:") {
    window.open(`https://www.youtube.com/watch?v=${id}`, "_blank", "noopener");
    return;
  }
  cover.outerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="${cover.getAttribute("aria-label")}"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
});

function buildProjects() {
  $("#projectList").innerHTML = PROJECTS.map((id, i) => {
    const it = itemById[id];
    const label = plain(t(id + ".title"));
    const media = it.video
      ? `<div class="project__video">${videoHTML(it.video, label, it.poster || (isVideoFile(it.video) ? it.img : ""))}</div>`
      : `<div class="photo" data-src="${it.img}" data-label="${label}"></div>`;
    return `<article class="project" style="--i:${i}">
      ${media}
      <div class="project__body">
        <div class="project__num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</div>
        <span class="tag" data-i18n="${id}.tag"></span>
        <h3 data-i18n="${id}.title"></h3>
        <p data-i18n="${id}.text"></p>
        <ul class="checklist">${pointsHTML(id)}</ul>
        <button class="link-btn" type="button" data-item="${id}" data-i18n="projects.more"></button>
      </div>
    </article>`;
  }).join("");
}

// Medal look for each award card: [symbol, extra class]
const MEDALS = { expo: ["1", ""], esports: ["2", "medal--silver"], startup: ["2", "medal--silver"] };

function buildAwards() {
  $("#awardList").innerHTML = AWARDS.map((id) => {
    const [symbol, cls] = MEDALS[id] || ["✦", "medal--scholar"];
    return `<button class="award reveal" type="button" data-item="${id}" data-tilt>
      <span class="medal ${cls}" aria-hidden="true">${symbol}</span>
      <span class="award__label" data-i18n="${id}.medal"></span>
      <span class="award__title" data-i18n="${id}.title"></span>
      <span class="award__text" data-i18n="${id}.text"></span>
    </button>`;
  }).join("");
}

// ========== LANGUAGES ==========
// Words come from lang/en.js, lang/lo.js, lang/th.js and lang/ko.js.
// Any element with data-i18n="key" is filled with that key's text.
// If a key is missing in a language, the English text is used.
const langSelect = document.getElementById("langSelect");

function setLanguage(lang) {
  if (!LANG[lang]) lang = "en";
  currentLang = lang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    const text = t(key);
    if (text === undefined) console.warn(`Missing text for "${key}"`);
    else el.innerHTML = text;
  });

  document.title = t("meta.title");
  root.lang = lang;
  langSelect.value = lang;
  splitName();
}

// Split the hero name into letters so they can rise in one by one
function splitName() {
  const el = $("#heroName");
  const text = el.textContent.trim();
  el.setAttribute("aria-label", text);
  let i = 0;
  el.innerHTML = text
    .split(" ")
    .map((word) => `<span class="word" aria-hidden="true">${[...word].map((c) => `<span class="ch" style="--i:${i++}">${c}</span>`).join("")}</span>`)
    .join(" ");
}

// ========== PHOTO SLOTS ==========
// Each <div class="photo" data-src="images/xxx.jpg"> loads that image.
// If the file doesn't exist yet, a placeholder shows which filename to add (only while editing on this computer;
// on the live site the empty box is removed so visitors never see it).
const isLocal = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);

function loadPhotos() {
  document.querySelectorAll(".photo[data-src]").forEach((slot) => {
    // The image must be inside the page for lazy loading to start
    const img = new Image();
    img.alt = slot.dataset.label || "";
    img.loading = "lazy";
    img.onerror = () => {
      if (!isLocal) {
        (slot.closest(".cert") || slot).remove();
        return;
      }
      slot.innerHTML = `
        <div class="photo__placeholder">
          <b>📷</b>
          <span>${slot.dataset.label || "Add a photo"}</span>
          <code>${slot.dataset.src}</code>
        </div>`;
    };
    img.src = slot.dataset.src;
    slot.appendChild(img);
  });
}

// ========== YOUTUBE VIDEOS ==========
function loadVideos() {
  document.querySelectorAll(".video[data-youtube]").forEach((box) => {
    const id = box.dataset.youtube;
    if (!id || id.startsWith("VIDEO_ID")) {
      box.innerHTML = `
        <div class="photo__placeholder">
          <b>🎬</b>
          <span>${box.dataset.label}: add a YouTube video ID in index.html</span>
        </div>`;
      return;
    }
    box.innerHTML = videoHTML(id, box.dataset.label, box.dataset.poster);
  });
}

// ========== DETAIL POP-UP ==========
const modal = $("#modal");
modal.setAttribute("data-lenis-prevent", "");

function openItem(id) {
  const it = itemById[id];
  if (!it) return;

  $("#modalCat").textContent = plain(t(`cat.${it.cat}`));
  $("#modalYear").textContent = it.year;
  $("#modalTitle").innerHTML = t(`${id}.title`) || "";
  $("#modalSub").innerHTML = t(`${id}.meta`) || "";
  $("#modalText").innerHTML = t(`${id}.text`) || "";

  const points = $("#modalPoints");
  points.innerHTML = pointsHTML(id);
  points.querySelectorAll("[data-i18n]").forEach((li) => (li.innerHTML = t(li.dataset.i18n)));
  points.hidden = !points.children.length;

  const lesson = t(`${id}.lesson`);
  $("#modalLesson").hidden = !lesson;
  $("#modalLessonText").innerHTML = lesson || "";

  showPhotos(it.img, plain(t(`${id}.title`)));

  modal.showModal();
  modal.scrollTop = 0;
  lenis?.stop();
}

// Pop-up photos: the item's img plus any extra files named like it with -2 … -8
// (e.g. work-bbq.jpg, work-bbq-2.jpg, work-bbq-3.jpg). Missing files are skipped.
const MAX_EXTRA_PHOTOS = 8;
let photos = [];
let photoIndex = 0;
let photoRequest = 0;

function showPhotos(src, alt) {
  const media = $("#modalMedia");
  const request = ++photoRequest;
  photos = [];
  photoIndex = 0;
  media.classList.add("is-empty");
  updatePhoto();
  if (!src) return;

  const dot = src.lastIndexOf(".");
  const candidates = [src];
  for (let n = 2; n <= MAX_EXTRA_PHOTOS; n++) candidates.push(`${src.slice(0, dot)}-${n}${src.slice(dot)}`);

  const found = new Array(candidates.length);
  candidates.forEach((url, i) => {
    const probe = new Image();
    probe.onload = () => {
      if (request !== photoRequest) return; // another milestone was opened meanwhile
      found[i] = url;
      const current = photos[photoIndex];
      photos = found.filter(Boolean);
      photoIndex = Math.max(0, photos.indexOf(current));
      $("#modalImg").alt = alt;
      media.classList.remove("is-empty");
      updatePhoto();
    };
    probe.src = url;
  });
}

function updatePhoto() {
  const img = $("#modalImg");
  if (photos.length) img.src = photos[photoIndex];
  const many = photos.length > 1;
  $("#modalPrev").hidden = !many;
  $("#modalNext").hidden = !many;
  $("#modalCount").textContent = many ? `${photoIndex + 1} / ${photos.length}` : "";
}

function stepPhoto(dir) {
  if (photos.length < 2) return;
  photoIndex = (photoIndex + dir + photos.length) % photos.length;
  updatePhoto();
}
$("#modalPrev").addEventListener("click", () => stepPhoto(-1));
$("#modalNext").addEventListener("click", () => stepPhoto(1));
modal.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") stepPhoto(-1);
  if (e.key === "ArrowRight") stepPhoto(1);
});

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-item]");
  if (trigger) openItem(trigger.dataset.item);
});
$("#modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.close(); // click on the dark backdrop
});
modal.addEventListener("close", () => lenis?.start());

// ========== LIGHTBOX ==========
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");

document.addEventListener("click", (e) => {
  if (e.target.matches(".photo img")) {
    lightboxImg.src = e.target.src;
    lightboxImg.alt = e.target.alt;
    lightbox.classList.add("is-open");
    lenis?.stop();
  }
});
function closeLightbox() {
  lightbox.classList.remove("is-open");
  lenis?.start();
}
lightbox.addEventListener("click", (e) => {
  if (e.target !== lightboxImg) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("is-open")) closeLightbox();
});

// ========== REVEAL ON SCROLL ==========
function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// ========== COUNTERS (hero stats) ==========
function initCounters() {
  if (reduceMotion) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const el = entry.target;
      const goal = Number(el.dataset.count);
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / 1400);
        el.textContent = Math.round(goal * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  });
  $$("[data-count]").forEach((el) => io.observe(el));
}

// ========== HERO GREETING (Hello · ສະບາຍດີ · 안녕하세요 · สวัสดี) ==========
function initGreeting() {
  if (reduceMotion) return;
  const words = $$(".hello");
  let i = 0;
  setInterval(() => {
    const prev = words[i];
    i = (i + 1) % words.length;
    prev.classList.remove("is-on");
    prev.classList.add("is-out");
    words[i].classList.remove("is-out");
    words[i].classList.add("is-on");
    setTimeout(() => prev.classList.remove("is-out"), 700);
  }, 2400);
}

// ========== 3D TILT (portrait, awards, tickets) ==========
function initTilt() {
  if (!finePointer || reduceMotion) return;
  $$("[data-tilt]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * 12}deg) rotateX(${(0.5 - py) * 12}deg)`;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}

// ========== EXPERIENCE: floating photo that follows the cursor ==========
function initPeek() {
  if (!finePointer || reduceMotion) return;
  const peek = $("#peek");
  const img = $("img", peek);
  const roles = $("#roles");
  let x = 0, y = 0, cx = 0, cy = 0, running = false;

  const loop = () => {
    cx += (x - cx) * 0.18;
    cy += (y - cy) * 0.18;
    peek.style.transform = `translate(${cx + 28}px, ${cy - 120}px)`;
    if (running) requestAnimationFrame(loop);
  };
  const show = () => peek.classList.add("is-on");
  const hide = () => peek.classList.remove("is-on");

  roles.addEventListener("pointermove", (e) => {
    x = e.clientX;
    y = e.clientY;
    if (!running) {
      running = true;
      cx = x;
      cy = y;
      loop();
    }
  });
  roles.addEventListener("pointerover", (e) => {
    const row = e.target.closest(".role");
    if (!row || !row.dataset.img) return hide();
    img.onload = show;
    img.onerror = hide;
    if (img.getAttribute("src") !== row.dataset.img) img.src = row.dataset.img;
    else if (img.complete && img.naturalWidth) show();
  });
  roles.addEventListener("pointerleave", () => {
    hide();
    running = false;
  });
}

// ========== GLOBE (hero) ==========
// A dotted 3D globe drawn on a canvas, with my real routes:
// Laos → Busan, then Busan → China, Japan and Dubai.
function initGlobe() {
  const canvas = $("#globe");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const DEG = Math.PI / 180;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  const places = {
    laos:  { lat: 17.97, lon: 102.6,  label: "LAOS",  dx: -10, dy: 18, align: "right" },
    busan: { lat: 35.18, lon: 129.08, label: "BUSAN", dx: 0,   dy: -14, align: "center" },
    china: { lat: 31.2,  lon: 116.4,  label: "CHINA", dx: -10, dy: 4,  align: "right" },
    japan: { lat: 35.7,  lon: 139.7,  label: "JAPAN", dx: 10,  dy: 4,  align: "left" },
    dubai: { lat: 25.2,  lon: 55.27,  label: "DUBAI", dx: -10, dy: 4,  align: "right" },
  };
  const routes = [["laos", "busan"], ["busan", "china"], ["busan", "japan"], ["busan", "dubai"]];

  const toVec = (lat, lon) => [Math.cos(lat * DEG) * Math.sin(lon * DEG), Math.sin(lat * DEG), Math.cos(lat * DEG) * Math.cos(lon * DEG)];
  Object.values(places).forEach((p) => (p.v = toVec(p.lat, p.lon)));

  // Evenly spread dots over the sphere
  const dots = [];
  const N = 1200;
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    dots.push([Math.cos(i * golden) * r, y, Math.sin(i * golden) * r]);
  }

  // Points along the great circle between two places, lifted into an arc
  const arcs = routes.map(([a, b]) => {
    const v1 = places[a].v, v2 = places[b].v;
    const omega = Math.acos(v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2]);
    const lift = 0.08 + omega * 0.22;
    const pts = [];
    for (let s = 0; s <= 60; s++) {
      const f = s / 60;
      const k1 = Math.sin((1 - f) * omega) / Math.sin(omega);
      const k2 = Math.sin(f * omega) / Math.sin(omega);
      const h = 1 + lift * Math.sin(Math.PI * f);
      pts.push([(k1 * v1[0] + k2 * v2[0]) * h, (k1 * v1[1] + k2 * v2[1]) * h, (k1 * v1[2] + k2 * v2[2]) * h]);
    }
    return pts;
  });

  let colors = {};
  const readColors = () => {
    const cs = getComputedStyle(root);
    colors = { text: cs.getPropertyValue("--text").trim(), accent: cs.getPropertyValue("--accent").trim(), muted: cs.getPropertyValue("--muted").trim() };
  };
  readColors();
  window.addEventListener("themechange", () => { readColors(); if (reduceMotion) draw(performance.now()); });

  let w = 0, h = 0;
  const resize = () => {
    w = canvas.width = Math.round(canvas.clientWidth * dpr);
    h = canvas.height = Math.round(canvas.clientHeight * dpr);
    if (reduceMotion) draw(performance.now());
  };

  // Drag to spin
  let drag = 0, dragStart = null, dragBase = 0;
  canvas.addEventListener("pointerdown", (e) => { dragStart = e.clientX; dragBase = drag; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => { if (dragStart !== null) drag = dragBase + (e.clientX - dragStart) * 0.006; });
  const endDrag = () => (dragStart = null);
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  const t0 = performance.now();

  function draw(now) {
    const time = reduceMotion ? 1e9 : now - t0;
    const R = Math.min(w, h) * 0.4;
    const cx = w / 2, cy = h / 2;
    const scrollTurn = Math.min(window.scrollY, window.innerHeight) * 0.0007;
    const a = -108 * DEG + (reduceMotion ? 0 : Math.sin(time / 7000) * 18 * DEG) + drag + scrollTurn;
    const b = 22 * DEG;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    const rot = ([x, y, z]) => {
      const x1 = x * ca + z * sa;
      const z1 = z * ca - x * sa;
      return [x1, y * cb - z1 * sb, y * sb + z1 * cb];
    };
    const sx = (p) => cx + p[0] * R;
    const sy = (p) => cy - p[1] * R;

    ctx.clearRect(0, 0, w, h);

    // Soft sphere body
    const grad = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    grad.addColorStop(0, colors.accent + "22");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = colors.muted;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = dpr;
    ctx.stroke();

    // Dots (front side only, brighter towards the viewer)
    ctx.fillStyle = colors.text;
    for (const d of dots) {
      const p = rot(d);
      if (p[2] <= 0) continue;
      ctx.globalAlpha = 0.12 + p[2] * 0.55;
      const s = (0.7 + p[2] * 1.1) * dpr;
      ctx.fillRect(sx(p) - s / 2, sy(p) - s / 2, s, s);
    }

    // Routes draw one after another, then a light travels along each
    const visible = (p) => p[2] > 0 || p[0] * p[0] + p[1] * p[1] > 1;
    arcs.forEach((pts, i) => {
      const prog = Math.max(0, Math.min(1, (time - 600 - i * 700) / 1300));
      if (prog <= 0) return;
      const eased = 1 - Math.pow(1 - prog, 3);
      const last = Math.floor(eased * (pts.length - 1));
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1.6 * dpr;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      let pen = false;
      for (let s = 0; s <= last; s++) {
        const p = rot(pts[s]);
        if (!visible(p)) { pen = false; continue; }
        if (pen) ctx.lineTo(sx(p), sy(p));
        else { ctx.moveTo(sx(p), sy(p)); pen = true; }
      }
      ctx.stroke();

      if (prog >= 1 && !reduceMotion) {
        const f = ((time / 2600) + i * 0.27) % 1;
        const p = rot(pts[Math.floor(f * (pts.length - 1))]);
        if (visible(p)) {
          ctx.globalAlpha = Math.sin(Math.PI * f);
          ctx.fillStyle = colors.accent;
          ctx.beginPath();
          ctx.arc(sx(p), sy(p), 2.6 * dpr, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    // City markers + labels
    ctx.font = `700 ${10.5 * dpr}px Arial, Helvetica, sans-serif`;
    ctx.textBaseline = "middle";
    const pulse = reduceMotion ? 0 : (time % 2200) / 2200;
    for (const place of Object.values(places)) {
      const p = rot(place.v);
      if (p[2] <= 0.05) continue;
      const x = sx(p), y = sy(p);
      ctx.globalAlpha = Math.min(1, p[2] * 2);
      ctx.fillStyle = colors.accent;
      ctx.beginPath();
      ctx.arc(x, y, 3.4 * dpr, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = (1 - pulse) * 0.6 * Math.min(1, p[2] * 2);
      ctx.strokeStyle = colors.accent;
      ctx.beginPath();
      ctx.arc(x, y, (3.4 + pulse * 12) * dpr, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = Math.min(0.9, p[2] * 2);
      ctx.fillStyle = colors.text;
      ctx.textAlign = place.align;
      ctx.fillText(place.label, x + place.dx * dpr, y + place.dy * dpr);
    }
    ctx.globalAlpha = 1;
  }

  new ResizeObserver(resize).observe(canvas);
  resize();
  if (reduceMotion) return;

  // Only animate while the globe is on screen
  let onScreen = false;
  const loop = (now) => {
    if (!onScreen) return;
    draw(now);
    requestAnimationFrame(loop);
  };
  new IntersectionObserver(([entry]) => {
    const was = onScreen;
    onScreen = entry.isIntersecting;
    if (onScreen && !was) requestAnimationFrame(loop);
  }).observe(canvas);
}

// ========== SCROLL MOTION (GSAP + Lenis) ==========
// Runs only when the libraries loaded and the visitor hasn't asked for reduced motion.
// Without it, everything still shows and the timeline stays vertical.
function initMotion() {
  if (reduceMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  // Smooth scrolling
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1 });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Hero drifts away as you scroll
  gsap.to(".hero__text", { yPercent: -10, opacity: 0.2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".globe", { yPercent: 16, scale: 0.88, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  // About statement: words light up one by one
  const statement = $("#statement");
  statement.innerHTML = statement.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  gsap.fromTo($$(".w", statement), { opacity: 0.15 }, {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: statement, start: "top 80%", end: "bottom 45%", scrub: true },
  });

  // Portrait parallax inside its frame
  const portraitImg = $(".portrait img");
  if (portraitImg) {
    gsap.fromTo(portraitImg, { scale: 1.18, yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ".portrait", start: "top bottom", end: "bottom top", scrub: true } });
  }

  const mm = gsap.matchMedia();

  // Projects: earlier cards shrink back as the next one stacks on top
  mm.add("(min-width: 861px)", () => {
    const cards = $$(".project");
    cards.slice(0, -1).forEach((card, i) => {
      gsap.to(card, {
        scale: 0.93, ease: "none",
        scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: () => `top ${navHeight() + 24 + (i + 1) * 22}px`, scrub: true },
      });
    });
  });

  // Gallery photos float at slightly different speeds
  $$(".gallery .photo").forEach((photo, i) => {
    gsap.to(photo, { yPercent: (i % 2 ? -1 : 1) * 8, ease: "none", scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // Recalculate positions once images and fonts have loaded
  window.addEventListener("load", () => ScrollTrigger.refresh());
}

// ========== NAV: scroll style, progress bar, active link, mobile menu ==========
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const burger = document.getElementById("burger");
const progress = document.getElementById("progress");
let lastY = 0;

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 20);
  nav.classList.toggle("is-hidden", y > 600 && y > lastY && !navLinks.classList.contains("is-open"));
  lastY = y;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
}
window.addEventListener("scroll", onScroll, { passive: true });

burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
});

// Smooth jump for in-page links (#about, #contact, …)
document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute("href");
  const target = id === "#top" ? document.body : $(id);
  if (!target) return;
  e.preventDefault();
  navLinks.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  scrollToY(id === "#top" ? 0 : target.getBoundingClientRect().top + window.scrollY);
  history.replaceState(null, "", id === "#top" ? location.pathname : id);
});

function watchActiveLink() {
  const links = $$("#navLinks a");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${entry.target.id}`));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main > section[id]").forEach((s) => io.observe(s));
}

// ========== DARK MODE ==========
document.getElementById("themeToggle").addEventListener("click", () => {
  const isDark = root.dataset.theme ? root.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = isDark ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  window.dispatchEvent(new Event("themechange"));
});

// ========== START ==========
buildTimeline();
buildRoles();
buildProjects();
buildAwards();

// Only English is shown while the other languages are being updated.
// When the language switcher is visible again, the saved choice is used.
let savedLang = "en";
if (!langSelect.hidden) {
  try { savedLang = localStorage.getItem("lang") || "en"; } catch {}
}
setLanguage(savedLang);
langSelect.addEventListener("change", () => {
  try { localStorage.setItem("lang", langSelect.value); } catch {}
  location.reload();
});

loadPhotos();
loadVideos();
initReveal();
initCounters();
initGreeting();
initTilt();
initPeek();
initGlobe();
watchYearsVertical();
watchActiveLink();
initMotion();
onScroll();
setActiveYear(YEARS[0]);

// ========== FOOTER YEAR ==========
document.getElementById("year").textContent = new Date().getFullYear();
