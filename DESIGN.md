# DESIGN.md – Marea (v2, light theme)

A fictional digital marketing agency in Panama City. Practice project, not a real company.

## Brand idea
**Marea** means "tide" in Spanish. Panama is where two oceans meet, so the logo shows two waves in one
circle: the Pacific and the Caribbean. Line: *Marketing that moves like the tide.*

## Inspiration (patterns, not copies)
- Awwwards agency nominees: oversized tight headlines, pinned horizontal case studies, sticky split
  layouts, scroll-scrubbed text, background colour shifts between chapters, giant footer wordmark.
- 21st.dev components: logo marquee, bento tiles, three-tier pricing, FAQ accordion, animated buttons.
- DESIGN.md collection (VoltAgent/awesome-design-md): editorial paper-white canvas, one pill CTA style,
  restraint in colour.

## Colour (light theme)
| Token | Hex | Use |
|---|---|---|
| `--bg` | `#F7F4EE` | Default page background (warm paper) |
| `--bg-mint` | `#DDF2EC` | Background while the Process chapter is on screen |
| `--bg-peach` | `#FFE6DC` | Background while the Impact chapter is on screen |
| `--paper` | `#FFFFFF` | Cards |
| `--ink` | `#0E1B22` | Text, primary button, footer |
| `--muted` | `#5B6870` | Secondary text |
| `--tide` | `#14B8A0` | Accent fills, logo |
| `--tide-ink` | `#0B7F6E` | Accent text on light (passes AA) |
| `--coral` | `#FF5E3A` | Button hover fill, key highlights |

## Type
- Display / UI: Inter Tight 400–700, headings tracked -0.035em.
- Accent: Instrument Serif italic, one or two words per heading.
- h1 `clamp(3rem, 9vw, 8.5rem)`, h2 `clamp(2.2rem, 5.5vw, 4.5rem)`, body 1.0625rem / 1.6.

## Shape
- Pills (999px) for buttons and tags, 28px radius for cards and media, 16px for inputs.
- Section padding `clamp(5rem, 11vw, 9rem)`. Max width 1280px.

## Buttons
- **Primary:** ink pill with a round coral icon. Hover: a coral fill rises from the bottom, the label
  rolls up and is replaced by a copy of itself, the arrow turns 45°.
- **Secondary:** outlined pill. Hover: ink fill rises, text turns white, same label roll.
- **Magnetic:** on mouse devices the button leans a few pixels towards the cursor.

## Motion (GSAP + ScrollTrigger + Lenis)
| Where | Effect |
|---|---|
| Whole page | Lenis smooth scroll |
| Hero | Headline lines slide up on load; video card scales from 88% to 100% while scrolling |
| Marquee | Loops; leans (skew) with scroll speed |
| Manifesto | Words go from 15% to 100% opacity as you scroll |
| Services | Left column sticky; counter and active title follow the card in view; image parallax |
| Work | Pinned horizontal scroll with progress bar; images drift inside their cards |
| Process / Impact | Page background shifts to mint, then peach, then back |
| Impact | Numbers count up once |
| Everywhere | Fade-and-rise reveal |
| Footer | Giant wordmark slides up |

Rules: animate transform and opacity (the background shift is the one exception). Every effect is
off under `prefers-reduced-motion: reduce`, and the page still works if the libraries fail to load.
On phones the Work section becomes a native swipe row.

## Media
Photos from Unsplash, video from Pexels (both free for commercial use, credited in the footer).
Hotlinked from their CDNs with width and quality parameters. Images below the fold use `loading="lazy"`.
