# Contributing a visual animation style

Thanks for helping grow the directory. Adding a style is a small, reviewable change.

## Add a style in 3 steps

### 1. Add a preview image

Put your image in `public/images/styles/`.

- **Name it after the id:** `your-style-id.svg` (or `.webp` / `.jpg` / `.png`)
- **Recommended size:** around `540×720` (3:4 portrait) so it matches the preview frame
- **Keep it light:** aim for under ~400 KB
- **Use your own artwork** — original diagrams or your own renders. Don't upload frames, logos, or assets taken from someone else's video or game without permission.

### 2. Add an entry to the data file

Open [`src/data/styles.ts`](src/data/styles.ts) and add one object to the `styles` array:

```ts
{
  id: 'your-style-id',                 // unique, lowercase, hyphen-separated
  name: 'Your Style Name',             // display title
  description:
    'One or two lines explaining the look and what kind of story it suits.',
  tags: ['2d', 'minimal', 'explainer'],// 3–4 short, searchable tags
  image: '/images/styles/your-style-id.svg',
  recipe:
    'Short reusable command or build notes, with \\n for line breaks.\n' +
    'Describe the visual rules (shapes, easing, palette, render setup).',
  // exampleUrl: 'https://...',        // optional, only if genuinely useful
},
```

Notes:
- `id` must be **unique** and match the image filename.
- `recipe` is where the value is for code-built animation: the skill/command if there is one, or a 2–4 line recipe of the visual rules and how to render it.
- Keep `description` about the **look**, not a specific person's video.
- Prefer reusing existing tags so filtering stays useful.
- Don't repeat the same link across many entries; credit sources in your PR description instead.

### 3. Run it locally and open a PR

```bash
npm install
npm run dev
```

Confirm your style appears in the list, the preview loads, the recipe panel renders, and search finds it. Then open a pull request.

## PR checklist

- [ ] The preview image is original or properly licensed to include in this repo
- [ ] The `id` is unique and matches the image filename
- [ ] `name`, `description`, `tags`, `image`, and `recipe` are filled in
- [ ] `npm run build` passes

## Other contributions

Bug fixes, new render recipes, accessibility improvements, and design tweaks are also welcome. For bigger changes, open an issue first so we can align on direction.
