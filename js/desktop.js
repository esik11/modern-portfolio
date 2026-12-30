/* The desktop: windows, folders, taskbar, picture viewer and boot screen.
   Every place has an address, such as #projects/sidequest/case, so links and the Back button work. */
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

/* ---------- Pictures ---------- */
const YELLOW = { front: "#f4ee74", back: "#d6cd4e", line: "#8a8432", shine: "#fffde0" };
const RED = { front: "#dc4a30", back: "#a93220", line: "#6b1a0e", shine: "#ffb3a0" };
const closedFolder = (c) =>
  `<path d="M3 10l4-5h14l4 5h24v31H3z" fill="${c.front}" stroke="${c.line}"/><path d="M5 40V11l3-4h12l4 5h23" fill="none" stroke="${c.shine}" stroke-width="1.5"/><path d="M4 41.5h46V11" fill="none" stroke="#211d18" stroke-width="2"/>`;
/* An open folder, with papers or the project's own picture sticking out */
const openFolder = (c, pic) =>
  `<path d="M3 10l4-5h14l4 5h20v31H3z" fill="${c.back}" stroke="${c.line}"/><path d="M12 6h34v24H12z" fill="#fffdf7" stroke="#6b6350"/>` +
  (pic
    ? `<image href="img/${pic}.webp" x="13" y="7" width="32" height="22" preserveAspectRatio="xMidYMin slice"/>`
    : `<path d="M9 9h34v24H9z" fill="#fffdf7" stroke="#6b6350"/><path d="M13 13h20M13 16h24" stroke="#a9a18c"/>`) +
  `<path d="M3 41l8-22h42l-7 22z" fill="${c.front}" stroke="${c.line}"/><path d="M5 39.5l7-19h39" fill="none" stroke="${c.shine}" stroke-width="1.5"/><path d="M3 41.5h43.5l7-22" fill="none" stroke="#211d18" stroke-width="2"/>`;
const folderIcon = (x) => `<svg viewBox="0 0 56 45" aria-hidden="true">${x}</svg>`;
const pixelIcon = (x) => `<svg viewBox="0 0 32 32" shape-rendering="crispEdges" aria-hidden="true">${x}</svg>`;
const pageIcon = (color, mark) =>
  pixelIcon(
    `<path d="M6 2h15v3h3v3h3v22H6z" fill="#211d18"/><path d="M8 4h11v6h6v18H8z" fill="#fffdf7"/>${mark || `<path d="M11 13h11v2H11zM11 17h11v2H11zM11 21h8v2h-8z" fill="${color}"/>`}`,
  );
const ICONS = {
  welcome: pageIcon("#d8482b"),
  projects: folderIcon(openFolder(YELLOW)),
  builds: folderIcon(closedFolder(RED)),
  services: pageIcon("#2f3f9e"),
  experience: pageIcon("#2f7a55"),
  about: pixelIcon(
    `<path d="M3 3h26v20H3zM9 25h14v4H9z" fill="#211d18"/><path d="M5 5h22v16H5z" fill="#8fd0d6"/><path d="M12 7h8v8h-8zM8 17h16v4H8z" fill="#2f3f9e"/>`,
  ),
  education: pixelIcon(
    `<path d="M14 5h4v2h5v2h5v2h3v4h-4v9H6v-9H1v-4h3V9h5V7h5z" fill="#211d18"/><path d="M14 8h4v2h5v2H9v-2h5zM8 16h16v6H8z" fill="#2f7a55"/><path d="M28 15h2v9h-2z" fill="#f0b93a"/>`,
  ),
  contact: pixelIcon(
    `<path d="M2 6h28v20H2z" fill="#211d18"/><path d="M4 8h24v16H4z" fill="#fffdf7"/><path d="M4 8h4v3h4v3h8v-3h4V8h4v3h-4v3h-4v3h-8v-3H8v-3H4z" fill="#d8482b"/>`,
  ),
  resume: pageIcon("", `<path d="M8 13h17v9H8z" fill="#d8482b"/><path d="M11 16h11v3H11z" fill="#fffdf7"/>`),
};

