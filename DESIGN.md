# Silv Webs — business-first portfolio redesign

## Goal
Convince small-business owners that Silv Webs can design and build a clear, professional website for their business. The portfolio should demonstrate craft through real previews and project explanations, not unsupported claims.

## Reference research and decisions

| Reference | What was reviewed | How it informs this portfolio |
|---|---|---|
| [Land-book](https://land-book.com/design/portfolio) | Curated portfolio examples, agency work and case-study categories | Lead with selected work; use large, legible project previews and concise case-study explanations. |
| [Supahero](https://supahero.io/hero/untold) | Hero-section library; Untold is described as editorial minimalism with dynamic storytelling | Give the first screen a clear headline and one strong work preview rather than decorative animation. |
| [Social Proof Examples](https://socialproofexamples.com/) | Wall of impact, testimonials and project portfolio examples | Put evidence near the work. Because Silv Webs has no commissioned-client testimonials yet, label personal concepts honestly instead of inventing proof. |
| [Pricing Pages](https://pricingpages.design/) | Pricing patterns including contact-sales, FAQs, custom pricing and one-off pricing | Explain that quotes depend on scope and are agreed before work starts; avoid made-up fixed tiers. |
| [Really Good Emails](https://reallygoodemails.com/reports/email-design-trends) | 2026 email design guidance: readable type, clear grouping and one primary action | Keep contact copy readable, the email action obvious and mobile layouts uncluttered. |
| [Deck.gallery](https://www.deck.gallery/category/portfolio/) | Portfolio deck guidance: open with proof, keep case studies concrete and make the next step obvious | Each project explains its brief, design focus and what it demonstrates, with a direct live-site link. |
| [posts.design](https://posts.design/) | Curated announcement cards, product screenshots and branded social posts | Keep share imagery and project visuals consistent; avoid random decorative graphics. |
| [Adfolio](https://www.adfolio.design/) | B2B ads analysed by hook, visual and CTA | Write the hero around a business owner's need and keep the main action easy to identify. |
| [Navbar.gallery](https://www.navbar.gallery/) | Static/sticky, dropdown, mega-menu and mobile navigation patterns | Use a compact sticky navigation with a simple language selector and accessible mobile menu. |
| [OGimage.gallery](https://www.ogimage.gallery/) | Curated OG image examples across portfolios, SaaS, creative and other categories | Include a branded Open Graph image so links shared with prospects have a considered preview. |

## Proposed visual system

- **Direction:** editorial, restrained, business-focused; warm paper background, ink typography and a muted blue accent.
- **Typography:** Instrument Serif for expressive headlines, Archivo for interface and body copy, DM Mono for small labels and metadata.
- **Layout:** wide but controlled content width, generous section spacing, visible hairline rules, simple grid alignment.
- **Shape language:** mostly square corners, no gradients, no glass effects, no heavy shadows or ornamental animation.
- **Imagery:** website previews are the primary visual content. Avoid generic stock photos and abstract AI-style hero artwork.
- **Interaction:** expandable project details, simple mobile navigation, English/Spanish selector, accessible focus states and reduced-motion support.

## Page structure

1. Hero: business outcome, direct value proposition, selected live website preview, primary work CTA and contact CTA.
2. Proof strip: real working principles only (direct communication, responsive design, clear scope, customer-focused structure).
3. Selected work: two personal concepts, each with a large preview, short summary and expandable case study.
4. Capabilities: business websites, landing pages, redesigns and portfolio sites.
5. Process: understand, design/build, review/launch.
6. About: who the client works with and direct contact.
7. FAQ: practical scope, timeline, mobile support, existing-site improvements and content.
8. Contact: one clear email action.

## Trust and claims policy
- The two showcased projects are personal concepts, not commissioned client work.
- Do not invent testimonials, client logos, conversion figures, revenue claims or years of experience.
- Quote details only after the project scope is understood.
- Keep the live-site links and the English/Spanish experience intact.

## Implementation notes
- Static HTML, CSS and vanilla JavaScript; no framework or backend dependency.
- Responsive layouts for desktop and mobile.
- Open Graph metadata references og-image.svg.
- Project preview images are sourced from the existing public demo URLs via thum.io; if the screenshot service is unavailable, the live project links remain available.


## November 2026 — animated hero and stronger work presentation

The follow-up direction uses Land-book's portfolio and case-study collections as a structural reference: larger work previews, clearer project context, and project details that expand as a proper case-study panel. Supahero's Untold hero is the motion reference: an immersive opening with a restrained animated atmosphere rather than a static colour block.

Implementation decisions:
- The opening section becomes a dark, full-width hero with slow orbital linework, drifting muted light fields, a fine grid, and a scroll cue. Motion is CSS-only, lightweight, and disabled for reduced-motion preferences.
- Two actual website previews overlap in a composed showcase, making the work visible before the visitor scrolls.
- Project entries become editorial two-column case studies with large screenshots and a separate expandable details row.
- The palette stays restrained: deep charcoal-green, desaturated sea-glass, and the existing warm paper sections. No neon, purple, heavy glow, or generic gradient blob.
- No testimonial section, invented client feedback, or implied commissioned work. Self-initiated projects remain clearly labelled as concepts.
- Mobile layout stacks the previews and project information; animation is reduced for accessibility.
