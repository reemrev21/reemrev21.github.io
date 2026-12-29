const DATA = {"air": [{"k": "A", "src": "assets/shots/tower-bw.jpg", "alt": "AIRPORT 24H in play from the tower camera: flight strips, radar and radio log around the apron"}, {"k": "B", "src": "assets/shots/gate-bw.jpg", "alt": "AIRPORT 24H in play: an A320 turning around at gate G3 with the approach and ground panels open"}, {"k": "C", "src": "assets/shots/overview-bw.jpg", "alt": "Aerial view of the AIRPORT 24H terminal, runway and farmland"}], "art": [{"k": "A", "label": "The plaza", "src": "assets/shots/street-bw.jpg", "alt": "The ATELIER museum building at dusk on a paved plaza in Arts District", "note": "The ATELIER building · World Art · dusk"}, {"k": "B", "label": "Inside the gallery", "src": "assets/shots/gallery-bw.jpg", "alt": "A carved stone relief on a plinth with its wall label, inside a gallery in Arts District", "note": "Western Paradise of the Buddha Amitabha · National Museum of Asian Art · CC0"}], "glyphs": [{"n": "001", "t": "Hand Tracking Basics", "c": "Study", "p": "assets/glyphs/001-ink.svg", "r": "assets/glyphs/001-red.svg"}, {"n": "002", "t": "Two-Hand Meter", "c": "Study", "p": "assets/glyphs/002-ink.svg", "r": "assets/glyphs/002-red.svg"}, {"n": "003", "t": "Punch Meter", "c": "Study", "p": "assets/glyphs/003-ink.svg", "r": "assets/glyphs/003-red.svg"}, {"n": "004", "t": "Monitor Smash", "c": "Game", "p": "assets/glyphs/004-ink.svg", "r": "assets/glyphs/004-red.svg"}, {"n": "005", "t": "Bean Transfer", "c": "Game", "p": "assets/glyphs/005-ink.svg", "r": "assets/glyphs/005-red.svg"}, {"n": "006", "t": "Swipe & Flip", "c": "Study", "p": "assets/glyphs/006-ink.svg", "r": "assets/glyphs/006-red.svg"}, {"n": "007", "t": "Two-Hand Zoom", "c": "Study", "p": "assets/glyphs/007-ink.svg", "r": "assets/glyphs/007-red.svg"}, {"n": "008", "t": "Air Draw", "c": "Experience", "p": "assets/glyphs/008-ink.svg", "r": "assets/glyphs/008-red.svg"}, {"n": "009", "t": "Masterpiece Puzzle", "c": "Game", "p": "assets/glyphs/009-ink.svg", "r": "assets/glyphs/009-red.svg"}, {"n": "011", "t": "Air Sculptor", "c": "Experience", "p": "assets/glyphs/011-ink.svg", "r": "assets/glyphs/011-red.svg"}, {"n": "012", "t": "Finger Blade", "c": "Game", "p": "assets/glyphs/012-ink.svg", "r": "assets/glyphs/012-red.svg"}, {"n": "013", "t": "Air Gallery", "c": "Experience", "p": "assets/glyphs/013-ink.svg", "r": "assets/glyphs/013-red.svg"}, {"n": "014", "t": "Gesture Globe", "c": "Experience", "p": "assets/glyphs/014-ink.svg", "r": "assets/glyphs/014-red.svg"}, {"n": "015", "t": "Gesture Table Tennis", "c": "Game", "p": "assets/glyphs/015-ink.svg", "r": "assets/glyphs/015-red.svg"}, {"n": "016", "t": "Particle Universe", "c": "Experience", "p": "assets/glyphs/016-ink.svg", "r": "assets/glyphs/016-red.svg"}, {"n": "017", "t": "Air Museum", "c": "Experience", "p": "assets/glyphs/017-ink.svg", "r": "assets/glyphs/017-red.svg"}, {"n": "022", "t": "Hand Runner", "c": "Game", "p": "assets/glyphs/022-ink.svg", "r": "assets/glyphs/022-red.svg"}]};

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