/* ---------- Build the page ---------- */
const screenEl = $("#scr");
const winsEl = $("#wins");
const TASKBAR = 46;
const isPhone = () => screenEl.clientWidth <= 720;
const winOf = (id) => $("#w-" + id);
const idOf = (win) => win.id.slice(2);
const stroke = (d, w = 2) =>
  `<svg width="11" height="11" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}"/></svg>`;

winsEl.innerHTML = Object.entries(WINDOWS)
  .map(
    ([id, w]) => `<section class="win" id="w-${id}" aria-labelledby="t-${id}" hidden>
      <header><h2 id="t-${id}">${w.title}</h2>
        <button type="button" class="min" aria-label="Minimise">${stroke("M0 9h10")}</button>
        <button type="button" class="max" aria-label="Maximise">${stroke("M1 1.5h9v8.5h-9zM1 2.5h9", 1.5)}</button>
        <button type="button" class="cls" aria-label="Close">${stroke("M1 1l8 8M9 1l-8 8")}</button></header>
      <div class="body${w.folders || id === "viewer" ? " ex" : ""}" tabindex="-1">${w.html || ""}</div>
    </section>`,
  )
  .join("");

const iconLinks = Object.entries(WINDOWS)
  .filter(([, w]) => w.icon)
  .map(([id, w]) => `<a href="#${id}">${ICONS[id]}${w.icon}</a>`)
  .concat(`<a href="${RESUME}" target="_blank" rel="noopener">${ICONS.resume}Resume</a>`);
$("#icons").innerHTML = iconLinks.map((a) => `<li>${a}</li>`).join("");
$("#menu").innerHTML =
  `<a href="#welcome">${ICONS.welcome}Home</a>` + iconLinks.join("") + `<hr><button type="button" id="again">Restart</button>`;

/* ---------- Windows ---------- */
const routes = {}; // the address each window is showing
let topZ = 10;

const setAddress = (route) => {
  if (location.hash.slice(1) !== route) history.replaceState(null, "", route ? "#" + route : location.pathname + location.search);
};

const drawTasks = () => {
  $("#tasks").innerHTML = $$(".win")
    .filter((w) => w.dataset.task)
    .map((w) => {
      const id = idOf(w);
      const on = w.classList.contains("top") && !w.hidden;
      return `<button type="button" class="task${on ? " on" : ""}" data-task="${id}">${WINDOWS[id].icon || (id === "viewer" ? "Pictures" : "Home")}</button>`;
    })
    .join("");
};

const bringToFront = (win) => {
  $$(".win").forEach((w) => w.classList.remove("top"));
  if (win) {
    win.style.zIndex = ++topZ;
    win.classList.add("top");
  }
  const id = win && idOf(win);
  if (id !== "viewer") setAddress(!id || id === "welcome" ? "" : routes[id] || id);
  drawTasks();
};

const place = (win) => {
  const [left, top, width, height] = WINDOWS[idOf(win)].at;
  const W = screenEl.clientWidth;
  const H = screenEl.clientHeight - TASKBAR;
  const reading = win.dataset.reading;
  const w = reading ? Math.min(860, W * 0.8) : Math.min(width, W * (idOf(win) === "viewer" ? 0.8 : 0.62));
  const h = Math.min(reading ? 900 : height, H - 14);
  Object.assign(win.style, {
    width: w + "px",
    height: h + "px",
    left: Math.max(8, Math.min((W * left) / 100, W - w - 10)) + "px",
    top: Math.max(7, Math.min((H * top) / 100, H - h - 7)) + "px",
  });
};

const openWindow = (id, focus = true) => {
  const win = winOf(id);
  if (!win.dataset.task) {
    win.dataset.task = 1;
    place(win);
  }
  if (win.hidden) {
    win.hidden = false;
    win.classList.add("new");
  }
  bringToFront(win);
  toggleMenu(false);
  if (focus) $(".body", win).focus({ preventScroll: true });
};

const hideWindow = (win, close) => {
  win.hidden = true;
  const id = idOf(win);
  if (close) {
    delete win.dataset.task;
    delete win.dataset.full;
    $$("video", win).forEach((v) => v.pause());
    if (WINDOWS[id].folders) drawFolder(id);
  }
  const next = $$(".win")
    .filter((w) => !w.hidden)
    .sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
  bringToFront(next);
};

