# John Denlie Pahang: portfolio

From the repair bench to the browser. This is the source of my portfolio site: a web developer's story, projects, and a working terminal.

**Live site:** https://portfolio-denzkie09s-projects.vercel.app/

<!-- Add a screenshot: save it as docs/home.png and uncomment the line below -->
<!-- ![Home page](docs/home.png) -->

## What's in it

- **Journey diagram:** my path from hardware repair to web development, drawn on a canvas. Drag the stops, connect them, or trace the path. Each stop opens its chapter with photos.
- **Projects:** a filterable list with case studies.
- **Skills:** what I work with and where it shows up in my projects. No self-scored bars.
- **Experience:** an expandable list of roles.
- **Terminal:** a command line in the browser with history, tab completion, a `ping` command, and a snake game.
- **Contact:** a validated form that sends email through Resend, plus an optional Cal.com booking calendar that loads on request.

## Built with

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, React Hook Form, Zod, and Resend. Deployed on Vercel.

The journey diagram and the snake game are written on the plain Canvas API, with no game or chart library.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Environment variables

Create a `.env.local` file in the project root:

| Name | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | For the contact form | API key from resend.com |
| `CONTACT_TO_EMAIL` | For the contact form | Where messages are delivered |
| `NEXT_PUBLIC_CAL_LINK` | No | Cal.com link such as `username/15min`. Without it, the booking card shows a short notice |
| `NEXT_PUBLIC_SITE_URL` | No | Full site URL, used for the sitemap and share previews |

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Where the content lives

All text and data is in `lib/`, so editing the site doesn't mean touching components:

- `journey-data.ts`: the stops, their text, and their photos
- `projects-data.ts`: projects and case studies
- `skills-data.ts`: skills and their notes
- `experience-data.ts`: roles
- `terminal-data.ts`: the terminal's bio and contact details

## Notes

- Photos are stored as compressed `.webp` files in `public/images/`.
- Every push runs lint and a production build in GitHub Actions.