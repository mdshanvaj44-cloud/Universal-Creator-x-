# UNIVERSAL CREATOR X — Phase 1 Foundation

A responsive, mobile-friendly 3D scene editor foundation. This is an honest Phase 1 implementation, not a claim that every planned professional module is already complete.

## Run

1. Extract the ZIP.
2. Open `index.html` in a modern browser while connected to the internet. Three.js and its controls load from public CDNs.
3. For the most reliable experience, serve the folder through any static web host (for example GitHub Pages) and open the resulting HTTPS page.

The editor uses browser WebGL. If the device/browser does not support WebGL or the CDN is blocked, the 3D viewport cannot start.

## Working in this phase

- Responsive workspace layout with navigation between studio areas.
- Three.js 3D viewport, orbit camera, grid, lighting and shadows.
- Add cube, sphere, cylinder, ground plane and point light.
- Select objects in the viewport or hierarchy; rename, hide/show and delete.
- Move, rotate and scale using transform gizmos (W/E/R shortcuts).
- Edit position, rotation, scale and color in the inspector.
- Save/load the active scene in local browser storage.
- Export and import `.ucx.json` scene files.
- Basic keyframe marker capture in the timeline (not yet a full animation playback system).

## Current limits

Game export, physics simulation, full mesh editing/sculpting, character rigging, film/video editing, cloud sync/rendering and AI provider integration are not implemented in this Phase 1 foundation. The other studio pages are connected roadmap surfaces, not fake working editors. AI/cloud features require separately configured services and credentials.

## Project structure

- `index.html` — application shell
- `css/style.css` — responsive visual system
- `js/app.js` — scene, editor interactions, persistence and navigation
