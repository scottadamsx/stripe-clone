# stripe-clone

A structural study clone of the stripe.com homepage layout, built Dec 13, 2026. All copy is lorem ipsum placeholder text sized to match the real layout. All visuals are recreated in CSS and inline SVG. No Stripe assets or copy are used, and the page is branded "stripe-clone" so it does not pass off as Stripe.

## Live
https://scottadamsx.github.io/stripe-clone/ (GitHub Pages, deployed Dec 13, 2026). Vercel was the first choice, but the Vercel connector is not connected and no Vercel CLI login exists on this machine, so Pages is serving it until the repo is imported into Vercel.

## Run locally
Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Files
- `index.html` page structure, all sections
- `style.css` layout, gradient mesh hero, mockups, responsive rules
- `script.js` mobile menu and hero form feedback
- `JOB-REPORT.md` what was built, verification, known gaps
- `screenshots/` desktop 1440px and mobile 390px captures
