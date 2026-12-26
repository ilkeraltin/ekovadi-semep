# Local dependencies

All runtime dependencies are stored here so the game can start without network access.

- Three.js 0.160.0 uses the official classic browser build from the pinned npm package. It exposes `THREE` and supports opening the game with `file://`. Its upstream deprecation warning is preserved. The license is in `THREE-LICENSE.txt`.
- Nunito variable normal, weights 200–1000, comes from `@fontsource-variable/nunito` 5.2.7. Latin and Latin Extended subsets include Turkish characters. The SIL Open Font License is in `NUNITO-LICENSE.txt`.
- `fonts.css` adapts the package CSS to local filenames and retains its Unicode ranges. Load it with `<link rel="stylesheet" href="vendor/fonts.css">` and use font family `Nunito`.
- `sources.json` records exact download URLs and SHA-256 values for the unmodified upstream files.

Use `<script src="vendor/three.min.js"></script>` before the game script. The game script uses the global `THREE` variable and requires no module import.

Run `python3 tools/build-offline.py` from the project directory to produce a self-contained HTML file. The builder embeds local CSS, fonts, images, JavaScript and license notices and makes no network requests.
