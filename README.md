# Lunaria: Meinard's Portfolio

My personal portfolio site. I'm Meinard Limlengco, a full-stack developer working with React, TypeScript, Node.js and .NET. The site covers my background, experience and projects.

## Pages

| Page         | What's on it                                                                 |
| ------------ | ---------------------------------------------------------------------------- |
| **Home**     | Introduction and a carousel of featured projects                             |
| **About**    | Profile, work experience, strengths and the tools I use                      |
| **Projects** | Everything I've built, with descriptions, tech stacks and live demos         |
| **Contact**  | Email, GitHub and LinkedIn                                                   |

## Built with

- [React 19](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev) for the dev server and build
- [Tailwind CSS 4](https://tailwindcss.com) and hand-written CSS in `src/styles/index.css`
- [React Router](https://reactrouter.com) for page navigation
- [React Icons](https://react-icons.github.io/react-icons) for the toolkit logos
- Hosted on [Vercel](https://vercel.com)

## Running it locally

You need [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install      # install dependencies
npm run dev      # start the dev server at http://localhost:5173
```

Other scripts:

| Command           | What it does                                          |
| ----------------- | ----------------------------------------------------- |
| `npm run build`   | Type-check and build the production site into `dist/` |
| `npm run preview` | Serve the production build locally                    |
| `npm run lint`    | Run ESLint                                            |

## Updating the content

Most of the content lives in data files, so updating the site rarely means touching the page components.

| To change…                      | Edit                                                     |
| ------------------------------- | -------------------------------------------------------- |
| Projects                        | `src/data/projects.ts`                                   |
| Work experience                 | `src/data/experience.ts`                                 |
| Email and social links          | `src/data/contact.ts`                                    |
| Strengths and toolkit           | the `strengths` and `toolkit` lists in `src/pages/About.tsx` |

Images and videos are picked up automatically by file name:

- **Portrait:** save a photo as `src/assets/portrait.webp` (or `.png` / `.jpg`). PNG and WebP are shown as transparent cutouts; JPGs get a soft vignette.
- **Project previews:** save a screen recording as `src/assets/projects/<project id>.mp4` (or `.webm`), where `<project id>` is the project's `id` in `projects.ts`. An image with the same name becomes the video's poster, or is shown on its own when there's no video. Projects with neither get a placeholder tinted with the project's `accent` colour.

## Project structure

```
src/
├── pages/        Home, About, Projects and Contact
├── components/   Shared layout and UI (navbar, page header, project media…)
├── data/         Projects, experience and contact details
├── routes/       Route definitions
├── assets/       Portrait and project videos/images
└── styles/       Global styles and theme colours
```

## Deployment

The site deploys to Vercel. `vercel.json` sends every route to `index.html`, so links like `/about` work when opened directly or refreshed.

## Contact

- Email: [limlengcomeinard@gmail.com](mailto:limlengcomeinard@gmail.com)
- GitHub: [@xReformed](https://github.com/xReformed)
- LinkedIn: [Meinard Legashki Limlengco](https://www.linkedin.com/in/meinard-legashki-limlengco-904157328/)
