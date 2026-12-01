# Arcaia website (arcaia.io)

The company is Arcaia (until 2026-11-14: Arcadia Immigration Technology, "Arcadia"). Its first product, the AI case
workspace for immigration law firms, is Sparki. Write "Sparki" where the product is meant and "Arcaia" where the
company is meant. The site's address is arcaia.io (`CNAME` holds it; GitHub writes that file when the custom domain is
set in the repository's Pages settings). The earlier address, arcadiaimmtech.com, no longer serves the website and is
not forwarded.

The public site is the company's, Arcaia's. It presents the company's first product, Sparki, to law firms, and has the
company's own page. The header and footer carry Arcaia's logo; Sparki appears by name, as a product, never as the site's
own name. Plain HTML and CSS: no build step, no server
code, no cookies, no analytics. One form (the demo request), sent by email.

**This repo is PUBLIC.** It holds only the website's own files. Never add product code, internal documents (founder
notes, decisions, security notes), client documents or secrets. The product lives in a private repository of the same
organization.

## Pages
Each thing is said once, on the page it belongs to.

| Page | What it is |
|---|---|
| `index.html` | Home, about five laptop screens: the opening ("Arcaia's first product", Sparki's logo as the title, what it is, and one drawn sheet of a sample case), "Prepare a case in four clicks" (a working miniature of Sparki with a fictional sample case: drag the files in, and it times you), the six steps on one line, one figure (Sparki's estimate of the time given back, labelled as an estimate), three lines on trust, a short statement of the company, and the closing invitation |
| `product.html` | Sparki, the product, in detail: the six steps, each with a drawn card, then "Around the case", a list of what else is built in |
| `security.html` | Security and trust: your clients' information, where Sparki stops, how Sparki writes |
| `company.html` | The company: what Arcaia builds, what we believe, where we start, and the team. This is the only place the team's bios live; each is folded behind "Read bio" |
| `demo.html` | Request a demo: what happens next, the form, and four questions |
| `privacy.html` | Privacy notice |

`how-it-works.html` is not a page of its own: it forwards to the home page's "How Sparki works" section, because the
company's email signatures link to `arcaia.io/how-it-works`. `sitemap.xml` lists the six pages and `robots.txt` points
to it. Each page names its own address at arcaia.io in a canonical link and in its sharing tags; change all three
places if a page is ever renamed.

Every page carries the same header (Arcaia's logo, Sparki, Security, Company, Request a demo) and the same footer. They're
written out in each file, so change all six when you change one. In the header the menu button comes before the menu
itself, so that on a phone the next Tab after opening it goes into the menu. Links to the old site's sections (`/#demo`,
`/#team`, `/#faq`, `/#inside`, `/#tour`, `/#people`, `/#why`, `/#workspace`) are sent to their new places by
`assets/site.js`; `company.html#founders`, `product.html#features`, `product.html#clients` and `demo.html#faq` still
exist.

## Files
| File | What it is |
|---|---|
| `assets/site.css` | The one stylesheet: values, type, buttons, header, sections, the band and its backdrop, the closing band, footer, then each page's own pieces under its own heading |
| `assets/site.js` | The script every page uses: old links sent to their new places, the phone menu, the demo request form. No tracking |
| `assets/home.js` | The home page's four-click miniature. No tracking, nothing sent anywhere: the sample case lives only in the page |
| `assets/brand/` | The Arcaia logo and the Sparki logo as vector files, copied unchanged from their logo kits (see below) |
| `assets/og.jpg` | The picture shown when the link is shared (1200 by 630) |
| `assets/fonts/` | Inter, served from the site itself (SIL Open Font License; the license text is beside the font) |
| `favicon.ico`, `assets/favicon.svg`, `assets/apple-touch-icon.png` | Browser-tab and phone icons, from the logo kit's `05-favicon` folder |

## The logo
The files in `assets/brand/` are the Arcaia logo kit's own files (Brand Packet 2.0, November 2026), copied unchanged:
the mark (a ring and an axis at 45 degrees) and the horizontal logo (the mark beside the wordmark). Place them;
never redraw, retype, recolour or trace the logo. The kit's rules: the horizontal logo no narrower than 120px, the
mark no smaller than 16px.

