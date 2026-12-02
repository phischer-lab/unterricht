// Gemeinsamer Code für die Startseite und die Fach-Unterseiten.
// Normalerweise müssen Sie hier nichts ändern.
//
// Erwartet vor dem Laden:
//   SEITE, MATERIALIEN   (aus materialien.js)
//   SEITENKONFIG = {
//     basis:   Pfad zurück zum Hauptordner ("" oder "../")
//     fach:    Fach, das angezeigt wird ("" = alle)
//     fest:    true = Fach ist fest (Unterseite), keine Filter-Knöpfe
//     titel:   Überschrift der Seite (optional)
//     zurueck: Adresse für «← Alle Fächer» (optional)
//   }
(function () {
  var K = window.SEITENKONFIG || {};
  var basis = K.basis || "";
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

  var titel = K.titel || SEITE.titel || "Unterrichtsmaterialien";
  document.getElementById("titel").textContent = titel;
  document.getElementById("untertitel").textContent = SEITE.untertitel || "";
  document.title = titel + (K.fest ? " – " + (SEITE.titel || "") : "");

  if (K.zurueck) {
    var z = document.createElement("a");
    z.className = "back";
    z.href = K.zurueck;
    z.textContent = "← Alle Fächer";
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
      if (!q) return true;
      return (anzeigename(m) + " " + (m.beschreibung || "") + " " + (m.fach || ""))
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

    var gruppen = {}, reihenfolge = [];
    treffer.forEach(function (m) {
      var g = m.fach || "Weitere";
      if (!gruppen[g]) { gruppen[g] = []; reihenfolge.push(g); }
      gruppen[g].push(m);
    });

    reihenfolge.forEach(function (g) {
      if (reihenfolge.length > 1) liste.appendChild(el("h2", null, g));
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
