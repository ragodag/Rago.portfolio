/* ================================================================
   YOUR VIDEOS — the only part you need to edit.

   There are three lists below:
     DIRECTOR      – your main work. Shows as the big scrolling reel.
     STORYTELLING  – smaller section underneath.
     VFX           – smaller section underneath.

   Each { ... } block is one video:
     title    – video name                      e.g. "Venom"
     artist   – artist / client / "Short film"
     link     – paste ANY of these:
                  YouTube   https://www.youtube.com/watch?v=...
                  Vimeo     https://vimeo.com/...
                  Drive     https://drive.google.com/file/d/.../view
                            (share it as "Anyone with the link")
                  Instagram https://www.instagram.com/reel/...
                            (account must be public)
     thumb    – optional cover image, e.g. "assets/thumbs/venom.jpg"
                YouTube and Drive covers load automatically.
                Instagram has none, so add one here for those.
     vertical – true for 9:16 videos (Instagram reels are vertical
                automatically)
     preview  – optional short silent loop, e.g. "assets/previews/venom.mp4"
     date, place – e.g. "March 2026", "London"
     credits  – list of [role, name] pairs

   Blank blocks show as red "ADD VIDEO" frames. Delete any you don't
   need, or copy-paste a block to add more. Order = order on the site.
================================================================ */

const DIRECTOR = [
  {
    title: "",          // ← type the video's title here
    artist: "",         // ← and the artist
    link: "https://www.youtube.com/watch?v=ZV2RTrbZaJE",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["VFX & Mixed Media", "Rago"],
    ],
  },
  {
    title: "Venom",
    artist: "Maya Wasserman",
    link: "https://www.youtube.com/watch?v=XeZf6Ao2duw",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Co-Director", "Rago"],
      ["DOP", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",         // ← and the artist
    link: "https://www.youtube.com/watch?v=y59JEVTx2Zw",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
];

const STORYTELLING = [
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=JHdFj8AFypc",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=qx9fIa0xMls",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=9fNABqHT-Us",
    thumb: "",
    date: "",
    place: "Nigeria",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=kvDiif00TVM",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=v5cRz5RQFWQ",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Director", "Rago"],
      ["DOP", "Rago"],
      ["Editor", "Rago"],
    ],
  },
];

const VFX = [
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://www.youtube.com/watch?v=iPWheZtWQqQ",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["VFX", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "Mixed media edit",
    link: "https://www.youtube.com/watch?v=w_TH3eFcsXo",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["Edit", "Rago"],
      ["VFX", "Rago"],
    ],
  },
  {
    title: "",          // ← type the video's title here
    artist: "",
    link: "https://youtu.be/EnLFfrnczu0",
    thumb: "",
    date: "",
    place: "",
    credits: [
      ["VFX", "Rago"],
    ],
  },
];

// CREDITS – work you assisted on (runner, production assistant, etc.).
// "role" shows under each video so people know what you did on it.
const CREDITS = [
  {
    title: "",          // ← type the video's title here
    artist: "Suggz",
    role: "Production Assistant",
    link: "https://www.youtube.com/watch?v=GdNEZhWKI7c",
    thumb: "",
    date: "",
    place: "",
  },
  {
    title: "",          // ← type the video's title here
    artist: "",         // ← and the artist
    role: "VHS Footage",
    link: "https://www.youtube.com/watch?v=sZzvQP2fV-c",
    thumb: "",
    date: "",
    place: "",
  },
  {
    title: "",          // ← type the video's title here
    artist: "",         // ← and the artist
    role: "1st Assistant Director",
    link: "https://youtu.be/i4oZswjdq8U",
    thumb: "",
    date: "",
    place: "",
  },
];

/* ================================================================
   You don't need to edit anything below here.
================================================================ */

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, "0");
const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
// All videos in one list, each tagged with its section
const SECTIONS = { director: DIRECTOR, storytelling: STORYTELLING, vfx: VFX, credits: CREDITS };
const PROJECTS = [];
for (const [section, list] of Object.entries(SECTIONS)) {
  list.forEach((p, k) => PROJECTS.push({
    ...p, section, n: k,
    credits: p.credits || (p.role ? [[p.role, "Rago"]] : []),
  }));
}

