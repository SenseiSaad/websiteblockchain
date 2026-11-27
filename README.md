# [YOUR NAME] — Portfolio

A single-page portfolio for web, blockchain, and voice-agent work. React 18, Vite, Tailwind CSS, Framer Motion, and lucide-react.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serve the production build
```

Node 20 or newer. The repository includes `.nvmrc` (22) and a CI workflow that builds every push.

## Structure

```
index.html                 metadata, fonts, pre-paint theme script
public/                    favicon, touch icon, OG image, robots.txt
src/
  data/
    profile.js             name, links, bio, facts, stats, tools,
                           voice demo, section titles
    projects.js            8 projects, filters, outcomes
    services.js            capabilities, process, contact form config
  hooks/                   theme, active section, focus trap, scroll lock
  components/              nav, theme toggle, buttons, cards, previews,
                           filters, case-study modal, tools strip
  sections/                Hero, Work, Services, VoiceShowcase, Process,
                           Stats, About, Contact, Footer
  styles/index.css         design tokens, type scale, motion
vercel.json                Vite preset for Vercel
```

## Editing content

Everything you normally update lives in `src/data/`.

- **Identity and links:** `profile.js`. Replace `[YOUR NAME]`, `[YOUR EMAIL]`, `[GITHUB URL]`, `[LINKEDIN URL]`, and `[CITY, COUNTRY]`.
- **Section titles and descriptions:** the `sections` export in `profile.js`.
- **Nav:** `navLinks` in `profile.js`. Ids must match the section ids.
- **Tools strip:** `techStack`.
- **Voice demo:** `voiceDemo.lines`. Each line has a `speaker` (`agent` or `caller`) and `text`.
- **Portrait:** add an image to `public/` and set `profile.photo` (for example `'/portrait.jpg'`).
- **Projects:** `projects.js`. Each project has:
  - `category`: `web`, `blockchain`, or `voice`
  - `tagline`, `overview`, `problem`, `solution`, `outcome`
  - `result`: the short outcome shown at the foot of the card
  - `stack`, `tags`, `year`, `links`
  - `preview`: `dashboard`, `gate`, `audit`, `ops`, `store`, `reception`, `dialer`, or `system`
  - optional `image: '/screens/meridian.png'` to replace the preview with a screenshot
- **Services and process:** `services.js`.
- **Contact form:** `contact` in `services.js`.

The work grid and filter counts come from the projects array. Add or remove projects freely.

## Theme

Colors and radii are CSS variables in `src/styles/index.css`:

| Token | Light | Dark |
| --- | --- | --- |
| `--bg` | `#F4F3EF` | `#0D0D0F` |
| `--surface` | `#FAF9F6` | `#141417` |
| `--elevated` | `#ECEAE4` | `#1C1C20` |
| `--line` | `#DDDAD2` | `#2A2A30` |
| `--text` | `#17171A` | `#EDEDEF` |
| `--muted` | `#64646A` | `#9B9BA4` |

Also nearby: `--radius-field` (10px), `--radius-card` (14px), and `--overlay`. Tailwind reads the tokens through `tailwind.config.js`, so no component edits are needed.

The theme is set before first paint by a script in `index.html`, follows the system preference, and stores an explicit choice in `localStorage`.

## Contact form

Until an endpoint is configured, the form validates and shows the success state locally.

**Formspree**

1. Create a form at [formspree.io](https://formspree.io).
2. Set the endpoint in `src/data/services.js`:
   ```js
   export const contact = { endpoint: 'https://formspree.io/f/xxxxxxx', … }
   ```
3. `Contact.jsx` POSTs `name`, `email`, `projectType`, and `message` as JSON.

**EmailJS**

Install `@emailjs/browser` and replace the `fetch` block in `handleSubmit` in `src/sections/Contact.jsx` with `emailjs.send(...)`. Validation, status, and the success state stay the same.

## Deploy

**Vercel**

1. Push the repository to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel reads `vercel.json` and uses:
   - Framework: Vite
   - Build command: `npm run build`
   - Output directory: `dist`
3. Or deploy from the CLI: `npx vercel`.

`vercel.json` is optional, but it makes the project settings explicit. No rewrite rules are needed because the site has no client-side router.

**Netlify**

- Build command: `npm run build`
- Publish directory: `dist`

## Before publishing

- [ ] Replace every placeholder in `src/data/`: name, email, GitHub, LinkedIn, project links, city.
- [ ] Replace `your-domain.com` in the canonical and Open Graph tags in `index.html`.
- [ ] Regenerate `public/og-image.png` if the name or headline changes.
- [ ] Add project screenshots or keep the built-in previews.
- [ ] Set `contact.endpoint` and test a real submission.
- [ ] Review `bio`, `facts`, `stats`, and `availability`.

## Notes

- Monochrome, token-based themes with a warm paper light mode and soft ink dark mode.
- Two-column project grid, 4px spacing rhythm, 10px controls and 14px surfaces.
- Keyboard focus rings, a skip link, semantic landmarks, and aria labels throughout.
- The project modal traps focus, closes on Escape, locks background scroll, and restores focus.
- The mobile menu does the same. Both respect `prefers-reduced-motion`.
- Contact errors use `aria-invalid` and `aria-describedby`; the first invalid field receives focus.
