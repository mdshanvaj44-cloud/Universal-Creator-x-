# UNIVERSAL CREATOR X — Phase 1 (Rebuilt)

A standalone, dependency-free first-phase scene editor. All CSS and JavaScript are embedded in `index.html`; it does not load Three.js or other external libraries. This avoids the missing stylesheet/script issue seen in the previous GitHub Pages deployment.

## Features
- Landscape-first workspace. On portrait mobile browsers, the app UI rotates itself into a landscape layout using CSS; no manual device rotation is needed.
- Add Cube, Sphere, Cylinder and Plane objects.
- Scene hierarchy and object selection.
- Select, Move, Rotate and Scale tool selection; drag selected objects to move in the viewport; precise XYZ values in Inspector.
- Object rename and material color.
- Orbit camera by dragging empty viewport; zoom by wheel or pinch; reset view and grid toggle.
- Undo/redo for scene edits, delete objects.
- Local-device save/autosave, JSON export/import.
- PWA manifest requests landscape orientation when installed; service worker enables basic offline caching after first successful load.

## GitHub Pages deployment
1. Extract the ZIP.
2. Upload `index.html`, `manifest.webmanifest`, `sw.js`, and `README.md` into the root of the GitHub repository (same folder level).
3. Commit changes. Keep the filenames exactly as shown.
4. Open the GitHub Pages URL and refresh. If an older version remains cached, clear that site's browser storage/cache once or change the CACHE name in `sw.js`.
5. For app-like launch and OS-level landscape preference on Android, use the browser menu → Add to Home screen / Install app, then launch the installed UCX icon. Browser orientation policies differ; portrait browsers are handled by the in-page landscape layout.

## Limitations of Phase 1
This is a lightweight custom canvas 3D-style editor, not a full game engine or Blender replacement. Rotation and scale are edited numerically in the Inspector; Move also supports viewport dragging. Full mesh editing, sculpting, physics simulation, animation timelines, video rendering, cloud sync, and AI APIs belong to later phases and are not represented as completed features.
