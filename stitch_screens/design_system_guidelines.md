## Brand & Style
The brand personality is rooted in high-fidelity futurism, positioning the product as a sophisticated AI-driven operating system. It targets tech-forward users, developers, and creative professionals who value precision, technical depth, and a premium "near-future" aesthetic. 

The UI should evoke a sense of immersion, simulating a high-end HUD (Heads-Up Display) or a holographic terminal. The design style is a hybrid of **Glassmorphism** and **Technical Minimalism**, utilizing deep environmental depth, light as a tactile material, and post-processing effects like scanlines and bloom to create a "simulated reality" atmosphere.

## Layout & Spacing
The layout philosophy follows a **Fixed Grid with HUD Overlays**. While content sits within a standard 12-column structure on desktop, the "System UI" (navigation, status bars, versioning) is often absolutely positioned to the viewport edges to create a framing effect.

- **Desktop:** 12-column grid, 24px gutters, max-width 1440px.
- **Mobile:** Single column, 16px margins. 
- **HUD Elements:** Use `fixed` or `absolute` positioning with a safe area of 24px from screen edges.
- **Vertical Rhythm:** Elements follow a 4px/8px incremental scale to maintain technical alignment.

## Elevation & Depth
Depth is not communicated through physical shadows, but through **Optical Layering** and **Luminosity**.

1.  **Backdrop Blur:** All panels must use a `20px` to `40px` backdrop filter. This suggests the UI is a physical glass layer floating in front of a particle-filled environment.
2.  **Bloom & Glow:** High-importance elements (active buttons, status dots) should have a soft outer glow (`box-shadow` with high blur and low opacity) matching their accent color.
3.  **Vignette & Scanlines:** A global overlay system is required. Apply a radial vignette (80% opacity at edges) to pull focus toward the center, and a subtle 4px scanline pattern at `mix-blend-mode: overlay` (3% opacity) to ground the interface in a screen-based reality.
4.  **Tonal Stacking:** Higher-level modals should be slightly lighter (`white/12` background) than base panels (`white/8`).

## Components

### Buttons
- **Primary HUD Button:** Pill-shaped, semi-transparent background (`white/10`), 1px border. On hover, the border takes on the `primary_color` and a subtle glow.
- **CTA Button:** Pill-shaped, gradient background (e.g., Orange to Rose). Uses a "shimmer" animation—a diagonal glint that moves across the surface every 3 seconds.
- **Icon Actions:** Square 32x32px or 40x40px with `rounded-md`. Only shows border on hover.

### Cards & Panels
- **Floating Glass Card:** 1px `border-subtle`, `20px` blur, and a slight `10px` vertical offset when hovered.
- **Status Indicators:** 6px circular dots. Active states must use a "ping" animation (a scaling, fading ring behind the dot).

### Input Fields
- **Technical Input:** Minimalist underline or 1px ghost border. Uses `JetBrains Mono` for typed text. Caret should be a block style rather than a line to reinforce the terminal aesthetic.

### Progress Bars
- **Animated Trackers:** Thin 4px tracks. The "filled" portion should have a gradient and a leading "spark" (a high-intensity white dot) at the tip of the progress.

### Lists
- **System List:** Use `micro-metadata` for indices (e.g., 01, 02). Items separated by `border-subtle`. Hovering an item should trigger a subtle `0.5%` scale increase.