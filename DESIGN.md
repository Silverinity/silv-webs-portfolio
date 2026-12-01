# Silv Webs portfolio notes

## The current site

The live portfolio is a single-page HTML site with separate views for Home, Work, Snippets, Services, About and Contact. Navigation switches between those views without loading another page.

The Snippets section includes category filters, copy buttons and a small HTML playground. The Work view now presents three projects: CityPulse, Forma and Chops Demo. CityPulse and Forma use larger product-style previews with interactive map-layer and currency controls, plus expandable project notes. Chops Demo retains its live website link.

## Visual direction

- Dark charcoal background with warm off-white text and a lime accent.
- Syne for large headings, Space Grotesk for body text and DM Mono for small labels.
- Thin borders, simple panels and plenty of contrast.
- The opening section uses a moving grid and orbital shapes.
- Layouts adapt for smaller screens, with reduced motion supported.

## Work shown

CityPulse and Forma are independent personal software projects. Chops Demo is a website concept. None are commissioned client projects, so the site labels them as personal work.

## How it is built

The live page is in `index.html`. Its CSS and JavaScript are included in that file. It does not need a framework, build step or backend.

The repository also contains `styles.css`, `redesign.css` and `script.js` from earlier versions. They are not loaded by the current page. `og-image.svg` is the social sharing image.
