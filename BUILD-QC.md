# Broadway Dentistry — Build QC

**Built:** 5 Dec 2026 (local only — not deployed)
**Project:** `~/workspace/income-ladder/build-first/pakistan-dental/broadway-dentistry-nextjs/`
**Stack:** Next.js 15.5.29 + React 19 + Tailwind 3, static export (`output: "export"`)

## Design

- **Palette:** deep plum `#2c1b3b` + brass gold `#c9a227` + warm ivory `#faf7f2`
  — a theatre-marquee cue for the "Broadway" name, distinct from all
  previous clinics (forest green, navy, plum-pink, terracotta, petrol,
  slate-teal, indigo).
- **Type:** Fraunces (display serif) + Inter (body).
- **Motif:** the marquee arch — arch-topped hero photo
  (`rounded-t-[999px]`) + gold arch tick above section headings.
- **Headline:** "Your smile, in a professor's hands."

## Verified facts only

- Phone/WhatsApp **0304 5752121** (own Instagram comment reply + place
  listing + get2hoursite.pk). Landline 042 35752121.
- Address: 5-S, Mushtaq Ahmed Gurmani Rd, Block S, Gulberg II, Lahore.
- Hours: Mon–Fri 12:30–8:00 PM, Sat 12:30–6:30 PM, Sunday closed
  (Sunday not listed anywhere).
- Lead dentist: Prof. Dr. Asma Shafique — BDS, FCPS, PMDC-verified,
  16 years (Marham). Only doctor named — no other dentist verified.
- Services: general, cosmetic, orthodontics (braces/Invisalign),
  endodontics (root canals). Items inside each group are UNIVERSAL
  standard dental care, framed as such.
- Instagram: @broadway_dentistry. No email published.
- **NO rating and NO reviews anywhere on the site** — none found, and
  the "4.8 / 391" figure online belongs to an Arizona clinic with a
  similar name. No reviews section, no review-count stats. Stats band
  uses only verified numbers: 16 years, 1 dentist, 4 treatments,
  6 days a week.

## Build

- `npm run build` — exit 0. `out/index.html` = **155,077 bytes**.
- Static checks on `out/index.html`: 0 currency mentions (the "rs."
  greps are substrings of "years."/"yours."/"juniors."); 0 standalone
  "review" words (only inside "Preview"); 0 PKR; 0 stars; 22×
  `wa.me/923045752121` and no other wa.me number; 1× `<h1>`.

## Playwright QC — 22/22 checks passed

Script: `../qc/broadway-qc.py` (results in `../qc/broadway-qc.json`).
Desktop 1440px + mobile 390px: no horizontal overflow at either width;
single h1; disclaimer visible + dismisses; hero heading; stats band;
12 wa.me links in the DOM; Instagram link; no Rs/PKR; no rating/review
content; no wrong phone numbers; **all 39 reveals fire**; FAQ opens;
mobile menu opens; form validation errors; form thanks state with the
"Preview form — no request is sent yet" line; 0 console errors
(sandbox proxy `ERR_TUNNEL_CONNECTION_FAILED` excluded, see below).

## Known non-defects (sandbox only)

- **External images + Google Fonts do not load in headless Chromium
  here** — every external request fails with
  `ERR_TUNNEL_CONNECTION_FAILED` (the runtime egress proxy blocks
  headless Chromium). All 5 Unsplash URLs return HTTP 200 via curl,
  and the same URLs rendered fine in earlier builds' live deploys.
  Screenshots therefore show alt text / blank photo areas; on the live
  site the photos and Fraunces will load normally.
- **Reveal test methodology:** a jump-scroll or interrupted smooth
  scroll leaves reveals unfired (22/39 on first run) — the observer
  only fires on rendered frames. With instant stepped scrolling
  (400px steps, 300ms pauses) all 39/39 fire on desktop and mobile,
  and `scrollIntoView` fires individual reveals correctly. The QC
  script now uses the stepped method. This is a test artifact, not a
  site defect.
- The mobile full-page screenshot taken before the slow scroll shows
  blank gaps where unrevealed sections are transparent — same cause;
  re-captured after a slow scroll (`broadway-mobile-full-scrolled.png`)
  it renders fully. Section screenshots (services, why-us) verified
  visually at 390px: clean, no overflow, no overlap.
- The floating WhatsApp button can briefly cover card text while
  scrolling on mobile — same as previous builds; content scrolls past
  it, nothing is permanently blocked.

## Could not verify

- Sunday hours: not published anywhere — shown as "closed" (same
  convention as previous builds).
- No Google rating/review count exists for this clinic — deliberately
  omitted rather than quoted.
- The clinic's Marham profile URL was not captured — no Marham link
  on the site (Instagram only).
