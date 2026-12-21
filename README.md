# Angebotsrechner

**Preis-Angebote für Umzug, Entrümpelung und Haushaltsauflösung in wenigen Minuten: Raum scannen, Details eindrehen, Angebot als PDF herunterladen.**

Der Angebotsrechner ist ein kostenloses Open-Source-Werkzeug für Handwerker, Umzugs- und Entrümpelungsfirmen und für ihre Kunden. Er läuft komplett im Browser, auf dem Handy und am PC, ohne Installation.

> Status: **Prototyp**. Alle Daten bleiben im Browser des Nutzers. Konten, Abos und Kundenanfragen zwischen verschiedenen Geräten brauchen später einen Server.

## Funktionen

### Für alle
- **Raum-Scan:** Foto vom Raum, Laserraster-Animation, KI schätzt Maße, Füllgrad und Inventar
- **Inventarliste pro Raum** mit 16 Gegenständen und Volumen in m³
- **Zahlenräder** für Kartons, Möbel, Etage, Laufweg und Entfernung
- **Preise je Bundesland** (zum Beispiel Bayern teurer als NRW)
- **Wunschtermin** mit Zuschlägen für Samstag, Sonntag und Express
- **Wertanrechnung** für verwertbare Gegenstände
- **Preisrahmen mit Spielraum**, zum Beispiel „849 € – 1.199 €“
- **Einsatzplanung:** Helfer, Stunden, Fahrzeug, Anzahl Fahrten
- **KI-Vorschlag** mit drei fertigen Paketen und **KI-Chat** für Fragen
- **Digitale Unterschrift**, Anzahlung, **PDF-Download**, Teilen per WhatsApp
- **Pflichtfelder** werden rot markiert, wenn sie fehlen
- **Checklisten** für Umzug und Entrümpelung

### Für Unternehmen
- **Firmen-Verifizierung** mit Gewerbeanmeldung, Steuernummer, Betriebshaftpflicht, Ausweis und Anzeige nach § 53 KrWG
- **Gewinn-Rechner:** Selbstkosten plus Gewinnaufschlag
- **Firmenprofil** mit Logo und Firmenfarbe in Angebot und PDF
- **Eigene Preisliste**
- **Rechnung mit 1 Klick** (fortlaufende Nummer, Umsatzsteuer oder Kleinunternehmer)
- **Kundenliste** mit Status, Zahlungserinnerung, Bewertung anfragen, CSV-Export
- **Kundenanfragen aus der Region**, **Team**, **Terminkalender**, **Tagesroute in Google Maps**
- **Auftragszettel als PDF**, **Fuhrpark**, **Nachkalkulation** und **Statistiken**

## Ausprobieren

1. Diesen Ordner herunterladen (grüner Button **Code** → **Download ZIP**) und entpacken.
2. `index.html` im Browser öffnen. Fertig.

Oder direkt die **Live-Demo** öffnen: https://techgier-collab.github.io/angebotsrechner/

## Technik

- Eine einzige Datei `index.html` mit HTML, CSS und JavaScript, keine Installation, kein Build
- PDF-Erzeugung mit [jsPDF](https://github.com/parallax/jsPDF)
- Bilder im Ordner `bilder/`

## Mitmachen

Ideen, Fehler und Verbesserungen sind willkommen. Einfach ein **Issue** eröffnen oder einen **Pull Request** schicken.

## Hinweis

Die Preise im Rechner sind Beispielwerte und keine Marktpreise. Rechnungsvorlagen und rechtliche Angaben vor dem echten Einsatz bitte von einer Steuerberatung prüfen lassen.

## Lizenz

[MIT](LICENSE): Jeder darf den Code nutzen, verändern und weitergeben, auch kommerziell, solange der Lizenzhinweis erhalten bleibt.

---

*English:* **Angebotsrechner** is an open-source quote calculator for moving, clearance and junk-removal businesses in Germany: room scan with AI, inventory, regional pricing, PDF quotes and invoices, customer list, team calendar and more. Open `index.html` in any browser.