- `arcaia-logo-horizontal-daylight.svg` is for light backgrounds: the header and the footer.
- `arcaia-logo-horizontal-light.svg` is for dark backgrounds. No page uses it today.
- `arcaia-mark-daylight.svg` and `arcaia-mark-light.svg` are the mark alone, for light and dark backgrounds (the
  light one is on the demo form's thank-you).
- `sparki-lockup-light.svg` (the title of the home page's opening, and at the top of the Product page), `sparki-monogram-dark.svg` (in the home
  page's miniature) and `sparki-lockup-dark.svg` are the product's logo, copied unchanged from the Sparki logo packet.
  Its rules: dark files on dark backgrounds, light files on light; never retype or recolour; the lockup no narrower
  than 100px. The site's own header, footer, icons and sharing picture stay Arcaia's.
- `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` are the kit's small-size cut of the mark.

## Pictures
The site carries no photograph and no screenshot of the product. What Sparki does is shown in drawn sheets and cards,
written in HTML, with a fictional sample case (Whitfield & Reyes Castillo), and labelled as illustrations.
The product's screens are still changing, so a picture of them would date the site.

## Preview on this Mac
```bash
cd ~/Code/Arcaia-website && python3 -m http.server 4100 --bind 127.0.0.1
```
Then open http://127.0.0.1:4100 in Chrome. Press Ctrl+C in Terminal to stop.

## Wording rules
Written for law firms only, in the packet's voice: calm, precise, warm, confident. It sells what the attorney gets
(time, fewer hands needed, accuracy, deadlines kept, one place for the firm) and shows the product working. Say
"AI case workspace", "verified and sourced", "ready for attorney review", "more cases without more hires". Never
"robot lawyer", "replaces your staff", "guaranteed approval", "instant visa" or "eligibility score". Neutral words:
never eligible, ineligible, approve, deny or "should file", and never "compliant" or a certification. No customer
counts, results, testimonials or claims that aren't true; the only figures are a fictional sample case's own and
Sparki's estimate of paralegal time, labelled as an estimate. The security page states only what the privacy notice
and the firm agreement already promise. Sparki never gives legal advice; the footer says Arcaia isn't a law firm. The company's own page may say what
Arcaia builds more widely, but claims no product or customer that doesn't exist.
Headlines and buttons in sentence case; the company wordmark always lowercase.

The register is an established company's: plain statements, no slogans or wordplay, no exclamation marks. A
headline says the thing itself ("Sparki", "Security and trust", "See Sparki at work."). Buttons say what they do,
without arrows ("Request a demo", "Learn more"). Arcaia is always the company and Sparki always a product of it:
"Arcaia's first product", never "Sparki by Arcaia" as the site's name.

## The demo request form
"Request a demo" leads to `demo.html`, a short form (name, work email, law firm, role, attorneys at the firm, optional
phone and message, and a tick confirming a law firm). `assets/site.js` posts it to `INQUIRY_ENDPOINT`, a Google Apps
Script web app in Arcaia's Google Workspace that emails both founders, with Reply going to the visitor. While
`INQUIRY_ENDPOINT` is empty, the form opens the visitor's own email app with the request filled in instead. A hidden
field and the time the page was opened keep out most automated spam. The privacy page says what the form collects;
keep it in step with the form's fields.

## Design
The look of an established company: white, with a lot of air, in the Brand Identity Packet's colors. One neutral
typeface, Inter, at a medium weight for everything. Squared buttons, plain small labels in a left margin, hairlines
instead of boxes, bands that run from edge to edge. Espresso carries the words, the buttons and the dark closing
band; terracotta stays rare: it marks the places a person must act. One backdrop, on the opening band and the dark
closing band, drawn in the stylesheet with no picture file: a faint grid of hairlines under a soft warm glow, with a
fine grain. It is kept faint on purpose (lines at about 7%), fades out toward the band's edges, and never sits behind
text as a pattern to look at. Nothing rises into
view as the page scrolls; the only movement is inside the four-click miniature, and visitors who ask for less motion
get it without animation.

To change a page, keep to `assets/site.css`'s values (its colors, sizes and spacing) and its shared pieces; a page's
own pieces go under that page's heading in the same file.

On phones the menu becomes a full-screen sheet (the page behind it can't be reached while it is open), the four-click
miniature shows one step at a time, and form fields use 16px text (so iPhone doesn't zoom in). Every page works by
keyboard alone: a skip link first, a visible focus mark on every stop, bios and questions that open with Enter or
Space.
