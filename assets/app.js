/* Haein Lee homepage: tabs, publication list and paper map. Data: data/publications.js, data/paper-map.js */
(function () {
  "use strict";

  /* ---------- tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function showTab(id, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("aria-controls") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      var id = t.getAttribute("aria-controls");
      showTab(id);
      history.replaceState(null, "", "#" + id);
    });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      showTab(n.getAttribute("aria-controls"), true);
    });
  });
  var start = location.hash.replace("#", "");
  showTab(document.getElementById(start) && document.getElementById(start).getAttribute("role") === "tabpanel" ? start : "about");

  /* ---------- publications ---------- */
  var PUBS = (window.PUBLICATIONS || []).slice();
  var MAP = window.PAPER_MAP || {};
  if (!PUBS.length) return;

  var TOPICS = {
    esg: { label: "ESG", icon: '<path d="M11 20a10 10 0 0 0 10-10 25.9 25.9 0 0 0-1.04-7.281 1 1 0 0 0-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0 0 11 20"/><path d="M2 21a5 5 0 0 1 2.911-4.544C7.613 15.212 8.351 15.24 11 13"/>' },
    crypto: { label: "Crypto & finance", icon: '<path d="M9 5v4"/><rect width="4" height="6" x="7" y="9" rx="1"/><path d="M9 15v2"/><path d="M17 3v2"/><rect width="4" height="8" x="15" y="5" rx="1"/><path d="M17 13v3"/><path d="M3 3v16a2 2 0 0 0 2 2h16"/>' },
    society: { label: "AI & society", icon: '<path d="M18 21a8 8 0 0 0-16 0"/><circle cx="10" cy="8" r="5"/><path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3"/>' }
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function icon(topic, size) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"' + (size ? ' style="width:' + size + 'px;height:' + size + 'px"' : "") + ">" + TOPICS[topic].icon + "</svg>"; }
  function key(t) { return String(t).toLowerCase().replace(/[^\p{L}\p{N}]/gu, ""); }

  /* numbering: newest first, J32 … J1 and C14 … C1 */
  var nJ = PUBS.filter(function (p) { return p.type === "journal"; }).length;
  var nC = PUBS.length - nJ;
  PUBS.forEach(function (p) { p.id = p.type === "journal" ? "J" + nJ-- : "C" + nC--; if (!TOPICS[p.topic]) p.topic = "society"; });

  document.getElementById("stat-pubs").textContent = PUBS.length;
  document.getElementById("stat-journals").textContent = PUBS.filter(function (p) { return p.type === "journal"; }).length;

  function rank(note) {
    if (!note) return null;
    var q = note.match(/Q([1-4])/), top = note.match(/Top ([\d.]+%)/);
    if (q) return { label: "Q" + q[1] + (top ? " · Top " + top[1] : ""), tier: q[1] === "1" ? "q1" : q[1] === "2" ? "q2" : "q3" };
    return { label: note.split(",")[0].trim().split(" ")[0], tier: "" };
  }
  function authors(a) {
    return esc(a).replace(/Lee, H\.(?! [A-Z]\.)/, "<strong>$&</strong>");
  }
  function paper(p) {
    var r = rank(p.note);
    return '<li class="pub t-' + p.topic + '">' +
      '<div class="pub__mark"><span class="badge' + (p.type === "conference" ? " badge--hollow" : "") + '">' + icon(p.topic) + '</span><span class="pub__id">' + p.id + "</span></div>" +
      '<div class="pub__body"><p class="pub__title">' + esc(p.title) + "</p>" +
      '<p class="pub__authors">' + authors(p.authors) + "</p>" +
      '<p class="pub__venue"><i>' + esc(p.venue) + "</i>" + (p.details ? ", " + esc(p.details) : "") + "</p>" +
      (p.note ? '<p class="pub__note">' + esc(p.note) + "</p>" : "") + "</div>" +
      '<div class="pub__side">' + (r ? '<span class="pill' + (r.tier ? " pill--" + r.tier : "") + '">' + esc(r.label) + "</span>" : "") +
      (p.doi ? '<a class="doi" href="https://doi.org/' + esc(p.doi) + '" target="_blank" rel="noopener">DOI ↗</a>' : "") + "</div></li>";
  }

  var years = [];
  PUBS.forEach(function (p) { if (years.indexOf(p.year) < 0) years.push(p.year); });
  years.sort(function (a, b) { return b - a; });
  var state = { topic: "all", year: years[0], view: "list", sel: PUBS[0].id };
  function match(p) { return state.topic === "all" || p.topic === state.topic; }

  var elChips = document.getElementById("topic-chips"), elYears = document.getElementById("year-list"),
      elList = document.getElementById("pub-list"), elEmpty = document.getElementById("pub-empty"),
      elMap = document.getElementById("paper-map"), elSel = document.getElementById("map-selected");

  function renderChips() {
    var html = '<button type="button" class="chip" data-topic="all" aria-pressed="' + (state.topic === "all") + '">All topics <span class="chip__n">' + PUBS.length + "</span></button>";
    Object.keys(TOPICS).forEach(function (t) {
      var n = PUBS.filter(function (p) { return p.topic === t; }).length;
      html += '<button type="button" class="chip t-' + t + '" data-topic="' + t + '" aria-pressed="' + (state.topic === t) + '">' + icon(t, 16) + esc(TOPICS[t].label) + ' <span class="chip__n">' + n + "</span></button>";
    });
    elChips.innerHTML = html;
  }
  function renderYears() {
    var html = "";
    years.forEach(function (y) {
      var ps = PUBS.filter(function (p) { return p.year === y && match(p); });
      html += '<button type="button" class="year" data-year="' + y + '" aria-pressed="' + (state.year === y) + '"><span class="year__top"><span class="year__y">' + y + '</span><span class="year__n">' + ps.length + '</span></span><span class="squares" aria-hidden="true">' +
        ps.map(function (p) { return '<i class="sq t-' + p.topic + (p.type === "conference" ? " sq--hollow" : "") + '"></i>'; }).join("") + "</span></button>";
    });
    html += '<button type="button" class="year" data-year="all" aria-pressed="' + (state.year === "all") + '"><span class="year__top"><span class="year__y">All years</span><span class="year__n">' + PUBS.filter(match).length + "</span></span></button>";
    elYears.innerHTML = html;
  }
  function renderList() {
    var ps = PUBS.filter(function (p) { return match(p) && (state.year === "all" || p.year === state.year); });
    document.getElementById("list-title").textContent = state.year === "all" ? "All years" : state.year;
    document.getElementById("list-count").textContent = ps.length + (ps.length === 1 ? " publication" : " publications");
    elList.innerHTML = ps.map(paper).join("");
    elEmpty.hidden = ps.length > 0;
    elList.scrollTop = 0;
  }

  /* paper map (1000 x 520 box): positions and links from data/paper-map.js.
     A paper not in the map yet gets a free spot, without links, until tools/build_map.py is run again. */
  var POINTS = MAP.points || {}, byKey = {}, placed = [];
  PUBS.forEach(function (p) {
    p.key = key(p.title);
    byKey[p.key] = p;
    var m = POINTS[p.key];
    if (m) { p.x = m[0] * 1000; p.y = m[1] * 520; placed.push(p); }
  });
  PUBS.forEach(function (p) {
    if (p.x != null) return;
    for (var k = 0; k < 2000; k++) {
      var a = k * 2.39996, r = Math.sqrt(k / 2000);
      var x = 500 + Math.cos(a) * r * 460, y = 260 + Math.sin(a) * r * 230;
      if (placed.every(function (o) { return Math.hypot(o.x - x, o.y - y) > 32; })) { p.x = x; p.y = y; break; }
    }
    if (p.x == null) { p.x = 500; p.y = 260; }
    placed.push(p);
  });
  var LINKS = (MAP.links || []).map(function (l) { return { a: byKey[l[0]], b: byKey[l[1]], w: l[2] }; })
    .filter(function (l) { return l.a && l.b; });

  function renderMap() {
    var lines = LINKS.map(function (l) {
      var on = l.a.id === state.sel || l.b.id === state.sel;
      var dim = !(match(l.a) || match(l.b));
      return '<line class="link' + (on ? " link--on" : "") + (dim ? " link--dim" : "") + '" x1="' + l.a.x.toFixed(1) + '" y1="' + l.a.y.toFixed(1) + '" x2="' + l.b.x.toFixed(1) + '" y2="' + l.b.y.toFixed(1) + '" stroke-width="' + (1 + Math.min(l.w, 0.5) * 3).toFixed(2) + '"/>';
    });
    lines.sort(function (x, y) { return (x.indexOf("link--on") > -1) - (y.indexOf("link--on") > -1); });
    var html = '<svg class="map__links" viewBox="0 0 1000 520" preserveAspectRatio="none" aria-hidden="true">' + lines.join("") + "</svg>";
    PUBS.forEach(function (p) {
      html += '<button type="button" class="dot t-' + p.topic + (p.type === "conference" ? " dot--hollow" : "") + (match(p) ? "" : " dot--dim") + '" data-id="' + p.id + '" aria-pressed="' + (state.sel === p.id) + '" aria-label="' + esc(p.id + " · " + p.title) + '" title="' + esc(p.id + " · " + p.title) + '" style="left:' + (p.x / 10).toFixed(2) + "%;top:" + (p.y / 5.2).toFixed(2) + '%"><span></span></button>';
    });
    elMap.innerHTML = html;
    var s = PUBS.filter(function (p) { return p.id === state.sel; })[0] || PUBS[0];
    elSel.innerHTML = '<ul class="publist" style="padding:0;max-height:none">' + paper(s) + "</ul>";
  }
  var legend = document.getElementById("map-legend");
  if (legend) legend.innerHTML = Object.keys(TOPICS).map(function (t) {
    return '<span class="t-' + t + '"><i></i>' + esc(TOPICS[t].label) + " " + PUBS.filter(function (p) { return p.topic === t; }).length + "</span>";
  }).join("") + '<span class="maplegend__note">Lines link papers with similar titles</span>';
  function renderView() {
    var list = state.view === "list";
    document.getElementById("list-view").hidden = !list;
    document.getElementById("map-view").hidden = list;
    document.getElementById("view-list").setAttribute("aria-pressed", list);
    document.getElementById("view-map").setAttribute("aria-pressed", !list);
  }
  function renderAll() { renderChips(); renderYears(); renderList(); renderMap(); renderView(); }

  elChips.addEventListener("click", function (e) {
    var b = e.target.closest(".chip"); if (!b) return;
    state.topic = b.getAttribute("data-topic"); renderChips(); renderYears(); renderList(); renderMap();
  });
  elYears.addEventListener("click", function (e) {
    var b = e.target.closest(".year"); if (!b) return;
    var y = b.getAttribute("data-year"); state.year = y === "all" ? "all" : Number(y); renderYears(); renderList();
  });
  elMap.addEventListener("click", function (e) {
    var b = e.target.closest(".dot"); if (!b) return;
    state.sel = b.getAttribute("data-id"); renderMap();
    var nb = elMap.querySelector('[data-id="' + state.sel + '"]'); if (nb) nb.focus();
  });
  document.getElementById("view-list").addEventListener("click", function () { state.view = "list"; renderView(); });
  document.getElementById("view-map").addEventListener("click", function () { state.view = "map"; renderView(); });

  renderAll();
})();
