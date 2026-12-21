# GAIA NEXUS Dreamscape — Gate 3

Independent Vite/React/Three.js source reconstruction based on `artifacts/godsgift/ANALYSIS-GODSGIFT-332.md`.

**Preservation boundary:** the original `gaia-nexus-godsgift.html` (reported 368,879 bytes; SHA-256 `b209846ce360e3cd252d91ff84b2e4c1566ede32c064aa9ae2b381b69cfd4965`) is referenced by `ARTIFACT-POINTER.md` but its body was not available in the repository or Library during this build. This is not a byte-for-byte de-minification and does not claim exact recovery of the original React tree or handlers.

Features: React 18 + Vite + Three.js orbital visualization; lucidity/warp/emissive/palette controls; read-only GitHub commit metadata; source/commit hyperlinks; browser-local SHA-256 predecessor-linked event trail with JSON export. No GitHub write token, remote ledger writes, or execution of fetched source code.

Run: `npm install && npm run dev`. Build: `npm run build && npm run preview`. Edit `SOURCES` in `src/App.jsx` to configure repositories.
Source metadata refreshes on startup, on demand, and every five minutes while the page remains open.
