/* ================================================================
   RAGO — YOUR WORK. This is the only part you need to edit.

   Four lists: PORTFOLIO, CREDITS, STORYTELLING, VFX.
   Each { ... } block is one project:

     title       – project name                       "Venom"
     artist      – artist / client                    "Maya Wasserman"
     link        – YouTube, Vimeo, Google Drive or Instagram link
                   (leave "" if it isn't posted yet: the page says
                   "full video coming soon")
     type        – e.g. "Music Video", "Short Film", "Ad" (shows on the tile)
     description – a sentence or two about it (optional)
     year, place, runtime – optional, e.g. "2025", "Manchester", "3 min"
     credits     – list of [role, name] pairs
     role        – (CREDITS list only) what you did, e.g. "1st Assistant Director"
     clips       – short silent clips, by name. A clip called "clip-10"
                   is the file assets/previews/clip-10.mp4, and its
                   still is assets/thumbs/clip-10.jpg
     cover       – which clip's still to use as the project's main image
                   (optional; otherwise the first clip, or the YouTube
                   thumbnail if it has no clips)
     tint        – optional background colour when its tile is hovered,
                   e.g. "#2b4a3a" (otherwise worked out from the still)

   Anything left empty simply doesn't show on the site.
================================================================ */

const PORTFOLIO = [
  {
    slug: "deebo",
    title: "Deebo",
    type: "Music Video",
    artist: "Zaani",
    link: "https://www.youtube.com/watch?v=ZV2RTrbZaJE",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-29", "clip-27", "clip-28"],
  },
  {
    slug: "venom",
    title: "Venom",
    type: "Music Video",
    artist: "Maya Wasserman",
    link: "https://www.youtube.com/watch?v=XeZf6Ao2duw",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Co-Director", "Rago"], ["DOP", "Rago"]],
    clips: ["clip-10", "clip-13", "clip-20", "clip-12", "clip-2", "clip-16", "clip-6", "clip-19"],
  },
  {
    slug: "butterfly-tats",
    title: "Butterfly Tats",
    type: "Music Video",
    artist: "BIG44",
    link: "https://www.youtube.com/watch?v=y59JEVTx2Zw",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-23", "clip-14"],
  },
  // ---- add links and details when they're out ----
  {
    slug: "saturday-night-fever",
    title: "Saturday Night Fever",
    type: "Short Film",
    artist: "",
    link: "https://www.youtube.com/watch?v=kvDiif00TVM",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-4", "clip-11"],
  },
  {
    slug: "wedding",
    title: "Wedding",
    type: "Wedding Video",
    artist: "",
    link: "https://www.youtube.com/watch?v=JHdFj8AFypc",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-26", "clip-24", "clip-25"],
  },
  {
    slug: "leafy-eyes",
    title: "Eyes",
    type: "Music Video",
    artist: "Leafy",
    link: "",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-21", "clip-9", "clip-7"],
  },
  {
    slug: "football",
    title: "Football",
    type: "Ad",
    artist: "",
    link: "",
    description: "",
    year: "", place: "", runtime: "",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-8", "clip-3"],
  },
];

// Order of the tiles on the Portfolio page (best-looking first).
// Use a clip name, or "<slug>#1" … "#4" for frames of a project with no clips yet.
// Only clips listed here show on the Portfolio page (they all still show on their project page).
// Leave it empty [] to mix all projects automatically.
// Clips from Storytelling projects (Haniel, Lagos) can go here too.
const PORTFOLIO_ORDER = [
  "clip-10", "clip-22", "clip-13", "clip-18", "clip-20",
  "clip-8", "clip-12", "clip-29", "clip-15",
  "clip-2", "clip-26", "clip-17", "clip-23", "clip-16",
  "clip-21", "clip-6", "clip-5", "clip-27",
  "clip-3", "clip-24", "clip-9", "clip-11", "clip-1",
  "clip-14", "clip-25", "clip-19", "clip-28", "clip-4",
];
// Clips shown as big tiles (twice the size) so your best work stands out.
const FEATURED = ["clip-10", "clip-17", "clip-3", "clip-19"];

const CREDITS = [
  {
    title: "Been Around",
    artist: "Suggz",
    role: "Production Assistant",
    link: "https://www.youtube.com/watch?v=GdNEZhWKI7c",
  },
  {
    title: "idk idk",
    artist: "Jim Legxacy",
    role: "VHS Footage",
    link: "https://www.youtube.com/watch?v=sZzvQP2fV-c",
  },
  {
    title: "Christmas Advert",
    artist: "",
    role: "1st Assistant Director",
    link: "https://youtu.be/i4oZswjdq8U",
  },
];

