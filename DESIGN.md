# Portfolio Design System

## 1. Visual Direction
Monochrome black-and-white gradient system with frosted translucent glass surfaces (`glass-card`, `glass-bar`, `glass-dock`), solid background fallbacks, restrained top-fading halftone dot-matrix + subtle radial highlight (`bg-ambient-depth`), and a clean `max-width: 1140px` layout.

- **Fonts:** `Newsreader` serif for headings (`h1`–`h2`–project headings), `Geist Sans` for body and UI labels, `JetBrains Mono` strictly for tags and dates, and `Alex Brush` kept solely for the header signature badge.
- **Themes:** Monochrome obsidian dark default (`#070708` / `#101012` / `#FAFAFA`) and crisp white light toggle (`#F6F6F8` / `#FFFFFF` / `#0A0A0C`), maintaining `>= 4.5:1` contrast and `>= 14px` text floor.

## 2. Home Sections & Dock
1. **Hero:** Clean editorial opening (`I build from first principles and ship to production.`), `Currently building: AI App Builder` badge, buttons (`View work`, `Resume`), and inline email/socials row.
2. **Selected Work:** Alternating full-width project showcase rows (`/previews/*`) with `Live`, `Case study`, and `Source` links in the text row.
3. **Currently Building:** Self-verifying code generation loop (`Prompt -> Generate -> Build & Verify -> Self-Heal` with `04 -> 03` return loop).
4. **How I Work:** Interactive 3-column desktop cards (`Reason`, `Architect`, `Build`).
5. **Experience:** Virtual2Reality and Actima Software.
6. **Skills:** Wrapped icon+label glass pills matching the compact chip layout.
7. **Academics:** B.E. Computer Engineering (SPPU `2026`, CGPA `8.83`, SGPA `9.47`) + upGrad certification.
8. **Contact:** `Hiring for applied AI or full-stack? Let's talk.`
- **Header & BottomDock:** Visible section links directly in the top Header (no dropdown menu, no Hero Index box), plus an always-visible frosted glass `BottomDock` with `44px × 44px` touch targets, GPU hover lift, tooltips, active glow, and Light/Dark switcher.
