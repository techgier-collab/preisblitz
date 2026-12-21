# Preisblitz ⚡

**Preis-Angebot in 30 Sekunden** für Umzug, Entrümpelung und Haushaltsauflösung.

**Preis-Angebote für Umzug, Entrümpelung und Haushaltsauflösung in wenigen Minuten: Raum scannen, Details eindrehen, Angebot als PDF herunterladen.**

Preisblitz ist ein kostenloses Open-Source-Werkzeug für Handwerker, Umzugs- und Entrümpelungsfirmen und für ihre Kunden. Es läuft komplett im Browser, auf dem Handy und am PC, ohne Installation.

> Status: **Beta**. Alles ist kostenlos. Alle Daten bleiben im Browser des Nutzers (mit Datensicherung zum Herunterladen). Konten, echte Abos und Kundenanfragen zwischen verschiedenen Geräten kommen mit Version 2.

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
- **Als App installierbar** (PWA) und offline nutzbar
- **Datensicherung** zum Herunterladen und Wiederherstellen
- **Kurze Einführung** beim ersten Start
- **Sofort-Preis in 30 Sekunden:** drei Fragen, sofort ein Preisrahmen
- **Preisvergleich** (günstig, Durchschnitt, teuer) und **Spartipps** mit Ersparnis in Euro
- **Material dazukaufen:** Kartons, Klebeband, Luftpolsterfolie als eigener Posten
- **Mehrsprachig:** Kundenbereich auf Deutsch, Englisch, Türkisch, Arabisch (von rechts nach links) und Polnisch

### Für Unternehmen
- **Firmen-Verifizierung** mit Gewerbeanmeldung, Steuernummer, Betriebshaftpflicht, Ausweis und Anzeige nach § 53 KrWG
- **Gewinn-Rechner:** Selbstkosten plus Gewinnaufschlag
- **Firmenprofil** mit Logo und Firmenfarbe in Angebot und PDF
- **Eigene Preisliste**
- **Rechnung mit 1 Klick** (fortlaufende Nummer, Umsatzsteuer oder Kleinunternehmer)
- **E-Rechnung (XRechnung 3.0, UBL)** für Rechnungen an Firmenkunden
- **Vorher-Nachher-Fotos** pro Auftrag, auch im Auftragszettel
- **Kundenliste** mit Status, Zahlungserinnerung, Bewertung anfragen, CSV-Export
- **Kundenanfragen aus der Region**, **Team**, **Terminkalender**, **Tagesroute in Google Maps**
- **Auftragszettel als PDF**, **Fuhrpark**, **Nachkalkulation** und **Statistiken**
- **Kunden-Link:** Angebot als Link schicken, der Kunde nimmt es mit Name an (ohne Server, alles steckt im Link)
- **Eigene Firmenseite mit QR-Code** für Visitenkarte, Auto oder Flyer
- **Empfehlungs-Codes** mit Rabatt für Neukunden
- **Nachfassen:** Hinweis auf Angebote, die seit 3 Tagen offen sind
- **Textvorlagen** für WhatsApp und E-Mail, **„Bin unterwegs“** mit Ankunftszeit
- **Zeiterfassung** pro Auftrag, direkt in die Nachkalkulation

## Ausprobieren

1. Diesen Ordner herunterladen (grüner Button **Code** → **Download ZIP**) und entpacken.
2. `index.html` im Browser öffnen. Fertig.

Oder direkt die **Live-Demo** öffnen: https://techgier-collab.github.io/preisblitz/

## Technik

- Eine einzige Datei `index.html` mit HTML, CSS und JavaScript, keine Installation, kein Build
- PDF-Erzeugung mit [jsPDF](https://github.com/parallax/jsPDF), lokal im Ordner `vendor/`
- QR-Codes mit [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT), lokal im Ordner `vendor/`
- Schriften lokal im Ordner `fonts/` (keine Verbindung zu Google Fonts)
- `manifest.json` und `sw.js` machen die Seite installierbar und offline nutzbar
- Bilder im Ordner `bilder/`

## Mitmachen

Ideen, Fehler und Verbesserungen sind willkommen. Einfach ein **Issue** eröffnen oder einen **Pull Request** schicken.

## Hinweis

Die Standardpreise im Rechner sind Richtwerte, abgeleitet aus üblichen Marktpreisen in Deutschland (Stand Dez. 2026, u. a. Ratgeber von ImmoScout24, Immowelt, meister-job, trustlocal). Sie ersetzen kein verbindliches Angebot; Firmen können eigene Preise hinterlegen. Rechnungsvorlagen und rechtliche Angaben vor dem echten Einsatz bitte von einer Steuerberatung prüfen lassen.

## Lizenz

[MIT](LICENSE): Jeder darf den Code nutzen, verändern und weitergeben, auch kommerziell, solange der Lizenzhinweis erhalten bleibt.

---

*English:* **Preisblitz** is an open-source quote calculator for moving, clearance and junk-removal businesses in Germany: room scan with AI, inventory, regional pricing, PDF quotes and invoices, customer list, team calendar and more. Open `index.html` in any browser.


## Kontakt

Fragen, Ideen oder Fehler gefunden? Schreib an **preisblitz1@gmail.com** oder öffne ein Issue hier auf GitHub.
