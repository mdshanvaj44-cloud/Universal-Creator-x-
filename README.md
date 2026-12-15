# UNIVERSAL CREATOR X — Phase 1 Professional Foundation

## Included in this build
- Professional light UI with a navigation rail for Creator Studio, Projects, Asset Library and all planned creator modules.
- Real Three.js WebGL viewport (not a 2D canvas projection), orbit camera, zoom, grid and fullscreen.
- Add Cube, Sphere, Cylinder, Plane, Cone and Torus.
- Select objects in the viewport or scene hierarchy; visibility toggles.
- Move, Rotate and Scale using Three.js TransformControls gizmos.
- Inspector: rename, position, rotation (degrees), scale, material color, delete.
- New scene, local autosave, Save, Undo/Redo, JSON project Import and Export.
- Responsive layout; on narrow portrait mobile screens the workspace is presented in landscape orientation.

## File structure
- `index.html`
- `css/style.css`
- `js/app.js`

## GitHub Pages deployment
Upload the CONTENTS of this folder into the repository root, preserving the `css` and `js` folders. Expected paths:
- `/index.html`
- `/css/style.css`
- `/js/app.js`

Do not upload the ZIP itself as the site root. After committing, open the Pages URL and refresh. If an older cached page remains, open in a private tab or clear that site's cache.

## Important runtime note
The 3D engine and TransformControls are imported from jsDelivr CDN. GitHub Pages must be opened with an internet connection and the CDN must be reachable. This avoids shipping a very large vendored library in this starter ZIP, but means offline-first 3D editing is not included.

## Honest Phase 1 scope
This is a functioning 3D scene-editor foundation. The other Studio navigation entries are roadmap placeholders and are explicitly labelled as not implemented yet. Full game engine physics/build export, mesh editing/sculpting, rigging/animation timeline, film/video editing, image layers, AI service, cloud storage and collaboration are later phases, not claimed as completed in Phase 1.