const toggleMaximise = (win) => {
  if (win.dataset.full) {
    delete win.dataset.full;
    place(win);
  } else {
    win.dataset.full = 1;
    Object.assign(win.style, { left: 0, top: 0, width: "100%", height: `calc(100% - ${TASKBAR}px)` });
  }
};

const toggleMenu = (show) => {
  $("#menu").hidden = !show;
  $("#start").setAttribute("aria-expanded", String(show));
};

/* ---------- Folders ---------- */
/* Draws the list of folders, what is inside one, or its case study ("case") or documentation ("docs") */
const drawFolder = (id, itemId, page) => {
  const { title, folders, red } = WINDOWS[id];
  const win = winOf(id);
  const item = folders.find((f) => f.id === itemId);
  const text = item && { case: CASES, docs: DOCS }[page]?.[item.id];
  if (!text) page = undefined;
  const cameFrom = routes[id]?.split("/")[1];
  const pageName = page && (page === "case" ? "Case study" : "Documentation");
  const up = page ? `${id}/${item.id}` : id;
  const colors = red ? RED : YELLOW;
  routes[id] = [id, item?.id, page].filter(Boolean).join("/");

  let inside;
  if (page) {
    inside = `<article class="case"><h1>${page === "docs" ? item.title + " documentation" : item.title}</h1>${text}</article>`;
  } else if (item) {
    const buttons = [
      CASES[item.id] && ["Read case study", `#${id}/${item.id}/case`],
      DOCS[item.id] && ["View documentation", `#${id}/${item.id}/docs`],
      ...item.links,
    ].filter(Boolean);
    inside = `<div class="proj${item.pic ? "" : " solo"}">
      ${item.pic ? `<img${item.square ? ' class="sq"' : ""} src="img/${item.pic}.webp" alt="${item.title} picture">` : ""}
      <div>${item.kind ? `<p class="kind">${item.kind}</p>` : ""}<h3>${item.title}</h3><p>${item.text}</p><p class="stack">${item.stack}</p>
      <div class="act">${buttons.map((b, i) => link(b[0], b[1], !i)).join("")}</div></div></div>`;
  } else {
    inside = `<div class="folds">${folders
      .map(
        (f) => `<a class="fold${f.id === cameFrom ? " last" : ""}" href="#${id}/${f.id}">
        <svg viewBox="0 0 56 45" aria-hidden="true"><g class="cl">${closedFolder(colors)}</g><g class="op">${openFolder(colors, f.pic)}</g></svg><span>${f.label}</span></a>`,
      )
      .join("")}</div>`;
  }

  const back = `<svg width="12" height="12" aria-hidden="true"><path d="M7 1L2 6l5 5M2 6h10" fill="none" stroke="currentColor" stroke-width="2"/></svg>Back`;
  $(".body", win).innerHTML = `<div class="path">
      ${item ? `<a class="btn" href="#${up}">${back}</a>` : `<span class="btn off">${back}</span>`}
      <output>C:\\${[title, item?.label, pageName].filter(Boolean).join("\\")}</output></div>
    <div class="pane" tabindex="-1">${inside}</div>
    <div class="count">${item ? item.title : folders.length + " folders"}</div>`;

  /* Give case studies a bigger window */
  const wasReading = !!win.dataset.reading;
  if (page) win.dataset.reading = 1;
  else delete win.dataset.reading;
  if (wasReading !== !!page && win.dataset.task && !win.dataset.full) place(win);
};

/* ---------- Addresses ---------- */
const go = (route, focus = true) => {
  const [id, item, page] = route.split("/");
  if (!Object.hasOwn(WINDOWS, id) || id === "viewer") return false;
  const folder = WINDOWS[id].folders;
  /* Opening a folder window from its icon keeps it where the visitor left it, unless it is already in front */
  if (folder) drawFolder(id, item, page);
  openWindow(id, focus);
  if (folder && focus) ($(".last", winOf(id)) || $(".pane", winOf(id))).focus({ preventScroll: true });
  return true;
};

