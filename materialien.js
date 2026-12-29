// ============================================================
//  HIER pflegen Sie Ihre Seite. Sonst muss nichts geändert werden.
// ============================================================

// Titel und Untertitel oben auf der Seite
const SEITE = {
  titel: "Unterrichtsmaterialien",
  untertitel: "Tippen Sie auf eine Karte, um die Aufgabe zu öffnen."
};

// Eine Zeile pro Material. Reihenfolge = Reihenfolge auf der Seite.
//
//   datei        Pfad zur HTML-Datei (Pflicht), z. B. "materialien/mathe/bruchrechnen.html"
//   titel        Anzeigename (optional, sonst wird der Dateiname verwendet)
//   fach         "Mathematik" oder "Physik" usw. (optional). Bestimmt die Fach-Seite.
//   thema        Unterbereich innerhalb des Fachs, z. B. "Lineare Gleichungssysteme" (optional)
//   beschreibung Ein Satz zur Aufgabe (optional)
//
// Die Fach-Seiten (…/mathe/, …/physik/) zeigen automatisch alle Einträge mit dem passenden fach.
// Die Themen-Seiten zeigen alle Einträge mit dem passenden fach und thema.
// Kopieren Sie einfach eine Zeile, um ein neues Material hinzuzufügen.
// Achten Sie auf das Komma am Ende jeder Zeile (ausser bei der letzten).
const MATERIALIEN = [
  {
    datei: "materialien/mathe/lineare-gleichungssysteme/kassenzettel-geraden.html",
    titel: "Kassenzettel-Geraden",
    fach: "Mathematik",
    thema: "Lineare Gleichungssysteme",
    beschreibung: "Preispaare im Koordinatensystem verschieben: Jeder Kassenzettel wird zu einer Geraden, und die Lösung ist der Schnittpunkt."
  },
  {
    datei: "materialien/mathe/vektorgeometrie/einbruch-im-museum.html",
    titel: "Einbruch im Museum",
    fach: "Mathematik",
    thema: "Vektorgeometrie",
    beschreibung: "Digitaler Tresor zum Auftrag: Im Team Schloss um Schloss öffnen und dabei Vektoren und Geraden repetieren."
  },
  {
    datei: "materialien/mathe/vektorgeometrie/vektor-lehrling.html",
    titel: "Vektor-Lehrling",
    fach: "Mathematik",
    thema: "Vektorgeometrie",
    beschreibung: "Einen Plan für Abstände und Spiegelungen schreiben und prüfen, ob eine KI ihn wörtlich ausführen kann."
  },
  {
    datei: "materialien/physik/wurf-detektiv.html",
    titel: "Wurf-Detektiv",
    fach: "Physik",
    beschreibung: "Einen Wurf per Video ausmessen: Bahn, x(t), y(t) und Geschwindigkeiten auswerten."
  }

  // Beispiel für ein weiteres Material:
  // ,{
  //   datei: "materialien/mathe/bruchrechnen.html",
  //   titel: "Bruchrechnen üben",
  //   fach: "Mathematik",
  //   beschreibung: "Interaktive Aufgaben mit Selbstkontrolle."
  // }

  // Demo-Seite mit PDF-Druck (zum Ausprobieren, Zeile einkommentieren):
  // ,{
  //   datei: "materialien/beispiel-pdf.html",
  //   titel: "Beispiel: Formular mit PDF",
  //   fach: "Beispiele",
  //   beschreibung: "Eingaben entgegennehmen und als PDF speichern."
  // }
];

// Themen, die eine eigene Unterseite haben. Auf der Fach-Seite wird die
// Überschrift dann zum Link. Format: "Thema": "Pfad zur Unterseite/"
const THEMEN = {
  "Lineare Gleichungssysteme": "mathe/lineare-gleichungssysteme/",
  "Vektorgeometrie": "mathe/vektorgeometrie/"
};
