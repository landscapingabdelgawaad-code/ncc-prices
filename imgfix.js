/* NCC — صور توضيحية للأصناف اللي كان مكانها فاضي (تحديث 25-12-2026)
   الصور من Wikimedia Commons بترخيص حر، والاسم العلمي متأكد من صفحة النبات في دليل النباتات.
   كل صورة بتتحط كـ img جوه .ch مع نسخة مخفية .gi فيها بيانات المصدر (نفس طريقة باقي صور الموقع). */
(function () {
  var BASE = "https://commons.wikimedia.org/wiki/Special:FilePath/";
  var M = {
    "كاليوس": { f: "Plectranthus scutellarioides - El Yunque nat park PR IMG 2120.JPG", s: "Coleus scutellarioides", c: "Bjoertvedt · CC BY-SA 4.0" },
    "كرتن ظل بترا": { f: "Colpfl05.jpg", s: "Codiaeum variegatum", c: "Louise Wolff · CC BY-SA 3.0" },
    "دراسينا ليموني": { f: "Dracaena 'Lemon Lime'.jpg", s: "Dracaena fragrans 'Lemon Lime'", c: "Mokkie · CC BY-SA 3.0" },
    "شفليرا استيك": { f: "Schefflera arboricola, vrugte, a, Pretoria.jpg", s: "Schefflera arboricola", c: "JMK · CC BY-SA 3.0" },
    "بنت القنصل": { f: "Graptophyllum pictum (4609659756).jpg", s: "Graptophyllum pictum", c: "Dinesh Valke · CC BY-SA 2.0" },
    "شيح خرساني": { f: "Santolina chamaecyparissus flowers.jpg", s: "Santolina chamaecyparissus", c: "Stan Shebs · CC BY-SA 3.0" },
    "كزاليزم": { f: "Delonix regia 4257.jpg", s: "Delonix regia", c: "Anna Anichkova · CC BY-SA 3.0" },
    "فلانتس أحمر": { f: "Dentatacontainers.jpg", s: "Alternanthera dentata", c: "Meganesia · CC BY-SA 4.0" },
    "السرسوع": { f: "Casuarina equisetifolia - Darwin NT.jpg", s: "Casuarina equisetifolia", c: "Bidgee · CC BY 3.0" },
    "موز": { f: "Musa acuminata in india01.jpg", s: "Musa acuminata", c: "Miya.m · CC BY-SA 3.0" },
    "عنب": { f: "Cabernet Sauvignon Gaillac.jpg", s: "Vitis vinifera", c: "Wikimedia Commons · CC BY-SA 3.0" },
    "كاكا": { f: "Kaki 20041002.jpg", s: "Diospyros kaki", c: "Sphl · CC BY-SA 3.0" },
    "فتنة": { f: "Extremosa (Lagerstroemia indica) em um fim de tarde em Bagé-RS - 55013179934.jpg", s: "Lagerstroemia indica", c: "Gabriel Collares · CC BY 4.0" },
    "قطيفة": { f: "Tagetes_x_erecta1.jpg", s: "Tagetes erecta", c: "Wikimedia Commons · CC BY-SA 3.0" },
    "اجاتيا": { f: "Alcasar_russelia.JPG", s: "Russelia equisetiformis", c: "Alcasardasevil · CC BY-SA 3.0" },
    "أجلونيما": { f: "Aglaonema commutatum kz1.jpg", s: "Aglaonema commutatum", c: "Krzysztof Ziarnek, Kenraiz · CC BY-SA 4.0" }
  };
  // صور غلط على الموقع لازم تتستبدل (نفس الصنف، صورة صح)
  var O = {
    "اوجاستا": { f: "Archontophoenix-alexandrae-SF20320.jpg", s: "Archontophoenix alexandrae", c: "Wikimedia Commons · CC BY-SA 3.0" }
  };
  function url(f) { return BASE + encodeURIComponent(f) + "?width=480"; }

  // الأسعار الفاضية في كتالوج الإضاءة تتكتب «السعر عند الطلب» بدل ما تفضل فاضية
  function fillAsk() {
    var cells = document.querySelectorAll(".sprice");
    for (var j = 0; j < cells.length; j++) {
      var el = cells[j];
      if (el.textContent.trim() === "" && !el.getAttribute("data-ask")) {
        el.setAttribute("data-ask", "1");
        el.className = (el.className ? el.className + " " : "") + "ask";
        el.textContent = "السعر عند الطلب";
      }
    }
  }

  function apply() {
    fillAsk();
    try{mashalPhotos();}catch(e){}
    var cards = document.querySelectorAll(".card");
    for (var i = 0; i < cards.length; i++) {
      var card = cards[i];
      var ch = card.querySelector(".ch");
      if (!ch) continue;
      var nm = card.querySelector(".nm");
      if (!nm) continue;
      var name = (nm.textContent || "").trim();
      var e = M[name] || O[name];
      if (!e) continue;
      if (O[name]) {
        var ex = ch.querySelector("img");
        if (ex && ex.getAttribute("data-ovr") !== "1") {
          ex.setAttribute("data-ovr", "1");
          ex.src = url(e.f);
          ex.alt = name;
        }
        var g0 = ch.querySelector("img.gi");
        if (g0) {
          g0.src = url(e.f);
          g0.setAttribute("data-credit", "File:" + e.f + " · " + e.c + " · Wikimedia Commons · " + e.s);
        }
        continue;
      }
      if (ch.querySelector("img")) continue;
      var img = document.createElement("img");
      img.src = url(e.f);
      img.alt = name;
      img.loading = "lazy";
      img.decoding = "async";
      var gi = document.createElement("img");
      gi.className = "gi";
      gi.src = img.src;
      gi.alt = name + " — صورة توضيحية";
      gi.loading = "lazy";
      gi.setAttribute("data-illus", "1");
      gi.setAttribute("data-credit", "File:" + e.f + " · " + e.c + " · Wikimedia Commons · " + e.s);
      gi.style.display = "none";
      ch.insertBefore(gi, ch.firstChild);
      ch.insertBefore(img, gi);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  apply();
  try {
    new MutationObserver(function () { apply(); }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}


  /* ===== صور كتالوج مشتل (أسماء إنجليزي) — /s/mashal-plants =====
     الصور من صفحات المنتجات نفسها على mashtalegypt.com، والخريطة في /mp-map.js.
     السيرفر بيمنع الهوت‌لينك بالـReferer، فالصور بتتحمّل بـ referrerpolicy="no-referrer". */
  var MP_CSS = "table.mpt td.ph{width:76px;padding:4px 6px}" +
    "table.mpt td.ph a{display:block;line-height:0}" +
    "table.mpt td.ph img{width:68px;height:68px;object-fit:cover;border-radius:8px;background:#fff;border:1px solid #1d3a2c}" +
    "@media(max-width:520px){table.mpt td.ph{width:56px}table.mpt td.ph img{width:50px;height:50px}}";

  function mashalPhotos() {
    if (location.pathname.replace(/\/+$/, "") !== "/s/mashal-plants") return;
    var map = window.MP_MAP;
    if (!map) {
      if (window.__mpLoading) return;
      window.__mpLoading = 1;
      var sc = document.createElement("script");
      sc.src = "/mp-map.js";
      sc.onload = function () { window.__mpLoading = 0; mashalPhotos(); };
      sc.onerror = function () { window.__mpLoading = 0; };
      document.head.appendChild(sc);
      return;
    }
    var tbl = document.querySelector("table");
    if (!tbl || tbl.getAttribute("data-mp") === "1") return;
    tbl.setAttribute("data-mp", "1");
    tbl.className = (tbl.className ? tbl.className + " " : "") + "mpt";
    var st = document.createElement("style");
    st.textContent = MP_CSS;
    document.head.appendChild(st);
    var head = tbl.querySelector("thead tr");
    if (head && !head.querySelector("th.ph")) {
      var th = document.createElement("th");
      th.className = "ph";
      th.textContent = "صورة";
      head.insertBefore(th, head.firstChild);
    }
    var rows = tbl.querySelectorAll("tbody tr");
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.querySelector("td.ph")) continue;
      var nmEl = row.querySelector("strong");
      if (!nmEl) continue;
      var name = (nmEl.textContent || "").trim();
      var u = map[name];
      var td = document.createElement("td");
      td.className = "ph";
      if (u) {
        var a = document.createElement("a");
        a.href = u;
        a.target = "_blank";
        a.rel = "noopener";
        var im = document.createElement("img");
        im.src = u;
        im.alt = name;
        im.loading = "lazy";
        im.decoding = "async";
        im.setAttribute("referrerpolicy", "no-referrer");
        im.onerror = function () { this.style.display = "none"; };
        a.appendChild(im);
        td.appendChild(a);
      }
      row.insertBefore(td, row.firstChild);
    }
  }

  /* ===== حاسبة احتياج النجيل (قسم المسطحات والنجيل الصناعي) =====
     الأسعار كلها من قائمة الأسعار نفسها: نجيل طبيعي 60 ج/م²،
     والنجيل الصناعي حسب النوع والسُمك زي ما هو في /s/artgrass. */
  var LAWN = [
    ["طبيعي — امريكي بسبيلم 10 · درجة أولى", 60],
    ["صناعي محلي — 6 ملل", 180],
    ["صناعي محلي — 1 سم", 280],
    ["صناعي محلي — 2 سم", 330],
    ["صناعي محلي — 3 سم", 350],
    ["صناعي محلي — 4 سم", 400],
    ["صناعي محلي — 5 سم", 450],
    ["صناعي تركي — 2 سم", 350],
    ["صناعي تركي — 3 سم", 400],
    ["صناعي تركي — 4 سم", 450],
    ["صناعي تركي — 5 سم", 500],
    ["صناعي هولندي — 3 سم", 480],
    ["صناعي هولندي — 4 سم", 500],
    ["صناعي هولندي — 5 سم", 550],
    ["صناعي اسباني — 3 سم", 600],
    ["صناعي اسباني — 4 سم", 750]
  ];
  var CALC_CSS = "#lcalc{background:#0b1a13;border:1px solid #17301f;border-radius:12px;padding:14px 16px;margin:18px 0}" +
    "#lcalc h2{margin:.1em 0 .3em;border:0;padding:0;font-size:1.2rem}" +
    "#lcalc .lc-row{display:grid;grid-template-columns:2fr 1fr 1fr;gap:10px;margin:12px 0}" +
    "@media(max-width:640px){#lcalc .lc-row{grid-template-columns:1fr}}" +
    "#lcalc label{display:block;font-size:.9rem;color:#bfe9d2}" +
    "#lcalc select,#lcalc input{width:100%;margin-top:4px;padding:9px 10px;border-radius:9px;border:1px solid #1d3a2c;background:#06100c;color:#e8fff3;font:inherit}" +
    "#lcalc .lc-out{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:6px 0 12px}" +
    "@media(max-width:640px){#lcalc .lc-out{grid-template-columns:1fr}}" +
    "#lcalc .lc-out div{background:#06100c;border:1px solid #1d3a2c;border-radius:10px;padding:10px 12px}" +
    "#lcalc .lc-out span{display:block;font-size:.85rem;color:#8fb3a1}" +
    "#lcalc .lc-out b{font-size:1.15rem;color:#9fe8c0}" +
    "#lcalc .lc-btn{display:inline-block;background:#0f6b3f;color:#fff;padding:11px 18px;border-radius:10px;text-decoration:none;font-weight:600}" +
    "#lcalc .lc-btn.off{background:#1d3a2c;color:#8fb3a1;pointer-events:none}";

  function lawnCalc() {
    var p = location.pathname.replace(/\/+$/, "");
    if (p !== "/s/lawn" && p !== "/s/artgrass") return;
    if (document.getElementById("lcalc")) return;
    var grid = document.querySelector(".grid");
    if (!grid || !grid.parentNode) return;
    var st = document.createElement("style");
    st.textContent = CALC_CSS;
    document.head.appendChild(st);
    var sec = document.createElement("section");
    sec.id = "lcalc";
    var opts = "";
    for (var i = 0; i < LAWN.length; i++) {
      opts += '<option value="' + LAWN[i][1] + '">' + LAWN[i][0] + " — " + LAWN[i][1] + " ج.م/م²</option>";
    }
    sec.innerHTML =
      "<h2>حاسبة احتياج النجيل</h2>" +
      '<p class="muted">اختار النوع واكتب الطول والعرض بالمتر، والحاسبة تحسب المساحة والسعر التقديري من أسعار القائمة.</p>' +
      '<div class="lc-row">' +
      '<label>نوع النجيل<select id="lc-type">' + opts + "</select></label>" +
      '<label>الطول (متر)<input id="lc-l" type="number" min="0" step="0.1" inputmode="decimal" placeholder="مثال 10"></label>' +
      '<label>العرض (متر)<input id="lc-w" type="number" min="0" step="0.1" inputmode="decimal" placeholder="مثال 6"></label>' +
      "</div>" +
      '<div class="lc-out"><div><span>المساحة</span><b id="lc-area">— م²</b></div>' +
      '<div><span>السعر التقديري</span><b id="lc-price">— ج.م</b></div></div>' +
      '<a id="lc-order" class="lc-btn off" href="#">أضف للطلب</a>' +
      '<p class="muted">السعر التقديري محسوب من قائمة الأسعار، والنقل والزراعة بيتحددوا حسب الموقع عند الطلب.</p>';
    grid.parentNode.insertBefore(sec, grid);

    var sel = document.getElementById("lc-type"),
      il = document.getElementById("lc-l"),
      iw = document.getElementById("lc-w"),
      oa = document.getElementById("lc-area"),
      op = document.getElementById("lc-price"),
      btn = document.getElementById("lc-order");
    function num(v) { var n = parseFloat(String(v).replace(",", ".")); return isFinite(n) && n > 0 ? n : 0; }
    function fmt(n) { return n.toLocaleString("en-US", { maximumFractionDigits: 2 }); }
    function upd() {
      var a = num(il.value) * num(iw.value);
      var rate = parseFloat(sel.value) || 0;
      if (!a) {
        oa.textContent = "— م²"; op.textContent = "— ج.م";
        btn.className = "lc-btn off"; btn.setAttribute("href", "#");
        return;
      }
      var price = Math.round(a * rate);
      oa.textContent = fmt(a) + " م²";
      op.textContent = fmt(price) + " ج.م";
      var txt = "عايز أطلب نجيل: " + sel.options[sel.selectedIndex].text.split(" — ")[0] +
        " — المساحة " + fmt(a) + " م² — السعر التقديري " + fmt(price) + " ج.م";
      btn.className = "lc-btn";
      btn.setAttribute("href", "https://wa.me/201080703003?text=" + encodeURIComponent(txt));
    }
    sel.addEventListener("change", upd);
    il.addEventListener("input", upd);
    iw.addEventListener("input", upd);
  }

  // تشغيل الحاسبة مع باقي التحسينات
  try{lawnCalc();}catch(e){}
  var _lcT=setInterval(function(){try{lawnCalc();}catch(e){};if(document.getElementById("lcalc"))clearInterval(_lcT);},800);

})();
