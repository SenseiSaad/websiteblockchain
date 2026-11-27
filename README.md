# [YOUR NAME] — Portfolio

A single-page portfolio for web, blockchain and voice-agent work. React 18, Vite, Tailwind CSS, Framer Motion, lucide-react. Editorial monochrome design with light/dark themes, a bento project grid, accessible case-study modals, and a front-end-only voice-agent demo.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build → dist/
npm run preview    # serve the production build
```

Requires Node 18+.

## Where everything lives

```
index.html                 fonts, meta/OG tags, pre-paint theme script
public/                    favicon, apple-touch-icon, og-image
src/
  data/
    profile.js             name, links, availability, bio, facts, nav,
                           stats, tech strip, voice demo script, section copy
    projects.js            8 case studies + filter categories
    services.js            capabilities, process steps, contact copy/endpoint
  hooks/                   theme, scroll progress, active section, count-up,
                           focus trap, scroll lock, magnetic, spotlight, media
  components/              nav, theme toggle, buttons, reveal, previews, cards,
                           filter tabs, case-study modal, cursor glow
  sections/                Hero, TechMarquee, Work, Services, VoiceShowcase,
                           Process, Stats, About, Contact, Footer
  styles/index.css         design tokens, grain, type scale, motion CSS
tailwind.config.js         token → utility mapping
```

## Editing content

Everything a visitor reads and everything you would normally update lives in `src/data/`. Components import from there; you should not need to touch them for copy changes.

- **Identity, bio, links, stats:** `src/data/profile.js`. Replace `[YOUR NAME]`, `[YOUR EMAIL]`, `[GITHUB URL]`, `[LINKEDIN URL]` and `[CITY, COUNTRY]`.
- **Section headings:** the `sections` export in `profile.js`.
- **Nav labels:** `navLinks` in `profile.js`. The ids must match the section ids (`work`, `services`, `process`, `about`, `contact`).
- **Marquee:** `techStack` in `profile.js`.
- **Voice demo:** `voiceDemo.lines` in `profile.js`. Each line has a `speaker` (`agent` or `caller`) and `text`. The UI types it automatically and the full script is exposed to screen readers.
- **Projects:** `src/data/projects.js`. Each project has:
  - `category`: `web`, `blockchain` or `voice` (drives the filter tabs)
  - `tagline`, `summary`, `overview`, `problem`, `solution`, `outcome`
  - `stack` (the first three appear as tech tags on the card), `tags` (focus areas in the modal), `year`, `links`
  - `preview`: `dashboard`, `gate`, `audit`, `ops`, `store`, `reception`, `dialer` or `system`
  - `layout: 'wide'` for the full-width case study (optional)
  - `span`: Tailwind column classes for the bento grid. Defaults are `md:col-span-6 lg:col-span-7`, `…-5`, `…-4`; the wide card is `md:col-span-12`.
- **Screenshots instead of mock previews:** add `image: '/screens/meridian.png'` to a project. `ProjectCard` and `ProjectModal` render it with `object-cover` instead of the generated monochrome preview. Place files in `public/screens/`.
- **Portrait:** put a photo in `public/` and set `profile.photo` (e.g. `'/portrait.jpg'`). It is displayed in grayscale behind a subtle frame.
- **Services/process:** `src/data/services.js`. Service `icon` keys (`web`, `blockchain`, `voice`) map to lucide icons in `sections/Services.jsx`.

Add or remove projects freely — the bento grid and filter counts derive from the array.

## Themes

All colours are CSS variables in `src/styles/index.css`:

| Token | Light (paper) | Dark (ink) |
| --- | --- | --- |
| `--bg` | `#F4F3EF` | `#0D0D0F` |
| `--surface` | `#FAF9F6` | `#141417` |
| `--elevated` | `#ECEAE4` | `#1C1C20` |
| `--line` | `#DDDAD2` | `#2A2A30` |
| `--text` | `#17171A` | `#EDEDEF` |
| `--muted` | `#6A6A70` | `#9B9BA4` |