// Work out what kind of link each video has
function sourceOf(p) {
  const u = (p.link || p.youtube || p.vimeo || "").trim();
  let m;
  if ((m = u.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)))
    return { embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0`,
             cover: `https://i.ytimg.com/vi/${m[1]}/maxresdefault.jpg` };
  if ((m = u.match(/vimeo\.com\/(?:video\/)?(\d+)/)))
    return { embed: `https://player.vimeo.com/video/${m[1]}?autoplay=1&dnt=1` };
  if ((m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{20,})/)))
    return { embed: `https://drive.google.com/file/d/${m[1]}/preview`,
             cover: `https://drive.google.com/thumbnail?id=${m[1]}&sz=w1600` };
  if ((m = u.match(/instagram\.com\/(?:[\w.]+\/)?(?:p|reels?|tv)\/([\w-]+)/)))
    return { embed: `https://www.instagram.com/p/${m[1]}/embed`, vertical: true };
  return {};
}
const titleOf = p => p.title || p.artist || "";   // never shows "Untitled"
// With no artist filled in, show what you did on it instead (e.g. "DIRECTOR / DOP / EDITOR")
const artistOf = p => p.artist || (p.credits || []).map(c => c[0]).join(" / ");
const coverOf = p => p.thumb || sourceOf(p).cover || "";
const isVertical = p => p.vertical ?? !!sourceOf(p).vertical;

// Some YouTube videos have no high-res thumbnail; YouTube then sends a small grey
// placeholder (120px wide). When that happens, swap to the standard thumbnail.
document.addEventListener("load", e => {
  const img = e.target;
  if (img.tagName === "IMG" && /\/(maxres|sd)default\.jpg/.test(img.src) && img.naturalWidth <= 120) {
    img.src = img.src.replace(/(maxres|sd)default/, "hqdefault");
  }
}, true);
document.addEventListener("error", e => {
  const img = e.target;
  if (img.tagName !== "IMG") return;
  if (/\/(maxres|sd)default\.jpg/.test(img.src)) {
    img.src = img.src.replace(/(maxres|sd)default/, "hqdefault");
  } else if (img.src.includes("drive.google.com/thumbnail")) {
    img.outerHTML = `<span class="slot">PLAY</span>`;
  }
}, true);

/* ---------- build the video walls ---------- */
PROJECTS.forEach((p, i) => p.i = i);

