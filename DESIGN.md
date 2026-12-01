# Silv Webs portfolio notes

## The current site

The live portfolio is a single-page HTML site with separate views for Home, Work, Snippets, Services, About and Contact. Navigation switches between those views without loading another page.

The Snippets section includes category filters, copy buttons and a small HTML playground. The Work view now presents four projects: CityPulse, Forma, Chops Demo and Pixel & Ping. CityPulse and Forma use custom animated interface previews with expandable project notes; the two website concepts retain their live demo links.

## Visual direction

- Dark charcoal background with warm off-white text and a lime accent.
- Syne for large headings, Space Grotesk for body text and DM Mono for small labels.
- Thin borders, simple panels and plenty of contrast.
- The opening section uses a moving grid and orbital shapes.
- Layouts adapt for smaller screens, with reduced motion supported.

## Work shown

CityPulse and Forma are independent personal software projects. Chops Demo and Pixel & Ping are website concepts. None are commissioned client projects, so the site labels them as personal work.

## How it is built

The live page is in `index.html`. Its CSS and JavaScript are included in that file. It does not need a framework, build step or backend.

The repository also contains `styles.css`, `redesign.css` and `script.js` from earlier versions. They are not loaded by the current page. `og-image.svg` is the social sharing image.