Change those values (and the derived `--nav-bg`, `--grid-line`, `--glow`, `--overlay`, `--shadow-card` tokens next to them) in `:root` and `[data-theme="dark"]`. Tailwind utilities read the tokens through `tailwind.config.js` (`bg-bg`, `text-muted`, `border-line`, etc.), so no component edits are needed.

The theme is applied by an inline script in `index.html` before first paint (no flash). It defaults to the OS preference, then stores an explicit choice in `localStorage` (`theme`). The toggle uses the View Transitions API for a circular reveal and falls back to a 300ms colour transition.

Other tokens you may want to adjust:

- `--radius-field` (12px) — buttons, inputs, chips
- `--radius-card` (20px) — cards and panels
- `--ease-out` — shared motion curve
- `.text-hero`, `.text-section`, `.text-subsection` — `clamp()` type scale in `styles/index.css`

## Connecting the contact form

The form validates on the client. Until you connect an endpoint it runs in demo mode: it validates, shows a brief sending state, and renders the success screen without sending anything.

**Formspree**

1. Create a form at [formspree.io](https://formspree.io) and copy the endpoint.
2. Set it in `src/data/services.js`:
   ```js
   export const contact = { endpoint: 'https://formspree.io/f/xxxxxxx', … }
   ```
3. That's it — `Contact.jsx` already POSTs JSON when `endpoint` is set. Field names are `name`, `email`, `projectType`, `message`.

**EmailJS**

`npm install @emailjs/browser`, then replace the `fetch` block inside `handleSubmit` in `src/sections/Contact.jsx` with `emailjs.send(...)` using your service, template and public key. Everything else (validation, status, success screen) stays the same.

## Deploy

**Vercel**

1. Push the repo to GitHub/GitLab.
2. Import it in Vercel. It auto-detects Vite:
   - Build command: `npm run build`
   - Output directory: `dist`
3. Add your domain, then update the canonical/OG URLs in `index.html` (`https://your-domain.com/…`) and `og:image`.

**Netlify**

1. New site from Git → build command `npm run build`, publish directory `dist`.
2. Or drag the `dist/` folder into Netlify after `npm run build`.
3. Update canonical/OG URLs as above, or add a `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

No SPA redirects are needed — there is no client-side router.

## Before publishing

- [ ] Replace every placeholder tracked in `src/data/` (`[YOUR NAME]`, `[YOUR EMAIL]`, `[GITHUB URL]`, `[LINKEDIN URL]`, project `[LIVE URL]` / `[GITHUB URL]`, `[CITY, COUNTRY]`).
- [ ] Replace `your-domain.com` in the canonical, Open Graph and Twitter tags in `index.html`; regenerate `public/og-image.png` if the name/domain changes.
- [ ] Add real project screenshots (`image`) or keep the generated previews.
- [ ] Set `contact.endpoint` (or EmailJS) and test a real submission.
- [ ] Check the `bio`, `stats`, `facts` and `availability` copy.

## Accessibility and motion notes

- Semantic landmarks, one `h1`, descriptive headings, a skip link, alt text and labelled icon buttons.
- Case-study modal: focus trap, Escape to close, background scroll lock, focus restored on close.
- Mobile menu: focus trap, Escape to close, scroll lock, closes on resize.
- Visible `:focus-visible` outlines everywhere (including an inset ring for the full-card button).
- The contact form uses inline errors with `aria-invalid` / `aria-describedby`, focuses the first invalid field, and announces status changes.
- `prefers-reduced-motion` disables the marquee, waveform animation, parallax, typing and scroll-reveal translations.
- Contrast: body and muted text meet WCAG AA in both themes (verified with axe-core).

## Notes on the design

- Type: Instrument Serif for display, Inter for UI, JetBrains Mono for labels and numbers — loaded with `display=swap`.
- Spacing follows an 8px rhythm; radii are limited to 12px (controls) and 20px (surfaces). Borders do the work that drop shadows usually do; shadows are soft and low-opacity.
- The site is strictly monochrome. The only visual “colour” is the tonal palette plus a ~3% grain overlay, so surfaces read as paper or ink.
- Previews are generated from primitives rather than stock art, which keeps the site fast and consistent — and they are easy to replace with real screenshots.