const STORYTELLING = [
  {
    slug: "shawarma-gangstas",
    title: "Shawarma Gangstas",
    type: "Short Film Trailer",
    link: "https://www.youtube.com/watch?v=0pZgYAmhN3s",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"]],
  },
  {
    slug: "haniel",
    title: "Haniel",
    type: "Short Film",
    link: "https://www.youtube.com/watch?v=qx9fIa0xMls",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-22", "clip-17", "clip-18", "clip-15"],
  },
  {
    slug: "lagos",
    title: "Lagos",
    type: "Short Film",
    link: "https://www.youtube.com/watch?v=9fNABqHT-Us",
    place: "Nigeria",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"], ["VFX", "Rago"]],
    clips: ["clip-5", "clip-1"],
  },
  {
    title: "",
    link: "https://www.youtube.com/watch?v=v5cRz5RQFWQ",
    credits: [["Director", "Rago"], ["DOP", "Rago"], ["Editor", "Rago"]],
  },
];

const VFX = [
  { title: "", link: "https://www.youtube.com/watch?v=iPWheZtWQqQ", credits: [["VFX", "Rago"]] },
  { title: "", artist: "Mixed media edit", link: "https://www.youtube.com/watch?v=w_TH3eFcsXo", credits: [["Edit", "Rago"], ["VFX", "Rago"]] },
  { title: "", link: "https://youtu.be/EnLFfrnczu0", credits: [["VFX", "Rago"]] },
];


/* ================================================================
   You don't need to edit anything below here.
================================================================ */

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, "0");
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

const PAGES = { portfolio: "PORTFOLIO", credits: "CREDITS", passion: "PASSION PROJECTS" };
const SECTION_NAMES = { portfolio: "PORTFOLIO", credits: "CREDITS", storytelling: "STORYTELLING", vfx: "VFX" };
const PAGE_OF = { portfolio: "portfolio", credits: "credits", storytelling: "passion", vfx: "passion" };

/* ---------- one list of all projects ---------- */
const PROJECTS = [];
const usedSlugs = new Set();
const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
for (const [section, list] of Object.entries({ portfolio: PORTFOLIO, credits: CREDITS, storytelling: STORYTELLING, vfx: VFX })) {
  list.forEach((src, n) => {
    const p = { ...src, section, n, i: PROJECTS.length };
    p.clips = (p.clips || []).filter(Boolean);
    p.credits = p.credits || (p.role ? [[p.role, "Rago"]] : []);
    let slug = p.slug || slugify(p.title || "") || `${section}-${n + 1}`;
    while (usedSlugs.has(slug)) slug += "-2";
    usedSlugs.add(slug); p.slug = slug;
    PROJECTS.push(p);
  });
}
const bySlug = Object.fromEntries(PROJECTS.map(p => [p.slug, p]));

// what kind of link a project has
function sourceOf(p) {
  const u = (p.link || "").trim();
  let m;
  if ((m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)))
    return { yt: m[1], embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` };
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1` };
  if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{20,})/)))
    return { embed: `https://drive.google.com/file/d/${m[1]}/preview`, still: `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600` };
  if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]+)/)))
    return { embed: `https://www.instagram.com/p/${m[1]}/embed`, vertical: true };
  return {};
}
const stillOf = c => `assets/thumbs/${c}.jpg`;
const clipOf = c => `assets/previews/${c}.mp4`;
const titleOf = p => p.title || p.artist || "";
const rolesOf = p => p.role || p.credits.map(c => c[0]).join(" / ");
const nameOf = p => titleOf(p) || `${SECTION_NAMES[p.section]} ${pad(p.n + 1)}`;
// the project's main image
function coverOf(p) {
  if (p.thumb) return { src: p.thumb };
  const c = p.cover || p.clips[0];
  if (c) return { src: stillOf(c), clip: c };
  const s = sourceOf(p);
  if (s.yt) return { src: `https://i.ytimg.com/vi/${s.yt}/sddefault.jpg`, yt: s.yt, ytCrop: true };
  if (s.still) return { src: s.still };
  return null;
}

