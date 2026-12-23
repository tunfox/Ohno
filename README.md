# OhWeh

*Früher „OHNO!“. Die Adresse bleibt gleich.*

Ablegespiel für 1–8 Personen an **einem** Handy (Pass-and-Play) – allein gegen Bots oder reihum, freie Plätze übernehmen Bots; Ansagen und Sprüchen in Deutsch, Englisch, Spanisch und Französisch. Zwei Kartendesigns: **Bauhaus** und **Jung**, Farbsymbole für Menschen mit Rot-Grün-Schwäche.

**Spielen:** https://tunfox.github.io/Ohno/

Auf der Startseite auf **„Auf den Home-Bildschirm“** tippen: Android installiert OhWeh direkt als App, auf dem iPhone zeigt der Knopf die drei Schritte in Safari. Danach startet das Spiel wie eine App – auch offline.

## Mehrere Geräte

Ein Gerät ist der **Tisch** (z. B. ein iPad): Es zeigt Zieh- und Ablagestapel, wer dran ist und wie viele Karten jeder hat, und spricht die Ansagen. Alle anderen treten per **QR-Code oder Raumcode** mit ihrem Handy bei – iPhone und Android gemischt, bis zu 8 Spieler, auch mehrere pro Handy, freie Plätze mit Bots.
Die Verbindung läuft direkt zwischen den Geräten (WebRTC), vermittelt über den kostenlosen PeerJS-Dienst – dafür braucht jedes Gerät beim Verbinden kurz Internet (z. B. über den Hotspot des Tisch-Geräts).
**Kein Gast-WLAN:** Gast- und Hotel-WLANs trennen die Geräte meist voneinander (Client-Isolation), dann kommt keine Verbindung zustande. Stattdessen Heim-WLAN, mobile Daten oder den Hotspot des Tisch-Geräts nutzen.

## Anleitung und Vergleich

Spielanleitung mit FAQ: [Deutsch](https://tunfox.github.io/Ohno/anleitung/) · [English](https://tunfox.github.io/Ohno/en/how-to-play/) · [Español](https://tunfox.github.io/Ohno/es/como-jugar/) · [Français](https://tunfox.github.io/Ohno/fr/regles/)

Vergleich mit UNO!™-App und Four Colors: [Deutsch](https://tunfox.github.io/Ohno/vergleich/) · [English](https://tunfox.github.io/Ohno/en/comparison/) · [Español](https://tunfox.github.io/Ohno/es/comparativa/) · [Français](https://tunfox.github.io/Ohno/fr/comparatif/)

Das Spiel startet in der Sprache des Browsers; `?lang=de|en|es|fr` wählt sie fest, `#ein-handy` bzw. `#mehrere` öffnet den passenden Reiter.

## Datenschutz

Die Seite zählt Aufrufe und Spielstarts anonym mit [GoatCounter](https://www.goatcounter.com). Nach Angabe von GoatCounter werden dabei keine IP-Adressen oder anderen personenbezogenen Daten gespeichert, nur zusammengefasste Zahlen. Gezählt wird nur auf tunfox.github.io, nicht in Kopien des Spiels.

## Lizenz

© 2026 tunfox – lizenziert unter [Creative Commons Namensnennung 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.de).
Teilen und Bearbeiten erlaubt, auch kommerziell, wenn „tunfox“ genannt, die Lizenz verlinkt und auf Änderungen hingewiesen wird.

Nicht von dieser Lizenz erfasst: die Schriften Jost, Outfit und Bowlby One (SIL Open Font License, geladen über Google Fonts).
