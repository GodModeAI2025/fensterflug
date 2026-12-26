# Projektauftrag für Fensterflug

## Spielidee und Umsetzung

8. A paper plane over Manhattan

Build me a 3D browser game where I am a paper plane over Manhattan.
What I do: I have no engine. I go down to get fast and up to get high. Warm air over sunny streets and white steam from the ground lift me.
The moment: white steam comes out of the street, throws me up over the roofs, and I see all of Manhattan.
The start: an open window in a dark room, the city behind it, the plane on the table.
The world: brick houses with flat roofs, water tanks, fire ladders, trees, yellow taxis, a small park with a fountain. Bright morning sun, long shadows in the streets, blue haze far away. No real brands.
The plane: white folded paper. It bends in a fast turn and its shadow runs along the street under me.
The goal: fly as far as I can. When I touch the ground, the plane slides, stops, and I see how many streets I made.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Die längste Flugstrecke gewinnt. Beim Landen seht ihr zusätzlich die Zahl der überflogenen Straßen.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Die Steuerung gibt den Tausch von Höhe gegen Fahrt vor. Three.js berechnet Orientierung und Projektion des gefalteten Papiers. Die Aufwindzonen gehören zum Stadtmodell und können mit dem Flugtest unabhängig von der Bildrate geprüft werden.

- Der Dampf nahm den Fassaden das ganze Licht. Ein flacherer Einfallswinkel, hellere Schatten und eine durchsichtigere Wolke erhalten die Details.
- Die Skyline verschwand in einer blauen Wand. Dünnerer Dunst und höhere Wolken geben ihr wieder Tiefe.
- Auf den Dächern standen glatte Klötze. Lüftergitter, Brüstungen und Leitungen zeichnen sich jetzt ab.
- Die Flügel erschienen grau. Warmes Papier hebt sich besser vom kühlen Hintergrund ab.
- Beim Aufstieg wurde der Flieger zur Linie, im Sinkflug rutschte er an den Rand. Die Kamera berücksichtigt die Steigrate.

**Sichtung 1**

- Beim Ausrollen tauchte die Kamera unter den Asphalt. Sie richtet sich kurz vor der Landung am Boden aus.
- Vom Aufwind aus war kaum Himmel zu sehen. Der Blick hebt sich mit dem Flieger.
- Taxis gerieten ineinander. Die Autos fahren versetzt auf den beiden Achsen des Rasters.

**Sichtung 2**

- Der Flieger berührte im Dampf fast den unteren Bildrand. Die Kamera kippt ein Stück zurück.
- Die Außenfalten verschwanden im Sonnenlicht. Zwei feine Drucklinien markieren die Kante.
- Am Boden war der Gehweg eine einzige Fläche. Bordsteine und Fugen gliedern die Platten.

**Sichtung 3**

- Die Wassertürme wirkten glatt. Dunkle Nähte und Metallringe gliedern nun die Fässer.
- Die Baumkronen schienen zu schweben. Schräge Äste verbinden sie mit dem Stamm.
- Ein Wolkenband schnitt durch die Turmspitzen. Es zieht nun höher am Horizont entlang.

## Erneute Abnahme

Die Flugprobe startet vom Tisch, steigt im Dampf von 32 auf 41 Meter, kurvt über die Dächer am Park und endet nach drei Querstraßen. Eine zweite Landung prüft den Rekord nach dem Neustart. Über der ersten Kreuzung hebt der weiße Dampf das Papier bis über die Dächer. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Manhattan ist frei gezeichnet. Nach zehn Blöcken wiederholt sich das Straßenraster. Die Kollisionen berücksichtigen Hauskörper und Boden, die Aufbauten, Bäume und Autos dienen als Kulisse.

## Grafik und Steuerung · 26. Dezember 2026

Führe einen Papierflieger zwischen den Häusern hindurch. Tausche im Sinkflug Höhe gegen Tempo und nutze die Thermik. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

← → – Kurven · ↑ – Steigen · ↓ – Im Sinkflug Tempo holen · Maus ziehen – Richtung wählen

Links steuern. Nach oben ziehen zum Steigen, nach unten für Tempo.

### Was sich im Spiel gezeigt hat

Steigen kostet Tempo. Die Hilfe erklärt beide Richtungen direkt am Start, damit ein langsamer Gleitflug nicht wie eine defekte Steuerung wirkt.

Der Blick folgt dem Flieger mit einem engeren Bildwinkel. Der Dunst trennt die Häuserreihen, gerichtetes Licht modelliert die Dächer.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Am Fenster in den Sinkflug gehen, dann vor dem ersten Hindernis hochziehen. Auf die Höhenanzeige beim Eintritt in die Thermik achten.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 7 von 12, Spielschritt 308 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Fensterflug vor der Änderung](bilder/steuerung-vorher.jpg) | ![Fensterflug nach der Änderung](bilder/steuerung-nachher.jpg) |
