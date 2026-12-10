# Design System: Nermeen Nasim — Portfolio
**Format:** stitch-design-taste (Taste Skill classics) · for Google Stitch and for the React build

---

## Configuration

| Dial | Level | Meaning here |
|------|-------|--------------|
| **Creativity** | `7` | Editorial and confident: inline photo in the hero headline, strong scale contrast, no template look |
| **Density** | `4` | Balanced: generous whitespace, but recruiters can scan roles and projects quickly |
| **Variance** | `7` | Asymmetric splits and zig-zag rows; no two sections share a layout |
| **Motion Intent** | `7` | Smooth scroll, spring reveals, scroll-linked transitions; never slows reading |

---

## 1. Visual Theme & Atmosphere
A soft, editorial portfolio for a founding engineer who builds secure, agentic AI products. The page opens in a deep **Lilac Night** hero lit from below by a soft lilac glow, then dissolves into a pale **Lilac Mist** canvas as you scroll, like stepping from a studio at night into morning light. Type is large, tight and calm. Surfaces are flat paper with hairline borders, not glossy cards. Motion is fluid and weighty (spring physics), with content revealing in staggered cascades as it enters the screen. The impression: a senior engineer with taste, not a template. Lilac is muted and dusty, never neon.

## 2. Color Palette & Roles

