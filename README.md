# UNIVERSAL CREATOR X — Professional Foundation

This package continues the earlier UCX Phase 1 work. The two original HTML files are preserved unchanged in `legacy/` for rollback/reference.

## Start
1. Keep the folder structure intact.
2. Open `index.html` through a static web server or a hosting service such as GitHub Pages. The 3D engine is loaded as ES modules from jsDelivr, so an internet connection is required on first load.
3. On Android, use Chrome and open the hosted page. Add to Home Screen can make it feel app-like. A later Capacitor wrapper can package the web app as an Android app.

## Included working foundation
- Light responsive UCX dashboard and separate studio navigation.
- Real Three.js WebGL scene viewport with orbit/pan/zoom controls.
- Add cube, sphere, cylinder, plane, cone, torus, point light and camera.
- Scene hierarchy, select, move, rotate, scale, visibility, delete and Inspector edits.
- Local autosave, manual save, JSON export/import.
- Legacy import migration for both earlier UCX project data formats where their fields are available.
- Keyframe pose capture and timeline listing.
- GLB/GLTF import/export libraries are staged for the next asset-pipeline connection; this release does not claim full mesh-editing, rigging, physics simulation, video rendering, cloud GPU, or external AI.
- Hindi/English AI Guide is local explanatory guidance, not a connected generative AI service.

## Important honest limits
This is a professional foundation, not a finished replacement for Unreal Engine, Blender, DaVinci Resolve or Photoshop. Studios have their own navigation and connected project context; several advanced workflows are marked Planned or Integration rather than represented as completed. WebGL needs a compatible browser and internet access for the CDN modules. Do not delete the `legacy/` folder until the updated project has been checked on your device.

## Upgrade safety
The original files are preserved as backups. UCX saves the active scene in browser storage and exports portable `.ucx.json` backups. Export before major edits.
