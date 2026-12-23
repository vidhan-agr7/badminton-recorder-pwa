# Badminton Match Recorder

A web app for recording badminton rallies courtside and reviewing how players play.

## Features
- One tap on the court records a shot
- Singles and doubles line and service rules
- Score, serving side and player initials on the court
- CSV export (one match or all) and import of earlier sheets
- Installable PWA that works offline after the first visit

## Built with
HTML, CSS, JavaScript and SVG, with a service worker, web app manifest and Content Security Policy. No framework or server code.

## Run locally
    python3 -m http.server 8000
Then open http://localhost:8000

## Notes
- Data is stored only in your browser. Download the CSV to keep a backup.
- Shot types are guessed from court positions and can be corrected.
- If you edit the script in index.html, update its SHA-256 hash in the Content Security Policy.

Built by Vidhan with AI assistance.
