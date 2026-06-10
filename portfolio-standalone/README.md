# Kamalapuram Shaik Ubaidulla — Portfolio

Personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Quick Start

```bash
npm install
npm run dev
```

## Deploy to GitHub Pages

1. Install the gh-pages package:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add these scripts to `package.json`:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. Set `base` in `vite.config.ts` to your repo name:
   ```ts
   base: "/your-repo-name/",
   ```

4. Run:
   ```bash
   npm run deploy
   ```

## Deploy to Vercel / Netlify

Just push this folder to GitHub and connect the repo — both platforms auto-detect Vite and deploy with zero config.

- **Build command:** `npm run build`
- **Output directory:** `dist`