// Thumbnails: YouTube's 640px "sd" image is sharp but small, so it loads fast.
const thumbOf = p => {
  if (p.thumb) return p.thumb;
  const id = (p.link || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];
  return id ? `https://i.ytimg.com/vi/${id}/sddefault.jpg` : coverOf(p);
};
// Split a list into rows of up to 3 (e.g. 5 videos -> 3 + 2)
const toRows = list => {
  const rows = Math.ceil(list.length / 3), out = [];
  let k = 0;
  for (let r = 0; r < rows; r++) {
    const n = Math.ceil((list.length - k) / (rows - r));
    out.push(list.slice(k, k + n)); k += n;
  }
  return out;
};
function tileHTML(p, eager) {
  const img = thumbOf(p);
  const hasLink = !!sourceOf(p).embed;
  return `
    <button class="tile" type="button" data-i="${p.i}" aria-label="Play ${esc(titleOf(p) || "video")}">
      ${img ? `<img src="${esc(img)}" alt="" decoding="async" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
            : `<span class="slot">${hasLink ? "PLAY" : "ADD VIDEO"}</span>`}
      <span class="tile-info">
        ${titleOf(p) ? `<b>${esc(titleOf(p))}</b>` : ""}
        <span>${esc(p.role || (p.title ? artistOf(p) : (p.credits || []).map(c => c[0]).join(" / ")))}</span>
      </span>
    </button>`;
}
for (const name of Object.keys(SECTIONS)) {
  const list = PROJECTS.filter(p => p.section === name);
  const box = document.getElementById(`mosaic-${name}`);
  const eager = name === "director" || name === "credits";   // the first page loads first
  const rows = toRows(list);
  box.style.setProperty("--rows", rows.length);
  box.innerHTML = rows.map(r => `<div class="m-row">${r.map(p => tileHTML(p, eager)).join("")}</div>`).join("");
  const count = document.getElementById(`count-${name}`);
  if (count) count.textContent = pad(list.length);
}
// Once the first page has loaded, quietly fetch the Passion Projects thumbnails too
addEventListener("load", () => setTimeout(() =>
  document.querySelectorAll('#passion img[loading="lazy"]').forEach(i => i.loading = "eager"), 600));

/* ---------- bottom bar text ---------- */
const PAGE_SECTIONS = { work: ["director", "credits"], passion: ["storytelling", "vfx"] };
const SECTION_NAMES = { director: "DIRECTOR", credits: "CREDITS", storytelling: "STORYTELLING", vfx: "VFX" };
let hovered = null;
function currentSection() {
  const ids = PAGE_SECTIONS[onPassion() ? "passion" : "work"];
  let on = ids[0];
  for (const id of ids.slice(1)) if (document.getElementById(id).getBoundingClientRect().top < innerHeight * .45) on = id;
  return on;
}
function updateHud() {
  const sec = hovered ? hovered.section : currentSection();
  document.querySelectorAll("[data-goto]").forEach(b => b.classList.toggle("is-on", b.dataset.goto === sec));
  const list = SECTIONS[sec];
  if (hovered) {
    $("#nowTitle").textContent = (titleOf(hovered) || SECTION_NAMES[hovered.section]).toUpperCase();
    $("#nowCredit").textContent = (hovered.role || artistOf(hovered)).toUpperCase();
    $("#nowIndex").textContent = pad(hovered.n + 1);
  } else {
    $("#nowTitle").textContent = SECTION_NAMES[sec];
    $("#nowCredit").textContent = onPassion() ? "PASSION PROJECTS" : sec === "credits" ? "ON-SET WORK" : "DIRECTOR WORK";
    $("#nowIndex").textContent = "01";
  }
  $("#total").textContent = pad(list.length);
}
let hudQueued = false;
addEventListener("scroll", () => {
  if (!hudQueued) { hudQueued = true; requestAnimationFrame(() => { hudQueued = false; updateHud(); }); }
}, { passive: true });
document.querySelectorAll(".tile").forEach(t => {
  const p = PROJECTS[+t.dataset.i];
  const on = () => { hovered = p; updateHud(); };
  const off = () => { if (hovered === p) { hovered = null; updateHud(); } };
  t.addEventListener("mouseenter", on); t.addEventListener("focus", on);
  t.addEventListener("mouseleave", off); t.addEventListener("blur", off);
});

/* ---------- two pages: WORK and PASSION PROJECTS (#passion) ---------- */
const onPassion = () => document.body.classList.contains("on-passion");
function showPage() {
  const passion = location.hash === "#passion";
  if (typeof closeAll === "function") closeAll();
  document.body.classList.toggle("on-passion", passion);
  $("#passion").hidden = !passion;
  document.querySelectorAll("[data-page-link]").forEach(a => a.classList.toggle("is-on", a.dataset.pageLink === (passion ? "passion" : "work")));
  document.title = passion ? "Passion Projects — RAGO" : "RAGO — Director";
  scrollTo({ top: 0 });
  hovered = null;
  updateHud();
}

// Red wipe between pages. Skipped on first load and for people who prefer less motion.
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let firstPage = true, wiping = false;
function goPage() {
  const wantPassion = location.hash === "#passion";
  if (firstPage || reduceMotion || !document.body.classList.contains("entered")) { showPage(); return; }
  if (wantPassion === onPassion() || wiping) { if (!wiping) showPage(); return; }
  wiping = true;
  const wipe = $("#wipe");
  $("#wipeText").textContent = wantPassion ? "PASSION PROJECTS" : "DIRECTOR WORK";
  wipe.className = "wipe in";
  setTimeout(() => {
    showPage();                                   // reads the address again, so fast double-clicks end up right
    wipe.className = "wipe out";
    setTimeout(() => { wipe.className = "wipe"; wiping = false; }, 600);
  }, 480);
}
addEventListener("hashchange", goPage);
addEventListener("popstate", goPage);
// "WORK" / "BACK TO DIRECTOR WORK" links: go to the main page without a "#" in the address
document.querySelectorAll('a[href="#"]:not([data-home])').forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  if (location.hash) history.pushState("", "", location.pathname + location.search);
  goPage();
}));

/* ---------- section links (bottom-left) ---------- */
document.querySelectorAll("[data-goto]").forEach(btn => btn.addEventListener("click", () => {
  const id = btn.dataset.goto;
  if (id === "director" || id === "storytelling") scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  else document.getElementById(id).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}));

/* ---------- project page ---------- */
const project = $("#project");
let current = 0, lastFocus = null;

function openProject(i) {
  stopPreview();
  current = i;
  const p = PROJECTS[i];
  const cover = thumbOf(p);
  const playable = !!sourceOf(p).embed;

  $("#pMedia").innerHTML = cover
    ? `<img src="${esc(cover)}" alt="">`
    : `<span class="slot">${playable ? "" : "NO VIDEO YET<br>PASTE A LINK FOR THIS VIDEO IN SCRIPT.JS"}</span>`;
  $(".p-frame").classList.toggle("is-vertical", isVertical(p));
  $("#pPlay").hidden = !playable;
  $("#pTitle").textContent = titleOf(p) || SECTION_NAMES[p.section];
  $("#pArtist").textContent = p.title ? (p.artist || "") : "";   // roles are already listed under CREDIT
  $("#pCredits").innerHTML = (p.credits || []).map(([r, n]) => `<dt>${esc(r)}</dt><dd>${esc(n || "—")}</dd>`).join("");
  $("#pDate").textContent = p.date || "";
  $("#pPlace").textContent = p.place || "";

  if (project.hidden) lastFocus = document.activeElement;
  project.hidden = false;
  project.querySelector(".p-scroll").scrollTop = 0;
  document.body.classList.add("locked");
  $("#pPlay").hidden ? project.querySelector("[data-close]").focus() : $("#pPlay").focus();
}

$("#pPlay").addEventListener("click", () => {
  const p = PROJECTS[current];
  const src = sourceOf(p).embed;
  $("#pMedia").innerHTML = `<iframe src="${esc(src)}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen title="${esc(titleOf(p) || "Video")}"></iframe>`;
  $("#pPlay").hidden = true;
});

