# Tareq Monour Portfolio — V2

A research + engineering portfolio built with Next.js, TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run build
npm start
```

## Content updates

Edit the `research` and `projects` arrays in [`src/data/portfolio.ts`](src/data/portfolio.ts). The portfolio renders new records from this file using the types in [`src/types/index.ts`](src/types/index.ts).

### Add a research work

1. Add an object with a stable, unique `id`, plus `title`, `year`, `type`, `status`, `category`, `description`, and `tags`. Add authors, venue, or organization when available. Primary and optional secondary categories become filters automatically.
2. Set any available `doiUrl`, `paperUrl`, `pdfUrl`, `arxivUrl`, `githubUrl`, or `liveUrl`. For a local PDF, place it in `public/papers/` and set `pdfUrl` to its `/papers/` path. Supply `bibtex` to offer a citation download.
3. Set `featured: true` if the work should be available for a future highlight. Select featured records with `research.filter((work) => work.featured)`.

### Add a project

1. Add an object with a stable, unique `id`, plus `title`, `category`, `description`, and `tech`. Optionally include `year`, `status`, or `achievement`.
2. Set `liveUrl` or `githubUrl` wherever a destination exists. Set `featured: true` to move the project into the showcase above the grid.
3. For a real screenshot, place it in `public/projects/`, set `image` to its `/projects/` path, and provide a descriptive `imageAlt`. Featured projects use a title panel when no screenshot is available.

## Included interactions

- Sticky section navigation
- Active-section indicator
- Dark/light theme toggle
- Accent palette selector
- `Ctrl/Cmd + K` command palette
- Research search and category filters
- Research and academic, industry and engineering, and education tracks
- Professional profiles, email copy, and direct CV downloads
- Responsive mobile navigation
- Scroll reveal and research ecosystem animations

## Branding

- Custom `TM` favicon: `src/app/icon.svg`
- Professional portrait: `public/images/tareq-monour.png`
- Academic/Industry CV PDFs in `public/documents/`

## HTML and hydration

The root `html` and `body` elements suppress attribute-only hydration warnings from browser extensions such as Grammarly. Extensions can inject `data-new-gr-c-s-check-loaded` and `data-gr-ext-installed` before React hydrates. Compare behavior with extensions disabled when diagnosing those attributes. Descendant components retain React's normal hydration diagnostics.