### Light (default)
- **Lilac Mist** (#F6F3FA) — Page background after the hero
- **Paper Surface** (#FCFAFE) — Cards, tiles, form fields
- **Plum Ink** (#1E1A2B) — Primary text and headings. Never pure black
- **Muted Plum** (#5B5370) — Body copy, descriptions, metadata
- **Hairline** (rgba(30,26,43,0.10)) — 1px dividers and card borders
- **Orchid** (#6D40A0) — The single accent: primary button fill, links, active nav, focus rings. White text on Orchid passes AA

### Dark sections (hero, closing contact band) and dark mode
- **Lilac Night** (#16121F) — Hero and dark-mode canvas
- **Night Surface** (#211B2D) — Cards on dark
- **Mist Text** (#F6F2FB) — Primary text on dark
- **Lavender Grey** (#B5AAC7) — Secondary text on dark
- **Lilac Light** (#C4B5FD) — Accent on dark backgrounds only (links, active states, glow source)
- **Lilac Glow** — radial gradient from rgba(196,181,253,0.35) at the bottom centre of the hero, fading to transparent by 60% height

### Banned
- Saturated violet, indigo or blue neon gradients (the "AI purple" look); keep lilac dusty and soft
- Pure black (#000000) and pure white text on Lilac Light
- More than one accent hue

## 3. Typography Rules
- **Display:** `Outfit` 600–700 — headlines, section titles. Tracking -0.03em, line-height 1.05. Scale with `clamp()`; hero 3.5rem → 6rem
- **Body:** `Geist` 400/500 — paragraphs, buttons, nav. Line-height 1.65, max 65ch per line, minimum 16px
- **Mono:** `Geist Mono` 400/500 — dates, role periods, tech tags, stats, small labels in uppercase with +0.08em tracking
- Hierarchy comes from weight and colour, not from making everything huge
- **Banned:** Inter, Poppins, Delius, any generic serif, gradient-filled headline text

## 4. Component Stylings
- **Navigation:** Floating pill, centred, max 920px wide, 12px from the top. On the dark hero it is translucent Night Surface with a 12px backdrop blur; once the Bone canvas starts it becomes Paper Surface with a hairline border. Items: Work, Experience, Skills, Writing, Contact. Right side: theme toggle and a compact "Resume" button in Orchid. Active item gets an Orchid dot, not an underline. Mobile: pill collapses to logo + menu button that opens a full-width sheet
- **Primary button:** Orchid fill, Bone text, 999px radius, 48px tall. Hover lifts 1px; press translates +1px (tactile). No outer glow. Only one primary button per section
- **Secondary actions:** Plain text links with an arrow (↗ for external), Orchid on hover. Not outlined pills
- **Cards / tiles:** Paper Surface, 28px radius, 1px Hairline border, shadow `0 30px 60px -30px rgba(28,25,23,0.18)` only on featured items. Grids of small tiles use shared hairline dividers instead of separate shadowed cards
- **Tags:** Geist Mono 12px, Stone Secondary text on transparent with Hairline border, 999px radius
- **Inputs:** Label above, helper or error text below, Paper Surface fill, Hairline border, Orchid focus ring (2px, 2px offset). No floating labels
- **Status chip:** small pill with a pulsing Orchid dot: "Founding Engineer · ENDevo"

## 5. Layout & Sections
Max content width 1200px; section padding `clamp(4rem, 10vw, 8rem)` vertical. CSS Grid. Everything collapses to one column below 768px; no horizontal scroll on mobile.

1. **Hero (Lilac Night, min-height 100dvh, left-aligned, asymmetric 7/5 split).**
   Left: status chip; headline "I build secure, [inline rounded photo of Nermeen at type height] agentic AI products."; two-line intro ("Founding Engineer & Technical Co-Founder at ENDevo. 5+ years shipping C#/.NET, React and TypeScript on Azure and AWS."); one primary button "Download resume"; a quiet row of text links: LinkedIn ↗, GitHub ↗, Email.
   Right: three stacked proof tiles in Night Surface, mono numerals: "$0.0002 per AI conversation turn" · "2 products shipped by 1 engineer in ~10 months" · "Winner, Microsoft AI Innovation Challenge, Nov 2025".
   On mobile the inline photo moves below the headline. No "scroll to explore", no arrows.
2. **Credibility strip.** Slow, continuous marquee of text wordmarks: ENDevo · Xytech Systems · MoAd · Unite Digital · Greenvales · Microsoft AI Innovation Challenge. The hero's dark background blends into Bone Canvas across this strip.
3. **Selected Work (zig-zag, not a 3-column grid).**
   - Featured case study, full width: "Legacy Readiness OS" — text left (problem, what I built, 3 outcome lines in mono), framed visual right (browser-frame mock of the product or an architecture diagram). Tags below.
   - Two alternating rows: "Jesse AI Agent" (visual left) and "ChainReach AI · Microsoft winner" (visual right), each with links.
   - "More work" list: one row per project (Why Agents Fail, My Final Playbook, Event Triggers, Visualizer, Media Pulse, Blue Sprout clients) with name, one-line summary, tags and ↗ link, separated by hairlines. No pagination.
4. **Experience.** Two columns: left column is sticky and holds the section title plus a vertical progress line that fills in Orchid as you scroll. Right column is the role list: period in mono, title, company in Orchid, 2–3 bullet lines, tech tags. Earlier roles and education as a single line at the end.
5. **Skills (bento grid with shared hairlines).** Asymmetric: "Agentic AI & LLMs" is a large 2×2 tile with a subtle spotlight that follows the pointer; Frontend, Backend & APIs, Cloud & DevOps, Secure Multi-Tenant SaaS, Integrations & IoT fill the rest as 1×1 and 2×1 tiles. Each tile: Lucide icon, title, one sentence, mono tags.
6. **Writing.** Filter chips (All, Technical, Architecture, Personal Development, Career) above a list of articles: title, category, read time, ↗. Hairline separated, 2 columns on desktop.
7. **Contact (Lilac Night band).** Large headline "Let's build something that ships." Email as a big link with a copy button, LinkedIn and GitHub links, and the existing contact form on Night Surface.
8. **Footer.** One line: name, year, "Built with React", back-to-top text link.

## 6. Motion & Interaction
- **Smooth scrolling** across the page (Lenis-style inertia), disabled when the user prefers reduced motion
- **Springs** for every interactive element: stiffness 100, damping 20. No linear easing
- **Reveals:** sections fade up 24px with blur(6px) → 0 as they enter; children stagger 40–60ms
- **Hero headline:** words blur-in one after another on load (≤ 900ms total)
- **Proof tiles:** numbers count up once when visible
- **Scroll-linked:** hero background colour interpolates from Lilac Night to Bone Canvas; the nav pill switches style at the same point; the Experience progress line fills with scroll
- **Work visuals:** tilt from rotateX 10° to 0° and scale 0.96 → 1 as they enter the viewport
- **Perpetual micro-loops (subtle):** pulsing status dot, slow marquee. Nothing else loops
- **Performance:** animate only `transform`, `opacity` and `filter`. Film grain on a fixed pseudo-element at 4% opacity, hero only
- **Reduced motion:** all reveals become instant, marquee stops, no smooth-scroll

## 7. Anti-Patterns (Banned)
- No emojis anywhere; Lucide icons only
- No Inter, Poppins or Delius; no generic serif
- No purple/indigo/blue neon, no outer glows, no gradient text on headlines
- No pure black; no white text on Orchid Light
- No centered hero; no 3-equal-column card rows; no pagination for projects
- No "Scroll to explore", bouncing arrows or chevrons
- No custom mouse cursor
- No overlapping text and images
- No invented metrics: only numbers from the resume ($0.0002 per turn, under $5,000 per client per year, 3,000-member scale, 10 months, 5+ years, 70% team efficiency, releases 10.4–11.2)
- No AI copy clichés: "elevate", "seamless", "unleash", "next-gen", "cutting-edge"
- No stock photos; the only photo is Nermeen's own
