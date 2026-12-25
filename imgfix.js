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
})();
