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
//   datei        Pfad zur HTML-Datei (Pflicht), z. B. "materialien/bruchrechnen.html"
//   titel        Anzeigename (optional, sonst wird der Dateiname verwendet)
//   fach         Gruppe/Filter, z. B. "Mathematik" (optional)
//   beschreibung Ein Satz zur Aufgabe (optional)
//
// Kopieren Sie einfach eine Zeile, um ein neues Material hinzuzufügen.
// Achten Sie auf das Komma am Ende jeder Zeile.
const MATERIALIEN = [
  {
    datei: "materialien/beispiel-pdf.html",
    titel: "Beispiel: Formular mit PDF",
    fach: "Beispiele",
    beschreibung: "Zeigt, wie eine Seite Eingaben entgegennimmt und als PDF gespeichert werden kann. Kann gelöscht werden."
  }
  // ,{
  //   datei: "materialien/bruchrechnen.html",
  //   titel: "Bruchrechnen üben",
  //   fach: "Mathematik",
  //   beschreibung: "Interaktive Aufgaben mit Selbstkontrolle."
  // }
];
