# Universal Creator X — Prototype v0.1

## Included
- Responsive Hindi-first dashboard
- Real Three.js 3D viewport
- Orbit camera controls
- Add/select/move/rotate/scale 3D objects
- Procedural starter city/coast/hills layouts
- Basic terrain regeneration
- Object inspector and scene hierarchy
- Local browser save and JSON export
- Basic Hindi command helper (rule-based, not connected to an AI API)

## Run
This project uses ES modules and imports Three.js from jsDelivr. Open it through a local web server (not file://).

If you have Python:
    python -m http.server 8000

Then open:
    http://localhost:8000

On Android, use a code editor/hosting environment that can serve the folder as a website, or deploy the folder to a static host.

## Important limitations
This is a working foundation/prototype, not a GTA-scale engine. The generated city is procedural blockout geometry. Cloud GPU rendering, real AI API integration, advanced terrain, detailed imported assets, physics simulation, NPC navigation, and game export are not included yet.
