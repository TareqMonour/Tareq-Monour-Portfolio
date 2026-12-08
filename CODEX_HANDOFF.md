# Codex handoff

This is the V2 baseline. Do not replace it with a generic portfolio template.

## First run

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

## Visual intent

- Clean academic + industry identity, not a dashboard.
- Wide responsive layout with restrained whitespace.
- Professional portrait is the hero anchor.
- The research ecosystem diagram belongs below the focus section, not in the hero.
- Dark midnight / teal / research-blue visual system; optional accent and light-mode controls are already implemented.
- Content density should increase deeper down the page, while the hero remains calm.

## Functional baseline already included

- Sticky active navigation
- Responsive mobile navigation
- Dark/light theme
- Accent palette
- Ctrl/Cmd + K command palette with keyboard navigation
- Research filters and text search
- Experience / Education tabs
- Scroll reveal and research ecosystem animation
- Academic and Industry CV downloads

## Content source

Update content primarily in `src/data/portfolio.ts`.

## Do not do

- Keep the custom TM personal branding.
- Do not replace the portrait with an AI-generated face.
- Do not add heavy particle backgrounds, 3D globes, or excessive neon effects.
- Do not hardcode portfolio content inside presentation components when it belongs in the data layer.
