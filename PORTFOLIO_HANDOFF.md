# Portfolio Architecture & Handoff

Canonical single-view portfolio architecture for **Sumedh Gaikwad (`Applied AI Engineer | Full-Stack Developer`)**.

- **Design System:** Documented in `DESIGN.md` (`#FFFFFF` page, `#F8FAFC` surface, `#F1F5F9` elevated surface, `#E2E8F0` / `#CBD5E1` borders, `#0F172A` / `#475569` / `#5B6778` text, `#00538C` editorial cobalt accent, `#16A34A` live status dot only, self-hosted Geist Sans, Geist Mono, Newsreader, and Alex Brush via `@fontsource`, structured with CSS variables so a dark toggle can be added later).
- **Content Layer (`src/content/`):** All copy, metrics, links, experience, academics, tech stack, and interactive diagram topologies live in strongly typed modules (`site.ts`, `projects.ts`, `experience.ts`, `stack.ts`, `academics.ts`).
- **Case Studies (`src/pages/ProjectPage.tsx` + `src/components/ArchitectureDiagram.tsx`):** Hand-built HTML/SVG interactive node diagrams (keyboard and click accessible, vertical below `768px`, with explicit text equivalents).
- **Verification:** Covered by `npm run lint`, `npm test` (Vitest + Testing Library), `npm run build` (`tsc -b && vite build`), and desktop/mobile E2E checks.
