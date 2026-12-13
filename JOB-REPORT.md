# Job report: stripe-clone

Date: Dec 13, 2026. Order: clone Stripe's homepage completely, copy in lorem ipsum.

## What was built
A standalone static site (index.html, style.css, script.js, no build step) recreating the stripe.com homepage structure and look, section by section, in the live order as fetched Dec 13, 2026:

1. Angled gradient mesh hero, white nav with dropdown chevrons, sign in plus pill CTA, big navy headline, email capture form, CSS dashboard mockup with chart and overlapping phone checkout card.
2. Customer logo strip (8 wordmarks, lorem).
3. Solutions bento grid, 5 tinted cards with CSS mini visuals (checkout form, bar chart, plan card, terminal, flow nodes), plus a gradient event banner card.
4. Dark navy global scale band, 4 stats (135+, $1.9T, 99.999%, 200M+) and an SVG globe with route arcs.
5. Enterprise cards, 4 gradient cards with stat pairs and product lists, then a 3 column services row.
6. Platform section on light band, flow diagram panel, 3 columns.
7. Four testimonials with gradient avatars.
8. Dark developer section, syntax coloured code window (lorem code), API stats (500M+, 10K+, 150K+), 3 integration path columns.
9. Annual letter card with bar chart art, book of the week row.
10. CTA row, then a 4 column footer with brand block, locale line, and fine print footnote.

All copy is lorem ipsum sized to match the real line counts. Numbers and stats stay as numbers. Wordmark reads "stripe-clone" and the footer states it is a layout study, not affiliated. No Stripe assets, logos, images, or copy were copied or hotlinked. Every visual is CSS or inline SVG.

## Where it lives
- Live: https://scottadamsx.github.io/stripe-clone/ (GitHub Pages from main, deployed Dec 13, 2026, verified live at desktop and 390px mobile)
- Local: ~/workspace/stripe-clone/
- GitHub: https://github.com/scottadamsx/stripe-clone
- Run it: open index.html, or `python3 -m http.server` in the folder.
- Vercel note: Scott asked for it brought up live. Vercel was first choice, but the Vercel connector is not connected and there is no Vercel CLI login on this machine, so GitHub Pages is serving the same static files. To move it to Vercel: connect the Vercel connector, or import scottadamsx/stripe-clone in the Vercel dashboard (Add New, Project, Import Git Repository), framework preset Other, no build command, output directory root. If Deployment Protection is on for the team, set Project, Settings, Deployment Protection to None for production, or the public URL will sit behind a sign in wall.

## How it was verified
- Served locally, screenshotted in headless Chromium at 1440px desktop and 390px mobile, full page both.
- Read the screenshots by eye section by section against the live homepage structure fetched the same day.
- Fixes made from that read: empty third column in the bento last row (card now spans full width), developer columns overlapping the lede (spacing added), phone card covering a dashboard stat (moved down).
- Screenshots kept in screenshots/desktop-1440.png and screenshots/mobile-390.png.
- Mobile 390px: nav collapses to burger with working menu, hero stacks, form stacks, grids go single column, code window scrolls internally. No horizontal page overflow seen.

## Known gaps
- Not pixel identical. Stripe's real page uses photography, animated gradient mesh, hover mega menus, and product screenshots. This clone uses flat CSS/SVG recreations, no mega menu dropdowns, no scroll animations.
- Typography is the system sans stack, close in feel to Stripe's custom font but not the same.
- Hero headline wraps to 4 lines where the real one is tighter, a side effect of lorem ipsum word lengths.
- Enterprise cards are gradient panels where the real page uses photos with an accordion interaction.
- Deployed Dec 13, 2026 to GitHub Pages (see Where it lives). Not on Vercel yet, connector not connected.
- Verified in headless Chromium only, local and live. Not checked on Scott's actual phone.
