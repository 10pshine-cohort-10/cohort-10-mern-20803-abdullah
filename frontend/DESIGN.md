# Frontend Design System - ScribeFlow

Faithful recreation of the ScribeFlow notes landing reference (sage / cream / ink).

## Color Palette

| Token | Hex | Use |
|---|---|---|
| Background | `#FAF9F6` | Page background |
| Surface | `#FFFFFF` | Cards, sections |
| Surface low | `#F5F4F0` | Elevated cards |
| Primary | `#237A17` | CTA buttons |
| Highlight green | `#B7E59D` | Hero word selection |
| Sage banner | `#DCE9DF` | Mid-page banner |
| Ink border | `#1E241B` | Card borders / hard shadows |
| Text | `#181D15` | Headings |
| Muted text | `#4F564B` | Body / labels |

## Typography

- **Instrument Sans** - display, titles, body, labels
- **Newsreader** (italic) - editorial headlines (`features`, `first-in`, CTA)
- **Material Symbols Outlined** - UI icons in the pill bar / footer

## Landing Structure

1. Nav - logo, Products / Testimonial / About Us / Resources, Download Now
2. Hero - "Digitalize handwritten notes in seconds" with selection handles + flow pill + 3 tilted hard-shadow cards
3. Features - 4-column editorial grid
4. Sage community banner
5. Email CTA with wireframe background
6. Clean footer

## Cards

- `border-2` ink border
- Hard offset shadow `0 6px 0 #1E241B`
- Soft tilt on desktop (`-rotate-3` / `rotate-3`)
- Hover: straighten + slight lift
