# Farmer Creator — Website

A multi-page marketing site for Farmer Creator, built in plain HTML/CSS/JS (no build step, no framework) so it can be hosted directly on GitHub Pages today and migrated to React later without starting over — the design tokens, copy and page structure all carry across cleanly.

## What's here

```
index.html              Home
services.html           Services (installation, irrigation, maintenance, commercial)
products.html           Shop (seeds, kits, PVC parts, nutrients, tools)
about.html              About / mission / values / journey
gallery.html            Installation gallery (filterable, placeholder tiles)
contact.html            Contact form + business details
book-installation.html  Detailed booking form
blog.html               Knowledge Center (article grid)
support.html            Customer support hub
partner.html            Dealer / installer / supplier partnerships
careers.html            Careers (marked "Future" per the brief)
legal.html              Privacy, Terms, Refund, Cancellation, Warranty, Shipping, Cookies, Disclaimer

css/
  tokens.css       Design tokens — colors, type scale, spacing, shadows
  base.css         Reset + base element styles + scroll-reveal utility
  components.css   Buttons, nav, cards, forms, footer, the animated hero visual, etc.

js/
  main.js          All interactivity: nav, scroll reveal, counters, FAQ accordion,
                   tabs, testimonial/gallery scroller, fake form submission, back-to-top

partials/          Reference copies of the nav/footer/icon-sprite markup used to
                   assemble each page (kept for whoever edits this next — not
                   linked from the live site)
build_page.sh      The script used to stitch head + icons + nav + body + footer
                   into each page. Handy if you add more pages later.
```

No image files are used yet — galleries, testimonials and product tiles use
CSS gradients + inline SVG icons as placeholders so nothing is broken out of
the box. Swap those `<div style="background:...">` tiles for real `<img>` or
`<picture>` tags once you have installation photos.

## Design notes

- **Palette**: moss/leaf/sprout greens, an ochre "sun" accent, and a sparing
  irrigation blue — pulled from the product itself (PVC tower, plants, water),
  not a generic "eco" template.
- **Type**: Fraunces (display) + Manrope (body) + Space Mono (labels/stats).
- **Signature element**: the hand-drawn SVG "growing tower" in the homepage
  hero — it draws itself in and plants grow pocket-by-pocket on load, echoing
  the real installation sequence.
- Motion respects `prefers-reduced-motion`; focus states are visible for
  keyboard users; layout is responsive down to small phones.

## Hosting on GitHub Pages

1. Create a new GitHub repository (public, or private if you're on a paid plan
   that supports Pages for private repos).
2. Push this folder as the repo root:
   ```bash
   git init
   git add .
   git commit -m "Farmer Creator website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Build and deployment → Source**,
   choose **Deploy from a branch**, pick `main` and `/ (root)`, then save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
   within a minute or two. `index.html` at the root is picked up automatically.
5. Optional: add a custom domain under the same Pages settings, and create a
   `CNAME` file at the repo root with just that domain name in it.

## Things to wire up before launch

- **Forms**: all forms currently just show a success message locally
  (`data-fake-submit` in `js/main.js`) — they don't send anywhere yet. Easiest
  no-backend options: [Formspree](https://formspree.io) or
  [Getform](https://getform.io) — point the `<form action="...">` at their
  endpoint and remove `data-fake-submit`.
- **Real photos**: replace the gradient placeholder tiles in the gallery,
  testimonials and product previews with actual installation photography.
- **Google Maps**: the contact page has a placeholder map block — swap in a
  real embed once you have the business's confirmed coordinates.
- **Phone/WhatsApp/email**: currently using the dummy numbers/addresses from
  the brief (`+91 98765 43210`, `hello@farmercreator.com`, etc.) — replace with
  the real ones.

## Moving to React later

Nothing here is tied to a templating engine, so migrating is mostly
copy-paste: `css/tokens.css` becomes your theme/CSS variables file as-is,
each `<section>` in a page maps to a component, and `js/main.js`'s behaviors
(reveal-on-scroll, counters, accordion, tabs) become small hooks or a
lightweight library like Framer Motion when you're ready.
