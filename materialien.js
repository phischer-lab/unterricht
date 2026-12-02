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
//   fach         Gruppe/Filter, z. B. "Mathematik" oder "Physik" (optional)
//   beschreibung Ein Satz zur Aufgabe (optional)
//
// Die Physik-Unterseite (…/physik/) zeigt automatisch alle Einträge mit fach: "Physik".
// Kopieren Sie einfach eine Zeile, um ein neues Material hinzuzufügen.
// Achten Sie auf das Komma am Ende jeder Zeile (ausser bei der letzten).
const MATERIALIEN = [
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
