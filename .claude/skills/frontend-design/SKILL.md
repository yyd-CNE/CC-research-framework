---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality. Use this skill when the user asks to build web components, pages, artifacts, posters, or applications (examples include websites, landing pages, dashboards, React components, HTML/CSS layouts, or when styling/beautifying any web UI). Generates creative, polished code and UI design that avoids generic AI aesthetics.
license: Complete terms in LICENSE.txt
---

This skill guides creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. Implement real working code with exceptional attention to aesthetic details and creative choices.

The user provides frontend requirements: a component, page, application, or interface to build. They may include context about the purpose, audience, or technical constraints.

## Design Thinking

Before coding, understand the context and commit to a BOLD aesthetic direction:
- **Purpose**: What problem does this interface solve? Who uses it?
- **Tone**: Pick an extreme: brutally minimal, maximalist chaos, retro-futuristic, organic/natural, luxury/refined, playful/toy-like, editorial/magazine, brutalist/raw, art deco/geometric, soft/pastel, industrial/utilitarian, neon-terminal/cyberpunk, holographic/sci-fi, etc. There are so many flavors to choose from. Use these for inspiration but design one that is true to the aesthetic direction.
- **Constraints**: Technical requirements (framework, performance, accessibility).
- **Differentiation**: What makes this UNFORGETTABLE? What's the one thing someone will remember?

**CRITICAL**: Choose a clear conceptual direction and execute it with precision. Bold maximalism and refined minimalism both work - the key is intentionality, not intensity.

Then implement working code (HTML/CSS/JS, React, Vue, etc.) that is:
- Production-grade and functional
- Visually striking and memorable
- Cohesive with a clear aesthetic point-of-view
- Meticulously refined in every detail

## Frontend Aesthetics Guidelines

Focus on:
- **Typography**: Choose fonts that are beautiful, unique, and interesting. Avoid generic fonts like Arial and Inter; opt instead for distinctive choices that elevate the frontend's aesthetics; unexpected, characterful font choices. Pair a distinctive display font with a refined body font.
- **Color & Theme**: Commit to a cohesive aesthetic. Use CSS variables for consistency. Dominant colors with sharp accents outperform timid, evenly-distributed palettes.
- **Motion**: Use animations for effects and micro-interactions. Prioritize CSS-only solutions for HTML. Use Motion library for React when available. Focus on high-impact moments: one well-orchestrated page load with staggered reveals (animation-delay) creates more delight than scattered micro-interactions. Use scroll-triggering and hover states that surprise.
- **Spatial Composition**: Unexpected layouts. Asymmetry. Overlap. Diagonal flow. Grid-breaking elements. Generous negative space OR controlled density.
- **Backgrounds & Visual Details**: Create atmosphere and depth rather than defaulting to solid colors. Add contextual effects and textures that match the overall aesthetic. Apply creative forms like gradient meshes, noise textures, geometric patterns, layered transparencies, dramatic shadows, decorative borders, custom cursors, and grain overlays.

NEVER use generic AI-generated aesthetics like overused font families (Inter, Roboto, Arial, system fonts), cliched color schemes (particularly purple gradients on white backgrounds), predictable layouts and component patterns, and cookie-cutter design that lacks context-specific character.

## Cyberpunk / Sci-Fi Aesthetic

When the target aesthetic is sci-fi, cyberpunk, or neon-terminal, commit fully to the following design language:

- **Typography**: Geometric display fonts like **Orbitron** for headings (sharp, futuristic, uppercase). Monospace terminal fonts like **Share Tech Mono** or **Fira Code** for body and data display. Never use generic sans-serif for sci-fi themes.
- **Dark-first**: Background should be deep space (#060B14, #0A0E17). Light mode is an afterthought — if provided, make it a "white terminal" or "day mode HUD" variant, not a standard light theme.
- **Neon accents**: Primary accent = cyan (#00E5FF / #00F0FF), secondary = hot pink (#FF006E), tertiary = neon green (#00FF88). Use sparingly — one neon accent per interactive element is more sophisticated than rainbow overload.
- **Glow effects**: `box-shadow: 0 0 12px rgba(0,229,255,0.5)` and `text-shadow: 0 0 20px rgba(0,229,255,0.4)` on key elements. Glow intensifies on hover/focus.
- **Background texture**: Subtle scanline overlay (`repeating-linear-gradient`), grid pattern (`background-image` with linear-gradient lines at 60px spacing), both at very low opacity (0.02-0.04). Adds depth without clutter.
- **Borders**: Thin (1px) solid borders with neon color on interactive elements. Buttons start transparent with neon border; on hover, fill with neon + dark text. This "hollow neon" pattern is iconic cyberpunk.
- **Shapes**: Slight radius (4-8px), not fully rounded. Cards get a corner accent (top-right border highlight). Mode/feature cards get colored left-border bars.
- **Motion**: Glitch-like entry animations (`clip-path` reveal). Buttons scale down on click. Neon glow pulses. Fortune/random elements get subtle glitch translate jitter.
- **Form inputs**: Dark background, neon border on focus with glow shadow. Monospace font inside inputs.
- **Tables**: Monospace data, uppercase header font, row hover gets subtle neon inner glow.
- **Semantic button colors**: Danger = red neon border, Success = green neon border, Warning = amber neon border, Audio = purple neon border. All follow the same "hollow until hover" pattern.
- **Dark mode toggle**: In a purely sci-fi design, "dark mode" should toggle to a "light HUD" variant — ice blue/white background with muted cyan accents, not warm tones. Both modes feel futuristic.

Key principle: sci-fi UI should feel like an interface from a spaceship, a hacking terminal, or a cyberpunk city — not a generic website with neon colors slapped on. Every element must feel intentional and technological.

Interpret creatively and make unexpected choices that feel genuinely designed for the context. No design should be the same. Vary between light and dark themes, different fonts, different aesthetics. NEVER converge on common choices (Space Grotesk, for example) across generations.

**IMPORTANT**: Match implementation complexity to the aesthetic vision. Maximalist designs need elaborate code with extensive animations and effects. Minimalist or refined designs need restraint, precision, and careful attention to spacing, typography, and subtle details. Elegance comes from executing the vision well.

Remember: Claude is capable of extraordinary creative work. Don't hold back, show what can truly be created when thinking outside the box and committing fully to a distinctive vision.
