# Kritzel 🦄

Eine Leuchttisch-App für Kinder: Bild aussuchen, Bildschirm sperren, Papier drauflegen und nachmalen. Das Einhorn Kritzel führt mit Sprechblasen und Stimme durch die App, damit auch Kinder zurechtkommen, die noch nicht lesen.

Die App läuft im Browser, lässt sich auf den Home-Bildschirm legen und funktioniert nach dem ersten Start auch offline.

Hier die Adresse: https://xitusde.github.io/Kritzel/

## Was die App kann

- **Mehrere Bilder laden** und im Menü eines auswählen
- **Motiv wechseln:** nach links wischen für das vorherige, nach rechts für das nächste
- **Größe anpassen** mit dem Regler oder mit zwei Fingern, dazu einpassen, drehen, spiegeln und Kontrast verstärken
- **Freie Sicht:** Das Motiv nutzt immer den ganzen Bildschirm, die Menüs schweben nur darüber
- **Automatisch einpassen:** Die App erkennt die äußersten Linien des Motivs und setzt es mittig auf den Bildschirm, auf Tablets mit rund 1,5 cm Rand
- **Bildschirm sperren**, damit beim Abpausen nichts verrutscht
- **Gemalte Symbole** und eine zeigende Hand statt langer Texte
- **Geführte Erklärung** aller Funktionen beim ersten Start, später jederzeit über das Fragezeichen auf der Startseite oder im Bilder-Menü
- **Vorgelesene Hinweise**, die sich abschalten lassen
- **Lob und Konfetti** nach dem Abpausen

## Installieren

**iPad und iPhone**

1. Die Adresse der App in Safari öffnen.
2. „Teilen“ → „Zum Home-Bildschirm“ antippen.
3. Die App einmal mit Internet über das neue Symbol starten. Danach geht es offline.

**Android**

1. Die Adresse der App in Chrome öffnen.
2. Im Menü „Zum Startbildschirm hinzufügen“ antippen.
3. Die App einmal mit Internet starten.

## So geht’s

1. Auf der Startseite „Loskritzeln“ antippen.
2. Über „Bilder“ eigene Motive laden.
3. Wischen, bis das richtige Bild da ist, und die Größe einstellen.
4. „Abpausen“ antippen. Das sperrt den Bildschirm.
5. Papier auflegen und mit wenig Druck nachzeichnen.
6. Zum Entsperren das Schloss oben rechts 1,5 Sekunden halten, bis es ganz wach ist.

**Tipps für die Großen**

- Die Displayhelligkeit ganz hochstellen, dann scheint das Motiv besser durch.
- Gegen Wischgesten vom Bildschirmrand hilft am iPhone und iPad „Geführter Zugriff“, bei Android „App anpinnen“.
- Geht das Display von selbst aus, die automatische Displaysperre länger einstellen.

## Datenschutz

Geladene Bilder werden nur im Browser auf dem eigenen Gerät gespeichert und nicht hochgeladen. Die App braucht kein Konto und enthält weder Werbung noch Tracking. Wer die App oder ihre Browserdaten löscht, löscht damit auch die Bilder.

## Technik

Reines HTML, CSS und JavaScript, ohne Framework und ohne Build-Schritt.

| Datei | Aufgabe |
|---|---|
| `index.html` | Die komplette App |
| `sw.js` | Service Worker, speichert alles für die Offline-Nutzung |
| `manifest.webmanifest` | Name, Farben und Symbole für den Home-Bildschirm |
| `01.mp3` bis `45.mp3` | Kritzels Sätze und Sprüche (30 bis 32 sind nicht aufgenommen) |
| `fredoka-*.woff2` | Schriftart Fredoka |
| `icon-*.png` | App-Symbole |

**Änderungen veröffentlichen:** Nach jeder Änderung in `sw.js` die Nummer in `abpausen-7` um eins erhöhen. Sonst zeigen Geräte, auf denen die App schon installiert ist, weiter die alte Fassung.

**Aufnahmen austauschen:** Eine Datei mit derselben Nummer hochladen. Welcher Satz zu welcher Nummer gehört, steht in `index.html` in der Liste `SATZ`. Fehlt eine Aufnahme, spricht die deutsche Stimme des Geräts, falls eine vorhanden ist.

**Lokal testen:**

```
python3 -m http.server
```

Danach `http://localhost:8000` öffnen.

## Entstehung

Ein privates Familienprojekt von XitusDE in Zusammenarbeit mit Claude.
