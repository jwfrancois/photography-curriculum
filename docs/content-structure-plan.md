# Content Structure Plan - Photography Curriculum Website

## 1. Material Inventory
**Content Files:**
- `docs/curriculum/curriculum_outline.md`: Full 4-level curriculum structure, philosophy, and learning objectives.
- `docs/history/history.md`: Comprehensive timeline of photography, key figures, and technical milestones.
- `docs/trends/research.md`: Industry trends, learner pain points, and recommended resources.

**Visual Assets Strategy:**
- **Hero Imagery:** High-contrast black & white masterworks (Ansel Adams, Henri Cartier-Bresson) or high-fidelity modern studio shots.
- **Curriculum Thumbnails:** Abstract light/shadow studies to represent levels without implying specific genres too early.
- **History Visuals:** Archival daguerreotypes, contact sheets, and historical camera gear product shots.

## 2. Website Structure
**Type:** MPA (Multi-Page Application)
**Reasoning:** The curriculum contains deep, structured content (4 distinct levels, extensive history, resource libraries) that would overwhelm a single page. A distinct "History" page allows for a dedicated immersive timeline experience, while separate Curriculum views prevent information overload.

## 3. Page/Section Breakdown

**Visual Asset Column Rules:**

| ✅ Content Images (SPECIFY) | ❌ Decorative Images (DON'T specify) |
|------------------------------|--------------------------------------|
| Historical photos, gear shots | Abstract dark textures               |
| Student work examples         | Gradient overlays                    |
| Diagrams (exposure triangle)  | Generic "classroom" stock photos     |

### Page 1: Home / Overview (`/`)
**Purpose:** Establish authority, introduce the philosophy, and drive enrollment/start.
**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Hero | Immersive Swiss Hero | `curriculum_outline.md` | "From Novice to Professional" + Mission Statement | `imgs/hero_masterwork.jpg` |
| Philosophy | 3-Col Text Grid | `curriculum_outline.md` | "Foundational Principles": Tech + Creative + Business | - |
| Industry Reality | Data Display | `trends/research.md` | Market growth stats ($161B by 2030), % of pros using AI | - |
| Featured Work | Masonry Grid | - | Examples of student mastery | `imgs/student_showcase/` |
| Call to Action | Minimal Split | - | "Start Your Journey" | - |

### Page 2: Curriculum Hub (`/curriculum`)
**Purpose:** meaningful overview of the 4-year trajectory and access to specific levels.
**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Level 1: Beginner | Horizontal Card | `curriculum_outline.md` | Foundation, Camera Ops, Composition (3-4 months) | `imgs/level1_thumb.jpg` |
| Level 2: Intermediate | Horizontal Card | `curriculum_outline.md` | Lighting, Genre Exploration (4-5 months) | `imgs/level2_thumb.jpg` |
| Level 3: Advanced | Horizontal Card | `curriculum_outline.md` | Creative Voice, Professional Business (5-6 months) | `imgs/level3_thumb.jpg` |
| Level 4: Pro | Horizontal Card | `curriculum_outline.md` | Specialization, Innovation, Career (Ongoing) | `imgs/level4_thumb.jpg` |

*(Note: Detailed module lists per level will be expandable accordions or separate sub-pages, but for this design spec, we focus on the Hub structure).*

### Page 3: History of Photography (`/history`)
**Purpose:** Educational resource verifying the academic rigor of the program.
**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Era 1: Foundations | Timeline Item | `history.md` | 1826 Niépce, 1839 Daguerre/Talbot | `imgs/history/niepce_view.jpg` |
| Era 2: Film & Art | Timeline Item | `history.md` | 1888 Kodak, Pictorialism, Group f/64 | `imgs/history/kodak_no1.jpg` |
| Era 3: Modern | Timeline Item | `history.md` | 35mm Leica, Color (Eggleston), Digital Revolution | `imgs/history/leica_m3.jpg` |
| Key Figures | 4-Col Grid | `history.md` | Stieglitz, Adams, Sherman, Gursky | `imgs/portraits/` |

### Page 4: Resources (`/resources`)
**Purpose:** Support current students with tools and reference materials.
**Content Mapping:**

| Section | Component Pattern | Data Source | Content to Extract | Visual Asset |
|---------|-------------------|-------------|-------------------|--------------|
| Gear Guides | List Group | `trends/research.md` | DSLR vs Mirrorless, Lens selection (50mm/85mm) | - |
| Technical Cheats | Data Table | `trends/research.md` | Exposure Triangle, ND Filter guide | `imgs/diagrams/exposure_triangle.svg` |
| Software | Card Grid | `trends/research.md` | Lightroom, Photoshop, AI tools (culling) | `imgs/icons/software_logos/` |
| Business | Download List | `trends/research.md` | Contract templates, Pricing models | - |

## 4. Content Analysis
**Information Density:** High
- The curriculum is detailed and academic.
- The history section is text-heavy and chronological.
**Content Balance:**
- Images: Moderate (30%) - High impact, quality over quantity.
- Text: High (60%) - Academic descriptions, historical context.
- Data/Charts: Low (10%) - Market stats, technical diagrams.
**Strategy:** Use the "Swiss Grid" to break dense text into digestible columns. Use "Dark Mode" to make the high-quality images pop and reduce eye strain during long reading sessions.