/* ——— Last Sentences: a last word opens the page it came from. Each bar is one word, as long as the word it covers; 0 is a paragraph break ——— */
const ENDINGS = {"frankenstein":{"s":"He was soon borne away by the waves and lost in darkness and distance.","t":"Frankenstein","by":"Mary Shelley, 1818","bars":[5,3,5,4,7,3,6,7,2,1,9,7,4,4,5,1,5,7,2,4,5,2,5,3,5,8,2,6,3,3,6,5,2,7,4,3,5,2,6,2,2,6,5,5,5,5,4,3,5,0,4,6,2,5,4,3,3,6,11,2,5,4,3,4,1,3,4,2,2,6,5,4,5,7,8,4,2,8,1,5,6,2,7,4,12,3,5,2,3,5,2,3,9,7,3,5,2,4,13,4,4,5,2,5,4,2,5,4,3,3,2,3,6,2,6,4,5,2,6,2,2,2,7,2,4,3,6,5,5,10,0,2,6,4,3,12,2,2,4,5,4,3,3,4,5,3,5,2,3,7]},"walden":{"s":"The sun is but a morning star.","t":"Walden","by":"Henry David Thoreau, 1854","bars":[2,5,3,5,4,9,3,6,5,5,3,3,4,6,3,4,5,4,10,6,2,10,2,3,4,3,4,2,8,9,2,5,2,3,8,2,3,5,3,6,5,5,3,4,9,9,4,3,9,2,3,13,5,5,9,7,3,3,3,5,2,3,10,6,2,4,2,4,3,5,3,7,6,3,12,4,5,4,6,9,4,7,3,10,10,2,5,3,7,6,4,2,5,0,1,2,3,3,4,4,2,8,4,7,3,5,3,4,2,3,9,2,4,6,5,4,5,2,4,3,5,4,2,5,3,5,5,4,3,3,4,2,8,2,3,4,4,3,5,2,5,2,3,6,5,2,4,3,2,5]},"crime-and-punishment":{"s":"That might be the subject of a new story, but our present story is ended.","t":"Crime and Punishment","by":"Fyodor Dostoevsky, 1866","bars":[3,11,3,2,4,4,3,9,3,11,2,10,0,3,3,3,4,7,8,4,4,3,2,5,3,3,5,3,6,3,3,3,2,5,3,2,12,5,4,3,3,6,10,2,3,10,5,6,4,5,6,2,3,9,2,5,9,2,4,7,4,4,4,5,2,4,2,5,5,5,2,6,4,4,5,5,2,3,3,4,4,3,3,4,5,3,2,5,3,3,8,4,2,5,4,2,3,6,3,3,4,2,5,4,3,5,9,5,10,0,3,4,2,3,9,2,1,3,5,3,5,2,3,7,7,2,1,4,3,5,2,3,7,13,2,3,7,4,3,5,4,8,2,3,10,4,1,3,7,5]},"the-island-of-doctor-moreau":{"s":"And so, in hope and solitude, my story ends.","t":"The Island of Doctor Moreau","by":"H. G. Wells, 1896","bars":[2,2,4,1,5,4,4,7,1,4,9,6,4,3,9,2,6,3,11,3,5,2,4,10,2,4,6,6,7,2,4,4,2,5,3,2,3,7,5,2,4,1,3,3,10,3,4,3,1,5,10,2,4,1,6,2,7,3,2,11,2,10,3,1,5,4,2,3,5,6,2,3,5,2,10,5,2,6,1,2,3,4,3,5,2,2,3,5,2,1,5,2,8,5,3,10,2,3,10,5,2,7,5,2,4,3,1,6,2,3,4,3,7,4,2,7,3,3,2,3,5,5,3,4,3,8,2,4,4,8,2,4,4,6,6,2,4,4,3,6,3,3,5,1,5,2,1,5,3,5]},"the-awakening":{"s":"There was the hum of bees, and the musky odor of pinks filled the air.","t":"The Awakening","by":"Kate Chopin, 1899","bars":[3,4,7,4,4,5,7,4,4,3,5,3,12,5,5,4,8,7,8,2,3,5,4,3,4,8,2,7,4,12,7,3,6,4,7,3,10,4,4,5,3,8,0,10,3,8,4,3,12,4,0,8,7,1,4,5,2,3,3,5,2,3,3,11,2,5,5,11,7,6,8,5,4,10,2,3,3,4,3,3,2,3,3,5,3,5,3,3,6,4,3,3,8,3,5,0,3,6,4,3,9,3,3,3,6,6,2,3,2,8,4,4,6,4,5,3,8,5,3,3,6,11,3,5,3,7,2,2,3,3,4,3,7,2,3,8,5,3,5,2,3,7,7,7,2,2,6,6,3,6]},"peter-pan":{"s":"When Margaret grows up she will have a daughter, who is to be Peter’s mother in turn; and thus it will go on, so long as children are gay and innocent and heartless.","t":"Peter Pan","by":"J. M. Barrie, 1911","bars":[6,0,5,6,2,3,7,0,4,4,3,6,0,3,2,4,3,6,8,6,4,5,3,5,2,6,2,2,3,6,10,0,3,4,1,5,2,4,5,5,7,0,4,3,3,5,5,4,5,0,2,6,2,3,3,5,3,4,3,4,9,3,4,7,2,3,5,3,2,3,7,8,4,8,4,3,3,5,4,4,2,5,2,6,0,2,3,4,2,6,3,3,3,3,4,8,6,3,3,6,6,6,3,3,4,8,4,4,4,2,3,1,6,9,4,1,8,6,9,3,5,6,8,5,6,4,2,8,5,5,3,8,3,5,3,2,3,10,5,3,5,3,7,5,8,2,5,2,7,8]},"the-age-of-innocence":{"s":"At that, as if it had been the signal he waited for, Newland Archer got up slowly and walked back alone to his hotel.","t":"The Age of Innocence","by":"Edith Wharton, 1920","bars":[3,8,2,4,8,4,5,5,2,4,4,3,3,5,4,1,4,5,4,3,5,3,5,4,2,8,4,5,3,4,3,1,4,4,4,4,5,5,2,6,2,7,3,5,2,7,2,1,11,4,3,5,4,7,6,6,3,2,1,6,0,5,4,4,2,2,4,4,2,1,4,4,2,8,5,7,4,3,3,4,4,4,4,6,2,7,6,4,3,4,4,3,6,2,3,4,2,3,7,9,4,6,0,2,3,3,1,4,4,2,3,5,2,3,10,5,3,4,5,7,4,3,8,2,6,1,5,5,7,3,8,3,1,6,5,1,11,4,3,2,3,8,4,2,3,8,3,6,3,9]},"the-great-gatsby":{"s":"So we beat on, boats against the current, borne back ceaselessly into the past.","t":"The Great Gatsby","by":"F. Scott Fitzgerald, 1925","bars":[13,2,7,10,3,8,4,2,4,3,3,4,4,2,7,4,9,12,2,3,8,3,7,0,3,2,1,3,5,8,2,3,4,7,6,1,7,2,8,6,4,2,5,6,3,3,5,5,2,3,3,2,7,5,2,3,4,1,4,3,2,4,4,5,3,3,5,4,4,6,2,5,4,2,5,6,4,2,5,3,2,3,3,4,4,2,3,7,6,4,9,4,2,4,4,9,6,3,5,5,3,4,6,2,3,8,6,2,5,3,6,0,6,8,2,3,5,6,3,9,6,4,4,2,4,7,6,3,2,6,2,5,3,6,2,6,8,2,4,3,7,7,3,3,4,7,3,3,4,7]}};

