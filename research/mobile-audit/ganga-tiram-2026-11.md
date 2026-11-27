# Ganga Tiram mobile audit, 27 November 2026

Compared against the newer Bricx template (`bricx-website-main`, shared as a zip) and tested on gangatiram.in in headless Chrome at 320, 360, 390 and 430px (touch, DPR 2 and 3) on `/`, `/buy` and `/services/birth-gomukh`. No WebKit or real iPhone, so iOS-only behaviour is from code. The book catalogue, the event pages, the journal and the case studies were rebuilt the same day and are not covered here.

The old bricxlabs.com handoff in `README.md` listed four issues (menu focus escaping, TrustedBy grid, Showcase gutter, home-link tap size). Ganga Tiram already fixes all four, and Bricx still has three of them. Keep `MegaMenu.tsx:72-121` if the Bricx menu is ever ported: it is the only copy with a working focus trap.

## P0: broken

1. **Two contact links open the mail app with a junk address.** FAQ "Message us" goes to `mailto:WhatsApp` (`Faq.tsx:54`, from `faqs.ts:9`), and the footer tagline goes to `mailto:@gangatiram` (`Footer.tsx:118`). Point them at the WhatsApp and Instagram URLs. Small.
2. **"View More" in the work samples goes to `/work`, which doesn't exist** (`WorkSamples.tsx:42`). Small.

## P1: clearly worse than it should be

3. **Home hero at phone widths.** The two CTA pills wrap to two lines from 360 to 430 and three at 320 (`HeroCtas.tsx:7-11`); stack them full width below `sm`. The "220 pages" pill overflows its fixed `h-7` at 320 (`PageHero.tsx:189-191`); use `min-h-7` and vertical padding. The KM clock row runs off the right edge at 320 and 360 (`PageHero.tsx:206-212`), and both clocks are Asia/Kolkata so they always match (`site.ts:66-70`); drop one. Small.
4. **Hero photos look soft on phones.** The landscape hero is served at 828px and cropped into a tall box, then scaled 1.24x with a scroll parallax (`PageHero.tsx:156-178`). Bricx dropped the parallax for scroll jank and serves a portrait crop to phones through `<picture>` (Bricx `PageHero.tsx:317-369`, `ArtDirectedHero` at `:437-461`). Port that. Medium.
5. **The nav scrolls away.** The header is `absolute` on the home page (`Navbar.tsx:45-52`), which is about 21,000px tall on a phone. Bricx keeps the bar fixed, hides it on scroll down and brings it back on scroll up (Bricx `Navbar.tsx:241-253`, `useScrollChrome` at `:817-877`), with WhatsApp and the main CTA beside the menu button. Medium.
6. **Lenis smooth scroll runs on touch phones** (`SmoothScroll.tsx:13-22`). It adds non-passive touch listeners and a constant animation loop. Bricx starts it only for `(any-pointer: fine)` (Bricx `SmoothScroll.tsx:116-121`). Small.
7. **The page fade-in delays the largest paint.** `page-enter` starts at `opacity: 0` (`globals.css:322-333`), and Chrome doesn't count paint at zero opacity. Measured at 390: 1.8–2.4s with animation, 0.8–1.2s without. Bricx starts at `0.01` (Bricx `globals.css:956-961`). One line.
8. **Testimonial autoplay does nothing on phones but still costs work.** With three cards it moves about 0.2px a frame, which rounds to zero, and it re-measures every card on every frame even when off screen (`Testimonials.tsx:101-146`). Turn autoplay off below `md`, or port Bricx's measure-once, run-in-view loop (Bricx `Testimonials.tsx:75-95`). Small.
9. **The river band ignores reduced motion.** Inline animation styles override `motion-reduce:animate-none` (`RiverBand.tsx:63-70`), and the bob shows a 6px pale strip under the band. Small.
10. **Chapter labels in the TrustedBy grid are 6–8px tall** (SVG text shrunk to 70% at 60% opacity, `TrustedBy.tsx:33-38`). Render them as 12–14px text. Small.
11. **`/buy` fields are 15px**, so iOS Safari zooms on focus (`BuyFlow.tsx:13-14, 201`); Bricx uses 16px below `md`. Only email has `autoComplete`; add `name`, `tel`, `street-address`, `address-level1`, `postal-code`, `country-name`. Small.
12. **Suggestion: paying from the same phone.** `/buy` says "Scan with any UPI app", which you can't do to your own screen. Lead with Copy UPI ID on phones and add "Save QR to gallery". Medium.

## P2: polish

13. The `/buy` QR overlay doesn't close on Escape, doesn't hold focus, and its close button is 36px (`BuyFlow.tsx:261-281`).
14. Tap targets under 44px: service-page hero CTAs 40px (`HeroCtas.tsx:12-16`), SpecialEdition "Get the Book" 36px, CtaBand button 32px, Copy UPI ID 36px, footer links 17px rows, footer game close and mute about 28px.
15. Mobile menu: category pills wrap to two lines at 320 (`MegaMenu.tsx:188-217`), and WhatsApp, Instagram and the CTA are hidden below `md`. Bricx's phone menu is a list of 52px rows (Bricx `Navbar.tsx:582-671`).
16. Work samples: 20 near-square photos make about 7,500px of scrolling on a phone. Bricx shows 12 there, wider, and skips off-screen cards.
17. SpecialEdition renders its duplicate marquee set on phones, where the marquee doesn't run, so swiping shows the six spreads twice (`SpecialEdition.tsx:57`).
18. The Team section tracks scroll on phones for images that only show on large screens (`Team.tsx:149-152`).
19. No `overflow-x-clip` on the page wrapper as a safety net (Bricx `layout.tsx:100-108`). Nothing overflows today.
20. `/buy` placeholders are cut off at 320 and 360, and the `/buy` hero's "Get the Book" links to `/buy` itself.

Template leftovers found while auditing: the homepage Team section's "Talk to Founder" button opens `/buy`, and `AnnouncementBar.tsx` still carries the Bricx agency promo (no page renders it).

## Checked and fine

No sideways scrolling at any tested width; viewport meta; 44px logo link and menu button; menu focus trap, Escape and scroll lock; TrustedBy, FaceTabs and Showcase layouts; Services rows; FAQ accordion; footer columns; the game's "Tap to Play" chip; image `sizes` on Services, Testimonials, SpecialEdition and FaceTabs. Nothing is fixed to the screen bottom, so safe-area insets don't matter yet.