addEventListener("hashchange", () => {
  if (!$("#boot").hidden) finishBoot();
  const route = location.hash.slice(1);
  if (!go(route) && isPhone()) $$(".win").forEach((w) => !w.hidden && hideWindow(w, true));
});

/* ---------- Picture viewer ---------- */
let pics = [];
let picAt = 0;
const drawPicture = () => {
  const p = pics[picAt];
  const many = pics.length > 1;
  $(".body", winOf("viewer")).innerHTML = `<div class="photo"><img src="${p.getAttribute("src")}" alt="${p.alt}"></div>
    <div class="path">${many ? `<button class="btn" type="button" data-pic="-1">Previous</button>` : ""}<p aria-live="polite">${p.alt}${many ? ` (${picAt + 1} of ${pics.length})` : ""}</p>${many ? `<button class="btn" type="button" data-pic="1">Next</button>` : ""}</div>`;
};
const turnPicture = (step) => {
  picAt = (picAt + step + pics.length) % pics.length;
  drawPicture();
  $(`#w-viewer [data-pic="${step}"]`)?.focus();
};
let picOpener;
const openPicture = (button) => {
  picOpener = button;
  pics = $$(".pic img", button.closest(".body"));
  picAt = pics.indexOf($("img", button));
  drawPicture();
  if (winOf("viewer").hidden) history.pushState({ viewer: 1 }, ""); // so Back closes the picture
  openWindow("viewer");
};
const closeWindow = (win) => {
  if (idOf(win) === "viewer" && history.state?.viewer) return history.back();
  hideWindow(win, true);
  if (idOf(win) === "viewer") picOpener?.focus();
};
addEventListener("popstate", () => {
  const viewer = winOf("viewer");
  if (!viewer.hidden && !history.state?.viewer) {
    hideWindow(viewer, true);
    picOpener?.focus({ preventScroll: true });
  }
});

/* ---------- Clicks, keys and dragging ---------- */
document.addEventListener("click", (e) => {
  const t = e.target;
  const win = t.closest(".win");
  const part = t.closest("[data-o]"); // a part of the PC tower
  const inner = t.closest('a[href^="#"]');
  if (part) {
    if (!$("#boot").hidden) finishBoot();
    location.hash === "#" + part.dataset.o ? go(part.dataset.o) : (location.hash = part.dataset.o);
    return;
  }
  /* The browser reports no change when the address is already right, so open it here */
  if (inner && inner.getAttribute("href") === location.hash) {
    e.preventDefault();
    return void go(location.hash.slice(1));
  }
  if (t.closest("#again")) return boot();
  if (t.closest(".cls")) return closeWindow(win);
  if (t.closest(".min")) return hideWindow(win);
  if (t.closest(".max")) return toggleMaximise(win);
  const pic = t.closest(".pic");
  if (pic) return openPicture(pic);
  const step = t.closest("[data-pic]");
  if (step) return turnPicture(+step.dataset.pic);
  const task = t.closest("[data-task]:not(.win)");
  if (task) {
    const w = winOf(task.dataset.task);
    return w.classList.contains("top") && !w.hidden ? hideWindow(w) : openWindow(task.dataset.task);
  }
  const mode = t.closest("[data-m]");
  if (mode) {
    if (mode.dataset.m) screenEl.dataset.mode = mode.dataset.m;
    else delete screenEl.dataset.mode;
    $$("[data-m]").forEach((b) => b.setAttribute("aria-pressed", b === mode));
    return;
  }
  if (t.closest("#copy")) {
    navigator.clipboard
      ?.writeText(EMAIL)
      .then(() => {
        t.closest("#copy").textContent = "Copied";
      })
      .catch(() => {});
    return;
  }
  toggleMenu(!!t.closest("#start") && $("#menu").hidden);
});

