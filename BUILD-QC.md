# Dr Farrukh Skin Clinic — Build QC

Build-first preview for Dr Farrukh Skin Clinic, Johar Town, Lahore.
Next.js 15 + React 19 + Tailwind 3, static export. Built 5 Dec 2026.

## Verified facts (see lib/content.ts for the full notes)
- Expo Center Road, near Mughal Eye Hospital, Block J, Phase 2, Johar
  Town, Lahore. House number (109 vs 110) varies by source — NOT shown.
- Phone/WhatsApp 0306 9498587 (own Facebook hiring poster + own
  Instagram + Waze + top-rated.online + branches.pk). Also reachable on
  0333 4890924 (verified second number).
- Open 12:00 PM – 8:00 PM (Instagram, Sep 2026). No day range verified —
  no days claimed anywhere; every hours mention says to confirm today's
  timings.
- Dr. Farrukh Altaf — MBBS, FCPS (Dermatology). No experience years or
  hospital affiliation verified — none claimed.
- Rated 4.3 out of 5 from 115 Google reviews. No review text was
  supplied — NO reviews section; nothing paraphrased or invented.
- 7 treatments: facials, laser hair removal, anti-ageing, hair
  transplant, acne treatment, pigmentation, skin allergy.
- No prices anywhere in the built HTML (0 matches for Rs./PKR/₨).
- No email (none verified). No social links (handles unverified).
- Clinic has NO website of its own — listings point to
  hamidaaltafhospital.com, a hospital site, which is NOT linked or
  claimed here. This is a first-site pitch.

## Design
- "Glow" theme, distinct from the dental builds: warm blush ivory
  #fbf5f0, deep plum #3a1f2b, rosewood accent #c05a6e, gold #c99a5b.
- Fraunces display serif + Inter. Four-petal glow mark (header +
  favicon). Glow-dot divider motif under the hero and above the final
  CTA. Dismissible preview banner + footer line.
- Hero: "Clear skin starts with a proper diagnosis."

## Images (Unsplash CDN, all visually verified before use)
- Hero 1570172619644-dfd03ed5d881 — facial mask being brushed on. ✓
- Facials 1616394584738-fc6e612e71b9 — cream facial mask in a clinic. ✓
- Hair Transplant 1507003211169-0a1dd7228f2d — smiling man, healthy hair. ✓
- Why-us 1540555700478-4be289fbecef — spa still life (towel, lotion, tulips). ✓
- First visit 1494790108377-be9c29b29330 — smiling woman, healthy skin. ✓
- REJECTED after visual check: 1559599101 (hairdressers posing),
  1522337660859 (nail polish), 1620916566398 (branded lotion),
  1596704017254 (makeup palette), 1608248543803 (branded hair mask).
- All 5 used URLs return HTTP 200 via curl.

## Build
- `npm run build` — clean. out/index.html 170,377 bytes.
- 22 wa.me/923069498587 links in the built HTML. 0 references to the
  old clinic, old numbers or dental content. 0 Rs/PKR.

## Playwright QC (qc/qc.py, local serve, 1440px + 390px)
Automated run: 22/25 passed. The 3 non-passes are proven non-defects:
1. "images loaded" (desktop + mobile) — all 6 images fail in headless
   Chromium because the sandbox proxy blocks images.unsplash.com
   (ERR_TUNNEL_CONNECTION_FAILED). All 5 URLs curl-verified HTTP 200
   and each image was visually verified before use. Not a live issue.
2. "desktop: all reveals fire" 37/42 — artifact of the instant
   scrollTo(0, bottom) in the test, which skips intermediate elements
   for IntersectionObserver. Re-tested with a slow stepped scroll:
   42/42 on desktop. Mobile was 42/42 in the same run.
- Confirmed passing: 0px overflow at both widths; single h1; hero
  visible; banner present + dismisses; mobile menu opens; FAQ opens;
  form validates empty submit; form success state shows; form composes
  wa.me/923069498587 (verified URL); no JS errors (excluding proxy
  tunnel failures).
- Screenshots visually read (qc/*.png): hero, services, doctor, first
  visit, booking, FAQ, visit, final CTA, footer — no overflow, no
  clipping, no broken layout at either width. Images show as alt-text
  blocks in the sandbox only (proxy block, see above).
- One fix during QC: footer "Opening hours" column repeated the hours
  line twice — duplicate removed, rebuilt, overflow re-checked 0px at
  both widths.

## Not done (parent agent)
- No deploy, no repo, no pitch — local build only, as briefed.
- No social links: Instagram/Facebook handles unverified.
- No reviews section: no review text supplied to paraphrase.
