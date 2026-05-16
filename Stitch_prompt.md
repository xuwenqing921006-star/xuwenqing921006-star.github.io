# Stitch Prompt — Personal Website Prototype (Hand-Drawn Style)

Copy everything below the line into Stitch (or your prototyping tool) as the generation brief.

---

## Role & Output Type

You are an expert frontend engineer, UI/UX designer, visual design specialist, and typography expert. Generate a **high-fidelity clickable prototype** for a **personal homepage / portfolio site** (resume & self-introduction). Deliver **multiple screens** (frames) with consistent navigation: **Home**, **About**, **Contact**, and **Works**. Use **English UI copy** unless specified otherwise (brand marks may stay as given).

**Critical constraint — no photography or portrait imagery:** Do **not** include real photos, stock photos, illustrated faces, or circular profile pictures. Replace any avatar or portrait area with **abstract placeholders only** (e.g., dashed outline frame, scribbled silhouette glyph, initials “XU” in a rough badge, or empty sticky-note panel labeled “Avatar placeholder”). No faces.

---

## Site Goals & Positioning

- **Site type:** Personal homepage.
- **Primary purpose:** Resume-style introduction — communicate who I am as a professional at a glance.

---

## Brand & Identity

- **Logo / wordmark:** Uppercase **“XU”** (treat as primary brand mark on the Home header area).
- **Professional headline (Hero):** **“A Product Manager”** — prominent on the Home hero.
- **Primary CTA on Home:** Button labeled **“Contact Me”** placed below the hero headline area.

---

## Information Architecture & Screens

### Global navigation (all pages)

- **Placement:** Fixed **top-right** navigation cluster (desktop); on mobile, translate to an equivalent **top-right** accessible pattern (e.g., compact menu that opens from the top-right) without breaking the hand-drawn aesthetic.
- **Nav items (exact labels):** **Home**, **About**, **Contact**, **Works**.
- **Interaction:** Standard in-prototype navigation — tapping a nav item switches to the corresponding screen/frame.

### Screen: Home

- Header row: **“XU”** logo/mark on the left (or visually dominant left zone); **nav top-right** as specified.
- Hero/main area: Large handwritten-style headline **“A Product Manager”** with playful emphasis hierarchy (not generic corporate hero).
- Below hero: **“Contact Me”** button as the main call-to-action.
- Optional secondary scribbled accents (arrows, dashed underlines) pointing toward the CTA — **no photos**.

### Screen: About

- **About Me** content sections left intentionally **structured but lightly placeholder** (headings + short lorem-style handwritten-looking lines are OK). Focus on **layout + components**, not real biography text.
- Maintain the same global nav.

### Screen: Contact

- Include areas for **contact methods** as clear UI targets (icons + labels), specifically placeholders for:
  - **WeChat**
  - **GitHub**
  - **Xiaohongshu (Little Red Book)**
- **Avatar rule:** Show an **avatar slot** only as a **non-photo placeholder** (dashed wobbly frame, “no image” scribble, or initials badge). **Do not** render a human face or realistic portrait.

### Screen: Works

- A simple **works / portfolio grid or list** using **non-photo placeholders** (sketched rectangles, tape labels, post-it thumbnails with dashed borders). No screenshots of real products required — prioritize the visual system and spacing.

---

## Visual Style Reference

Style inspiration aligns with the **Hand-Drawn / sketch-note** direction documented on Design Prompts-style briefs (organic UI, imperfect geometry). Apply the following **design system** faithfully across all frames.

### Design Philosophy

Celebrate authentic imperfection: sketch-on-paper energy, sticky-note collage, napkin diagrams. Reject sterile precision.

**Core principles**

- **No straight-line perfection:** Use **wobbly / irregular border radii** on containers, buttons, inputs, and cards — not generic pill or uniform rounding alone.
- **Authentic texture:** Light **paper grain / dot grid** on the page background.
- **Playful rotation:** Slight tilts (**about −2° to +2°**) on select cards and accents; subtle hover “jiggle” where appropriate.
- **Hard offset shadows only:** **No blur.** Use solid offsets (e.g., **4px 4px 0** pencil shadow) for a cut-paper layered look; stronger emphasis with **8px 8px 0** where needed.
- **Handwritten typography:** **Kalam (700)** for headings; **Patrick Hand (400)** for body.
- **Scribbled decoration:** Dashed dividers, sketch arrows, tape strips, thumbtacks, irregular shapes — never overly clean Material/chips-by-default UI.
- **Limited palette:** Warm paper background, pencil ink, correction-marker red accent, optional blue pen secondary accent.