document.addEventListener("keydown", (e) => {
  const booting = !$("#boot").hidden;
  if (booting) {
    if (e.key === "Enter") {
      e.preventDefault();
      finishBoot();
    }
    return;
  }
  const part = e.target.closest?.("g[data-o]");
  if (part && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    part.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }
  const viewer = winOf("viewer");
  const viewing = !viewer.hidden && viewer.classList.contains("top");
  if (viewing && pics.length > 1 && e.key === "ArrowRight") turnPicture(1);
  if (viewing && pics.length > 1 && e.key === "ArrowLeft") turnPicture(-1);
  if (e.key === "Escape") {
    if (!$("#menu").hidden) {
      toggleMenu(false);
      $("#start").focus();
    } else if (viewing) closeWindow(viewer);
  }
});

winsEl.addEventListener("pointerdown", (e) => {
  const win = e.target.closest(".win");
  if (!win) return;
  /* Links and buttons bring their own window forward when they are clicked */
  if (!win.classList.contains("top")) bringToFront(win);
  const bar = e.target.closest("header");
  if (!bar || e.target.closest("button") || isPhone() || win.dataset.full) return;
  const x = e.clientX - win.offsetLeft;
  const y = e.clientY - win.offsetTop;
  bar.setPointerCapture(e.pointerId);
  bar.onpointermove = (m) => {
    win.style.left = Math.max(80 - win.offsetWidth, Math.min(m.clientX - x, screenEl.clientWidth - 80)) + "px";
    win.style.top = Math.max(0, Math.min(m.clientY - y, screenEl.clientHeight - TASKBAR - 40)) + "px";
  };
  bar.onpointerup = bar.onpointercancel = () => (bar.onpointermove = null);
});
winsEl.addEventListener("dblclick", (e) => {
  const bar = e.target.closest(".win > header");
  if (bar && !e.target.closest("button") && !isPhone()) toggleMaximise(bar.parentElement);
});

let lastWidth = innerWidth;
addEventListener("resize", () => {
  if (innerWidth === lastWidth && isPhone()) return;
  lastWidth = innerWidth;
  $$(".win").forEach((w) => w.dataset.task && !w.dataset.full && place(w));
});

/* ---------- Boot screen ---------- */
const bootEl = $("#boot");
let timers = [];
const startDesktop = () => {
  const route = location.hash.slice(1);
  const known = Object.hasOwn(WINDOWS, route.split("/")[0]);
  if (!isPhone() || !known) openWindow("welcome", false);
  if (known) go(route, false);
};
function finishBoot() {
  timers.forEach(clearTimeout);
  bootEl.hidden = true;
  if (!$$(".win").some((w) => !w.hidden)) startDesktop();
}
function boot() {
  timers.forEach(clearTimeout);
  toggleMenu(false);
  $$(".win").forEach((w) => {
    w.hidden = true;
    delete w.dataset.task;
    delete w.dataset.full;
    $$("video", w).forEach((v) => v.pause());
  });
  setAddress("");
  drawTasks();
  bootEl.hidden = false;
  bootEl.innerHTML = "<b>Jeorge Andrei</b>";
  bootEl.focus();
  const rows = [
    ["Role", "Web developer"],
    ["Status", "Open to remote work"],
    ["Checking tools", TOOLS.slice(0, 6).join(", ")],
    ["Projects found", PROJECTS.length],
    ["Side builds found", SIDE_BUILDS.length],
    ["Screen", "OK"],
  ];
  const wait = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300;
  rows.forEach((r, i) =>
    timers.push(setTimeout(() => bootEl.insertAdjacentHTML("beforeend", `<span>${r[0]}<i>${r[1]}</i></span>`), wait * (i + 1))),
  );
  timers.push(
    setTimeout(() => bootEl.insertAdjacentHTML("beforeend", "<em>Press Enter or click to start</em>"), wait * 7),
    setTimeout(finishBoot, 7000),
  );
}
bootEl.onclick = finishBoot;
$("#pow").onclick = boot;

Object.keys(WINDOWS).forEach((id) => WINDOWS[id].folders && drawFolder(id));
/* A shared link to a section skips the boot screen */
if (Object.hasOwn(WINDOWS, location.hash.slice(1).split("/")[0])) startDesktop();
else boot();

const tick = () => {
  $("#clock").textContent = new Date().toLocaleTimeString("en-US", {
    timeZone: "Asia/Manila",
    hour: "numeric",
    minute: "2-digit",
  });
};
tick();
setInterval(tick, 5000);
