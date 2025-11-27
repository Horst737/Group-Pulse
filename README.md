# Group Pulse

Ein einfaches Echtzeit-Abstimmungstool für Gruppensitzungen.

## Features

- **Ready Check**: Teilnehmer signalisieren, dass sie bereit sind weiterzugehen
- **Direction Voting**: Abstimmung über die Richtung der Session
  - **Energy Mode**: Vordefinierte Optionen (🔥 Deeper / 🌊 Flow / ☀️ Lighter)
  - **Custom Mode**: Eigene Optionen eingeben

## Links

- **Teilnehmer**: `https://dein-projekt.glitch.me/`
- **Facilitator**: `https://dein-projekt.glitch.me/facilitator`

## Setup auf Glitch (5 Minuten)

### Schritt 1: Account erstellen
1. Gehe zu [glitch.com](https://glitch.com)
2. Klicke "Sign up" (rechts oben)
3. Registriere dich mit Email oder Google

### Schritt 2: Neues Projekt erstellen
1. Klicke "New project" (rechts oben)
2. Wähle "glitch-hello-node"
3. Warte kurz bis das Projekt geladen ist

### Schritt 3: Dateien ersetzen
Im linken Panel siehst du die Dateien. Ersetze sie wie folgt:

**package.json** - Klicke drauf und ersetze den GESAMTEN Inhalt mit:
```json
{
  "name": "group-pulse",
  "version": "1.0.0",
  "description": "Real-time polling tool for group healing sessions",
  "main": "server.js",
  "scripts": {
    "start": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "socket.io": "^4.7.2"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

**server.js** - Klicke drauf und ersetze den GESAMTEN Inhalt mit dem Code aus der Datei `server.js` in diesem Projekt.

### Schritt 4: Public Ordner erstellen
1. Klicke auf das Plus-Symbol neben "Files"
2. Wähle "New folder"
3. Nenne den Ordner `public`

### Schritt 5: HTML Dateien erstellen
1. Klicke auf den `public` Ordner
2. Klicke auf das Plus-Symbol → "New file"
3. Nenne die Datei `participant.html`
4. Kopiere den Inhalt aus `public/participant.html`

Wiederhole für:
- `facilitator.html`

### Schritt 6: Fertig!
- Glitch installiert automatisch die Dependencies
- Klicke oben auf "Preview" → "Open preview pane" oder "Preview in a new window"
- Dein Link ist: `https://DEIN-PROJEKT-NAME.glitch.me`

## Benutzung

### Vor der Session
1. Öffne `/facilitator` in deinem Browser
2. Kopiere den Teilnehmer-Link
3. Teile ihn im Zoom-Chat

### Während der Session
1. **Ready Check**: Teilnehmer klicken "I'm Ready", du siehst den Zähler steigen
2. **Richtungswahl**: 
   - Im Energy Mode: Teilnehmer wählen zwischen Deeper/Flow/Lighter
   - Im Custom Mode: Du gibst eigene Optionen ein
3. **Reset**: Nach jedem Block die Zähler zurücksetzen

### Tipps
- Teilnehmer können ihre Stimme ändern (die letzte zählt)
- Du kannst jederzeit zwischen Energy und Custom Mode wechseln
- Das Tool funktioniert auf Handy und Desktop

## Hinweis zu Glitch Free Tier

- Die App "schläft" nach 5 Minuten Inaktivität
- Beim ersten Klick wacht sie auf (dauert 5-10 Sekunden)
- Während der Session bleibt sie aktiv, solange Verbindungen bestehen

## Support

Bei Fragen: Einfach in einer neuen Session nachfragen!