/* ---------- tiles ---------- */
// YouTube's frames from inside the video (used when a project has no clips yet)
const YT_FRAMES = ["sddefault", "hq1", "hq2", "hq3"];
const YT_START = [12, 35, 70, 105];
function tileFor(p, token) {
  // token: a clip name, or k (0–3) for a YouTube frame
  if (typeof token === "string") return { p, still: stillOf(token), clip: token };
  const yt = sourceOf(p).yt;
  if (!yt) return { p, still: coverOf(p)?.src };
  return { p, still: `https://i.ytimg.com/vi/${yt}/${YT_FRAMES[token]}.jpg`, yt, start: YT_START[token], ytCrop: true };
}
function portfolioTiles() {
  const list = PROJECTS.filter(p => p.section === "portfolio");
  const all = new Map();   // token -> tile
  for (const p of list) {
    if (p.clips.length) p.clips.forEach(c => all.set(c, tileFor(p, c)));
    else if (sourceOf(p).yt) YT_FRAMES.forEach((_, k) => all.set(`${p.slug}#${k + 1}`, tileFor(p, k)));
    else if (coverOf(p)) all.set(p.slug, tileFor(p, 0));
  }
  const out = [];
  for (const t of PORTFOLIO_ORDER) {
    if (all.has(t)) { out.push(all.get(t)); all.delete(t); continue; }
    // a clip from a Storytelling/VFX project can be shown here too (it still opens its own page)
    const other = PROJECTS.find(p => p.section !== "portfolio" && p.clips?.includes(t));
    if (other) out.push(tileFor(other, t));
  }
  if (PORTFOLIO_ORDER.length) { out.forEach(t => { if (t.clip && FEATURED.includes(t.clip)) t.big = true; }); return out; }
  // no order given: mix every project's clips automatically
  const rest = list.map(p => [...all.entries()].filter(([, t]) => t.p === p).map(([, t]) => t));
  for (let k = 0; rest.some(r => r[k]); k++) for (const r of rest) if (r[k]) out.push(r[k]);
  out.forEach(t => { if (t.clip && FEATURED.includes(t.clip)) t.big = true; });
  return out;
}
const SHORT_ROLE = { "Director": "Dir", "Co-Director": "Co-Dir", "Editor": "Edit", "DOP": "DOP", "VFX": "VFX" };
const TILES = [];
function tileHTML(t, load) {
  t.id = TILES.push(t) - 1;
  const p = t.p, label = [titleOf(p), rolesOf(p)].filter(Boolean).join(", ");
  const img = t.still
    ? `<span class="thumb${t.ytCrop ? " yt" : ""}"><img src="${esc(t.still)}" alt="" decoding="async" ${load}></span>`
    : `<span class="slot">VIDEO COMING SOON</span>`;
  return `
    <button class="tile${t.big ? " big" : ""}" type="button" data-t="${t.id}" aria-label="Open ${esc(label || nameOf(p))}">
      ${img}
      <span class="tile-info">
        ${titleOf(p) ? `<b>${esc(titleOf(p))}</b>` : ""}
        <span class="tags">${p.type ? `<i class="type">${esc(p.type)}</i>` : ""}${(p.role ? [p.role] : p.credits.map(c => c[0])).map(r => `<i class="role">${esc(r)}</i>`).join("")}${p.role ? "" : `<i class="roles-short">${esc(p.credits.map(c => SHORT_ROLE[c[0]] || c[0]).join(" / "))}</i>`}</span>
      </span>
    </button>`;
}
function buildGrid(id, tiles, firstPage) {
  // the first 8 tiles of the opening page load at once; everything else loads as it nears the screen
  $(id).innerHTML = tiles.map((t, k) =>
    tileHTML(t, firstPage && k < 8 ? (k < 4 ? 'fetchpriority="high"' : "") : 'loading="lazy"')).join("");
}
buildGrid("#grid-portfolio", portfolioTiles(), true);
for (const s of ["credits", "storytelling", "vfx"]) {
  const list = PROJECTS.filter(p => p.section === s);
  buildGrid(`#grid-${s}`, list.map(p => {
    const c = coverOf(p);
    return c?.clip ? tileFor(p, c.clip) : tileFor(p, 0);
  }), false);
  const count = document.getElementById(`count-${s}`);
  if (count) count.textContent = `${pad(list.length)} ${list.length === 1 ? "FILM" : "FILMS"}`;
}

// broken thumbnails: YouTube's 640px still falls back to its 480px one; a missing frame removes its tile
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG") return;
  if (/\/sddefault\.jpg/.test(img.src)) img.src = img.src.replace("sddefault", "hqdefault");
  else if (/\/hq\d\.jpg/.test(img.src)) img.closest(".tile")?.remove();
  else if (img.closest(".tile")) img.closest(".thumb").outerHTML = `<span class="slot">PLAY</span>`;
}, true);
document.addEventListener("load", e => {
  const img = e.target;   // YouTube sends a tiny grey picture instead of an error for missing stills
  if (img.tagName === "IMG" && /i\.ytimg\.com/.test(img.src) && img.naturalWidth <= 120) {
    if (/\/sddefault\.jpg/.test(img.src)) img.src = img.src.replace("sddefault", "hqdefault");
    else img.closest(".tile")?.remove();
  }
}, true);

/* ---------- background tint from the hovered tile ---------- */
const PAPER = [255, 248, 246];
const tintCache = new Map();
function tintOf(t) {
  if (t.p.tint) return Promise.resolve(t.p.tint);
  if (!t.still) return Promise.resolve(null);
  if (tintCache.has(t.still)) return tintCache.get(t.still);
  const job = new Promise(resolve => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = 24; c.height = 14;
        const g = c.getContext("2d", { willReadFrequently: true });
        g.drawImage(im, 0, 0, 24, 14);
        const d = g.getImageData(0, 0, 24, 14).data;
        let r = 0, gr = 0, b = 0, w = 0;
        for (let k = 0; k < d.length; k += 4) {
          const mx = Math.max(d[k], d[k + 1], d[k + 2]), mn = Math.min(d[k], d[k + 1], d[k + 2]);
          const wt = 1 + (mx - mn) / 40;               // favour colourful pixels over grey/black
          r += d[k] * wt; gr += d[k + 1] * wt; b += d[k + 2] * wt; w += wt;
        }
        const mix = .2;                                // a soft wash, so text stays readable
        resolve(`rgb(${[r, gr, b].map((v, k) => Math.round(PAPER[k] * (1 - mix) + (v / w) * mix)).join(",")})`);
      } catch { resolve(null); }                       // picture not allowed to be read: keep the normal colour
    };
    im.onerror = () => resolve(null);
    im.src = t.still;
  });
  tintCache.set(t.still, job);
  return job;
}
let tintFor = null;
function setTint(t) {
  tintFor = t;
  if (!t) { document.documentElement.style.removeProperty("--bg"); return; }
  tintOf(t).then(c => { if (tintFor === t && c) document.documentElement.style.setProperty("--bg", c); });
}

