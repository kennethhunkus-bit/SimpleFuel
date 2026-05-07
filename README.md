# Fuel Planner

Mobile-first flight fuel planning app. Calculates usable fuel, endurance, ground speed, and max range accounting for headwind/tailwind components.

## Features
- Fuel on board, burn rate, and minimum landing fuel (all in pounds)
- True airspeed + wind component → ground speed
- Endurance and max range to reserve
- Live fuel allocation gauge
- Works on iOS Safari, Android Chrome, and desktop

## Setup

```bash
npm install
npm start
```

## Deploy to GitHub Pages

1. Install the deploy tool:
   ```bash
   npm install --save-dev gh-pages
   ```

2. In `package.json`, update the `homepage` field to your GitHub Pages URL:
   ```json
   "homepage": "https://YOUR_USERNAME.github.io/fuel-planner"
   ```

3. Push to GitHub, then deploy:
   ```bash
   npm run deploy
   ```

This builds the app and pushes it to the `gh-pages` branch automatically. GitHub Pages will serve it at the URL above within a minute or two.

## Add to iPhone Home Screen

Once deployed, open the URL in Safari → tap the Share button → **Add to Home Screen**. It will launch full-screen like a native app.
