# Cosmere Companion · Stormlight Creator v3.0.8 PWA

Installable web edition of the approved v3.0.8 character creator. It uses the same five original application scripts, including the rules engine, PDF exporter, local character library, localization and dice system. No build step, server backend, account or external runtime dependency is needed.

## Before publishing

This is an unofficial fan project containing embedded RPG content, artwork and character sheet resources. No redistribution license for third-party material is asserted or granted by this package. Confirm the relevant permissions before uploading to a public repository or publishing the site. GitHub Pages on ordinary personal accounts publishes a publicly reachable site; a private repository is not necessarily a private Pages site. Do not upload character JSON, library backups, or source handbooks. The blank sheets are already embedded in the application; no separate PDFs are required.

## Deploy using GitHub Pages

1. Extract the ZIP on your Windows PC. Create a GitHub repository (suggested name: `stormlight-creator`). Choose visibility consistent with your distribution permissions. Public repositories support Pages on GitHub Free. If permission to publish is uncertain, do not deploy publicly.
2. In the repository, upload the **contents** of the extracted folder, not the ZIP or an additional enclosing folder. Keep the `icons/` directory intact. `index.html`, `manifest.webmanifest`, `service-worker.js` and `pwa.js` must all be at the repository root. Ensure the empty `.nojekyll` file is present (create it using Add file if the upload interface omits it). Commit to `main`.
3. Open **Settings → Pages**. Under Build and deployment select **Deploy from a branch**, then `main` and `/(root)`. Save. GitHub provides the deployed URL when the site is published. For a project repository it will typically look like `https://YOUR-USERNAME.github.io/stormlight-creator/`.
4. Open the HTTPS URL in a browser and check the library. The sidebar status should change from “Preparing offline mode…” to “App ready offline” (or its Spanish equivalent).

## Install on iPad or iPhone

1. Open the deployed URL in Safari while connected to the internet.
2. Use Share → Add to Home Screen. Turn on **Open as Web App** if presented, and select Add.
3. Open the new Stormlight icon while online. Wait for the offline-ready status **inside the installed app**. Safari and the installed app can have separate storage, so do not assume opening Safari alone has cached the installed copy.
4. Close and reopen the app in airplane mode (make sure Wi-Fi is also off). Verify that the library and creation windows work.

On Android, open the URL in Chrome and use its menu to install the app or add it to the home screen, if offered. Open the installed copy while online before testing offline.

## Move existing characters

Export a library backup from the desktop HTML. Transfer the JSON to the mobile device (e.g. via Files), then choose Restore backup in the installed app. Individual JSON characters can also be imported. The local library is not synced between PC, Safari, installed app or other devices. Restore replaces the target library, so back it up first. Keep backups outside the app because storage can be cleared or evicted by the browser/OS. Do not commit these files to GitHub.

## Acceptance checklist on a physical device

- [ ] Icon launches a standalone window.
- [ ] Offline-ready status appears after opening the installed app online.
- [ ] Airplane-mode relaunch loads the application.
- [ ] Import a JSON and reopen the library after closing the app; the character remains.
- [ ] Create a character and edit a section; changes survive an offline relaunch.
- [ ] Switch ES/EN, verify the preference is retained.
- [ ] Download the character PDF and both blank sheets offline; save/open them using Files or the share sheet.
- [ ] Export a character JSON and library backup offline; verify files can be reimported.
- [ ] Check the dice tray and a level advancement; compare against the desktop version.

## Maintenance and updates

Keep the same site URL so the app can continue to use its existing local storage. Before replacing files, export a library backup. When updating any cached asset, change the release suffix in `service-worker.js` (the `CACHE` constant) as well. The new worker precaches the replacement app and normally waits until all old app windows/tabs have closed. Reopen online to activate the update, verify the offline-ready status and repeat the offline test. The worker deletes only outdated caches with its own repository scope; it does not clear localStorage or other application caches. Do not rename the repository without planning a backup/restore.

## Repository files

- `index.html`: complete approved creator, with PWA metadata, safe-area CSS and registration script added.
- `manifest.webmanifest`: app name, standalone mode, relative start URL and icon metadata.
- `service-worker.js`: versioned offline application cache.
- `pwa.js`: worker registration, update and readiness indicator.
- `icons/`: existing application logo prepared in the required sizes, including Apple and maskable icons.
- `.nojekyll`: serve the static files without Jekyll processing.
- `.gitignore`: excludes local JSON/PDF backups and ZIPs from normal Git staging (still check any manual web upload).

## Verification status

22 simulated service-worker/manifest assertions passed; the five original inline application scripts are byte-identical to v3.0.8 and the two new JS files pass syntax checks. Live browser navigation was blocked in the test environment, so real service-worker installation, Safari PDF downloads and physical mobile/offline testing remain pending. This is a deployment-ready package, not a deployed or device-certified app.

Official setup references:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios
