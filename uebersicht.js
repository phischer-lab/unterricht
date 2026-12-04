// Gemeinsamer Code für die Startseite, die Fach-Unterseiten und die Themen-Unterseiten.
// Normalerweise müssen Sie hier nichts ändern.
//
// Erwartet vor dem Laden:
//   SEITE, MATERIALIEN, THEMEN   (aus materialien.js; THEMEN ist optional)
//   SEITENKONFIG = {
//     basis:      Pfad zurück zum Hauptordner ("", "../" oder "../../")
//     fach:       Fach, das angezeigt wird ("" = alle)
//     thema:      Thema innerhalb des Fachs (optional)
//     fest:       true = Fach/Thema ist fest (Unterseite), keine Filter-Knöpfe
//     titel:      Überschrift der Seite (optional)
//     zurueck:    Adresse für den Zurück-Link (optional)
//     zurueckText: Text des Zurück-Links (optional, sonst «← Alle Fächer»)
//   }
(function () {
  var K = window.SEITENKONFIG || {};
  var basis = K.basis || "";
  var themenSeiten = (typeof THEMEN !== "undefined" && THEMEN) ? THEMEN : {};
  var liste = document.getElementById("liste");
  var chips = document.getElementById("chips");
  var suche = document.getElementById("suche");

  function gleich(a, b) { return String(a).toLowerCase() === String(b).toLowerCase(); }

  var faecher = [];
  MATERIALIEN.forEach(function (m) {
    var f = m.fach || "";
    if (f && !faecher.some(function (x) { return gleich(x, f); })) faecher.push(f);
  });

  // Fach aus der Adresse (?fach=Physik) auf der Startseite: passende Schreibweise suchen
  var aktivesFach = "";
  if (K.fach) {
    var treffer0 = faecher.filter(function (f) { return gleich(f, K.fach); })[0];
    aktivesFach = treffer0 || K.fach;
  }
  var aktivesThema = K.thema || "";

  var titel = K.titel || SEITE.titel || "Unterrichtsmaterialien";
  document.getElementById("titel").textContent = titel;
  document.getElementById("untertitel").textContent = SEITE.untertitel || "";
  document.title = titel + (K.fest ? " – " + (SEITE.titel || "") : "");

  if (K.zurueck) {
    var z = document.createElement("a");
    z.className = "back";
    z.href = K.zurueck;
    z.textContent = K.zurueckText || "← Alle Fächer";
    var h1 = document.getElementById("titel");
    h1.parentNode.insertBefore(z, h1);
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Pfad sicher kodieren (Leerzeichen, Umlaute), Schrägstriche bleiben
  function pfad(p) {
    return basis + String(p).split("/").map(encodeURIComponent).join("/");
  }

  function anzeigename(m) {
    if (m.titel) return m.titel;
    var n = String(m.datei).split("/").pop().replace(/\.html?$/i, "");
    return n.replace(/[-_]+/g, " ");
  }

  function themenSeite(thema) {
    for (var k in themenSeiten) {
      if (gleich(k, thema)) return themenSeiten[k];
    }
    return "";
  }

  function chipsZeichnen() {
    chips.textContent = "";
    if (K.fest || faecher.length < 2) return;
    ["Alle"].concat(faecher).forEach(function (f) {
      var wert = f === "Alle" ? "" : f;
      var b = el("button", "chip", f);
      b.type = "button";
      b.setAttribute("aria-pressed", String(gleich(aktivesFach, wert)));
      b.addEventListener("click", function () { aktivesFach = wert; render(); });
      chips.appendChild(b);
    });
  }

  function render() {
    chipsZeichnen();
    var q = suche.value.trim().toLowerCase();
    var treffer = MATERIALIEN.filter(function (m) {
      if (aktivesFach && !gleich(m.fach || "", aktivesFach)) return false;
      if (aktivesThema && !gleich(m.thema || "", aktivesThema)) return false;
      if (!q) return true;
      return (anzeigename(m) + " " + (m.beschreibung || "") + " " + (m.fach || "") + " " + (m.thema || ""))
        .toLowerCase().indexOf(q) !== -1;
    });

    liste.textContent = "";
    if (!treffer.length) {
      liste.appendChild(el("p", "leer",
        q ? "Nichts gefunden." :
        K.fest ? "Hier gibt es noch keine Materialien." :
        MATERIALIEN.length ? "Nichts gefunden." : "Noch keine Materialien eingetragen (Datei materialien.js)."));
      return;
    }

    // Auf einer Fach-Unterseite mit Themen wird nach Thema gruppiert, sonst nach Fach.
    var nachThema = !!K.fest && !aktivesThema && treffer.some(function (m) { return m.thema; });
    var gruppen = {}, reihenfolge = [];
    treffer.forEach(function (m) {
      var g = nachThema ? (m.thema || "Weitere") : (m.fach || "Weitere");
      if (!gruppen[g]) { gruppen[g] = []; reihenfolge.push(g); }
      gruppen[g].push(m);
    });

    reihenfolge.forEach(function (g) {
      if (reihenfolge.length > 1 || nachThema) {
        var h = el("h2");
        var seite = nachThema ? themenSeite(g) : "";
        if (seite) {
          var a = el("a", null, g + " →");
          a.href = pfad(seite);
          h.appendChild(a);
        } else {
          h.textContent = g;
        }
        liste.appendChild(h);
      }
      var grid = el("div", "grid");
      gruppen[g].forEach(function (m) {
        var a = el("a", "card");
        a.href = pfad(m.datei);
        a.appendChild(el("span", "t", anzeigename(m)));
        if (m.beschreibung) a.appendChild(el("span", "d", m.beschreibung));
        a.appendChild(el("span", "go", "Öffnen →"));
        grid.appendChild(a);
      });
      liste.appendChild(grid);
    });
  }

  suche.addEventListener("input", render);
  render();
})();
