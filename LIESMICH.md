# Unterrichtsseite mit GitHub Pages

Diese Ordner-Struktur ist eine fertige Übersichtsseite für Ihre HTML-Materialien.

```
index.html              Startseite mit allen Fächern
physik/index.html       Physik-Unterseite (zeigt nur Physik)
materialien.js          Hier tragen Sie Ihre Materialien ein
uebersicht.js           Gemeinsamer Code der Seiten (nicht ändern)
stil.css                Aussehen der Seiten (nicht ändern)
materialien/physik/     Ihre Physik-HTML-Dateien (z. B. wurf-detektiv.html)
materialien/            weitere Ordner, z. B. mathe/
robots.txt              Bittet Suchmaschinen, die Seite nicht aufzunehmen
.nojekyll               Technische Datei für GitHub Pages (bitte mit hochladen)
```

## Adressen (nach dem Einrichten)

- Startseite: `https://IHR-BENUTZERNAME.github.io/unterricht/`
- Physik: `https://IHR-BENUTZERNAME.github.io/unterricht/physik/`
- Wurf-Detektiv direkt: `https://IHR-BENUTZERNAME.github.io/unterricht/materialien/physik/wurf-detektiv.html`

Diese Links verteilen Sie in Teams. Für die Schüler ist der Physik-Link am bequemsten.

## Einmalig einrichten (ca. 10 Minuten)

1. **GitHub-Konto anlegen** auf github.com. Der Benutzername erscheint in der Adresse.
2. **Neues Repository erstellen:** Plus-Symbol oben rechts → *New repository*.
   - Name: `unterricht`
   - **Public** wählen (bei kostenlosen Konten nötig für Pages)
   - *Create repository*
3. **Dateien hochladen:** Im neuen Repository auf *uploading an existing file* klicken (später: *Add file* → *Upload files*). Den **Inhalt** dieses Ordners (nicht den Ordner selbst) ins Fenster ziehen, also alle Dateien und die Ordner `physik` und `materialien`. Dann *Commit changes*.
4. **Pages einschalten:** *Settings* → *Pages* → bei *Branch* `main` und `/ (root)` wählen → *Save*.
5. Nach 1–2 Minuten ist die Seite unter der Adresse oben erreichbar.

## Wenn die Seite schon online ist: Aktualisieren

Laden Sie über *Add file* → *Upload files* die neuen Dateien hoch. Gleichnamige Dateien werden ersetzt. Geändert oder neu sind in dieser Version:
`index.html`, `materialien.js`, `uebersicht.js`, `stil.css`, `physik/index.html` und `materialien/physik/wurf-detektiv.html`.
Dateien in Unterordnern ziehen Sie samt Ordner ins Fenster.

## Neues Material hinzufügen

1. HTML-Datei in den passenden Ordner hochladen, z. B. `materialien/physik/`.
2. `materialien.js` öffnen → Stift-Symbol (*Edit*) → eine Zeile nach dem Muster der vorhandenen kopieren und anpassen. Wichtig: `fach: "Physik"` schreiben, dann erscheint es auf der Physik-Seite → *Commit changes*.
3. Nach ca. einer Minute ist es online.

Mehrere zusammengehörige Dateien (CSS, Bilder, Skripte) legen Sie am besten in einen eigenen Unterordner, z. B. `materialien/physik/wurf/`, und verweisen in den HTML-Dateien mit relativen Pfaden darauf.

## Eine Mathe-Seite anlegen

Den Ordner `physik` kopieren und in `mathe` umbenennen. In `mathe/index.html` in der Zeile mit `SEITENKONFIG` zweimal `Physik` durch `Mathematik` ersetzen (und `<title>`/`<h1>` anpassen). Dann bei den Materialien `fach: "Mathematik"` verwenden.
Alternativ ohne neue Seite: `…/unterricht/?fach=Mathematik` zeigt auf der Startseite nur dieses Fach.

## Wichtig

- **Die Seite ist öffentlich.** Wer den Link kennt, kann sie öffnen. `noindex` verhindert nur, dass Suchmaschinen sie aufnehmen. Es ist kein Zugriffsschutz. Legen Sie keine Lösungen, Noten oder Schülerdaten ab, die nicht öffentlich sein dürfen.
- Klären Sie, ob Ihre Schule externe Hosting-Dienste für Unterrichtsmaterial zulässt.
- Testen Sie den Link einmal auf einem Schüler-iPad im Schul-WLAN (Filter!).
- Eingaben und Videos, die Schüler in Ihren Seiten verwenden, bleiben im Browser auf dem Gerät. GitHub Pages ist rein statisch und speichert nichts. Es gibt dort keine Server-Funktionen (kein PHP, Python o. Ä.).
- Der Wurf-Detektiv lädt Schriften (Inter, Space Grotesk, JetBrains Mono) von Google Fonts. Ist das im Schulnetz gesperrt, werden automatisch Systemschriften verwendet, und alles funktioniert weiterhin. Datenschutzrechtlich werden dabei aber IP-Adressen an Google übertragen. Wenn Ihre Schule das nicht möchte, lassen sich die Schriften auch mit eigenen Dateien ausliefern.

## PDF-Erzeugung auf dem iPad

Die Beispieldatei `materialien/beispiel-pdf.html` (in `materialien.js` einkommentieren, um sie anzuzeigen) nutzt `window.print()`. Auf dem iPad: Druckvorschau öffnen, Seitenvorschau mit zwei Fingern auseinanderziehen, *Teilen* → *In Dateien sichern*.