function step(dir) {
  const visible = PROJECTS.filter(p => p.section === PROJECTS[current].section).map(p => p.i);
  const k = visible.indexOf(current);
  openProject(visible[(k + dir + visible.length) % visible.length]);
}
$("#pPrev").addEventListener("click", () => step(-1));
$("#pNext").addEventListener("click", () => step(1));

document.addEventListener("click", e => {
  const t = e.target.closest(".tile[data-i]");
  if (t) openProject(+t.dataset.i);
});

/* ---------- info panel ---------- */
const info = $("#info");
$("[data-open-info]").addEventListener("click", () => {
  lastFocus = document.activeElement;
  info.hidden = false;
  document.body.classList.add("locked");
  info.querySelector("[data-close]").focus();
});

/* ---------- closing ---------- */
function closeAll() {
  if (project.hidden && info.hidden) return;
  project.hidden = info.hidden = true;
  $("#pMedia").innerHTML = "";               // stops any playing video
  if (document.body.classList.contains("entered")) document.body.classList.remove("locked");
  lastFocus?.focus?.();
}
document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", closeAll));
addEventListener("keydown", e => {
  if (e.key === "Escape") closeAll();
  if (!project.hidden && e.key === "ArrowRight") step(1);
  if (!project.hidden && e.key === "ArrowLeft") step(-1);
});
/* ---------- intro gate ---------- */
const gate = $("#gate");
function enter() {
  document.body.classList.add("entered");
  document.body.classList.remove("locked");
  gate.setAttribute("aria-hidden", "true");
  gate.inert = true;
  scrollTo({ top: 0 });
  setTimeout(updateHud, 50);
}
function showGate() {
  closeAll();
  gate.inert = false;
  gate.removeAttribute("aria-hidden");
  document.body.classList.remove("entered");
  document.body.classList.add("locked");
  $("#enter").focus();
}
$("#enter").addEventListener("click", enter);
// scrolling down or pressing Enter/arrow on the intro also enters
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

