# Core Revision (GitHub Pages copy)

Upload all files in this folder to the root of a GitHub repository, then
Settings > Pages > Deploy from a branch > main / (root).
The site works offline after the first visit and can be installed
("Add to Home Screen" on phones, the install icon in Chrome/Edge).
To update: replace index.html and bump the version name in sw.js (core-revision-v1 -> v2).

`src/app.html` is the editable source; `src/build.py` inlines KaTeX 0.16.11 so the page works with no internet.
