# Gowtham Ratcha Kumar — Portfolio

Personal portfolio website for **Ratcha Gowtham Kumar**, showcasing work in applied AI and full-stack development. The site includes an introduction, about section, skills, selected projects, and contact links.

## Built with

- React 19
- Vite 8
- React Icons
- React GitHub Calendar
- Oxlint

## Run locally

Requirements: Node.js and npm.

```bash
git clone https://github.com/gowthamkumarratcha/Portfolio.git
cd Portfolio
npm install
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

## Available commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the source with Oxlint |

## Featured projects

- **KrishiSeva Agent** — AI-assisted crop disease guidance using leaf images and weather context.
- **SafeRoute** — Community road hazard reporting and safer route discovery.
- **RAMA AI** — Python terminal voice assistant prototype.
- **BudgetByte** — Student finance dashboard for expenses and budgets.

Project descriptions, links, and images are maintained in `src/data/projects.js` and `public/projects/`.

## Deployment

The project is configured for Vercel. Import the GitHub repository into Vercel and use the standard Vite settings:

- Build command: `npm run build`
- Output directory: `dist`

The `vercel.json` rewrite sends routes to `index.html` for the single-page app.
