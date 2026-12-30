# Reaktionstrainer

Achtzehn kurze Übungen für Reaktionszeit, schnelle Entscheidungen, Augen und Hand-Auge-Koordination. Läuft im Browser am PC und am Handy.

## Starten

`index.html` herunterladen und im Browser öffnen. Es muss nichts installiert werden. Nur die Schriftart kommt aus dem Internet, ohne Verbindung wird eine Ersatzschrift benutzt.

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

Alles steckt in `index.html`: Gestaltung, Übungen und Auswertung. Die Übungen stehen im Array `G`, die Trainingsziele in `GOAL` und die Auszeichnungen in `BADGE`.
