# Reaktionstrainer

Achtzehn kurze Übungen für Reaktionszeit, schnelle Entscheidungen, Augen und Hand-Auge-Koordination. Läuft im Browser am PC und am Handy.

## Starten

https://reptileog.github.io/reaktionstrainer/ öffnen.

Als App installieren: in Chrome oder Edge auf „App installieren“ tippen (oder im Browsermenü), auf dem iPhone in Safari über Teilen und „Zum Home-Bildschirm“. Danach startet der Trainer in einem eigenen Fenster und läuft auch ohne Internet.

## Übungen

| Bereich | Übungen |
|---|---|
| Reaktion | Startlicht, Startschuss, Los oder Stopp |
| Entscheidung | Pfeilwahl, Farbfalle, Regelwechsel, Notbremse |
| Augen | Randblick, Zahlensuche, Verfolgung, Gegenblick, Alle im Blick |
| Hand und Auge | Zielscheiben, Ziellinie, Fallende Scheiben, Bewegte Ziele, Zwei Hände |
| Finale | Blitzmix |

Jede Übung gibt es auf den Stufen Normal, Schnell und Extrem. Auto wählt die Stufe nach deinen letzten Ergebnissen.

## Speicherung

Die Ergebnisse liegen im Browser (localStorage) und bleiben auf dem jeweiligen Gerät. Als Claude-Artefakt geöffnet, gleicht die Seite den Stand zusätzlich mit dem eigenen Konto ab.

## Aufbau

Gestaltung, Übungen und Auswertung stecken in `index.html`. `manifest.webmanifest`, `sw.js` und `icons/` machen daraus eine installierbare App, die offline läuft. Die Übungen stehen im Array `G`, die Trainingsziele in `GOAL` und die Auszeichnungen in `BADGE`.
