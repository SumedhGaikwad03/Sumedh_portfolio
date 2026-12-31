# Portfolio Design System

## 1. Reference synthesis
Visual rhythm and typography pairing incorporate structural polish from `https://www.deepanshu.live/#`, adapted onto Sumedh's pure white light palette (`#FFFFFF`) with 100% original content and structure (zero copied text, metrics, or personal bio).

| Reference | Status | Adopted Visual Patterns (Adapted to White Theme) |
|---|---|---|
| deepanshu.live | Inspected (`1280x800`) | 4-font editorial pairing (`Alex Brush` signature wordmark with tilted hairline underline, `Newsreader` display serif + italic accent phrase, `Geist Sans` body/section headings, `Geist Mono` indices/links/dates); `01` mono index + `h2` + `1px` hairline rule section bars; narrow `~820px` single-column reading rhythm; restrained underlined mono links (`editorial-link`); crisp hairline elevation on card hover. |
| deepakv.me | Not inspected | none |
| aditipolkam.me | Not inspected | none |
| siddz.com | Not inspected | none |

## 2. Tokens (Editorial Crisp White Theme)
| Token | Value | Use |
|---|---|---|
| bg | `#FFFFFF` | page canvas |
| surface | `#F8FAFC` | cards |
| surface-2 | `#F1F5F9` | hover, code, diagram nodes |
| border | `#E2E8F0` | default 1px border & hairline rules |
| border-hover | `#CBD5E1` | hover, focus containers |
| text | `#0F172A` | primary headings & ink |
| muted | `#475569` | body copy |
| faint | `#5B6778` | metadata, dates |
| accent | `#00538C` | editorial cobalt blue: section headings, italic accents, links, focus ring, primary CTA |
| on-accent | `#FFFFFF` | text on primary CTA |
| ok | `#16A34A` | `OPEN_TO_WORK` status dot only |

- Fonts (self-hosted via `@fontsource`): `Geist Sans` (UI/body/section titles), `Newsreader` (`400`/`500` + italic for Hero `h1` & editorial highlights), `Alex Brush` (signature header/footer wordmark), `Geist Mono` (indices, dates, tags, links).
- Layout: `max-width: 820px`; prose `60ch`; side padding `20px / 32px`; section gap `96px` desktop, `64px` mobile.
- Motion: `160ms cubic-bezier(.2,.8,.2,1)`; card hover shifts `border-hover`, `surface-2`, `-2px` Y lift with whisper-soft shadow (`0 1px 2px rgba(15,23,42,0.04), 0 10px 24px -16px rgba(15,23,42,0.14)`). Link arrows shift `2px`.

## 3. Route map
- `/`: Hero, Summary, Currently Building, Selected Work, Experience, Tech Stack, Academics, Current Focus, Contact
- `/projects/perps`, `/projects/atrio`, `/projects/virtual2reality`: back link, header, problem, architecture diagram, implementation, key decisions, links, next project
- `*`: not found, link home

## 4. Invariants
- No horizontal overflow at `390`, `768`, or `1280px`; `min-w-0` on every grid/flex child with code, URLs, or truncated text.
- One `h1` per route, landmarks, skip link, visible focus ring (`2px` accent, `2px` offset).
- `prefers-reduced-motion` disables transitions, card lift, and smooth scrolling.
- Text contrast AA/AAA across `#FFFFFF`, `#F8FAFC`, and `#F1F5F9` (`#00538C` hits `7.7:1` on `#FFFFFF`).
- Per-route `document.title`; instant scroll to top on route change; `/#work` anchors work directly.
