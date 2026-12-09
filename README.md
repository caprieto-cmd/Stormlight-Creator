# Cosmere Companion · Portal v1.0

Unofficial fan project for the Cosmere RPG. Portal bilingüe ES/EN. Stormlight Creator v3.0.8 is included as the approved, unchanged PWA module. Mistborn, Player Sheet and Session Manager are placeholders until integrated.

## Install on the existing GitHub repository

1. Back up the character library using Stormlight's library backup on each device that has characters. Keep the downloaded JSON outside the repository.
2. Extract the complete ZIP. Upload its **contents** to the repository root, not the enclosing directory or the ZIP file. Keep the existing repository name and Pages URL to preserve the origin. Merge `Stormlight-Creator/` and `portal-icons/` as folders. The root `index.html` becomes the portal; `Stormlight-Creator/index.html` is the original PWA and must remain in that folder. The root `service-worker.js` is a NEW portal worker, distinct from the module worker. Keep `.nojekyll` at the root (already present in the user's latest screenshot). Do not remove any of the four module icons or its root Apple icons.
3. Commit and wait for GitHub Pages deployment (Settings → Pages, main, / (root)). Open the existing Pages root. Click Abrir creador / Open creator. Stormlight should open at `Stormlight-Creator/`, with its original UI.
4. If the old Stormlight page keeps appearing at the root, allow the old worker to detect the update while connected, close all tabs/windows using the old app, and reopen. The new root worker removes only the old root Stormlight cache, not the child module cache or localStorage. Do not clear site data. If needed, back up first and re-add the Home Screen shortcut from the desired address; its prior icon/title may persist. Test the new nested module URL online before testing offline.
5. Verify the library. Within the same normal browser origin, localStorage is shared across paths and the Stormlight keys are unchanged. iOS installed web apps may have isolated storage, so restore a saved JSON backup if the library is empty. No cloud synchronization is provided.
6. For iOS, optionally install the portal from the repository root or Stormlight directly from its nested URL via Safari → Share → Add to Home Screen. Install/visit the nested module while online until its own offline status is ready. The portal's offline status confirms only the portal cache. Then test both in airplane mode. The portal and module are separate workers; a fresh offline portal alone cannot install an unvisited module. In normal Safari, use Back to return to the portal; Stormlight's interface is unchanged. The standalone Stormlight icon opens the creator directly.

## Structure
```
index.html                  # portal
manifest.webmanifest       # portal PWA
service-worker.js           # portal-only cache + old-root cache migration
portal-icons/               # original portal artwork
.nojekyll
.gitignore
README.md
Stormlight-Creator/
    index.html              # original approved application
    manifest.webmanifest
    pwa.js
    service-worker.js
    icons/
    apple-touch-icon*.png
    README.md
```

All links are relative to the deployed repository. No external network dependencies in the portal. The portal uses original SVG landscape illustrations and orbital mark; typography uses locally available Trirong/Source Sans 3 if present, otherwise system fonts. The modules are not modified. Before publicly distributing the existing Stormlight assets, verify the applicable rights and fan-content policy.

## Validation
- Switch ES/EN, reload; the last selection should persist.
- Verify only Stormlight is actionable; future modules have no broken links.
- Open Stormlight, check existing characters (restore backup if needed), and export a PDF.
- Test both portal and Stormlight offline after their respective workers have installed.
- Confirm iPhone/iPad icons, mobile layout and no horizontal scrolling.

Browser navigation was blocked by the test environment; DOM rendering, language controls and responsive layout were tested using Chromium with simulated localStorage. Actual GitHub deployment and physical mobile testing remain pending. No live GitHub changes were made.