(() => {
  const page = document.querySelector(".last-page");
  if (!page) return;
  const bars = page.querySelector(".bars");
  const part = (name) => page.querySelector(`[data-end-${name}]`);
  document.querySelectorAll("button.end-word").forEach((button) => {
    button.addEventListener("click", () => {
      const end = ENDINGS[button.dataset.end];
      bars.replaceChildren(...end.bars.map((n) => {
        const el = document.createElement(n ? "i" : "b");
        if (n) el.style.setProperty("--n", n);
        return el;
      }));
      part("text").textContent = end.s.slice(0, -1);
      part("stop").textContent = end.s.slice(-1);
      part("title").textContent = end.t;
      part("by").textContent = end.by;
      pressOnly("button.end-word", button);
      page.classList.remove("is-turning");
      void page.offsetWidth; // restart the wipe
      page.classList.add("is-turning");
    });
  });
})();

/* ——— The Endless Sun: a day over Seoul, one frame every 20 minutes. SKY holds the sun's height in degrees at each step ——— */
const SKY = [-20.3, -16.5, -12.8, -9.1, -5.4, -1.9, 1.5, 4.9, 8.1, 11.1, 14.0, 16.7, 19.3, 21.5, 23.6, 25.3, 26.8, 27.9, 28.7, 29.1, 29.2, 28.9, 28.2, 27.3, 25.9, 24.3, 22.4, 20.2, 17.8, 15.1, 12.3, 9.3, 6.2, 2.9, -0.5, -4.0, -7.6, -11.3, -15.0, -18.8];

(() => {
  const range = document.querySelector(".sky-range");
  if (!range) return;
  const img = document.querySelector(".sky-frame");
  const time = document.querySelector("[data-sky-time]");
  const state = document.querySelector("[data-sky-state]");
  const clock = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const file = (m) => `assets/sun/${clock(m).replace(":", "")}.webp`;
  const phase = (deg, morning) => {
    if (deg < -18) return "Night";
    if (deg < -6) return "Twilight";
    if (deg < 0) return morning ? "Dawn" : "Dusk";
    if (deg < 12) return morning ? "Low morning sun" : "Low evening sun";
    return "Daylight";
  };
  const update = () => {
    const m = +range.value, deg = SKY[(m - range.min) / range.step];
    const text = `${phase(deg, m < 720)}, ${Math.abs(deg)}° ${deg < 0 ? "below" : "above"} the horizon`;
    img.src = file(m);
    time.textContent = clock(m);
    state.textContent = text;
    range.setAttribute("aria-valuetext", `${clock(m)}, ${text.toLowerCase()}`);
  };
  range.addEventListener("input", update);

  // fetch the day (about 300 KB) only once the reader is near it, so dragging never waits
  const frames = [];
  const load = () => {
    for (let m = +range.min; m <= +range.max; m += +range.step) {
      const frame = new Image();
      frame.src = file(m);
      frames.push(frame);
    }
  };
  new IntersectionObserver((entries, seen) => {
    if (!entries.some((e) => e.isIntersecting)) return;
    seen.disconnect();
    load();
  }, { rootMargin: "600px" }).observe(range);
})();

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
