# Android packaging path

This source project is a responsive web application, not an APK. A real Android package needs the Android toolchain and a build machine.

## Build on a computer
1. Install a current Node.js LTS release and Android Studio with the Android SDK.
2. In the project directory run `npm install`.
3. Create a `www` directory and copy `index.html`, `css/`, `js/`, and `manifest.webmanifest` into it.
4. Run `npx cap add android` once, then `npx cap sync android`.
5. Run `npx cap open android`, configure signing in Android Studio, and build a debug APK for testing or a signed release APK for distribution.

## Important
- This repository does not contain an APK, Android SDK, Gradle wrapper, signing key, or a prebuilt native project.
- The current Three.js script is loaded from a CDN. For a fully offline APK, install the `three` package, bundle it locally, and change the script reference in `index.html` to the bundled file before packaging.
- Test touch gestures, memory use, file import/export, and WebGL on the target phone before release.
