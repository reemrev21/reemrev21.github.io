const DATA = {"air": [{"k": "A", "label": "Live · Tower camera", "cls": "duo reveal", "src": "assets/shots/play-tower.jpg", "alt": "AIRPORT 24H in play from the tower camera: flight strips, radar and radio log around the apron", "note": "08:14 · Runway 09 · Clear · Wind 050° 6kt · NMB432 pushback approved"}, {"k": "B", "label": "Live · Gate G3", "cls": "duo reveal", "src": "assets/shots/play-gate.jpg", "alt": "AIRPORT 24H in play: an A320 turning around at gate G3 with the approach and ground panels open", "note": "08:06 · AXR788 turnaround at G3 · KST1585 cleared to land"}, {"k": "C", "label": "Overview", "cls": "duo reveal", "src": "assets/shots/airport-overview.jpg", "alt": "Aerial view of the AIRPORT 24H terminal, runway and farmland", "note": "One runway, one terminal, a tower, and the fields around them"}], "art": [{"k": "A", "label": "The plaza", "src": "assets/shots/arts-street.jpg", "alt": "The ATELIER museum building at dusk on a paved plaza in Arts District", "note": "The ATELIER building · World Art · dusk"}, {"k": "B", "label": "Inside the gallery", "src": "assets/shots/arts-gallery.jpg", "alt": "A carved stone relief on a plinth with its wall label, inside a gallery in Arts District", "note": "Western Paradise of the Buddha Amitabha · National Museum of Asian Art · CC0"}], "glyphs": [{"n": "001", "t": "Hand Tracking Basics", "c": "Study", "p": "assets/glyphs/001-paper.svg", "r": "assets/glyphs/001-red.svg"}, {"n": "002", "t": "Two-Hand Meter", "c": "Study", "p": "assets/glyphs/002-paper.svg", "r": "assets/glyphs/002-red.svg"}, {"n": "003", "t": "Punch Meter", "c": "Study", "p": "assets/glyphs/003-paper.svg", "r": "assets/glyphs/003-red.svg"}, {"n": "004", "t": "Monitor Smash", "c": "Game", "p": "assets/glyphs/004-paper.svg", "r": "assets/glyphs/004-red.svg"}, {"n": "005", "t": "Bean Transfer", "c": "Game", "p": "assets/glyphs/005-paper.svg", "r": "assets/glyphs/005-red.svg"}, {"n": "006", "t": "Swipe & Flip", "c": "Study", "p": "assets/glyphs/006-paper.svg", "r": "assets/glyphs/006-red.svg"}, {"n": "007", "t": "Two-Hand Zoom", "c": "Study", "p": "assets/glyphs/007-paper.svg", "r": "assets/glyphs/007-red.svg"}, {"n": "008", "t": "Air Draw", "c": "Experience", "p": "assets/glyphs/008-paper.svg", "r": "assets/glyphs/008-red.svg"}, {"n": "009", "t": "Masterpiece Puzzle", "c": "Game", "p": "assets/glyphs/009-paper.svg", "r": "assets/glyphs/009-red.svg"}, {"n": "011", "t": "Air Sculptor", "c": "Experience", "p": "assets/glyphs/011-paper.svg", "r": "assets/glyphs/011-red.svg"}, {"n": "012", "t": "Finger Blade", "c": "Game", "p": "assets/glyphs/012-paper.svg", "r": "assets/glyphs/012-red.svg"}, {"n": "013", "t": "Air Gallery", "c": "Experience", "p": "assets/glyphs/013-paper.svg", "r": "assets/glyphs/013-red.svg"}, {"n": "014", "t": "Gesture Globe", "c": "Experience", "p": "assets/glyphs/014-paper.svg", "r": "assets/glyphs/014-red.svg"}, {"n": "015", "t": "Gesture Table Tennis", "c": "Game", "p": "assets/glyphs/015-paper.svg", "r": "assets/glyphs/015-red.svg"}, {"n": "016", "t": "Particle Universe", "c": "Experience", "p": "assets/glyphs/016-paper.svg", "r": "assets/glyphs/016-red.svg"}, {"n": "017", "t": "Air Museum", "c": "Experience", "p": "assets/glyphs/017-paper.svg", "r": "assets/glyphs/017-red.svg"}, {"n": "022", "t": "Hand Runner", "c": "Game", "p": "assets/glyphs/022-paper.svg", "r": "assets/glyphs/022-red.svg"}]};

const ON = { bg: "#1f1d1a", num: "#ff503e" };
const OFF = { bg: "#0c0b0a", num: "#a39d92" };

function bind(obj, item) {
  document.querySelectorAll(`[data-bind^="${obj}."]`).forEach((el) => {
    el.textContent = item[el.dataset.bind.split(".")[1]];
  });
  ["src", "alt", "class"].forEach((attr) => {
    document.querySelectorAll(`[data-bind-${attr}^="${obj}."]`).forEach((el) => {
      const key = el.getAttribute(`data-bind-${attr}`).split(".")[1];
      const prefix = el.dataset.bindAltPrefix && attr === "alt" ? el.dataset.bindAltPrefix : "";
      el.setAttribute(attr, prefix + item[key]);
    });
  });
}

function markActive(button, active) {
  button.setAttribute("aria-pressed", String(active));
  button.style.background = active ? ON.bg : OFF.bg;
  const label = button.lastElementChild;
  if (label) label.style.color = active ? ON.num : OFF.num;
}

/* Views: Airport 24H and Arts District */
document.querySelectorAll("button.view").forEach((button) => {
  button.addEventListener("click", () => {
    const group = button.dataset.group;
    const item = DATA[group].find((v) => v.k === button.dataset.k);
    bind(group, item);
    document.querySelectorAll(`button.view[data-group="${group}"]`).forEach((b) => markActive(b, b === button));
  });
});

/* Flight strips: click to clear */
document.querySelectorAll("button.strip").forEach((button) => {
  const [tab, text, status] = button.children;
  const call = text.firstElementChild;
  button.addEventListener("click", () => {
    const cleared = button.getAttribute("aria-pressed") !== "true";
    button.setAttribute("aria-pressed", String(cleared));
    tab.style.background = cleared ? "#ff503e" : "#3a3833";
    call.style.textDecoration = cleared ? "line-through" : "none";
    status.textContent = cleared ? "CLEARED" : "HOLD";
    status.style.color = cleared ? "#ff503e" : "#a39d92";
  });
});

/* Index of hands */
document.querySelectorAll("button.glyph").forEach((button) => {
  button.addEventListener("click", () => {
    const g = DATA.glyphs.find((x) => x.n === button.dataset.glyph);
    bind("sel", g);
    document.querySelectorAll("button.glyph").forEach((b) => {
      const active = b === button;
      markActive(b, active);
      const [off, on] = b.querySelectorAll("img");
      off.style.opacity = active ? "0" : "0.85";
      on.classList.toggle("lit", active);
    });
  });
});
