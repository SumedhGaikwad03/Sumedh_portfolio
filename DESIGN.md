# Portfolio Design System

## 1. Visual Direction
Open, unboxed single-column portfolio combining editorial typography (`Alex Brush` signature badge in top-left, `Newsreader` serif Hero headline, `Geist Sans` body and unnumbered headings, `JetBrains Mono` metadata/code chips, and `Virgil` for the interactive `Reason` / `Architect` / `Build` scroll section) with a sleek green-and-black matte terminal palette (`#090B0A` / `#101412` default dark, `#F8FAF8` / `#FFFFFF` optional light mode toggle), frosted glass Header/Dock (`glass-bar` / `glass-dock`), GitHub project cards with real build previews (`/previews/*.png|jpg` + `Source` badge), and icon-badged `Skills` pills.

## 2. Tokens
| Token | Dark (Default) | Light (Toggle) | Use |
|---|---|---|---|
| bg | `#090B0A` | `#F8FAF8` | page canvas |
| surface | `#101412` | `#FFFFFF` | cards, dock surface |
| surface-2 | `#171D19` | `#EFF4F0` | hover, pills, diagram nodes |
| border | `#212A24` | `#DCE5DE` | 1px card & divider borders |
| border-hover | `#324237` | `#BDCBC0` | hover & focus borders |
| text | `#F0F4F1` | `#111613` | primary headings |
| muted | `#9EA8A1` | `#4A554E` | body prose (`16px–17.5px`) |
| faint | `#78847C` | `#637068` | metadata, dates |
| accent | `#34D399` | `#0D7A4E` | signature, italic hero accent, links, emerald active borders |
| on-accent | `#06130D` | `#FFFFFF` | text on accent CTA |
| ok | `#22C55E` | `#15803D` | status indicator signals |

## 3. Verification & Content Sources
- Positioning, exclusions (`Finance One`, `Smart Traffic`, `STD | ENG`, `8.33`), and verified project links come from `PORTFOLIO_CONTEXT.md` and `public/resume.pdf` (`CGPA: 8.83`, `SGPA: 9.47`).
- Engineering principles (`Correctness > Cleverness`, `Evidence > Claims`, `Explicit State > Hidden Magic`, `Boring Infra > Fragile Abstractions`) are synced from `https://github.com/SumedhGaikwad03/SumedhGaikwad03`.