/* ---------- hover: play the tile's clip ---------- */
const canPreview = finePointer && !reduceMotion && !navigator.connection?.saveData;
let previewTimer = null, previewBox = null;
function stopPreview() {
  clearTimeout(previewTimer);
  const old = previewBox?.querySelector(".hover-preview");
  if (old) { old.querySelector("video")?.pause(); old.remove(); }
  previewBox = null;
}
function startPreview(box, t, now) {
  if (!t.clip && !t.yt) return;
  stopPreview();
  previewBox = box;
  previewTimer = setTimeout(() => {
    const wrap = document.createElement("span");
    wrap.className = "hover-preview";
    wrap.setAttribute("aria-hidden", "true");
    box.appendChild(wrap);
    if (t.clip) {                                   // your own clip: tiny, quick to start
      const v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.src = clipOf(t.clip);
      v.addEventListener("playing", () => wrap.classList.add("on"), { once: true });
      wrap.appendChild(v);
      v.play().catch(() => {});
      if (!finePointer) {                           // phones: say how to open the full video
        const hint = document.createElement("em");
        hint.className = "tap-hint"; hint.textContent = "TAP AGAIN TO WATCH";
        wrap.appendChild(hint);
      }
    } else {                                        // no clip yet: a muted YouTube preview
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${t.yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${t.yt}&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3&start=${t.start || 12}`;
      f.allow = "autoplay; encrypted-media"; f.tabIndex = -1; f.title = "Preview";
      f.addEventListener("load", () => setTimeout(() => wrap.classList.add("on"), 700));
      wrap.appendChild(f);
    }
  }, now ? 0 : t.clip ? 120 : 450);
}

let hovered = null;
document.querySelectorAll(".tile").forEach(box => {
  const t = TILES[+box.dataset.t];
  const on = () => {
    hovered = t; updateHud(); setTint(t);
    if (canPreview || (box.matches(":focus-visible") && !reduceMotion)) startPreview(box, t);
  };
  const off = () => { if (hovered === t) { hovered = null; updateHud(); setTint(null); } stopPreview(); };
  if (finePointer) { box.addEventListener("mouseenter", on); box.addEventListener("mouseleave", off); }
  box.addEventListener("focus", () => { if (box.matches(":focus-visible")) on(); });
  box.addEventListener("blur", off);
});
addEventListener("scroll", () => {
  if (!previewBox) return;
  if (finePointer) { if (!previewBox.matches(":hover, :focus-visible")) stopPreview(); return; }
  const r = previewBox.getBoundingClientRect();     // phones: keep playing until it's scrolled away
  if (r.bottom < 0 || r.top > innerHeight) { previewBox.classList.remove("tapped"); stopPreview(); }
}, { passive: true });

/* ---------- bottom bar ---------- */
let page = null;
function currentSection() {
  if (page !== "passion") return page;
  return document.getElementById("vfx").getBoundingClientRect().top < innerHeight * .55 ? "vfx" : "storytelling";
}
function updateHud() {
  if (!page) return;
  const sec = currentSection();
  $("#pageLabel").textContent = PAGES[page];
  document.querySelectorAll("[data-goto]").forEach(b => b.classList.toggle("is-on", b.dataset.goto === sec));
  if (hovered) {
    const list = PROJECTS.filter(q => q.section === hovered.p.section);
    $("#nowTitle").textContent = nameOf(hovered.p).toUpperCase();
    $("#nowCredit").textContent = rolesOf(hovered.p).toUpperCase();
    $("#counter").innerHTML = `<b>${pad(hovered.p.n + 1)}</b> – ${pad(list.length)}`;
    return;
  }
  const n = PROJECTS.filter(q => q.section === sec).length;
  if (page === "passion") {
    $("#nowTitle").textContent = sec === "storytelling" ? "01/02 STORYTELLING, VFX BELOW" : "02/02 VFX";
    $("#nowCredit").textContent = "";
  } else {
    $("#nowTitle").textContent = "";
    $("#nowCredit").textContent = page === "credits" ? "ON-SET WORK" : "DIRECTOR / DOP / EDITOR";
  }
  $("#counter").innerHTML = `<b>${pad(n)}</b> ${n === 1 ? "FILM" : "FILMS"}`;
}
let hudQueued = false;
addEventListener("scroll", () => {
  if (hudQueued) return;
  hudQueued = true;
  requestAnimationFrame(() => { hudQueued = false; updateHud(); updateCue(); });
}, { passive: true });
addEventListener("resize", () => updateCue());

/* ---------- "there's more below" cue ---------- */
const cue = $("#scrollCue");
function updateCue() {
  const entered = document.body.classList.contains("entered");
  const overlay = !$("#project").hidden || !$("#info").hidden || !$("#book").hidden;
  const more = document.documentElement.scrollHeight - innerHeight - scrollY > 140;
  cue.classList.toggle("show", entered && !overlay && more && scrollY < 80);
}
cue.addEventListener("click", () => scrollBy({ top: innerHeight * .7, behavior: reduceMotion ? "auto" : "smooth" }));

/* ---------- what can be reached by Tab / screen readers right now ---------- */
function syncInert() {
  const gateUp = !document.body.classList.contains("entered");
  const popupUp = !$("#project").hidden || !$("#info").hidden || !$("#book").hidden;
  for (const el of document.querySelectorAll(".page, .hud, .scroll-cue")) el.inert = gateUp || popupUp;
  $("#gate").inert = !gateUp || popupUp;
}

/* ---------- pages and addresses: #portfolio, #credits, #passion, #p/<project> ---------- */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";
function parseRoute() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h === "book") return { page: page || "portfolio", project: null, book: true };
  if (h.startsWith("p/")) {
    const p = bySlug[h.slice(2)];
    if (p) return { page: PAGE_OF[p.section], project: p };
  }
  return { page: PAGES[h] ? h : "portfolio", project: null };
}
function showPage(name) {
  page = name;
  document.querySelectorAll(".page").forEach(el => el.hidden = el.dataset.page !== name);
  document.querySelectorAll("[data-page-link]").forEach(a => {
    const on = a.dataset.pageLink === name;
    a.classList.toggle("is-on", on);
    on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
  });
  document.body.dataset.page = name;
  hovered = null; setTint(null); stopPreview();
  scrollTo({ top: 0, behavior: "instant" });
  updateHud(); updateCue();
}
let wiping = false, firstRoute = true, pageY = 0, cameFromSite = false, pendingTileClick = false;
function route() {
  const r = parseRoute();
  if (wiping) return;
  const entered = document.body.classList.contains("entered");
  const pageChange = r.page !== page;
  const apply = () => {
    if (pageChange) showPage(r.page);
    if (r.project) openProject(r.project);
    else closeProjectView();
    if (r.book) openBook(); else closeBookView();
    if (!r.project && history.state?.info !== true) closeInfo(true);
    document.title = r.book ? "Book — RAGO" : r.project ? `${nameOf(r.project)} — RAGO` : `RAGO — ${PAGES[r.page][0] + PAGES[r.page].slice(1).toLowerCase()}`;
  };
  if (pageChange && entered && !firstRoute && !reduceMotion && $("#project").hidden) {
    wiping = true;
    $("#wipeText").textContent = PAGES[r.page];
    const w = $("#wipe");
    w.className = "wipe in";
    setTimeout(() => {
      apply();
      w.className = "wipe out";
      setTimeout(() => { w.className = "wipe"; wiping = false; if (parseRoute().page !== page) route(); }, 600);
    }, 480);
  } else apply();
  firstRoute = false;
}
addEventListener("hashchange", route);
addEventListener("popstate", () => setTimeout(route, 0));   // hashchange may also fire; route() is safe to repeat

/* ---------- project page ---------- */
const project = $("#project");
let current = null, lastFocus = null;
function openProject(p) {
  stopPreview();
  const wasOpen = !project.hidden;
  if (!wasOpen) {
    pageY = scrollY; lastFocus = document.activeElement;
    cameFromSite = pendingTileClick;   // opened from a tile (CLOSE = Back) or from a shared link (CLOSE = its page)
  }
  pendingTileClick = false;
  current = p;
  const s = sourceOf(p), cover = coverOf(p);
  $("#pTitle").textContent = nameOf(p);
  $("#pArtist").textContent = p.title ? (p.artist || "") : "";
  $("#pArtist").hidden = !$("#pArtist").textContent;
  $("#pDesc").innerHTML = p.description ? `<p>${esc(p.description)}</p>` : "";
  // the video only loads when PLAY is pressed, so the page opens instantly
  const frame = $("#pFrame");
  frame.classList.toggle("is-vertical", !!(p.vertical ?? s.vertical));
  if (s.embed) {
    frame.innerHTML = `
      <button type="button" class="p-facade" aria-label="Play ${esc(nameOf(p))}">
        ${cover ? `<span class="thumb${cover.ytCrop ? " yt" : ""}"><img src="${esc(cover.src)}" alt=""></span>` : ""}
        <span class="p-play">PLAY</span>
      </button>`;
    frame.querySelector(".p-facade").addEventListener("click", () => {
      frame.innerHTML = `<iframe src="${esc(s.embed)}" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowfullscreen
        referrerpolicy="strict-origin-when-cross-origin" title="${esc(nameOf(p))}"></iframe>`;
    });
  } else {
    // not posted yet: show the clip on loop instead
    const c = cover?.clip;
    frame.innerHTML = `
      ${c ? `<video src="${esc(clipOf(c))}" poster="${esc(cover.src)}" muted loop playsinline ${reduceMotion ? "" : "autoplay"}></video>`
          : cover ? `<span class="thumb"><img src="${esc(cover.src)}" alt=""></span>` : ""}
      <span class="p-soon">FULL VIDEO COMING SOON</span>`;
  }
  $("#pCredits").innerHTML = p.credits.length
    ? `<dt class="p-label">CREDITS</dt><dd></dd>` + p.credits.map(([r, n]) => `<dt>${esc(r)}</dt><dd>${esc(n || "")}</dd>`).join("")
    : "";
  const meta = [["TYPE", p.type], ["YEAR", p.year], ["PLACE", p.place], ["RUNTIME", p.runtime]].filter(([, v]) => v);
  $("#pMeta").innerHTML = meta.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join("");
  const more = p.clips.filter(c => c !== cover?.clip);
  $("#pMore").hidden = !more.length;
  $("#pStrip").innerHTML = more.map(c => `
    <span class="p-clip"><img src="${esc(stillOf(c))}" alt="" loading="lazy" decoding="async"
      data-clip="${esc(c)}"></span>`).join("");
  const many = PROJECTS.filter(q => q.section === p.section).length > 1;
  $("#pPrev").hidden = $("#pNext").hidden = !many;
  project.hidden = false;
  project.querySelector(".p-scroll").scrollTop = 0;
  document.body.classList.add("locked");
  syncInert(); updateCue();
  project.querySelector("[data-close]").focus({ preventScroll: true });
}
// "more from this film" clips play while hovered
$("#pStrip").addEventListener("mouseover", e => {
  const img = e.target.closest("img[data-clip]");
  if (!img || !canPreview || img.parentNode.querySelector("video")) return;
  const v = document.createElement("video");
  Object.assign(v, { src: clipOf(img.dataset.clip), muted: true, loop: true, playsInline: true, autoplay: true });
  img.parentNode.appendChild(v);
  img.parentNode.addEventListener("mouseleave", () => v.remove(), { once: true });
});
function closeProjectView() {
  if (project.hidden) return;
  project.hidden = true;
  $("#pFrame").innerHTML = "";                 // stops the video
  $("#pStrip").innerHTML = "";
  if (document.body.classList.contains("entered")) document.body.classList.remove("locked");
  syncInert(); updateCue();
  const y = pageY;
  scrollTo({ top: y, behavior: "instant" }); requestAnimationFrame(() => scrollTo({ top: y, behavior: "instant" }));
  lastFocus?.focus?.({ preventScroll: true });
}
// CLOSE / Escape: go back to the page it was opened from
function closeProject() {
  if (project.hidden) return;
  if (cameFromSite) history.back();
  else location.replace(`#${PAGE_OF[current.section]}`);
}
function step(dir) {
  const list = PROJECTS.filter(q => q.section === current.section);
  const k = list.indexOf(current);
  location.replace(`#p/${list[(k + dir + list.length) % list.length].slug}`);  // Back still returns to the page
}
$("#pPrev").addEventListener("click", () => step(-1));
$("#pNext").addEventListener("click", () => step(1));
document.addEventListener("click", e => {
  const t = e.target.closest(".tile[data-t]");
  if (!t) return;
  const tile = TILES[+t.dataset.t];
  // phones: first tap plays the clip in the tile, second tap opens the full video
  if (!finePointer && tile.clip && previewBox !== t) {
    document.querySelectorAll(".tile.tapped").forEach(b => b.classList.remove("tapped"));
    t.classList.add("tapped");
    startPreview(t, tile, true);
    return;
  }
  t.classList.remove("tapped");
  pendingTileClick = true;
  location.hash = `p/${TILES[+t.dataset.t].p.slug}`;
});

/* ---------- info panel ---------- */
const info = $("#info");
$("[data-open-info]").addEventListener("click", () => {
  lastFocus = document.activeElement; pageY = scrollY;
  history.pushState({ info: true }, "", location.href);   // Back closes it
  info.hidden = false;
  document.body.classList.add("locked");
  syncInert(); updateCue();
  info.querySelector("[data-close]").focus({ preventScroll: true });
});
function closeInfo(fromHistory = false) {
  if (info.hidden) return;
  info.hidden = true;
  if (document.body.classList.contains("entered")) document.body.classList.remove("locked");
  syncInert(); updateCue();
  scrollTo({ top: pageY, behavior: "instant" });
  lastFocus?.focus?.({ preventScroll: true });
  if (!fromHistory && history.state?.info) history.back();
}
info.querySelector("[data-close]").addEventListener("click", () => closeInfo());
project.querySelector("[data-close]").addEventListener("click", closeProject);
addEventListener("keydown", e => {
  if (e.key === "Escape") { if (!book.hidden) closeBook(); else if (!info.hidden) closeInfo(); else closeProject(); }
  if (!project.hidden && e.key === "ArrowRight") step(1);
  if (!project.hidden && e.key === "ArrowLeft") step(-1);
  if (e.key !== "Tab") return;                         // keep Tab inside an open popup
  const box = !book.hidden ? book : !project.hidden ? project : !info.hidden ? info : null;
  if (!box) return;
  const f = [...box.querySelectorAll("a[href], button:not([hidden]), iframe, video[controls], input:not([tabindex='-1']), select, textarea")].filter(el => el.offsetParent !== null);
  if (!f.length) return;
  if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
  else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
});


/* ================================================================
   BOOKING  (address #book)
   The form is sent by FormSubmit (formsubmit.co), which emails the request
   to Rago and sends the client an automatic reply written below.
================================================================ */
const BOOK_TO = "https://formsubmit.co/ajax/edkrago@gmail.com";

// What the automatic reply says for each kind of job.
// price: leave "" until the rates are decided; the email then promises a quote instead.
const SERVICES = {
  "Music video": {
    offer: [
      "Concept and treatment",
      "Directing",
      "Camera and lighting (DOP)",
      "Editing and colour grade",
      "VFX where the idea needs it",
      "I can make the whole video, or just the parts you need",
    ],
    price: "",
  },
  "Short film": {
    offer: [
      "Developing the idea and treatment",
      "Directing and camera",
      "Editing and colour grade",
      "VFX and titles",
    ],
    price: "",
  },
  "Ad / brand content": {
    offer: [
      "A concept built around your brand or product",
      "Shooting and lighting",
      "Edit and colour grade",
      "Cut-downs for every format (16:9, 9:16, 1:1)",
    ],
    price: "",
  },
  "Wedding / event": {
    offer: [
      "Filming on the day",
      "A cinematic highlight film, edited and colour graded",
    ],
    price: "",
  },
  "Edit / colour / VFX only": {
    offer: [
      "Editing from your footage",
      "Colour grade",
      "VFX and clean-up",
      "Exports ready for YouTube, Instagram and TikTok",
    ],
    price: "",
  },
  "Something else": {
    offer: ["Directing, camera, editing, colour and VFX, in whatever mix you need"],
    price: "",
  },
};

function autoReply(d) {
  const first = d.name.trim().split(/\s+/)[0];
  const s = SERVICES[d.service] || SERVICES["Something else"];
  return [
    `Hi ${first},`,
    "",
    `Thanks for getting in touch about your ${d.service.toLowerCase()}${d.artist ? ` for ${d.artist}` : ""}. Your request has come through and I'll reply personally within 48 hours.`,
    "",
    "WHAT I CAN OFFER",
    ...s.offer.map(x => `- ${x}`),
    "",
    "RATES",
    s.price || "Every project is different, so I'll send you a quote based on what you've told me.",
    "",
    "HOW IT WORKS",
    "1. We talk through the idea, on a call or over DMs.",
    "2. I send you a plan and a quote.",
    "3. We lock in a date, shoot, and I deliver the final cut.",
    "",
    "See my work: https://rago.work",
    "Instagram: @ragodag1",
    "",
    "Rago",
  ].join("\n");
}

const book = $("#book"), bookForm = $("#bookForm");
let bookFromSite = false, bookClick = false;
document.addEventListener("click", e => {
  if (!e.target.closest('a[href="#book"]')) return;
  bookClick = true;
  if (!info.hidden) closeInfo(true);
});
function openBook() {
  if (!book.hidden) return;
  bookFromSite = bookClick; bookClick = false;
  if (project.hidden && info.hidden) { lastFocus = document.activeElement; pageY = scrollY; }
  book.hidden = false;
  book.querySelector(".book-scroll").scrollTop = 0;
  document.body.classList.add("locked");
  syncInert(); updateCue();
  book.querySelector("[data-close]").focus({ preventScroll: true });
}
function closeBookView() {
  if (book.hidden) return;
  book.hidden = true;
  if (document.body.classList.contains("entered")) document.body.classList.remove("locked");
  syncInert(); updateCue();
  scrollTo({ top: pageY, behavior: "instant" });
  lastFocus?.focus?.({ preventScroll: true });
}
function closeBook() {
  if (book.hidden) return;
  if (bookFromSite) history.back();
  else location.replace(`#${page || "portfolio"}`);
}
book.querySelector("[data-close]").addEventListener("click", closeBook);

function bookError(msg) {
  const el = $("#bookError");
  el.textContent = msg; el.hidden = !msg;
}
bookForm.addEventListener("submit", async e => {
  e.preventDefault();
  const f = new FormData(bookForm);
  if (f.get("_honey")) return;                      // a bot filled the hidden box
  const d = {
    service: f.get("service") || "",
    roles: f.getAll("roles").join(", "),
    name: (f.get("name") || "").trim(),
    email: (f.get("email") || "").trim(),
    artist: (f.get("artist") || "").trim(),
    handle: (f.get("handle") || "").trim(),
    date: (f.get("date") || "").trim(),
    location: (f.get("location") || "").trim(),
    budget: f.get("budget") || "",
    message: (f.get("message") || "").trim(),
    links: (f.get("links") || "").trim(),
  };
  const bad = !d.service ? ["Pick what you want to book me for.", bookForm.querySelector('[name="service"]')]
    : !d.name ? ["Add your name.", bookForm.elements.name]
    : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email) ? ["Add an email I can reply to.", bookForm.elements.email]
    : !d.message ? ["Tell me a bit about the project.", bookForm.elements.message]
    : null;
  if (bad) { bookError(bad[0]); bad[1].focus(); return; }
  bookError("");

  const btn = $("#bookSend");
  btn.disabled = true; btn.firstElementChild.textContent = "SENDING…";
  try {
    const res = await fetch(BOOK_TO, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        "Booking for": d.service,
        "Needs": d.roles || "Not said",
        name: d.name,
        email: d.email,
        "Artist / brand": d.artist || "-",
        "Instagram / phone": d.handle || "-",
        "Shoot date": d.date || "-",
        "Location": d.location || "-",
        "Budget": d.budget,
        message: d.message,
        "Links": d.links || "-",
        _subject: `New booking: ${d.service} from ${d.name}`,
        _template: "table",
        _captcha: "false",
        _autoresponse: autoReply(d),
      }),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || String(out.success) !== "true") throw new Error(out.message || res.status);
    $("#bookName").textContent = d.name.split(/\s+/)[0];
    $("#bookService").textContent = d.service.toLowerCase();
    bookForm.hidden = true;
    const done = $("#bookDone");
    done.hidden = false;
    done.focus({ preventScroll: true });
    book.querySelector(".book-scroll").scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  } catch {
    bookError("That didn't send. Please try again, or email edkrago@gmail.com.");
  } finally {
    btn.disabled = false; btn.firstElementChild.textContent = "SEND REQUEST";
  }
});

/* ---------- section links on Passion Projects ---------- */
document.querySelectorAll("[data-goto]").forEach(btn => btn.addEventListener("click", () => {
  if (btn.dataset.goto === "storytelling") scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  else document.getElementById(btn.dataset.goto).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}));

/* ---------- intro ---------- */
const gate = $("#gate");
function enter() {
  document.body.classList.add("entered");
  document.body.classList.remove("locked");
  gate.setAttribute("aria-hidden", "true");
  syncInert();
  setTimeout(() => { updateHud(); updateCue(); }, 50);
  if (!project.hidden || !book.hidden) document.body.classList.add("locked");
}
function showGate() {
  if (!project.hidden) closeProject();
  if (!book.hidden) closeBook();
  closeInfo();
  gate.removeAttribute("aria-hidden");
  document.body.classList.remove("entered");
  document.body.classList.add("locked");
  syncInert(); updateCue();
  $("#enter").focus();
}
$("#enter").addEventListener("click", enter);
gate.addEventListener("wheel", e => { if (e.deltaY > 20) enter(); }, { passive: true });
addEventListener("keydown", e => {
  if (!document.body.classList.contains("entered") && ["ArrowDown", "PageDown", " "].includes(e.key) && e.target === document.body) { e.preventDefault(); enter(); }
});
let touchY = null;
gate.addEventListener("touchstart", e => touchY = e.touches[0].clientY, { passive: true });
gate.addEventListener("touchend", e => {
  if (touchY !== null && gate.scrollTop + gate.clientHeight >= gate.scrollHeight - 2 && touchY - e.changedTouches[0].clientY > 60) enter();
  touchY = null;
});
$("[data-home]").addEventListener("click", e => { e.preventDefault(); showGate(); });

/* ---------- round portrait cursor (mouse only) ---------- */
if (finePointer) {
  const c = $("#cursor"), label = c.querySelector(".cursor-label");
  let x = -100, y = -100, cx = -100, cy = -100, target = null, running = false;
  document.body.classList.add("has-cursor");
  const frame = () => {
    // follows the mouse with a slight, smooth lag
    cx += (x - cx) * (reduceMotion ? 1 : .35); cy += (y - cy) * (reduceMotion ? 1 : .35);
    c.style.transform = `translate(${cx}px, ${cy}px)`;
    const text = !target ? "" : target.closest(".tile, .p-facade") ? "PLAY" : target.closest(".next-page") ? "VIEW" : target.closest("#enter") ? "ENTER" : "";
    if (label.textContent !== text) label.textContent = text;
    c.classList.toggle("label", !!text);
    c.classList.toggle("hot", !text && !!target?.closest("button, a"));
    if (Math.abs(x - cx) > .3 || Math.abs(y - cy) > .3) requestAnimationFrame(frame); else running = false;
  };
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; target = e.target; c.classList.add("ready"); kick(); }, { passive: true });
  addEventListener("scroll", () => { target = document.elementFromPoint(x, y); kick(); }, { passive: true });
  document.addEventListener("mouseout", e => { if (!e.relatedTarget) c.classList.remove("ready"); });
}

/* ---------- scroll animations ---------- */
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -4% 0px" });
  document.querySelectorAll(".page-head, .sub-head, .next-page").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  document.querySelectorAll(".grid .tile").forEach((el, k) => {
    el.classList.add("reveal"); el.style.setProperty("--d", `${(k % 4) * 60}ms`); io.observe(el);
  });
}

/* ---------- start ---------- */
if (history.state?.info) history.replaceState(null, "", location.href);
const start = parseRoute();
route();
if (start.project || start.book) enter();   // a shared project or booking link skips the intro
syncInert();
