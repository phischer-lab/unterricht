# Unterrichts-Website

Statische Website mit Unterrichtsmaterialien (Mathematik, Physik), veröffentlicht mit GitHub Pages:
https://phischer-lab.github.io/unterricht/ (Repository `phischer-lab/unterricht`, Branch `main`).
Die Seiten werden von Schülerinnen und Schülern auf iPads im Browser geöffnet.
**Alles in diesem Repository ist öffentlich.** Keine persönlichen Daten, keine lokalen Pfade, keine Zugangsdaten.

## Struktur

```
index.html                          Startseite, alle Fächer (nicht ändern)
mathe/index.html                    Fach-Seite Mathematik, gruppiert nach Thema
mathe/<thema>/index.html            Themen-Unterseite, z. B. lineare-gleichungssysteme
physik/index.html                   Fach-Seite Physik
materialien.js                      MATERIALIEN (Liste) und THEMEN (Unterseiten): hier wird gepflegt
uebersicht.js, stil.css             gemeinsamer Code und Stil der Übersichtsseiten
materialien/<fach>/<thema>/*.html   die eigentlichen Unterrichtsmaterialien
LIESMICH.md                         Anleitung für den Betrieb
```

Es gibt keinen Build-Schritt und keine Frameworks: nur statische HTML-, CSS- und JS-Dateien.
Dateien und Ordner in Kleinbuchstaben, mit Bindestrichen, ohne Umlaute und Leerzeichen (GitHub Pages unterscheidet Gross- und Kleinschreibung).

## Neues Material einbauen

1. **Kopieren** nach `materialien/<fach>/<thema>/<name>.html`. Führende Nummerierungskürzel im Dateinamen (z. B. `P5_`, `Ph2_`) weglassen. Das Original nie verändern oder verschieben.
2. **HTML-Gerüst prüfen.** Jede Datei muss ein vollständiges Dokument sein: `<!DOCTYPE html>`, `<html lang="de">`, `<meta charset="utf-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`, `<meta name="robots" content="noindex, nofollow">`. Fehlt etwas, nur das Gerüst ergänzen (`<head>` mit den vorhandenen title/meta/link/style, `<body>` ab dem ersten Inhaltselement). Inhalt, Texte und Logik nicht ändern, ausser auf ausdrückliche Anweisung.
3. **Eintrag in `materialien.js`** (Feld `MATERIALIEN`): `datei`, `titel`, `fach` (`"Mathematik"` oder `"Physik"`), optional `thema`, `beschreibung` (ein Satz, Schweizer Rechtschreibung). Bestehende Fach- und Themennamen exakt übernehmen. Neue Einträge ans Ende der jeweiligen Fach-Gruppe setzen.
4. **Neues Thema mit eigener Unterseite:** Ordner `mathe/lineare-gleichungssysteme/` als Vorlage kopieren. In der kopierten `index.html` in `SEITENKONFIG` `thema`, `titel` anpassen sowie `<title>` und `<h1>`. Dann in `materialien.js` bei `THEMEN` eine Zeile `"Thema": "<fach>/<thema-slug>/"` ergänzen.
5. **Neues Fach:** Ordner `physik/` als Vorlage kopieren (`SEITENKONFIG.fach`, `titel`, `<title>`, `<h1>` anpassen). Das neue Fach erscheint automatisch auf der Startseite, sobald ein Eintrag existiert.

## Prüfen vor dem Push

- `node --check materialien.js` und `node --check uebersicht.js`.
- Alle Links und Pfade der Übersichtsseiten zeigen auf vorhandene Dateien (Gross- und Kleinschreibung beachten).
- Seiten in einem Headless-Browser rendern (z. B. `chrome --headless --dump-dom <datei>`), Konsolenfehler beachten.
- Externe Ressourcen (Google Fonts, CDN-Skripte) melden. Nicht ungefragt entfernen. Beim Material nichts ändern, nur Bescheid geben.
- Sensible Inhalte (Namen von Schülerinnen und Schülern, Noten, Lösungen) nicht hochladen, bevor es bestätigt ist.

## Git

- Vor der Arbeit `git pull --ff-only`. Bei Konflikten oder unerwarteten Änderungen anhalten und melden.
- **Nie ohne Rückfrage pushen.** Zuerst zeigen: Dateiliste und Diff von `materialien.js`. Nach dem Okay: committen (kurze Nachricht auf Deutsch, z. B. «Material hinzugefügt: Kassenzettel-Geraden») und auf `main` pushen.
- Kein Force-Push, keine Änderungen an der History, nur die betroffenen Dateien hinzufügen.
- Nach dem Push die Adressen nennen. Es dauert 1 bis 2 Minuten, bis GitHub Pages die Änderung zeigt.

## Sprache

Texte auf Deutsch in Schweizer Rechtschreibung (ss statt ß, «Anführungszeichen»), Anrede «Sie».
Bestehende Dateien im Repository nur nach Rückfrage löschen, umbenennen oder verschieben. Bei Unklarheit (Fach, Thema, Titel) kurz nachfragen statt raten.
