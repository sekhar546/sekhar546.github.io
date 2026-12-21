# Design System — Executive Dark Authority

Portfolio design system for **Raja Sekhar Reddy Gajjala** (`Data Architect & Lead Data Engineer`).
Adopted from Stitch Option 1 (**Executive Dark Authority**).

## Brand Identity

- **Role**: Data Architect & Lead Data Engineer | Regulated Data Platforms & AWS/Snowflake Lakehouse
- **Tone**: Executive, authoritative, human-centered, precise
- **Audience**: Big Five banking VPs of Data, Enterprise Architecture committees, hiring managers, technical recruiters

## Color System

| Token | Value | Usage |
|---|---|---|
| `obsidian` | `#0B0F17` | Primary page background |
| `slate-surface` | `#121824` | Card and band surfaces |
| `slate-elevated` | `#182132` | Nested cards, pills, active dossier tab |
| `slate-border` | `#263248` | Default hairline borders |
| `alabaster` | `#F3F5F8` | Primary headings & high-contrast body text |
| `pewter` | `#9BA7B8` | Secondary copy & descriptions |
| `text-dim` | `#8796AA` | Tertiary metadata (WCAG AA compliant on `#0B0F17`/`#121824`) |
| `champagne` | `#D4AF6A` | Primary executive accent, CTAs, active borders, ownership cues |
| `ice-blue` | `#60A5FA` | Secondary technical accent (ingest/engineering/links) |
| `emerald-signal` | `#34D399` | Positive outcomes, compliance, reliability metrics |

## Typography

| Element | Font | Weight | Usage |
|---|---|---|---|
| Display / Headings | Plus Jakarta Sans | 600–800 | Name hero, section headings, card titles |
| Body | Inter | 400–600 | Summaries, bullets, descriptions |
| Code / Metrics / Meta | JetBrains Mono | 400–600 | Badges, KPI kickers, dates, ADRs, tech tags |

## Layout & Sections

- Single-page scroll layout with `max-w-[1320px]` container width and sticky executive navigation bar (`RG` monogram + identity + 5 anchor links + `Download Resume` CTA).
- **Hero + Direct Outreach Bar + Portrait**: 12-col asymmetric hero putting Raja's full name, `Data Architect & Lead Data Engineer`, Toronto location, direct contact bar (`mailto:`, `tel:`, LinkedIn, GitHub, Resume), and real headshot (`public/assets/profile.webp`) above the fold.
- **Verified Outcomes Bento Grid**: 6-card metrics strip attributing every outcome directly to Raja with contextual navigation links.
- **About + Medallion AWS Lakehouse Blueprint + ADR Cards**: 5-stage horizontal architecture diagram + 3 formal ADR trade-off cards with direct `mailto:` discussion links.
- **Experience — Master-Detail Career Dossier**: Accessible `tablist` / `tabpanel` switching across Virtusa (dual-track A/B), ValueMomentum, Diligent, and Optum/UHG.
- **Projects — 4 Featured Production Systems**: 2×2 filterable grid (`All`, `Data Engineering`, `Cloud`, `AI/ML`) with contextual outreach links.
- **Skills & Radar**: 8-card Technical Capabilities grid + Proficiency Bars + Chart.js Radar (`#D4AF6A` champagne accent).
- **Education & Languages**: 2-column executive credentials band.
- **Contact Band & Footer**: High-visibility outreach strip + clean compact footer.

## Accessibility & Motion

- Single `<h1>` per page, semantic landmarks (`<header>`, `<nav aria-label>`, `<main>`, `<footer>`), skip link first in focus order.
- Global `:focus-visible` outline (`2px solid #D4AF6A`, `2px` offset).
- Roving keyboard navigation (`ArrowUp`/`ArrowDown`/`Home`/`End`) on Career Dossier tabs.
- All icons are inline SVGs (no icon-font CDN dependency).
- Scroll reveals and typing cursor blink respect `@media (prefers-reduced-motion: no-preference)`.