### Design Tokens (Light Mode)

- **Background:** `#fdfbf7` (warm paper)
- **Foreground / ink:** `#2d2d2d` (soft pencil black — not pure `#000`)
- **Muted / erased pencil:** `#e5e0d8`
- **Accent (marker red):** `#ff4d4d`
- **Border / lead:** `#2d2d2d`
- **Secondary accent (ballpoint blue):** `#2d5da1`

### Typography

- Headings: **Kalam**, bold marker-like weight (~700).
- Body: **Patrick Hand**.
- Scale: Headlines should feel like **emphasized notebook titles** — strong size contrast vs. body.

### Radius & Borders

- **Wobbly corners are mandatory** on primary UI surfaces. Prefer irregular compound radii (example pattern):  
  `border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;`  
  Reuse **two presets** mentally: **`wobbly`** (small controls) and **`wobblyMd`** (cards/sections).
- Border thickness: **at least** ~2px; emphasize key frames with **3–4px**.
- Use **`border-dashed`** for secondary sketch dividers and placeholder frames.

### Surfaces & Effects

- **Paper texture (subtle):** Dot/grid suggestion via radial dots on the canvas background (light touch).
- **Cards:** Mostly white `#ffffff` with wobbly ink border; optional **post-it yellow** `#fff9c4` for featured blocks.
- **Shadow recipe (standard):** `box-shadow: 4px 4px 0 0 #2d2d2d;`  
  **Hover lift:** reduce offset (e.g., `2px 2px`) with slight translate for “pressed toward user” playfulness.
- **Active press:** shadow can flatten toward **0** with increased translate for tactile feedback.

### Components — Buttons

- Wobbly shape, Patrick Hand label text.
- Default: white fill, thick ink border, hard shadow.
- Hover: fill **accent red** `#ff4d4d`, **white** label, smaller shadow + slight translate.
- Active: “press flat” (minimal/no shadow, more translate).
- Secondary variant: muted `#e5e0d8` base; hover toward **blue** `#2d5da1` (still handwritten).

### Components — Cards / Containers

- Wobbly borders + modest layered shadow (still **no blur**, keep collage logic).
- Decorative modes (use sparingly but unmistakably): **`tape`** translucent strip; **`tack`** red pin circle.

### Components — Inputs (only if you include a simple contact form)

- Full wobbly boxed fields (not underline-only).
- Focus: blue `#2d5da1` border + subtle ring (`ring` equivalent ~20% opacity), preserve irregular radius.

### Layout & Composition

- Container width: sketchbook feel — roughly **`max-w-5xl`** equivalent visual tension (not ultra-wide).
- Responsive: mobile-first stacking; preserve handwriting + wobble at all breakpoints.
- Maintain **generous vertical rhythm** between sections.
- Use **Lucide-style** line icons if icons appear — slightly heavier stroke (~2.5–3) inside rough circles.

### Motion

- Fast snappy transitions (~100ms) on playful rotates/transforms.
- Optional gentle looping bounce **only** on decorative scribbles (keep subtle; never distracting).

---

## Non-Genericness Checklist (Must Feel “Designed”, Not Template)

- Avoid perfect symmetric hero layouts — introduce **intentional asymmetry** and slight rotations.
- Include **at least one** hand-drawn SVG-style accent per major screen (arrow, squiggle connector, corner ticks on a placeholder frame).
- Navigation links may use **wavy / dashed underline** motifs on hover/active states.
- **No straight-edged corporate cards** — wobble everything important.

---

## Accessibility & Usability (Still Required)

- Minimum ~**48px** tap targets for buttons/links where possible.
- Strong **ink-on-paper** contrast for primary text; do not rely on red alone for critical meaning.
- Clear focus states that remain **on-brand** (blue focus border + soft ring), without breaking wobbly corners.

---

## Deliverable Structure for Stitch

Provide **four main frames**: **Home**, **About**, **Contact**, **Works**, plus **clear top-right navigation** repeated on each. Link them as a simple prototype flow. Keep copy minimal and placeholder-friendly; prioritize **visual system fidelity**, **IA correctness**, and **no photographic imagery**.

---

### Source Notes (for you, not necessarily printed in UI)

- Structure derived from a personal-site mind map: homepage positioning as PM introduction + resume framing; explicit nav items; contact channels include WeChat, GitHub, Xiaohongshu.
- Style cues aligned with **Design Prompts–style Hand-Drawn UI** guidance (see [designprompts.dev](https://www.designprompts.dev/) for comparable prompt patterns).
