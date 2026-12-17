(function () {
  "use strict";
  var COLORS = { "Turquie": "#c2410c", "Irak": "#15803d", "Iran": "#1d4ed8", "Syrie": "#a16207" };

  // ---- Timeline ----
  var periodsEl = document.getElementById("periods");
  var titleEl = document.getElementById("period-title");
  var countEl = document.getElementById("period-count");
  var timelineEl = document.getElementById("timeline");
  var prevBtn = document.getElementById("prev-period");
  var nextBtn = document.getElementById("next-period");
  var currentIndex = 0;
  var tabs = [];

  PERIODS.forEach(function (p, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.role = "tab";
    b.setAttribute("role", "tab");
    b.id = "tab-" + p.value;
    b.textContent = p.label;
    b.addEventListener("click", function () { showPeriod(i, false); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        var n = (i + (e.key === "ArrowRight" ? 1 : PERIODS.length - 1)) % PERIODS.length;
        showPeriod(n, false);
        tabs[n].focus();
      }
    });
    periodsEl.appendChild(b);
    tabs.push(b);
  });

  function splitTitle(t) {
    var i = t.indexOf(" : ");
    return i > -1 ? { date: t.slice(0, i), text: t.slice(i + 3) } : { date: "", text: t };
  }

  function showPeriod(i, scroll) {
    currentIndex = Math.max(0, Math.min(PERIODS.length - 1, i));
    var p = PERIODS[currentIndex];
    tabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", j === currentIndex ? "true" : "false");
      t.tabIndex = j === currentIndex ? 0 : -1;
    });
    var tb = tabs[currentIndex];
    periodsEl.scrollTo({ left: tb.offsetLeft - (periodsEl.clientWidth - tb.offsetWidth) / 2, behavior: "smooth" });
    titleEl.textContent = p.label;
    var events = EVENTS[p.value] || [];
    countEl.textContent = events.length + " étape" + (events.length > 1 ? "s" : "");
    timelineEl.innerHTML = "";
    events.forEach(function (ev, k) {
      var li = document.createElement("li");
      li.style.animationDelay = (k * 40) + "ms";
      var h = document.createElement("h4");
      h.textContent = ev.title;
      var d = document.createElement("p");
      d.textContent = ev.detail;
      li.appendChild(h);
      li.appendChild(d);
      timelineEl.appendChild(li);
    });
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === PERIODS.length - 1;
    if (scroll) document.getElementById("frise").scrollIntoView({ behavior: "smooth" });
  }
  prevBtn.addEventListener("click", function () { showPeriod(currentIndex - 1, true); });
  nextBtn.addEventListener("click", function () { showPeriod(currentIndex + 1, true); });
  showPeriod(0, false);
  void splitTitle;

  // ---- Map ----
  var listEl = document.getElementById("place-list");
  var nameEl = document.getElementById("place-name");
  var countryEl = document.getElementById("place-country");
  var detailEl = document.getElementById("place-detail");
  var markers = {};
  var map = null;
  var selected = "erbil";

  function selectPlace(id, pan) {
    var p = PLACES.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    selected = id;
    nameEl.textContent = p.label;
    countryEl.textContent = p.category;
    countryEl.style.color = COLORS[p.category] || "";
    detailEl.textContent = p.detail;
    Array.prototype.forEach.call(listEl.querySelectorAll("button"), function (b) {
      b.setAttribute("aria-pressed", b.dataset.id === id ? "true" : "false");
    });
    Object.keys(markers).forEach(function (k) {
      var el = markers[k].getElement && markers[k].getElement();
      var inner = el && el.firstChild;
      if (inner) inner.classList.toggle("selected", k === id);
    });
    if (map && pan) map.panTo([p.lat, p.lng]);
  }

  PLACES.forEach(function (p) {
    var li = document.createElement("li");
    var b = document.createElement("button");
    b.type = "button";
    b.dataset.id = p.id;
    var dot = document.createElement("span");
    dot.className = "dot";
    dot.style.setProperty("--c", COLORS[p.category]);
    b.appendChild(dot);
    b.appendChild(document.createTextNode(p.label));
    b.addEventListener("click", function () { selectPlace(p.id, true); });
    li.appendChild(b);
    listEl.appendChild(li);
  });

  var mapEl = document.getElementById("map");
  if (window.L) {
    map = L.map(mapEl, { scrollWheelZoom: false }).setView([36.6, 42.8], 6);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 12,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    var bounds = [];
    PLACES.forEach(function (p) {
      var icon = L.divIcon({
        className: "",
        html: '<div class="city-marker" style="width:18px;height:18px;background:' + COLORS[p.category] + '"></div>',
        iconSize: [18, 18],
        iconAnchor: [9, 9]
      });
      var m = L.marker([p.lat, p.lng], { icon: icon, title: p.label, alt: p.label }).addTo(map);
      m.bindTooltip(p.label, { direction: "top", offset: [0, -8] });
      m.on("click", function () { selectPlace(p.id, false); });
      markers[p.id] = m;
      bounds.push([p.lat, p.lng]);
    });
    map.fitBounds(bounds, { padding: [30, 30] });
  } else {
    mapEl.classList.add("map-fallback");
    mapEl.textContent = "La carte n'a pas pu être chargée. Choisissez une ville dans la liste pour voir ses informations.";
  }
  selectPlace(selected, false);
})();
