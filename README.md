# 2Fit Apparel

Static HTML, CSS and JavaScript. No package installation or build is required.

## Run locally

From the project directory, if Python is available, run:

    python -m http.server 8000 --bind 127.0.0.1

Open http://127.0.0.1:8000/ and stop the server with Ctrl+C. Alternatively open index.html directly for a quick content review. Use HTTP for navigation and storage testing.

## Maintain the collection

1. Put approved WebP photos in images/products/<slug>/ with lowercase, hyphenated filenames. Preserve the garment proportions. Keep a collage in colours.webp as one image. Use the actual pixel width and height, meaningful alt text and lazy loading for cards. Only hero photos receive high priority.
2. In catalogue.html update the article and matching entry inside the catalogueData JSON array. Copy a complete existing pair when adding a piece. Match code, category key, name, description, first photo and all data-product, title and ARIA references. Gallery paths are relative to images/products/. Each images entry pairs a path with its caption.
3. Set the card enquiry link to https://wa.me/2348035097720?text= followed by the URL-encoded message including name and code. The dialog reuses that link. Keep Enquire for Price until actual prices are approved. Update the starting count, category filters if needed and any corresponding index.html feature. Test catalogue.html?product=2F001 as a routing example.
4. Replace contact details consistently in all HTML files, JSON-LD and main.js. Search for 2348035097720, 803 509 7720 and 2fitapparel@gmail.com. Check visible text, tel:, mailto:, card links and both form destinations. Restore Instagram only with a verified profile.

## Manual browser QA — Chrome and VS Code Live Server

- [ ] Open the project folder in VS Code. With Live Server enabled, right-click index.html and choose Open with Live Server. Open its local HTTP address in Chrome. Keep DevTools Console and Network available. Disable cache for cold-load checks.
- [ ] Toggle the device toolbar (Ctrl+Shift+M), select Responsive and enter each width below in CSS pixels. Visit Home, About, Services, Catalogue, Bookings and Contact at each width. Test landscape and 200% zoom as well.

| Width | Expected catalogue columns | Navigation | All six pages checked |
| --- | --- | --- | --- |
| 320 | 1 | Menu | [ ] |
| 375 | 1 | Menu | [ ] |
| 390 | 1 | Menu | [ ] |
| 430 | 1 | Menu | [ ] |
| 768 | 2 | Menu | [ ] |
| 1024 | 3 | Desktop | [ ] |
| 1440 | 4 | Desktop | [ ] |
| 1920 | 4 | Desktop | [ ] |

- [ ] Check for sideways scrolling, overlaps, hidden controls, clipped garments, unreadable text and sticky header obstruction. In Console, document.documentElement.scrollWidth <= document.documentElement.clientWidth should be true. Repeat with menu and dialogs open. Check Network for failed assets after scrolling to the footer.
- [ ] Reload and verify the logo loader waits three seconds after load and fades for 800 ms. Follow internal links, then Back and Forward. Check the transition clears, active page, footer links, phone and email destinations.
- [ ] Navigate by Tab, Shift+Tab, Enter, Space and Escape. Verify skip link, visible focus, menu state and focus return. In DevTools Rendering emulate prefers-reduced-motion: reduce, reload and check all headings and cards remain visible.
- [ ] Open the three homepage features (2F001, 2F003, 2F004). Verify correct dialogs. Check category counts 9/3/3/1/2, search by partial name and lowercase code, combine filters, test zero results and Reset.
- [ ] Open 2F001 through 2F009. Exercise all 16 images, thumbnails, preview, arrows, Home/End, single-image disabled controls and Tab containment. Escape should close one layer at a time and return focus. Compare each card and dialog enquiry with its name, code and 2348035097720. Do not send messages.
- [ ] On both forms try empty required fields, malformed email, then valid dummy details with punctuation. Check the prepared WhatsApp text and retained inputs. Test blocked popups where possible. Cancel before sending.
- [ ] In Chrome DevTools Lighthouse run Navigation audits for Mobile and Desktop separately with all four categories enabled, preferably without extensions. Save reports by page, date and mode. Record Performance, Accessibility, Best Practices, SEO, LCP, CLS and TBT. Repeat cold runs and compare medians. Local server results cannot establish production hosting performance.

## Source checks

Run node --check main.js with Node available. Check all six pages, image paths, metadata and one H1 per page. Test keyboard navigation, Escape and focus return through both dialogs, thumbnail selection, filters, search, reset, mobile navigation, back navigation and reduced motion. Check short and long screens at 320, 390, 768, 1024 and 1440 px and at 200% zoom. Compare document scroll width with viewport width. Check both forms with blocked popups and inspect prepared messages without sending. Measure loading and layout shifts on mobile. The loader waits for window load plus three seconds and an 800 ms fade.

## GitHub and Vercel deployment (approval required)

1. Only after approval to publish, review git status and the files intended for publication. If the folder has no repository, run git init -b main, commit the six HTML files, style.css, main.js and approved assets, and keep documentation in version control. Exclude secrets and redundant image copies. Review git diff --cached and git status --short before committing. Create an empty GitHub repository, run git remote add origin with the approved repository URL, confirm git remote -v and push with git push -u origin main.
2. After release approval, import the repository into Vercel as a static project using Other, the site root, no install or build command and the directory containing index.html as output. Confirm the production branch and review automatic deployment settings before pushing further changes. A production-branch import can publish immediately. For preview-only testing, use a separate preview branch on an approved project. Ensure only public assets are served. Exclude README.md and AGENTS.md from deployment using .vercelignore if publishing from the root. Verify /, all five other .html routes and /catalogue.html?product=2F001 over HTTPS.
3. Include sitemap.xml and robots.txt at the site root. Follow the production SEO checks below.
4. Verify public pages and assets, redirects, crawler files, sharing previews and structured data. Check the production build on mobile and desktop. Keep the previous working deployment available for rollback.

## Production SEO maintenance

The confirmed website is https://2fit-apparel.vercel.app/. Keep this origin in production metadata even when testing locally or on preview deployments.

- Use / for Home and the existing .html paths for About, Services, Catalogue, Bookings and Contact. Match each canonical link to og:url. Keep product query links out of the sitemap and canonicalise them to /catalogue.html.
- Maintain unique titles and descriptions and mirror them in Open Graph and X metadata. If a hero changes, update og:image and twitter:image with the absolute approved photo URL, both alt texts and the actual Open Graph dimensions and MIME type. Check the large card crop on each platform.
- Keep WebSite.url and publisher.url at the homepage root. Use the absolute full logo URL in publisher.logo. Update verified contact details consistently across all pages.
- When changing routes or domains, update all canonical, sharing and JSON-LD URLs, sitemap.xml and the Sitemap line in robots.txt together. Keep one entry per public canonical page.
- After an approved deployment, check each canonical page, image, /robots.txt and /sitemap.xml over HTTPS for successful responses, correct content types and unintended redirects. Validate the live JSON-LD and sharing previews. Submit https://2fit-apparel.vercel.app/sitemap.xml in the verified Google Search Console property and review indexing reports.
