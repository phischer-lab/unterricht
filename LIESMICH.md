# Unterrichtsseite mit GitHub Pages

Diese Ordner-Struktur ist eine fertige Übersichtsseite für Ihre HTML-Materialien.

```
index.html                          Startseite mit allen Fächern
mathe/index.html                    Mathematik-Seite (gruppiert nach Thema)
mathe/lineare-gleichungssysteme/    Unterbereich «Lineare Gleichungssysteme»
physik/index.html                   Physik-Seite
materialien.js                      Hier tragen Sie Ihre Materialien ein
uebersicht.js                       Gemeinsamer Code der Seiten (nicht ändern)
stil.css                            Aussehen der Seiten (nicht ändern)
materialien/mathe/…                 Ihre Mathe-HTML-Dateien
materialien/physik/                 Ihre Physik-HTML-Dateien
robots.txt                          Bittet Suchmaschinen, die Seite nicht aufzunehmen
.nojekyll                           Technische Datei für GitHub Pages (bitte mit hochladen)
```

## Adressen (nach dem Einrichten)

- Startseite: `https://IHR-BENUTZERNAME.github.io/unterricht/`
- Mathematik: `…/unterricht/mathe/`
- Lineare Gleichungssysteme: `…/unterricht/mathe/lineare-gleichungssysteme/`
- Physik: `…/unterricht/physik/`

Diese Links verteilen Sie in Teams. Der Link zum Unterbereich ist am direktesten.

## Einmalig einrichten (ca. 10 Minuten)

1. **GitHub-Konto anlegen** auf github.com. Der Benutzername erscheint in der Adresse.
2. **Neues Repository erstellen:** Plus-Symbol oben rechts → *New repository*.
   - Name: `unterricht`
   - **Public** wählen (bei kostenlosen Konten nötig für Pages)
   - *Create repository*
3. **Dateien hochladen:** Im Repository **Add file** (links vom grünen *Code*-Knopf) → **Upload files**. Den **Inhalt** dieses Ordners (nicht den Ordner selbst) ins Fenster ziehen. Dann *Commit changes*.
4. **Pages einschalten:** *Settings* → *Pages* → bei *Branch* `main` und `/ (root)` wählen → *Save*.
5. Nach 1–2 Minuten (beim ersten Mal bis 10) ist die Seite erreichbar.

## Wenn die Seite schon online ist: Aktualisieren

Laden Sie über *Add file* → *Upload files* die neuen Dateien hoch. Gleichnamige Dateien werden ersetzt. Dateien in Unterordnern ziehen Sie samt Ordner ins Fenster.

Geändert oder neu in dieser Version:
`materialien.js`, `uebersicht.js`, `stil.css`, der Ordner `mathe` und der Ordner `materialien/mathe`.

Falls Sie `materialien.js` auf GitHub selbst bearbeitet haben, ersetzen Sie die Datei nicht, sondern ergänzen die neue Zeile und den Block `THEMEN` am Ende von Hand.

## Neues Material hinzufügen

1. HTML-Datei in den passenden Ordner hochladen, z. B. `materialien/mathe/lineare-gleichungssysteme/`.
2. `materialien.js` öffnen → Stift-Symbol (*Edit*) → eine Zeile nach dem Muster der vorhandenen kopieren und anpassen. Wichtig:
   - `fach: "Mathematik"` oder `fach: "Physik"`, dann erscheint es auf der richtigen Fach-Seite.
   - `thema: "Lineare Gleichungssysteme"` (optional), dann erscheint es im Unterbereich.
3. *Commit changes*. Nach ca. einer Minute ist es online.

Mehrere zusammengehörige Dateien (CSS, Bilder, Skripte) legen Sie am besten in einen eigenen Unterordner und verweisen in den HTML-Dateien mit relativen Pfaden darauf.

## Einen weiteren Unterbereich anlegen

Beispiel: «Quadratische Funktionen».

1. Den Ordner `mathe/lineare-gleichungssysteme` kopieren und umbenennen, z. B. in `mathe/quadratische-funktionen`.
2. In der kopierten `index.html` in der Zeile mit `SEITENKONFIG` die beiden Stellen `Lineare Gleichungssysteme` durch `Quadratische Funktionen` ersetzen (und `<title>`/`<h1>` anpassen).
3. In `materialien.js` am Ende bei `THEMEN` eine Zeile ergänzen:
   `"Quadratische Funktionen": "mathe/quadratische-funktionen/"`
4. Bei den zugehörigen Materialien `thema: "Quadratische Funktionen"` eintragen.

Ein Unterbereich ohne eigene Seite ist auch möglich: einfach nur `thema` eintragen und `THEMEN` weglassen. Dann erscheint auf der Fach-Seite eine Überschrift ohne Link.

## Eine weitere Fach-Seite anlegen

Den Ordner `physik` kopieren, umbenennen (z. B. `informatik`) und in dessen `index.html` in der Zeile mit `SEITENKONFIG` `Physik` durch den Fachnamen ersetzen (und `<title>`/`<h1>` anpassen).
Ohne neue Seite geht es auch so: `…/unterricht/?fach=Mathematik` zeigt auf der Startseite nur dieses Fach.

## Wichtig

- **Die Seite ist öffentlich.** Wer den Link kennt, kann sie öffnen. `noindex` verhindert nur, dass Suchmaschinen sie aufnehmen. Es ist kein Zugriffsschutz. Legen Sie keine Lösungen, Noten oder Schülerdaten ab, die nicht öffentlich sein dürfen.
- Klären Sie, ob Ihre Schule externe Hosting-Dienste für Unterrichtsmaterial zulässt.
- Testen Sie den Link einmal auf einem Schüler-iPad im Schul-WLAN (Filter!).
- Eingaben und Videos, die Schüler in Ihren Seiten verwenden, bleiben im Browser auf dem Gerät. GitHub Pages ist rein statisch und speichert nichts. Es gibt dort keine Server-Funktionen (kein PHP, Python o. Ä.).
- Der Wurf-Detektiv und die Kassenzettel-Geraden laden Schriften von Google Fonts. Ist das im Schulnetz gesperrt, werden automatisch Systemschriften verwendet, und alles funktioniert weiterhin. Datenschutzrechtlich werden dabei aber IP-Adressen an Google übertragen. Wenn Ihre Schule das nicht möchte, lassen sich die Schriften auch mit eigenen Dateien ausliefern.
- Nach jeder Änderung dauert es ca. 1–2 Minuten, bis sie online sichtbar ist. Bei alter Ansicht hilft Strg+Shift+R (Mac: Cmd+Shift+R).

## PDF-Erzeugung auf dem iPad

Die Beispieldatei `materialien/beispiel-pdf.html` (in `materialien.js` einkommentieren, um sie anzuzeigen) nutzt `window.print()`. Auf dem iPad: Druckvorschau öffnen, Seitenvorschau mit zwei Fingern auseinanderziehen, *Teilen* → *In Dateien sichern*.
