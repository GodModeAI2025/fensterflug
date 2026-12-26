# Fensterflug

[**Spielen**](https://godmodeai2025.github.io/fensterflug/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Ein Blatt Papier gleitet vom Schreibtisch durchs Fenster. Beschleunige im Sinkflug, steige mit der gewonnenen Geschwindigkeit und lass dich von warmer Straßenluft und Dampfsäulen über Manhattan tragen. Überquerte Querstraßen zählen. Nach der Landung rollt der Flieger bis zum Stillstand aus.

## Start und Steuerung

„Losfliegen“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Pfeile oder WASD. Links und rechts neigen die Flügel. Nach oben steigen, nach unten Schwung holen. Bei wenig Fahrt sackt das Papier ab.
- Mit gedrückter Maustaste in die gewünschte Richtung ziehen. Auf dem Handy den Kreis bewegen.
- Dampf steigt von den Gullys auf. Über der ersten Kreuzung kannst du dich ohne Lenken mitnehmen lassen.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Die längste Flugstrecke gewinnt. Beim Landen seht ihr zusätzlich die Zahl der überflogenen Straßen.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung startet und pausiert die Runde. Beide Browser führen einen eigenen Lauf nach denselben Regeln aus. Der geglättete türkisfarbene Schatten zeigt den empfangenen Standort in der Nähe. Er hat keinen Einfluss auf Kollisionen oder Punkte. Die Wertung beruht auf gegenseitigem Vertrauen.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Der weiteste Flug in Metern und die Toneinstellung bleiben im Browser.

## Bildvergleich

Über der ersten Kreuzung hebt der weiße Dampf das Papier bis über die Dächer. Beide Aufnahmen zeigen denselben Spielschritt 308 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Der Dampf nahm den Fassaden das ganze Licht. Ein flacherer Einfallswinkel, hellere Schatten und eine durchsichtigere Wolke erhalten die Details.
2. Die Skyline verschwand in einer blauen Wand. Dünnerer Dunst und höhere Wolken geben ihr wieder Tiefe.
3. Auf den Dächern standen glatte Klötze. Lüftergitter, Brüstungen und Leitungen zeichnen sich jetzt ab.
4. Die Flügel erschienen grau. Warmes Papier hebt sich besser vom kühlen Hintergrund ab.
5. Beim Aufstieg wurde der Flieger zur Linie, im Sinkflug rutschte er an den Rand. Die Kamera berücksichtigt die Steigrate.

### Drei weitere Durchgänge

**Runde 1**

- Beim Ausrollen tauchte die Kamera unter den Asphalt. Sie richtet sich kurz vor der Landung am Boden aus.
- Vom Aufwind aus war kaum Himmel zu sehen. Der Blick hebt sich mit dem Flieger.
- Taxis gerieten ineinander. Die Autos fahren versetzt auf den beiden Achsen des Rasters.

**Runde 2**

- Der Flieger berührte im Dampf fast den unteren Bildrand. Die Kamera kippt ein Stück zurück.
- Die Außenfalten verschwanden im Sonnenlicht. Zwei feine Drucklinien markieren die Kante.
- Am Boden war der Gehweg eine einzige Fläche. Bordsteine und Fugen gliedern die Platten.

**Runde 3**

- Die Wassertürme wirkten glatt. Dunkle Nähte und Metallringe gliedern nun die Fässer.
- Die Baumkronen schienen zu schweben. Schräge Äste verbinden sie mit dem Stamm.
- Ein Wolkenband schnitt durch die Turmspitzen. Es zieht nun höher am Horizont entlang.

## Prüfung und Grenzen

Die Flugprobe startet vom Tisch, steigt im Dampf von 32 auf 41 Meter, kurvt über die Dächer am Park und endet nach drei Querstraßen. Eine zweite Landung prüft den Rekord nach dem Neustart. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs fensterflug-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 59,4 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,7 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Kronen und Stämme verwenden Instanzen. Entfernte Taxis und Dampfteilchen verschwinden aus der Berechnung.

Manhattan ist frei gezeichnet. Nach zehn Blöcken wiederholt sich das Straßenraster. Die Kollisionen berücksichtigen Hauskörper und Boden, die Aufbauten, Bäume und Autos dienen als Kulisse.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
