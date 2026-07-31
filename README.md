# Decision Craft Solutions

Astro static site. Content lives in markdown; pages build themselves from it.

## Run it locally

    npm install
    npm run dev

Open http://localhost:4321

## Build for production

    npm run build

Output goes to `dist/`.

## Adding a case study

Create a new file in `src/content/cases/`, e.g. `09-new-client.md`:

    ---
    title: "Headline for the case study."
    sector: "Industry · type of work"
    role: "Your role · year"
    status: complete          # or: in-progress
    featured: false           # true promotes it to the lead slot
    order: 9                  # controls position; lower shows first
    lookedAt: "What you examined first."
    found: "What the review found. This is the important one."
    metrics:
      - label: "What was measured"
        value: "The number"
    ---

Save it. The homepage and /work pick it up automatically.

## Adding a service

Same idea, in `src/content/services/`.

## Before going live

- [ ] Replace `YOUR_FORM_ID` in `src/pages/contact.astro` with a real Formspree endpoint
- [ ] Add a headshot to `src/pages/about.astro` (marked with a TODO comment)
- [ ] Confirm `hello@decisioncraftsolutions.com` exists, or change it
- [ ] Get the logo redrawn as SVG and replace the PNGs in `public/`
