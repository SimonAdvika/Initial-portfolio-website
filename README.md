# Simon V — Data Scientist Portfolio

Dark neon-blue, mobile-friendly portfolio. Pure HTML + CSS + JavaScript (no build step).

## Run in VS Code
1. Open this folder in VS Code (`File > Open Folder`).
2. Install the **Live Server** extension.
3. Right-click `index.html` → **Open with Live Server**.

## Edit your content
Everything (profile, projects, skills, links) is in `js/projects.js`.
- Replace each `github` / `demo` placeholder with the exact repo / live-demo URL.
  An empty `""` hides that button automatically.
- Resume: `assets/Simon_V_Resume.pdf` (replace with your Times New Roman PDF).
- Optional: add screenshots to `assets/` for later use.

## Deploy (GitHub Pages)
```bash
git init
git add .
git commit -m "Portfolio v1"
git branch -M main
git remote add origin https://github.com/SimonAdvika/portfolio.git
git push -u origin main
```
Repo → Settings → Pages → Branch `main` / root. Live at `https://simonadvika.github.io/portfolio`.

## v2 updates
- 7 projects with live demo links (AWS ECS + Streamlit). Add each repo URL in `github: ""` in `js/projects.js`; empty hides the button.
- 3D hero portrait (`assets/profile.jpeg`): pointer tilt, auto sway, orbiting tech chips. Swap the photo by replacing that file.
- Loading screen, full name, roles line and tagline in the hero.
