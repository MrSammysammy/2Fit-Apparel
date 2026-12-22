# 2Fit Apparel

## Structure and design

Six static pages share style.css and main.js. index.html features three catalogue links. about.html and services.html describe the brand. catalogue.html contains the cards, gallery data and two native dialogs. bookings.html and contact.html prepare WhatsApp requests. There is no build step or backend.

Use the name 2Fit Apparel and the tagline Bespoke • Craftsmanship • Modesty. Keep black, gold and white, subtle Liquid Glass, readable contrast, responsive grids and uncropped garment photography. Use existing CSS variables, two-space indentation, UTF-8, semantic HTML, kebab-case classes and camelCase JavaScript. Scope shared scripts to the relevant page. Avoid dependencies.

## Preserve behaviour

- Preserve the loader (3 seconds after window load plus 800 ms fade), early inline loader check, 650 ms internal navigation delay, history restoration, mobile menu, footer, scroll reveals and reduced motion.
- Keep search, category states, product query links, native dialog focus and Escape handling, keyboard galleries, full-screen previews, WhatsApp codes and retained form values.
- Keep +234 803 509 7720, 2fitapparel@gmail.com and wa.me/2348035097720 consistent unless explicitly updated.
- Use images/logo-icon.png for navigation and favicon and images/logo-full.png for loader and footer. Use images/products/<product-slug>/ for approved WebP photographs. Keep colours.webp as a single reference collage. Do not delete assets or use the nested images/images copy.
- Never invent product details, prices, availability, sizes, materials, addresses, social links or ratings. Display Enquire for Price. Keep cards, catalogueData, homepage features and enquiry URLs synchronised.

## Release

Run the README checks. Report source checks separately from actual device tests. Obtain explicit release approval before deploying. Confirm the public HTTPS origin before adding canonical URLs, social images, sitemap.xml and robots.txt. Keep private files and credentials out of the public site.
