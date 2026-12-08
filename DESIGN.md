# Design System — B Active Event Management

## Aesthetic World
Monochrome Architectural Operations — a strict black-and-white editorial system built for field-grade precision and luxury event hospitality. High-contrast obsidian (`#09090B`) and pure white (`#FFFFFF`) bands alternate cleanly with hairline architectural rules, letting the white transparent `bactive-logo.webp` and real event photography lead without decorative color noise.

## Color Palette
- **Obsidian Ground:** `#09090B` (primary dark sections, navbar on scroll, footer)
- **Pure Black:** `#000000` (footer base)
- **Pure White:** `#FFFFFF` (alternating editorial bands, primary dark-surface CTAs, logo)
- **Paper Zinc:** `#F4F4F5` (form & confirmation surfaces on light ground)
- **Secondary Ink (on dark):** `#D4D4D8` / `#A1A1AA` (≥ 7:1 contrast on `#09090B`)
- **Secondary Ink (on light):** `#52525B` (≥ 7:1 contrast on `#FFFFFF`)
- **Hairline Borders:** `rgba(255, 255, 255, 0.15)` on dark, `rgba(9, 9, 11, 0.15)` on light

## Typography
- **Display Face:** `Barlow Condensed` (weights `600`, `700`, `800`, uppercase, tight tracking `-0.025em` to `-0.015em`, tight leading `0.88`–`0.95`)
- **Body & UI Face:** `Archivo` (weights `400`, `500`, `600`, `700`)
- **Numerals:** `tabular-nums` on all phone numbers, headcounts, phase numbers, and slider readouts.

## Photography Treatment
- **Hero Section:** Silver-gelatin high-contrast monochrome (`grayscale contrast-125`) to anchor the black-and-white first viewport.
- **Services, Gallery & About:** Full natural color photography framed inside sharp monochrome architectural containers.

## Layout & Component Grammar
- **Max Container:** `1440px` (`px-5 sm:px-8 lg:px-12`)
- **Corners:** Sharp `0px` architectural corners across buttons, cards, inputs, and image plates.
- **No Kickers / Eyebrows:** Headings carry their own hierarchy without small uppercase labels above them.
- **Signature Interactions:**
  1. Interactive 5-Discipline Showcase (`HomeServicesShowcase.tsx`) updating the editorial plate and deliverables on click/hover.
  2. Interactive Field Deployment Configurator (`CrewConfigurator.tsx`) calculating recommended Traffic Marshals, Ushers, Route/Valet Specialists, and Supervisors, passing them directly to `/booking/`.
  3. Filterable Events Field Archive (`/events/`) with keyboard-accessible full-screen Lightbox.
