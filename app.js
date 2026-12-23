const DATA = {"air": [{"k": "A", "label": "Live · Tower camera", "src": "assets/shots/tower-bw.jpg", "alt": "AIRPORT 24H in play from the tower camera: flight strips, radar and radio log around the apron", "note": "08:14 · Runway 09 · Clear · Wind 050° 6kt · NMB432 pushback approved"}, {"k": "B", "label": "Live · Gate G3", "src": "assets/shots/gate-bw.jpg", "alt": "AIRPORT 24H in play: an A320 turning around at gate G3 with the approach and ground panels open", "note": "08:06 · AXR788 turnaround at G3 · KST1585 cleared to land"}, {"k": "C", "label": "Overview", "src": "assets/shots/overview-bw.jpg", "alt": "Aerial view of the AIRPORT 24H terminal, runway and farmland", "note": "One runway, one terminal, a tower, and the fields around them"}], "art": [{"k": "A", "label": "The plaza", "src": "assets/shots/street-bw.jpg", "alt": "The ATELIER museum building at dusk on a paved plaza in Arts District", "note": "The ATELIER building · World Art · dusk"}, {"k": "B", "label": "Inside the gallery", "src": "assets/shots/gallery-bw.jpg", "alt": "A carved stone relief on a plinth with its wall label, inside a gallery in Arts District", "note": "Western Paradise of the Buddha Amitabha · National Museum of Asian Art · CC0"}], "glyphs": [{"n": "001", "t": "Hand Tracking Basics", "c": "Study", "p": "assets/glyphs/001-ink.svg", "r": "assets/glyphs/001-red.svg"}, {"n": "002", "t": "Two-Hand Meter", "c": "Study", "p": "assets/glyphs/002-ink.svg", "r": "assets/glyphs/002-red.svg"}, {"n": "003", "t": "Punch Meter", "c": "Study", "p": "assets/glyphs/003-ink.svg", "r": "assets/glyphs/003-red.svg"}, {"n": "004", "t": "Monitor Smash", "c": "Game", "p": "assets/glyphs/004-ink.svg", "r": "assets/glyphs/004-red.svg"}, {"n": "005", "t": "Bean Transfer", "c": "Game", "p": "assets/glyphs/005-ink.svg", "r": "assets/glyphs/005-red.svg"}, {"n": "006", "t": "Swipe & Flip", "c": "Study", "p": "assets/glyphs/006-ink.svg", "r": "assets/glyphs/006-red.svg"}, {"n": "007", "t": "Two-Hand Zoom", "c": "Study", "p": "assets/glyphs/007-ink.svg", "r": "assets/glyphs/007-red.svg"}, {"n": "008", "t": "Air Draw", "c": "Experience", "p": "assets/glyphs/008-ink.svg", "r": "assets/glyphs/008-red.svg"}, {"n": "009", "t": "Masterpiece Puzzle", "c": "Game", "p": "assets/glyphs/009-ink.svg", "r": "assets/glyphs/009-red.svg"}, {"n": "011", "t": "Air Sculptor", "c": "Experience", "p": "assets/glyphs/011-ink.svg", "r": "assets/glyphs/011-red.svg"}, {"n": "012", "t": "Finger Blade", "c": "Game", "p": "assets/glyphs/012-ink.svg", "r": "assets/glyphs/012-red.svg"}, {"n": "013", "t": "Air Gallery", "c": "Experience", "p": "assets/glyphs/013-ink.svg", "r": "assets/glyphs/013-red.svg"}, {"n": "014", "t": "Gesture Globe", "c": "Experience", "p": "assets/glyphs/014-ink.svg", "r": "assets/glyphs/014-red.svg"}, {"n": "015", "t": "Gesture Table Tennis", "c": "Game", "p": "assets/glyphs/015-ink.svg", "r": "assets/glyphs/015-red.svg"}, {"n": "016", "t": "Particle Universe", "c": "Experience", "p": "assets/glyphs/016-ink.svg", "r": "assets/glyphs/016-red.svg"}, {"n": "017", "t": "Air Museum", "c": "Experience", "p": "assets/glyphs/017-ink.svg", "r": "assets/glyphs/017-red.svg"}, {"n": "022", "t": "Hand Runner", "c": "Game", "p": "assets/glyphs/022-ink.svg", "r": "assets/glyphs/022-red.svg"}]};

function bind(obj, item) {
  document.querySelectorAll(`[data-bind^="${obj}."]`).forEach((el) => {
    el.textContent = item[el.dataset.bind.split(".")[1]];
  });
  document.querySelectorAll(`[data-bind-src^="${obj}."]`).forEach((el) => {
    el.src = item[el.dataset.bindSrc.split(".")[1]];
  });
  document.querySelectorAll(`[data-bind-alt^="${obj}."]`).forEach((el) => {
    el.alt = (el.dataset.bindAltPrefix || "") + item[el.dataset.bindAlt.split(".")[1]];
  });
}

