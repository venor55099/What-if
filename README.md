# WHAT IF? — The Future Is Your Choice

A bilingual (Arabic / English) city-management decision simulation built with HTML, CSS, and vanilla JavaScript.

## Run locally
1. Download and extract the project.
2. Open `index.html` in a modern browser.
3. Choose a language using the top-right button.

No build tools or server are required.

## Publish on GitHub Pages
1. Create a new repository on GitHub (for example: `what-if-city`).
2. Upload `index.html`, `style.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose branch **main** and folder **/(root)**, then save.
6. Wait for GitHub Pages to publish the site. The public URL will appear in the Pages section.

## Features
- Six decision cycles with three choices each.
- City indicators: budget, happiness, environment, education, and employment.
- Choice-dependent outcomes and delayed consequences.
- Decision history and final city assessment.
- Arabic / English interface with RTL support.
- Automatic progress saving in the browser using `localStorage`.
- Responsive dark futuristic interface.

## Notes
- The simulation is a self-contained educational prototype. It does not use a server or collect personal information.
- Progress is saved in the browser on the current device. Clearing browser storage or using another browser/device will not carry the save over.
- The chart is drawn with the Canvas API, so there is no chart-library dependency.
- Google Fonts are loaded from the internet; system fallback fonts are provided.
