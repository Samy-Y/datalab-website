# TASTE.md — Design & Engineering System Reference

Functional, reusable specification of visual, UX, and technical preferences established for `data-lab.ma`.

---

## 1. Core Aesthetic & References
- **Style**: Swiss Editorial / International Typographic Style. Sharp angular geometry, `1px` structural hairlines, disciplined modular grids, generous intentional whitespace, flush-left ragged-right text.
- **References**:
  - `ges-2.org`: grid discipline, editorial typography, clean motion. *(Fix its main flaw: links must be immediately distinguishable from body text.)*
  - `ff-architect.framer.website`: minimalist spatial balance, image-led clarity.

---

## 2. Hard Ban List (Zero Tolerance)
- **No rounded corners**: `border-radius: 0` globally.
- **No gradients, no glows, no blurry shadows**: flat surfaces and solid hard-edged offset shadows (`#513164`, `#E3C8F3`, `#CCCCCC`) only.
- **No background patterns**: clean solid backgrounds; geometric motifs belong in the logo/favicon only.
- **No badges, pills, or tag chips**.
- **No key-figure / metric / stats strips**.
- **No verbose copy**: short, direct, dynamic sentences; no `Lorem ipsum`, no image `<figcaption>` captions, no redundant footers.
- **No em-dashes (`—`)** in prose.
- **No Unicode UI arrows (`→`, `←`, `↑`, `↓`)**: use crisp geometric `<svg>` icons (`stroke-linecap="square"`).
- **No lateral slide-out drawers**: secondary navigation opens in a centered, compact chamfered popup modal.
- **No category filter bars** on small lists (keep ≤ 5 curated items directly scannable).

---

## 3. Color & Theme Architecture
- **Official Palette**:
  - Primary Purple: `#513164` | Tertiary Purple: `#7625A4`
  - Lilac Light: `#E3C8F3` | Lilac Dark: `#AE87C4`
  - DataLab Black: `#272727` | Pure White: `#FFFFFF`
  - Red Accent Light: `#C53F55` | Red Accent Dark: `#963A49`
- **Light / Dark Mode**:
  - User toggle persisted in `localStorage` (`datalab_theme`), applied before first paint.
  - Brand logos automatically swap between black-text and white-text SVGs.
- **High-Contrast Alternating Bands**:
  - Full-bleed bands separated by `1px` hairlines (`#FFFFFF` / `#F3F1F6` / `#272727` in Light; `#272727` / `#1F1E23` / `#17161A` in Dark).
- **Red Accent Usage**:
  - Reserved for subtle status/data marks (logo cursor, terminal cursor) and bold flat geometric tiles on WIP / `404` pages.

---

## 4. Typography & Link Ergonomics
- **Headings & Navigation**: `Atkinson Hyperlegible` (`700` bold for titles/ribbons, `400` regular for primary menu links).
- **Body**: `Inter` `300` (Light) for paragraphs (`15–17px`); `200` (Extra Light) reserved strictly for large display/lead copy (`>= 22px`).
- **Monospace**: `JetBrains Mono` (`400`) used sparingly—only for email, short dates, mandate years (`2026–2027`), and `404`.
- **Links**: Unmistakable contrast via accent color (`#7625A4` light / `#E3C8F3` dark), `1.5px` underline (`text-underline-offset: 3px`), and solid block-fill hover (`#AE87C4` / `#513164` + `#FFFFFF` text).

---

## 5. Signature Geometric Components
- **Parallelogram Ribbons**: `clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%)` for board roles and section banners.
- **Interlocking 3-Segment Chevrons**: `shape=step` rows for Events (purple title/date + grey summary with solid drop shadow + clipped cover photo). Non-clickable items omit CTA links and hover elevation.
- **Chamfered Modals & Popups**: top-left `22px–28px` chamfered corner + solid purple bottom-offset shadow.
- **Offset Photo Frames**: `1:1` portraits and `23:15` hero image with solid offset color blocks (`#513164` / `#E3C8F3`). Cutout portraits require transparent backgrounds normalized to uniform framing.
- **Abstract Flat Tiles**: `1px`-divided solid color blocks on WIP (`Projects`) and `404` pages.

---

## 6. Motion & Interactivity
- **Restraint**: One signature entrance animation on initial Home load only (curved Bezier stroke-draw on standard letters, sequential node-to-node draw on `A`, upward cursor pull on `L`, `EMINES` fade-in last, staggered menu reveal).
- **Subtle Micro-Interactions**:
  - Directional arrow nudges (`±4px`) on link hover/focus.
  - Projects workstation SVG: articulated typing arm + smooth `requestAnimationFrame` exponential-damped cursor pointing (`dx > 12` in front of silhouette, within proximity radius; ignores cursor behind silhouette).
- **Accessibility**: Full keyboard navigation (`Esc`, `Enter`, `ArrowLeft`/`ArrowRight` in galleries), ARIA roles/labels, and complete `prefers-reduced-motion: reduce` fallback.

---

## 7. Mobile & Responsive Rules
- **No Wasted Viewport Space**: On mobile (`<= 900px`), Home uses full `100dvh` vertical distribution:
  1. Top full-width utility bar (`FR ⌄` + theme toggle) with `1px` bottom border.
  2. Full-width brand logo (`width: 100%`) centered in remaining upper space.
  3. Full-width navigation links separated by `1px` horizontal hairlines.
  4. Left-aligned social icon buttons at the bottom.
- **Event Rows**: Stack cleanly into sharp vertical cards on `<= 720px`.

---

## 8. Tech Stack & Deployment
- **Architecture**: Pure static HTML / CSS / Vanilla JS (zero frameworks, zero build tools, zero npm dependencies). Works via `file://` and static hosts.
- **Bilingual**: French (`fr`) default, English (`en`) switchable, persisted in `localStorage`.
- **Hosting**: GitHub Pages (`CNAME` + `.nojekyll` + custom `404.html`), zero analytics/tracking.
