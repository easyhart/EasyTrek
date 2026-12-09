# Easyhart Vacation – responsive travel website

A responsive travel discovery website for Bali, developed from the Easyhart mobile app designed in Figma. Built with HTML5, CSS3 and vanilla JavaScript only (no frameworks).

## Run it
1. Unzip the folder.
2. Open `index.html` in a browser (double-click works), or serve it with VS Code Live Server.
3. You need an internet connection for the Nunito font (Google Fonts) and map links.

## Structure
```
easyhart/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── logo.svg
    └── images/
```

## Features
- Sticky navigation with a responsive mobile menu
- Live destination search, type filters (Beaches, Landmarks, Saved) and sorting
- Save/heart destinations (remembered with localStorage)
- Popular cards, nearest-places list and an "Explore a destination" panel
- "Route" and "View on map" buttons open Google Maps
- Smooth scrolling, one hero entrance animation, reduced-motion support

## Editing destinations
All content lives in the `D` array at the top of `script.js`. Add an object (name, area, km, cat, img, q, best, text) and it appears everywhere automatically.

## Replace the images (recommended before publishing)
Photos were cropped from your Figma screenshots, so they are low resolution. For a sharper result, replace the files in `assets/images/` with your original photos, keeping the same file names (about 1200px wide for jimbaran, muaya, palms; 600px square for bajra-sandhi, sanur, mertasari). Free sources: Unsplash, Pexels.

## Notes
- The distance for Mertasari Beach was cut off in the screenshot (10,8 Km is a placeholder). Update `km` in `script.js`.
- Login, sign-up and sign-in screens were intentionally not recreated.
