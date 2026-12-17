# Universal Creator X — Professional Edition (Build 2.1)

UCX is a local-first, responsive creative-workspace foundation. It brings several creative workflows into one project shell and shares a 3D scene and project data between the applicable studios. It is original project code, not a repackaged Unreal, Unity, Blender, DaVinci Resolve, or Photoshop product.

## Included working features

### Core workspace
- Light responsive dashboard and separate Game, 3D Modeling, Animation, Film, Graphic Design, Asset Library, and Settings entry points.
- Project naming, local browser save, recent-project display, JSON backup/export and JSON import.
- Undo/redo snapshots, keyboard shortcuts, touch-friendly layout, toast feedback, and an offline rule-based workflow guide.

### 3D scene foundation
- Real Three.js WebGL scene, perspective camera, lighting, ground, and grid.
- Add cube, sphere, cylinder, cone and plane primitives.
- Scene hierarchy, object selection, rename, visibility, deletion and duplication.
- Inspector editing for position, rotation, scale and base material color.
- Viewport selection, orbit, zoom, basic drag movement, focus and grid toggle.
- OBJ geometry export and asset listing.

### Animation foundation
- Per-object transform keyframe capture for position, rotation and scale.
- Timeline key markers and interpolated playback between recorded keyframes.

### Game prototyping foundation
- Shared 3D scene and a lightweight gravity/floor preview. This is a simple prototype simulation, not a production physics engine.
- Game design notes stored locally.

### Film planning foundation
- Shot board with editable shot names, camera/action notes and status values.
- Local script and direction notes; camera marker primitive for blocking.

### 2D design foundation
- Touch/mouse freehand canvas, color selection, rectangle and circle tools, text placement, clear and PNG export.

## Run
1. Keep the folder structure unchanged: `index.html`, `css/style.css`, `js/app.js` and the support files must remain together.
2. Open `index.html` in a modern browser or serve the folder through a local/static web server.
3. WebGL and internet access are required on first load because Three.js currently loads from jsDelivr CDN.
4. Save locally and regularly export `.ucx.json` backups. Browser storage can be cleared by the operating system or browser.

## Honest scope boundary
This is a substantially expanded, functional web-based creator foundation. It is **not** a complete professional-grade replacement for the named industry engines. Not included yet: full vertex/edge/face mesh editing, sculpting, UV unwrapping, rigging, character systems, production physics/collision solver, visual scripting, game compilation/export, multi-track video/audio editing, advanced color grading/VFX, connected generative AI, autonomous AI cursor control, cloud collaboration/GPU rendering, or a signed Android APK. The built-in guide is local rule-based help and does not call a generative AI service. The design canvas is a 2D raster canvas, not a full vector graphics package.

## Android
See `ANDROID_PACKAGING.md`. The source is responsive and has a Capacitor configuration, but it is not itself an APK. Android packaging requires Node.js, Android SDK/Studio, dependency installation, a native build, and signing. A fully offline Android build should bundle Three.js locally.

## Files
- `index.html` — application shell and studio navigation
- `css/style.css` — responsive light UI
- `js/app.js` — application state, 3D scene, editing tools, persistence and studio workflows
- `manifest.webmanifest` — web app metadata
- `package.json` / `capacitor.config.json` — dependency and future Android wrapper configuration
- `ANDROID_PACKAGING.md` — packaging requirements and steps