// "RGO-FILMS" in the corner brings the intro back
$("[data-home]").addEventListener("click", e => { e.preventDefault(); showGate(); });

/* ---------- crosshair cursor with labels (mouse only) ---------- */
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
if (finePointer) {
  const c = $("#cursor"), label = c.querySelector(".cursor-label");
  let x = 0, y = 0, target = null, queued = false;
  document.body.classList.add("has-cursor");
  const draw = () => {
    queued = false;
    c.style.transform = `translate(${x}px, ${y}px)`;
    const text = !target ? "" :
      target.closest(".tile") ? "PLAY" :
      target.closest(".to-passion") ? "VIEW" :
      target.closest("#enter") ? "ENTER" : "";
    if (label.textContent !== text) label.textContent = text;
    c.classList.toggle("label", !!text);
    c.classList.toggle("hot", !text && !!target?.closest("button, a"));
  };
  addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY; target = e.target;
    c.classList.add("ready");
    if (!queued) { queued = true; requestAnimationFrame(draw); }   // at most one update per frame
  }, { passive: true });
  // the page can move under a still mouse (scrolling, entering, page changes): re-check what's under it
  const recheck = () => { target = document.elementFromPoint(x, y); if (!queued) { queued = true; requestAnimationFrame(draw); } };
  addEventListener("scroll", recheck, { passive: true });
  document.addEventListener("click", () => setTimeout(recheck, 50));
  addEventListener("hashchange", () => setTimeout(recheck, 1100));
  // hide it when the mouse leaves the window or goes into a video player
  document.addEventListener("mouseout", e => { if (!e.relatedTarget) c.classList.remove("ready"); });
}

/* ---------- hover previews: a muted clip plays inside the thumbnail ---------- */
const canPreview = finePointer && !reduceMotion && !navigator.connection?.saveData;
let previewTimer = null, previewBox = null;
function stopPreview() {
  clearTimeout(previewTimer);
  previewBox?.querySelector(".hover-preview")?.remove();
  previewBox = null;
}
function startPreview(box, p) {
  const id = (p.link || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1];
  if (!id || p.preview) return;                   // YouTube only; your own preview loops still work as before
  stopPreview();
  previewBox = box;
  previewTimer = setTimeout(() => {               // short delay so just passing over doesn't load anything
    const f = document.createElement("iframe");
    f.className = "hover-preview";
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}&playsinline=1&modestbranding=1&rel=0&disablekb=1&iv_load_policy=3&start=15`;
    f.allow = "autoplay; encrypted-media";
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.addEventListener("load", () => setTimeout(() => f.classList.add("on"), 700));  // wait out YouTube's loading screen
    box.appendChild(f);
  }, 450);
}
if (canPreview) {
  document.querySelectorAll(".tile").forEach(box => {
    const p = PROJECTS[+box.dataset.i];
    box.addEventListener("mouseenter", () => startPreview(box, p));
    box.addEventListener("mouseleave", stopPreview);
  });
  addEventListener("scroll", () => { if (previewBox && !previewBox.matches(":hover")) stopPreview(); }, { passive: true });
}

/* ---------- scroll animations: things slide in as they come on screen ---------- */
if ("IntersectionObserver" in window && !reduceMotion) {
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -6% 0px" });
  const reveal = (el, i = 0) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", `${(i % 3) * 90}ms`);
    io.observe(el);
  };
  document.querySelectorAll(".logo, .passion-head, .sub-head, .sub-intro, .to-passion").forEach(el => reveal(el));
  document.querySelectorAll(".m-row").forEach(r => reveal(r));
}

showPage();
firstPage = false;
