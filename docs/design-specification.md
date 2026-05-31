# Design Specification: The "Cinematic Swiss" Aesthetic

## 1. Direction & Rationale
**Style Name:** Cinematic Swiss Minimalist
**Essence:** A rigorous academic framework wrapped in a premium, immersive darkroom aesthetic.
**Rationale:**
- **Swiss Design (Structure):** Provides the necessary grid-based order for complex curriculum data and historical timelines. The strong typography lends academic authority.
- **Dark Mode (Atmosphere):** Mimics the photography darkroom and digital editing suites (Lightroom/Capture One). It allows photographs to be the absolute focal point (luminosity) without fighting a white background.
- **International Orange (Accent):** A nod to classic camera aesthetics (lens markings, record buttons) and the Swiss style's bold use of color.

**Visual Key:**
> "The precision of a Leica rangefinder meets the immersion of a cinema screen."

## 2. Design Tokens

### 2.1 Color Palette (Dark Mode First)

**Primary Surfaces (OLED Optimized):**
| Token | Value | Role |
|-------|-------|------|
| `bg-default` | `#000000` | Main page background (Pure Black) |
| `bg-surface` | `#111111` | Cards, panels, headers (Near Black) |
| `bg-elevated`| `#1A1A1A` | Hover states, modals |

**Typography Colors (Zinc/Greyscale):**
| Token | Value | Role |
|-------|-------|------|
| `text-primary` | `#E4E4E7` | Headings, Body (Zinc-200) - Never pure white |
| `text-secondary`| `#A1A1AA` | Metadata, captions (Zinc-400) |
| `text-muted` | `#52525B` | Dividers, inactive text (Zinc-600) |

**Accent (The "Leica" Red/Orange):**
| Token | Value | Role |
|-------|-------|------|
| `accent-primary` | `#FF3B30` | CTAs, active links, timeline markers (International Orange) |
| `accent-hover` | `#D12E26` | Button hover states |

**WCAG Compliance:**
- `#E4E4E7` on `#000000`: 15.2:1 (AAA)
- `#FF3B30` on `#000000`: 4.7:1 (AA) - *Use for large text/buttons only*

### 2.2 Typography (Swiss Standard)
**Font Stack:** `Inter`, `Helvetica Neue`, `Arial`, sans-serif.

| Role | Size (Desktop) | Weight | Tracking | Line Height |
|------|----------------|--------|----------|-------------|
| **Display XL** | 72px | Bold (700) | -0.02em | 1.1 |
| **Heading L** | 48px | Bold (700) | -0.01em | 1.2 |
| **Heading M** | 32px | Medium (500)| -0.01em | 1.3 |
| **Body L** | 20px | Regular (400)| 0 | 1.6 |
| **Body M** | 16px | Regular (400)| 0 | 1.5 |
| **Caption** | 12px | Regular (400)| 0.05em | 1.4 |
| **Mono** | 14px | Regular (400)| 0 | 1.5 |

**Rule:** All headings flush-left. No center alignment for text blocks > 3 lines.

### 2.3 Spacing & Grid (8pt System)
- **Base Unit:** 8px
- **Grid:** 12-column (Desktop), 24px gutter.
- **Key Spacings:**
  - `space-xs`: 8px (icon gap)
  - `space-s`: 16px (internal card padding)
  - `space-m`: 32px (card padding)
  - `space-l`: 64px (section gap)
  - `space-xl`: 128px (hero vertical padding)

### 2.4 Visual Treatments
- **Radius:** `0px` (Strict Swiss) or `2px` (Micro-rounding). **Decision: 0px** for strict academic rigor.
- **Shadows:** None. Use surface lightness (`#111` vs `#000`) for elevation.
- **Borders:** `1px solid #333` (subtle dividers).

## 3. Core Components

### 3.1 The "Immersive Hero" (Home/History)
**Structure:**
- Full-width container (`100vw`).
- Background: `#000000`.
- Content: 12-col grid. Text occupies cols 1-8.
- Image: High-contrast B&W photo, opacity 60%, blended with black background.
**Typography:**
- Display XL (72px), White (`#E4E4E7`).
- Accent bar: 4px vertical line in `#FF3B30` to the left of the headline.
**Interaction:**
- Subtle parallax on scroll (image moves slower than text).

### 3.2 The "Curriculum Module" Card
**Structure:**
- Background: `#111111`.
- Border: `1px solid #333333`.
- Radius: `0px`.
- Padding: `32px` (Space M).
**Content:**
- Level Number: Mono 14px, Accent Color (`#FF3B30`).
- Title: Heading M (32px), White.
- Description: Body M, Zinc-400.
- Meta Grid: Duration, Difficulty, Prerequisites (3-col mini grid).
**State:**
- Hover: Border color becomes `#FF3B30` (Accent). No lift/shadow.

### 3.3 The "Timeline" (History Page)
**Structure:**
- Central vertical line: `1px solid #333333`.
- Nodes: 12px circles, `#000` fill, `2px solid #FF3B30` border.
**Layout:**
- Alternating 50/50 split.
  - Left: Year (Heading L, Mono font).
  - Right: Content (Image + Description).
- **Mobile:** Collapses to left-aligned line, content on right.

### 3.4 Navigation (Swiss Minimal)
**Structure:**
- Fixed top bar. Background `#000000` (90% opacity).
- Height: `80px`.
- Logo: Text-only "PHOTOGRAPHY CURRICULUM" (Bold, Tracking 0.1em).
- Links: Flush right. Regular weight, uppercase 12px.
- Active State: Underline `2px solid #FF3B30`.

## 4. Layout Patterns (Reference content-structure-plan.md)

### 4.1 Home Layout (Asymmetric Grid)
- **Hero:** Full height.
- **Philosophy Section:** 3 columns.
  - Col 1: Empty (Whitespace/Breath).
  - Col 2-4: Heading "Philosophy".
  - Col 5-12: 3-column text grid for the 3 principles.
- **Featured Work:** Masonry grid (columns of unequal width, e.g., 4col - 8col alternating).

### 4.2 Curriculum Hub Layout
- **Header:** Simple text header (cols 1-8).
- **List:** Vertical stack of "Curriculum Module" cards (Section 3.2).
  - Each card spans 12 cols (full width) or 10 cols centered.
  - Generous 64px spacing between cards.

### 4.3 History Layout
- **Intro:** Standard text block.
- **Timeline:** The vertical spine component (Section 3.3).
- **Images:** Images in the timeline are treated as "evidence" - distinct, sharp edges, no crop, caption below.

## 5. Interaction & Motion
**Philosophy:** "Mechanical Precision."
- **Transitions:** Instant or very fast (150ms) linear fades.
- **Scroll:** Smooth.
- **Hover:** Immediate color change (Zinc-400 -> White).
- **No decorative motion:** No bouncing, swinging, or elastic effects.
- **Reduced Motion:** If enabled, disable parallax and fades.

## 6. Implementation Notes
- **Images:** All images must have `alt` text. Use `grayscale(100%)` for generic UI elements, full color for student work/examples.
- **Accessibility:** Ensure `#FF3B30` is not used for body text (contrast issues). Use it for large headings or graphical markers only.
- **CSS:** Use `grid-gap` for strict spacing. Avoid arbitrary margins.
