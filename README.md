# Jagadeeswar Merugumala — Cinematic Portfolio

Open `index.html` in a modern browser. Keep the `assets` folder beside it.

The opening profile screen links to the portfolio and its sections. Explore the skill categories, select project cards for details, and use the résumé buttons to open or download the supplied PDF.

## Files

- `index.html` — portfolio content
- `style.css` — responsive styling
- `script.js` — navigation, skill selection and project dialogs
- `assets/` — edited portrait, profile image and résumé

The site works without a build step. Google Fonts are used when available, with local font fallbacks for offline use.

The cinematic hero includes a locally rendered WebGL scene with rotating 3D orbits, a wireframe icosahedron, and particles. Chapter and project cards tilt in perspective on hover. The scene pauses when it is off screen and respects reduced-motion preferences. Browsers without WebGL still display the portfolio.
