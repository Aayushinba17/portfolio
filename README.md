# Aayushi Bansal — Developer Portfolio

[Live portfolio](https://portfolio-gamma-eight-80.vercel.app/) · [Résumé](client/public/Aayushi_Resume.pdf) · [GitHub](https://github.com/Aayushinba17) · [LinkedIn](https://www.linkedin.com/in/aayushinba17/)

[![Aayushi Bansal’s portfolio preview with a weighted graph highlighting the shortest path from node 1 to node 9](client/public/portfolio-preview.png)](https://portfolio-gamma-eight-80.vercel.app/)

I’m a sixth-semester B.Tech student in Information Technology at IIIT Allahabad. I built this portfolio to show how I approach full-stack development, machine learning, and competitive programming.

## Explore the portfolio

- **Algorithm playground** — Choose a destination in a weighted graph to run Dijkstra’s algorithm. Switch to K-means, add points, and watch the cluster centers move as the algorithm runs.
- **Project gallery** — Open screenshots, notebook charts, and terminal output. Each project includes its tech stack, source code, and an interactive walkthrough of how it works.
- **Experience and tech stack** — Follow my work at D. E. Shaw and in campus design teams. Select a technology to see how I used it and jump to a related project.
- **Competitive programming** — Explore my LeetCode difficulty breakdown and select a point on the Codeforces chart to see the rank and rating for that contest. The stats are a dated snapshot.

## Featured projects

| Project | What I built | Technologies |
| --- | --- | --- |
| [GlyphConnect](https://github.com/Aayushinba17/Parallax) | A desktop app for screen sharing, remote control, chat, and file transfer | Electron, React, TypeScript, WebRTC, Node.js, PostgreSQL |
| [InsightLedger+](https://github.com/Aayushinba17/InsightLedger) | A research pipeline and dashboard for comparing NIFTY 100 companies using annual reports and financial metrics | Python, FastAPI, React, Gemini, MongoDB Atlas |
| [Aegis](https://github.com/Aayushinba17/Aegis) | A placement assistant with approval checks for sensitive actions in a sandbox | Python, Streamlit, MCP, PostgreSQL |
| [recFusion](https://github.com/Aayushinba17/recFusion) | A comparison of eight movie recommendation models across 492 users | Python, Jupyter, SVD, BPR |
| [ECS Game Engine](https://github.com/Aayushinba17/ECS-Engine-Game) | A C++ engine that uses sparse sets to store and update game components | C++20, CMake |

## Run locally

The portfolio uses React 18, Vite, JavaScript, and CSS. Use Node.js 22 and npm to run it locally.

```bash
git clone https://github.com/Aayushinba17/portfolio.git
cd portfolio/client
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) or the URL printed by Vite.

The contact form uses EmailJS directly in the browser, so the client runs on its own. If you fork the repository, replace the EmailJS service ID, template ID, and public key in [ContactForm.jsx](client/src/components/Contact/ContactForm.jsx) with your own settings before accepting messages.

### Build and preview

Run these commands from `client/`.

```bash
npm run build
npm run preview
```

The production build goes to `client/dist/`. For Vercel, set the root directory to `client`, the build command to `npm run build`, and the output directory to `dist`.

## Update the content

| Content | Location |
| --- | --- |
| Bio, experience, skills, projects, and profile links | [data.js](client/src/constants/data.js) |
| LeetCode totals, Codeforces contest history, and snapshot date | [codingStats.js](client/src/constants/codingStats.js) |
| Dijkstra and K-means implementations | [algorithms.js](client/src/components/Hero/algorithms.js) |
| Project screenshots and notebook plots | [client/public/projects](client/public/projects/) |
| Résumé and social preview | [client/public](client/public/) |
