# Visual Styles

An open-source directory of **visual animation styles** for reels, shorts, and TikToks — looks you can build with code (three.js, GSAP, canvas, HTML/CSS) or an AI coding agent, with no footage or After Effects. Browse a style on the left, see a preview on the right, and expand the **Prompt / build recipe** for how to make it.

Built with [Vite](https://vite.dev/) + TypeScript. No framework runtime, no backend — just a static site that's easy to fork and contribute to.

## What's inside

- **51 animation styles** in one searchable directory:
  - **15 code-rendered game/explainer looks** from [Artem Novitckii's animation skills](https://github.com/artemnovitckii/claude-animation-skills) (PS2 Game Scene, Sims Life-Sim, Roblox Blocky World, Locked-Horizon Launch Film, Vox Paper Cutout, Low-Poly PS1, Voxel Block Build, 3D Cartoon Explainer, Flat-Vector Space, Line Art Growth, Stick-Figure Explainer, 3D Map Route, 3D Exploded Breakdown, Minimal Line Graph, Minimalistic Steps)
  - **30 craft, print, retro, and motion looks** with ideas drawn from [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles), [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), and [Morphy's Library.md formats](https://www.appmorphy.com/formats) — Chalkboard Sketch, Notepad Doodle, Technical Blueprint, Watercolour Wash, Crayon Book, Cel Line Boil, Cut-Out Collage, Red Papercut, Paper Pop-Up, Shadow Puppetry, Woodcut Print, Ukiyo-e Woodblock, Stained Glass, Silent Film, Pixel Art RPG, Claymation, Hologram HUD, Sticker Explainer, Liquid Motion, Risograph Print, CRT ASCII Terminal, Sepia Newsreel, Swiss Grid Motion, Neon Tubes, Tilt-Shift Town, Halftone Beat, Electric Glow UI, Glass Neon Prism, Paper Diorama, Terracotta UI
  - **6 widely used motion/look styles** (Kinetic Typography, Logo Reveal, Odometer Counter, Prompt Bar / Typewriter, Comment Thread / UI Cards, Isometric Explainer)
- **Prompt / build recipes** — reusable commands or rendering notes for each style
- **Search** by name, description, or tag
- **Keyboard navigation** (Arrow Up/Down/Left/Right, `/` to focus search) and **mobile Prev/Next bar**
- **Data-driven** — the whole directory is powered by a single typed list

## Run locally

```bash
npm install
npm run dev
```

To expose on your local network (for your phone):

```bash
npx vite --host
```

Then open the Network URL printed in the terminal.

## Build

```bash
npm run build
npm run preview   # preview the production build
```

`vite.config.ts` uses `base: './'`, so `dist/` works on any host or subfolder (including GitHub Pages).

## Add a visual animation style

Contributions are welcome. The short version:

1. Add a preview image to `public/images/styles/` (recommended: `webp`/`jpg`/`svg`, ~`540×720`, under ~400KB).
2. Add an entry to [`src/data/styles.ts`](src/data/styles.ts), including a short `recipe`.

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide and template.

## Project structure

```text
public/
  images/styles/     # preview images (one per style)
  favicon.svg        # VS badge
src/
  data/styles.ts     # single source of truth (the style list)
  types.ts           # VisualStyle type
  main.ts            # render + interaction
  style.css          # styles
```

## Credits & references

- The 15 command-based animation styles are a directory of looks documented in [Artem Novitckii's claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) and [novitckii.com/resources/animation-skills](https://novitckii.com/resources/animation-skills/). Skill names are used only to identify the visual style; this project is not affiliated with or endorsed by any of the brands or creators referenced there, and includes no game files, logos, or footage from them.
- Also inspired by the code-animation workflow overview in [Felix Pappe's "20 Claude Code Skills for viral videos with code"](https://felix-pappe.medium.com/20-claude-code-skills-for-viral-videos-with-code-64a41266803b).
- Style concepts for the craft/print/retro/motion batch were drawn from [deenukhan/animation-styles](https://github.com/deenukhan/animation-styles) (MIT), [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar), and [Morphy's Library.md formats](https://www.appmorphy.com/formats). Names are used only to identify visual looks; descriptions, recipes, and previews here are written from scratch, and no upstream `SKILL.md` text, artwork, or footage is copied.
- All preview images in this repo are original SVG diagrams.

## License

[MIT](LICENSE)
