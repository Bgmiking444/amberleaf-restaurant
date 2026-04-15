# Design Brief

## Direction
Amberleaf Restaurant — A modern, polished restaurant website grounded in deep forest green, pairing sophisticated typography with warm, inviting card layouts and botanical touches.

## Tone
Refined and elegant with nature-inspired grounding. Forest green primary positioned as a modern alternative to warm rustic clichés, conveying sophistication, trust, and organic connection rather than farmhouse nostalgia.

## Differentiation
Forest green paired with warm cream backgrounds and editorial serif headings creates a restaurant site that feels premium and memorable—distinct from generic warm-and-rustic competitors.

## Color Palette

| Token      | OKLCH           | Role                                     |
| ---------- | --------------- | ---------------------------------------- |
| background | 0.97 0.01 155   | Light cream base, cool undertone         |
| foreground | 0.2 0.03 155    | Deep forest text, high contrast          |
| card       | 0.99 0.005 155  | Near-white card surfaces                 |
| primary    | 0.35 0.15 155   | Deep forest green (#1b4332 equivalent)   |
| secondary  | 0.38 0.12 155   | Medium forest green (#2d6a4f equivalent) |
| accent     | 0.65 0.15 155   | Lighter botanical green, subtle highlights |
| muted      | 0.92 0.01 155   | Light neutral for backgrounds            |

## Typography

- Display: Lora — elegant serif for headings, restaurant-grade sophistication
- Body: General Sans — clean, modern sans-serif for UI labels and paragraphs
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base`

## Elevation & Depth

Subtle shadows and layered surfaces create depth without visual clutter. Forest green-tinted shadows on elevated cards; muted borders separate sections without harsh lines.

## Structural Zones

| Zone    | Background           | Border              | Notes                                       |
| ------- | -------------------- | ------------------- | ------------------------------------------- |
| Header  | primary (forest)     | none                | Deep forest green hero with white text      |
| Nav     | secondary (medium)   | none                | Navigation bar below header, sticky         |
| Content | background (cream)   | muted border        | Alternating section backgrounds             |
| Cards   | card (near-white)    | subtle muted border | Menu items, contact info with shadows       |
| Footer  | primary (forest)     | border-t muted      | Dark green footer with white text           |

## Spacing & Rhythm

Balanced density with spacious breathing room. Section gaps use `gap-12 md:gap-16`; card padding `p-6 md:p-8`; micro-spacing between list items `space-y-3`. Alternating backgrounds (cream, muted) for visual rhythm.

## Component Patterns

- Buttons: Deep forest green (`bg-primary`) on cream, rounded `rounded-lg`, hover with subtle shadow lift
- Cards: Soft `rounded-lg`, subtle `shadow-subtle`, light border on muted background
- Badges: Forest green pill badges for labels (e.g., price points), light text

## Motion

- Entrance: Smooth fade-in for sections on page load (0.3s ease)
- Hover: Button and card lift with shadow elevation, text color shift on links (0.3s smooth transition)
- Decorative: None—focus on content clarity over animation

## Constraints

- Forest green hue (155) locked for consistency with brand
- No gradients, only solid OKLCH colors and subtle shadows
- Serif display font (Lora) reserved for headings only; body text uses sans-serif (General Sans)
- Card-based layout throughout for consistency and scannability

## Signature Detail

Forest green (#1b4332) as primary—a distinctive, sophisticated alternative to warm rustics that grounds the design in natural authenticity while reading modern and premium.
