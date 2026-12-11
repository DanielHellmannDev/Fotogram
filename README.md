# Fotogram

<p align="center">
  <img src="assets/icon/fotogram_icon.png" alt="Fotogram-Logo" width="72">
</p>

<p align="center">
  Eine kleine, responsive Fotogalerie zum Entdecken schöner Bildmomente.
</p>

<p align="center">
  <img src="assets/img/city.jpg" alt="Stimmungsvolle Stadtansicht bei Nacht" width="720">
</p>

## Über das Projekt

Die **Developer Akademie** stellt Fotogram als Lernprojekt zur Verfügung.

Fotogram zeigt eine kuratierte Sammlung von zwölf Fotografien in einer übersichtlichen Galerie. Ein Klick auf ein Vorschaubild öffnet es in einer größeren Ansicht. Mit den Pfeilen kannst du durch die Bilder blättern; am Ende der Sammlung geht es wieder beim ersten Bild weiter.

## Funktionen

- Responsives Galerie-Layout mit Bildvorschauen
- Vergrößerte Bildansicht in einem Dialog
- Vor- und Zurücknavigation inklusive Bildzähler
- Schließen über die Schaltfläche oder einen Klick außerhalb des Bildes
- Lokal eingebundene Schriftarten und Bilddateien

## Lokal starten

Für Fotogram sind keine Installation und kein Build-Schritt erforderlich.

1. Öffne den Projektordner in Visual Studio Code.
2. Öffne `index.html` direkt im Browser oder starte die Seite mit einer lokalen Vorschau, zum Beispiel der VS-Code-Erweiterung **Live Server**.

## Projektstruktur

```text
Fotogram/
├── assets/
│   ├── fonts/       # Lokal eingebundene Schriftarten
│   ├── icon/        # Logo und Bedienelemente
│   └── img/         # Galeriebilder
├── css/
│   ├── fonts.css    # Schriftdefinitionen
│   └── style.css    # Layout und Gestaltung
├── script/
│   └── main.js      # Galerie und Dialognavigation
└── index.html       # Einstiegspunkt
```

## Technologien

- HTML
- CSS
- JavaScript