function pressOnly(selector, active) {
  document.querySelectorAll(selector).forEach((b) => b.setAttribute("aria-pressed", String(b === active)));
}

document.querySelectorAll("button.view").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.group;
    bind(group, DATA[group].find((v) => v.k === button.dataset.k));
    pressOnly(`button.view[data-group="${group}"]`, button);
  });
});

document.querySelectorAll("button.strip").forEach((button) => {
  const status = button.querySelector(".strip-status");
  button.addEventListener("click", () => {
    const cleared = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(cleared));
    status.textContent = cleared ? "CLEARED" : "HOLD";
  });
});

document.querySelectorAll("button.glyph").forEach((button) => {
  button.addEventListener("click", () => {
    bind("sel", DATA.glyphs.find((g) => g.n === button.dataset.glyph));
    pressOnly("button.glyph", button);
  });
});

/* ——— Analog Department: slide between the negative and the print ——— */
document.querySelectorAll(".film-range").forEach((range) => {
  const frame = range.parentElement;
  const update = () => {
    const v = +range.value;
    // the thumb is 44px wide, so its centre stops 22px short of each edge
    frame.style.setProperty("--cut", v === 0 ? "0%" : v === 100 ? "100%" : `calc(22px + (100% - 44px) * ${v / 100})`);
    range.setAttribute("aria-valuetext", `${v}% negative, ${100 - v}% print`);
  };
  range.addEventListener("input", update);
  update();
});

/* ——— Live landmarks: the hand's tracked points lean toward the pointer ——— */
(() => {
  const cover = document.querySelector(".cover-lab");
  if (!cover) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const read = cover.querySelector(".pointer-read");
  const readText = cover.querySelector(".pr-text");
  const svgs = [...cover.querySelectorAll("svg[data-lm]")].map((svg) => {
    const vb = svg.viewBox.baseVal;
    const dots = [...svg.querySelectorAll("circle")].map((c) => ({ el: c, x: +c.getAttribute("cx"), y: +c.getAttribute("cy"), dx: 0, dy: 0 }));
    const lines = [...svg.querySelectorAll("line")].map((l) => {
      const ends = [[+l.getAttribute("x1"), +l.getAttribute("y1")], [+l.getAttribute("x2"), +l.getAttribute("y2")]]
        .map(([x, y]) => dots.find((d) => d.x === x && d.y === y));
      return { el: l, a: ends[0], b: ends[1] };
    });
    return { svg, vb, dots, lines };
  });
  let target = null, raf = 0;

  const active = () => svgs.find((s) => getComputedStyle(s.svg).display !== "none");

  function frame() {
    raf = 0;
    const s = active();
    if (!s) return;
    let moving = false;
    for (const d of s.dots) {
      let tx = 0, ty = 0;
      if (target && !reduce.matches) {
        const px = target.x * s.vb.width, py = target.y * s.vb.height;
        const vx = px - d.x, vy = py - d.y, dist = Math.hypot(vx, vy) || 1;
        const pull = Math.max(0, 1 - dist / (s.vb.width * 0.55)) * Math.min(dist, s.vb.width * 0.05);
        tx = (vx / dist) * pull; ty = (vy / dist) * pull;
      }
      d.dx += (tx - d.dx) * 0.18; d.dy += (ty - d.dy) * 0.18;
      if (Math.abs(tx - d.dx) > 0.05 || Math.abs(ty - d.dy) > 0.05) moving = true;
      d.el.setAttribute("cx", (d.x + d.dx).toFixed(1));
      d.el.setAttribute("cy", (d.y + d.dy).toFixed(1));
      d.el.setAttribute("r", target && Math.hypot(target.x * s.vb.width - d.x, target.y * s.vb.height - d.y) < s.vb.width * 0.12 ? 7 : (s.vb.width > 500 ? 4.5 : 3.5));
    }
    for (const l of s.lines) {
      if (!l.a || !l.b) continue;
      l.el.setAttribute("x1", (l.a.x + l.a.dx).toFixed(1)); l.el.setAttribute("y1", (l.a.y + l.a.dy).toFixed(1));
      l.el.setAttribute("x2", (l.b.x + l.b.dx).toFixed(1)); l.el.setAttribute("y2", (l.b.y + l.b.dy).toFixed(1));
    }
    if (moving) raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  function move(e) {
    const r = cover.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    if (x < 0 || x > 1 || y < 0 || y > 1) return leave();
    target = { x, y };
    cover.classList.add("is-tracking");
    readText.textContent = `x${x.toFixed(2).slice(1)} y${y.toFixed(2).slice(1)}`;
    read.style.transform = `translate(${e.clientX - r.left - 5}px, ${e.clientY - r.top - 5}px)`;
    kick();
  }
  function leave() { target = null; cover.classList.remove("is-tracking"); kick(); }

  cover.addEventListener("pointermove", move);
  cover.addEventListener("pointerdown", move);
  cover.addEventListener("pointerleave", leave);
  cover.addEventListener("pointercancel", leave);
  window.addEventListener("resize", kick);
})();
