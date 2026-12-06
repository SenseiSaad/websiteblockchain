# Clearline — Voice Agent Portfolio

A voice-agent portfolio built around five complete recorded calls. React 18, Vite, Tailwind CSS, lucide-react. No backend.

The site is the root app of this repository. The work is the voices; there are no web-development case studies.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # serves the build on port 4173
```

Node 20 or newer. `.nvmrc` pins 22.

## What is included

- Sticky navigation with a mobile menu and focus trap.
- Hero with a call-console mockup and clear work/consultation CTAs.
- "Built on the voice stack" strip: ElevenLabs, Retell AI, Twilio, OpenAI.
- **Work section:** all five recordings appear as selectable voice cards, with one full player, play/pause, seek, mute, real generated waveforms and call highlights. Selecting another card loads that voice.
- Features, three-step process, use cases with a licensed photo, FAQ, consultation form, footer.
- Form validation with inline errors, success state and focus management.
- SEO title/description, Open Graph image, favicon and touch icon.

## Voice work

All five files are already in `public/audio/` and are wired up in `src/data/demos.js`:

The build copies them to `dist/audio/`, so Vercel serves them from `/audio/…` with no external audio host or backend.

| Demo | File | Duration |
| --- | --- | --- |
| Dental appointment | `/audio/dental.mp3` | 1:49 |
| Insurance renewal | `/audio/insurance-outbound.mp3` | 2:15 |
| Real estate reactivation | `/audio/real-estate-reactivation.mp3` | 2:01 |
| Software demo booking | `/audio/software-demo-booking.mp3` | 1:10 |
| IT support triage | `/audio/technology-support.mp3` | 1:22 |

### Replace or add a demo

1. Put an MP3 in `public/audio/`.
2. Edit the matching entry in `src/data/demos.js`:
   - `audio`: `/audio/your-file.mp3`
   - `duration`: length in seconds
   - `tab`, `title`, `industry`, `direction`, `description`, `highlights`
3. Optional: update `peaks` (72 numbers from 0 to 1) so the waveform matches the new recording. The player works without updating it; the waveform is decorative.

Adding an entry to `demos.js` automatically adds another card to the Work grid. The grid and player read from the same array.

The player has no autoplay. It uses a native `<audio>` element and a keyboard-accessible range input for seeking. Switching demos unmounts the previous player, so audio stops. If a file fails to load, the player shows an alert and a direct link to the audio.

The `highlights` are short summaries written from the demo filenames. They are not verbatim transcripts; update them to match the recordings before launch.

The raw intake recordings remain in `Voice/` locally and are ignored by git. The playable copies in `public/audio/` are the ones the site uses. Make sure you have the rights to publish them.

## Edit the content

- `src/data/site.js` — brand, email, hero, partners, features, process, use cases, FAQ, consultation form copy.
- `src/data/demos.js` — voices, audio paths, durations, waveforms and highlights.
- `src/sections/Work.jsx` — Work grid and player selection.
- `src/sections/Consultation.jsx` — form validation. To connect a backend, set `consultation.endpoint` in `site.js` (Formspree, for example); the form POSTs JSON with `name`, `email`, `company`, `volume`, and `message`. Left empty, it runs in demo mode and shows the success state locally.
- `src/sections/UseCases.jsx` — photo and credit. The current image is by [Jep Gambardella on Pexels](https://www.pexels.com/photo/woman-working-as-a-call-center-agent-7689734/) and is free to use under the Pexels license.
- `index.html` — title, description, canonical URL and Open Graph tags.
- `public/og-image.png` — social preview, generated for the current brand and headline.

### Partner marks

The ElevenLabs, Retell AI, Twilio, and OpenAI items are **typographic lockups**, not official logo files. Replace them with official SVGs in `src/sections/PartnerStrip.jsx` only if you have permission to use those marks, and keep the section label honest ("Built on").

## Design

Warm paper, near-black ink, one signal orange, Instrument Serif headlines, Inter for UI, JetBrains Mono for call metadata. The rich moment is the call UI; everything around it stays quiet. No autoplay, carousels, scroll hijacking or decorative loops.

## Deploy

### Vercel

Import the repository and deploy. `vercel.json` sets the Vite preset:

- Framework: Vite
- Build command: `npm run build`
- Output directory: `dist`

Or run `npx vercel` from the repository root.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

The GitHub workflow `.github/workflows/build.yml` builds on pushes and pull requests.

## Before launching

- [ ] Replace `clearline.voice` and `hello@clearline.voice` with the real domain and inbox.
- [ ] Replace the canonical/Open Graph URLs in `index.html` and regenerate the OG image.
- [ ] Review all claims and timing ("two to three weeks") against your actual offer.
- [ ] Connect `consultation.endpoint` and test a real submission.
- [ ] Confirm audio rights and recording/consent language for your jurisdiction.
- [ ] Replace the typographic partner marks with approved assets, or leave them as text.
- [ ] Add privacy/terms pages if you collect leads.

The reference URLs in the original brief were left as placeholders, so this site uses an original direction rather than sampled layouts or assets.