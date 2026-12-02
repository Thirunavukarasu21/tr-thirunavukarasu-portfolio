# T.R. Thirunavukarasu — Portfolio

A responsive portfolio for a **Full-Stack Developer | AI Engineer**, built with **React.js**, **Tailwind CSS**, and **Vite**.

## Features

- **Responsive** layout with active section navigation and a mobile menu
- **Dark and light themes**
- **Resume-based** skills, experience, projects, achievements, and education
- **Resume (PDF)** download using the latest uploaded resume
- **Subtle gradients**, glass-style cards, and reduced-motion support

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy

The app is a static site (HTML, CSS, JS). After `npm run build`, the output is in the `dist` folder. You can deploy that to any static host.

### Option 1: Vercel (recommended, free)

1. Push your code to **GitHub** (if you haven’t already).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New** → **Project** and import your `Portfolio` repo.
4. Leave **Build Command** as `npm run build` and **Output Directory** as `dist`.
5. Click **Deploy**. You’ll get a URL like `https://your-project.vercel.app`.

From the repo root you can also use the CLI:

```bash
npx vercel
```

### Option 2: Netlify (free)

1. Push your code to **GitHub**.
2. Go to [netlify.com](https://netlify.com) → **Add new site** → **Import an existing project**.
3. Connect GitHub and select your repo.
4. Set **Build command**: `npm run build`, **Publish directory**: `dist`.
5. Deploy. You’ll get a URL like `https://your-site.netlify.app`.

Or drag and drop the `dist` folder (after `npm run build`) into [app.netlify.com/drop](https://app.netlify.com/drop).

### Option 3: GitHub Pages

1. Push your repo to GitHub.
2. Install the deploy workflow: `npm install -D gh-pages`.
3. In `package.json`, add a `"homepage"` and two scripts:

   ```json
   "homepage": "https://YOUR_USERNAME.github.io/Portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

4. In `vite.config.js`, set the base for GitHub Pages:

   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/Portfolio/',
   })
   ```

5. Run:

   ```bash
   npm run deploy
   ```

6. In GitHub: **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: `gh-pages` → Save.  
   Site URL: `https://YOUR_USERNAME.github.io/Portfolio`.

---

Use **Vercel** or **Netlify** if you want a custom domain and automatic deploys on every push with no extra config.

## Customize

- **Portfolio content and profile links**: Update the data and profile link constants in `src/App.jsx`.
- **Resume**: Replace `public/resume.pdf` to update the downloadable resume.

# My Portfolio
Built with Vite and Tailwind CSS

Portfolio update test
