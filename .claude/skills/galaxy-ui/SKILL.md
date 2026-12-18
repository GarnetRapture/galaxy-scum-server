---
name: galaxy-ui
description: The essential gates and actions of UI, design system, and motion work in the Galaxy SCUM web app — the cyberpunk token owner, the single CSS entry, component ownership by layer, the motion stack (motion, GSAP, Lenis, React Three Fiber) with its reduced-motion contract, routing, and i18n binding. Load before any change under src/ that renders, styles, or animates.
---

# galaxy-ui

The interface is one cyberpunk system: every visual value comes from one token owner, every repeated markup pattern is one component, and every animation runs through one owner per library. A component never carries its own copy of a value, a style, or an animation setup that an owner already holds.

## Owners

| Concern | Owner | Consumed by |
| --- | --- | --- |
| Brand source | `public/assets/brand/scum-galaxy-logo.svg`, its lettering layer copied verbatim into `public/assets/brand/scum-galaxy-wordmark.svg` for placement over the WebGL galaxy, and `public/favicon.svg` — lime lettering `#dcf857`, violet nebula `#8b5cf6`, indigo `#312e81`, blue `#1d4ed8`, deep space `#01030a`/`#050816`, stars `#bfdbfe`; rendered only through `GalaxyLogo` and `GalaxyMark` in `src/components/features/GalaxyBrand.tsx` | design tokens, Header, Footer, ServerHero |
| Design tokens — color, font, radius, shadow, easing, animation, chamfer cut | `src/styles/tokens.css` — Tailwind `@theme static` for the dark values taken from the brand source, `.light` overrides, `:root` for the `--cy-*` effect variables | Tailwind utilities (`bg-void`, `text-neon`, `font-display`, `shadow-neon`, `animate-glitch-a`) in components |
| Global CSS entry | `src/index.css`, imported once by `src/main.tsx`; it imports Tailwind, `tw-animate-css`, the font packages, and the four style owners | nothing else imports a CSS file |
| Effect classes — `cy-chamfer`, `cy-frame`, `cy-glitch`, `cy-neon-text`, `cy-gradient-text`, `cy-stripe`, `cy-sweep`, `cy-border-glow`, `cy-skeleton`, `cy-divider`, `cy-scanlines`, `cy-grain`, `cy-grid-bg`, `cy-starfield`, `cy-nebula` | `src/styles/effects.css` | components |
| Keyframes (`cy-*`) | `src/styles/keyframes.css` | tokens `--animate-*` and effects |
| Closed type scale — `--text-*: initial`, then `text-xs` 16px, `text-sm` 17px, `text-base` 18px, `text-lg` 20px, `text-xl` 22px, `text-2xl` 26px, `text-3xl` 30px, `text-4xl` 36px, `text-eyebrow` 16px, and the title sizes `text-title`, `text-display`, `text-hero` at 36px — and container widths (`max-w-shell`, `max-w-prose`) | `src/styles/responsive.css` `@theme`; the body size reads `--text-base` in `tokens.css` | components |
| UI primitives | `src/components/ui/*.tsx` — `cva` variants, `cn` from `src/shared/utils/cn.ts`, behavior from `radix-ui` | features and pages |
| Motion primitives | `src/components/motion/*.tsx` | features and pages |
| GSAP plugin registration | `src/shared/motion/gsap.ts`; every GSAP consumer imports `gsap` and plugins from it | motion primitives |
| WebGL scene — the logo-colored spiral galaxy `GalaxyScene`, its camera dolly driven by the hero's scroll progress | `src/components/three/*.tsx`, loaded with `React.lazy` | `src/features/server-landing/ServerHero.tsx` (sticky scroll stage) |
| Navigation — corner HUD `Header`, floating `NavigationDock`, fullscreen `MenuOverlay`, `CommandPalette` (Ctrl/Cmd+K, state in `src/shared/store/command-palette.ts`); route icons in `ROUTE_ICONS` of `src/shared/constants/icons.ts` | `src/features/layout/*.tsx` | `Layout` |
| Scroll-pinned horizontal track | `src/components/motion/HorizontalScroller.tsx` on `DESKTOP_MOTION_QUERY`, native snap scroll otherwise | pages |
| Domain cards and blocks | `src/components/features/*.tsx` | features and pages |
| Sections bound to queries or app state | `src/features/**` | pages |
| Route table and navigation labels | `src/shared/types/routes.ts`, rendered by `src/routes/Router.tsx` | Header, Footer, pages |
| Reader-facing strings and locale helpers | `src/i18n` — `useLanguage()` returns `t`, `pick`, `formatDate`, `formatNumber` | every component |

## Gates

| ID | Gate |
| --- | --- |
| U1 | A color, font family, radius, shadow, easing, or duration inside a component comes from a token utility or CSS variable; a raw literal is fixed at `tokens.css`, and every brand color there is taken from the Galaxy logo. |
| U2 | Markup repeated in 2 or more places is one component at the lowest layer that serves every consumer; a page never keeps a private copy of a block another page renders. |
| U3 | Every animation honors reduced motion: `MotionConfig reducedMotion="user"` wraps the layout, GSAP timelines run inside `gsap.matchMedia()` under `(prefers-reduced-motion: no-preference)`, Lenis does not start when reduced, and the WebGL canvas renders on demand when reduced. |
| U4 | GSAP runs only inside `useGSAP` with a `scope` ref, so its context reverts on unmount; ScrollTrigger updates from the single Lenis instance owned by `SmoothScroll`. |
| U5 | The WebGL canvas is lazy, clamps its device pixel ratio, and stops its frame loop while out of view. |
| U6 | Internal navigation uses React Router components; an external link opens a new tab with `rel="noopener noreferrer"`; in-site content is rendered in the site, and an external link only adds the original source beside it. |
| U7 | Every interactive element is a native button or link with an accessible name from `src/i18n`; focus is visible through the focus token; split or scrambled text keeps its readable text for assistive technology. |
| U8 | A disconnected component, hook, style, or data module is connected to its consumer, never left beside the tree. |
| U9 | Every font size is a utility of the closed type scale: the smallest is 16px, titles are 36px, and nothing renders outside 16–36px; an arbitrary `text-[…]` size never appears. Letter-spacing comes only from `tracking-label` and `tracking-heading`, whose values `tokens.css` lowers under `html:lang(ko)`, so Korean text never takes wide tracking; an arbitrary `tracking-[…]` never appears. Text colors keep at least 4.5:1 contrast on their background in both themes, and body copy over the WebGL scene sits on a void scrim. The `cy-glitch` split runs only on hover or focus, so text stays clean at rest. |

## Actions

1. Read the owner of every value, component, and string the change touches before editing it.
2. Add or change a token in the `@theme static` block of `tokens.css` (or the `.light` override and `:root` variables there), then use the utility it generates.
3. Build a new visual block as a component in its layer, export it from that layer's `index.ts`, and replace every existing copy with it.
4. Run only the checks the project brain allows, when the global NT rule permits them.
