# Unterrichtsseite mit GitHub Pages

Diese Ordner-Struktur ist eine fertige Übersichtsseite für Ihre HTML-Materialien.

```
index.html          Übersichtsseite (nicht ändern)
materialien.js      Hier tragen Sie Ihre Materialien ein
materialien/        Hier liegen Ihre HTML-Dateien
robots.txt          Bittet Suchmaschinen, die Seite nicht aufzunehmen
.nojekyll           Technische Datei für GitHub Pages (bitte mit hochladen)
```

## Einmalig einrichten (ca. 10 Minuten)

1. **GitHub-Konto anlegen** auf github.com. Der Benutzername erscheint später in der Adresse. Wählen Sie ihn bewusst (z. B. ohne vollen Namen, falls Sie das nicht möchten).
2. **Neues Repository erstellen:** Plus-Symbol oben rechts → *New repository*.
   - Name z. B. `unterricht`
   - **Public** wählen (bei kostenlosen Konten nötig für Pages)
   - *Create repository*
3. **Dateien hochladen:** Im neuen Repository auf *uploading an existing file* klicken. Den **Inhalt** dieses Ordners (nicht den Ordner selbst) ins Fenster ziehen, also `index.html`, `materialien.js`, `robots.txt`, `.nojekyll` und den Ordner `materialien`. Dann *Commit changes*.
   - Hinweis: Dateien, die mit einem Punkt beginnen (`.nojekyll`), sind auf manchen Systemen unsichtbar. Falls sie fehlt, ist das kein Drama. Die Seite funktioniert in der Regel auch ohne.
4. **Pages einschalten:** *Settings* → *Pages* → bei *Branch* `main` und `/ (root)` wählen → *Save*.
5. Nach 1–2 Minuten steht oben auf der Pages-Einstellung die Adresse:
   `https://IHR-BENUTZERNAME.github.io/unterricht/`
   Diesen Link verteilen Sie in Teams.

## Neues Material hinzufügen

1. HTML-Datei in den Ordner `materialien` hochladen (*Add file* → *Upload files*, zuvor in den Ordner `materialien` wechseln).
2. `materialien.js` öffnen → Stift-Symbol (*Edit*) → eine Zeile nach dem Muster der vorhandenen kopieren und anpassen → *Commit changes*.
3. Nach ca. einer Minute ist es online.

Mehrere zusammengehörige Dateien (CSS, Bilder, Skripte) legen Sie am besten in einen eigenen Unterordner, z. B. `materialien/bruchrechnen/`, und verweisen in den HTML-Dateien mit relativen Pfaden darauf.

## Wichtig

- **Die Seite ist öffentlich.** Wer den Link kennt, kann sie öffnen. `noindex` verhindert nur, dass Suchmaschinen sie aufnehmen. Es ist kein Zugriffsschutz. Legen Sie keine Lösungen, Noten oder Schülerdaten ab, die nicht öffentlich sein dürfen.
- Klären Sie, ob Ihre Schule externe Hosting-Dienste für Unterrichtsmaterial zulässt.
- Testen Sie den Link einmal auf einem Schüler-iPad im Schul-WLAN (Filter!).
- Eingaben, die Schüler in Ihren Seiten machen, bleiben im Browser auf dem Gerät. GitHub Pages ist rein statisch und speichert nichts. Es gibt dort auch keine Server-Funktionen (kein PHP, Python o. Ä.).

## PDF-Erzeugung auf dem iPad

Die Beispieldatei `materialien/beispiel-pdf.html` nutzt `window.print()`. Auf dem iPad: Druckvorschau öffnen, Seitenvorschau mit zwei Fingern auseinanderziehen, *Teilen* → *In Dateien sichern*. Wenn Sie lieber einen automatischen Download möchten, brauchen Sie eine Bibliothek wie jsPDF. Legen Sie sie dann als Datei in Ihr Repository, statt sie von einem CDN zu laden.
