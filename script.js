(function () {
  "use strict";
  var D = [
    { id: "jimbaran", name: "Jimbaran Beach", area: "Jimbaran, South Kuta", km: 16.5, cat: "beach", pop: true, img: "assets/images/jimbaran.jpg", q: "Jimbaran Beach, Bali",
      best: "Late afternoon", text: "A long crescent of sand on Bali's southern coast with gentle water and wide skies. Come before sunset and stay for dinner by the sea." },
    { id: "muaya", name: "Muaya Beach", area: "Jimbaran, South Kuta", km: 19.5, cat: "beach", pop: true, img: "assets/images/muaya.jpg", q: "Muaya Beach, Jimbaran, Bali",
      best: "Morning", text: "A wide, clear-water stretch of coast near Jimbaran. Seen from above, the turquoise shallows and pale sand are the draw." },
    { id: "bajra", name: "Bajra Sandhi Monument", area: "Panjer, South Denpasar", km: 3.3, cat: "culture", img: "assets/images/bajra-sandhi.jpg", q: "Bajra Sandhi Monument, Denpasar, Bali",
      best: "Morning", text: "A large monument in Denpasar built to honour the Balinese struggle. It is the closest stop on this list and works well as a first outing." },
    { id: "sanur", name: "Sanur Beach", area: "Sanur, South Denpasar", km: 10.4, cat: "beach", img: "assets/images/sanur.jpg", q: "Sanur Beach, Bali",
      best: "Sunrise", text: "Calm, shallow water and a beachfront path make Sanur an easy, relaxed day by the sea, with boats resting along the shore." },
    { id: "mertasari", name: "Mertasari Beach", area: "Sanur, South Denpasar", km: 10.8, cat: "beach", img: "assets/images/mertasari.jpg", q: "Mertasari Beach, Sanur, Bali",
      best: "Sunrise or sunset", text: "A quieter beach at the southern end of Sanur, known for soft light over the water at the start and end of the day." }
  ];
  var state = { q: "", cat: "all", sort: "near", saved: [], active: "jimbaran" };
  try { state.saved = JSON.parse(localStorage.getItem("easyhart-saved") || "[]"); } catch (e) {}

  var $ = function (s) { return document.querySelector(s); };
  var fmt = function (n) { return n.toFixed(1).replace(".", ",") + " Km"; };
  var route = function (d) { return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(d.q); };
  var view = function (d) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.q); };
  var pin = '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.500a2.5 2.5 0 0 1 0 5z"/></svg>';
  var heart = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-8-5.200-8-11a4.500 4.500 0 0 1 8-2.800A4.500 4.500 0 0 1 20 10c0 5.800-8 11-8 11z"/></svg>';

  function filtered() {
    var q = state.q.trim().toLowerCase();
    var out = D.filter(function (d) {
      var hit = !q || (d.name + " " + d.area).toLowerCase().indexOf(q) > -1;
      var c = state.cat === "all" || (state.cat === "saved" ? state.saved.indexOf(d.id) > -1 : d.cat === state.cat);
      return hit && c;
    });
    out.sort(function (a, b) {
      return state.sort === "name" ? a.name.localeCompare(b.name) : state.sort === "far" ? b.km - a.km : a.km - b.km;
    });
    return out;
  }

  function card(d) {
    var on = state.saved.indexOf(d.id) > -1;
    return '<article class="card"><img src="' + d.img + '" alt="' + d.name + '" loading="lazy">' +
      '<button class="heart" data-save="' + d.id + '" aria-pressed="' + on + '" aria-label="Save ' + d.name + '">' + heart + '</button>' +
      '<div class="info"><h3>' + d.name + '</h3><p class="loc">' + pin + d.area + '</p>' +
      '<div class="row"><span class="km">' + fmt(d.km) + '</span><span class="btns"><button class="link" data-open="' + d.id + '">Details</button>' +
      '<a class="btn btn-sm" href="' + route(d) + '" target="_blank" rel="noopener">Route</a></span></div></div></article>';
  }
  function item(d) {
    return '<li class="item"><img src="' + d.img + '" alt="' + d.name + '" loading="lazy"><div><h3>' + d.name + '</h3><p class="loc">' + pin + d.area + '</p><p class="km">' + fmt(d.km) + '</p></div>' +
      '<span class="btns"><button class="link" data-open="' + d.id + '">Details</button><a class="btn btn-sm" href="' + route(d) + '" target="_blank" rel="noopener">Route</a></span></li>';
  }

  function render() {
    var res = filtered();
    var pop = res.filter(function (d) { return d.pop; });
    var empty = '<p class="empty">No places match. Try another name or choose All.</p>';
    $("#popular").innerHTML = pop.length ? pop.map(card).join("") : empty;
    var near = res.filter(function (d) { return !d.pop; });
    $("#nearby-list").innerHTML = near.length ? near.map(item).join("") : '<li class="empty">No nearby places match.</li>';
    $("#status").textContent = res.length === D.length && !state.q && state.cat === "all" ? "" :
      res.length + (res.length === 1 ? " place" : " places") + " found";
  }

  function renderTabs() {
    $("#tabs").innerHTML = D.map(function (d) {
      return '<button class="tab" role="tab" data-tab="' + d.id + '" aria-selected="' + (d.id === state.active) + '">' + d.name + '</button>';
    }).join("");
    var d = D.filter(function (x) { return x.id === state.active; })[0];
    var p = $("#panel");
    p.innerHTML = '<img src="' + d.img + '" alt="' + d.name + '"><div><h3>' + d.name + '</h3><p class="loc">' + pin + d.area + '</p>' +
      '<p class="desc">' + d.text + '</p><ul class="meta"><li>Distance<b>' + fmt(d.km) + '</b></li><li>Best time<b>' + d.best + '</b></li><li>Type<b>' + (d.cat === "beach" ? "Beach" : "Landmark") + '</b></li></ul>' +
      '<div class="actions"><a class="btn" href="' + route(d) + '" target="_blank" rel="noopener">Get route</a>' +
      '<a class="btn btn-ghost" href="' + view(d) + '" target="_blank" rel="noopener">View on map</a></div></div>';
    p.classList.remove("swap"); void p.offsetWidth; p.classList.add("swap");
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-save],[data-open],[data-tab],.chip");
    if (!t) return;
    if (t.dataset.save) {
      var i = state.saved.indexOf(t.dataset.save);
      i > -1 ? state.saved.splice(i, 1) : state.saved.push(t.dataset.save);
      try { localStorage.setItem("easyhart-saved", JSON.stringify(state.saved)); } catch (x) {}
      render();
    } else if (t.dataset.open || t.dataset.tab) {
      state.active = t.dataset.open || t.dataset.tab;
      renderTabs();
      if (t.dataset.open) $("#explore").scrollIntoView({ behavior: "smooth" });
    } else if (t.classList.contains("chip")) {
      state.cat = t.dataset.cat;
      document.querySelectorAll(".chip").forEach(function (c) {
        var on = c === t; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on);
      });
      render();
    }
  });
  $("#q").addEventListener("input", function (e) { state.q = e.target.value; render(); });
  $("#search-form").addEventListener("submit", function (e) { e.preventDefault(); $("#destinations").scrollIntoView({ behavior: "smooth" }); });
  $("#sort").addEventListener("change", function (e) { state.sort = e.target.value; render(); });

  var btn = document.querySelector(".menu-btn"), nav = $("#nav");
  function menu(open) { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu"); }
  btn.addEventListener("click", function () { menu(btn.getAttribute("aria-expanded") !== "true"); });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") menu(false); });

  var hdr = $(".site-header");
  window.addEventListener("scroll", function () { hdr.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
  $("#yr").textContent = new Date().getFullYear();
  render(); renderTabs();
})();
