# Stellar Team site — hand-off notes (2026-12-07)

These notes accompany the static HTML prototype in this folder. The prototype is the design source of truth; the SvelteKit project (`stellar-site`, Svelte 5 + Tailwind v4) is where it gets integrated. Every page is a single self-contained HTML file (CSS and JS inline) plus the `images/` and `logos/` folders.

## What is new since the last hand-off

1. **Five blog post pages** (new), one file per post, named by slug:
   - `building-an-in-house-igaming-technology-team.html`
   - `what-full-source-code-ownership-really-requires.html`
   - `igaming-operating-models-explained-who-runs-what-after-launch.html`
   - `what-happens-behind-the-scenes-when-a-player-places-a-bet.html`
   - `the-anatomy-of-an-online-casino-platform-breaking-down-the-core-components.html`
2. **Cover pictures, light and dark**, in `images/`: `<slug>.png` (light) and `<slug>-dark.png` (dark, transparent PNG). See "Covers" below.
3. **Link wiring** on `index.html` and `resources.html`: the five post links now point to the local post pages; "Book a consultation" and "Get in touch" go to `contact.html`; the "Explore model" pills go to `models.html`. The nine Resources posts that have no local page still link to stellar.team.

## Update 2026-12-08: all 14 posts are local

Nine more post pages were added, same anatomy and CSS as the first five (one file per slug):

- `third-party-integrations-what-operators-own-and-what-they-still-depend-on.html`
- `knowledge-transfer-in-igaming-why-great-software-alone-isn-t-enough.html`
- `choosing-the-right-payment-strategy-for-your-igaming-platform.html`
- `how-to-evaluate-an-igaming-platform-before-you-buy.html`
- `migrating-an-igaming-platform-without-losing-players-balances-or-history.html`
- `microservices-in-igaming-what-modularity-means-for-operators.html`
- `architecture-explained-how-an-igaming-platform-works-behind-the-scenes.html`
- `source-code-ownership-vs-provider-dependency-choosing-the-right-operating-model.html`
- `how-igaming-platforms-actually-work.html`

Differences from the first five:

- All nine have an FAQ section (`section.pofaq`).
- Body items can be `h3` sub-heads and bold paragraphs (`b`), as in post 3.
- Covers are 1920x1080 (`images/<slug>.png` light, `images/<slug>-dark.png` dark transparent), made in the red card style of the Resources page, not cropped from stellar.team.
- Related Posts = the four most recent other posts (by date, newest first), so they can point at any of the 14 posts.
- Views are copied from the live posts; comments are "0 comments".

`resources.html`: all 14 cards now link to the local post pages; none goes to stellar.team any more. `images/cards/` holds the current (red) card pictures.

## Update 2026-12-10: Resources card style (option C)

- `resources.html` section is now `<section class="rs nx">`; all new rules are in the CSS block "Cards (NuxGame-style)".
- Each card: red date pill, then title, then "Read More", then the picture at the bottom (rounded top corners). Done with flex `order`, markup unchanged.
- Featured card is shorter: text left, picture right (2:1, inset, rounded). Title sizes smaller (featured 1.85cqw, cards 1.12cqw).
- Background: whole Resources section is light grey (`--card`), cards white; the month band is transparent with a top hairline.
- Picture panel: soft red radial gradient + faint confetti (inline SVG data URI); light pictures use `mix-blend-mode: multiply` so their white melts into the tint. Dark: deep red-to-graphite gradient.
- Building + Full Source card pictures were zoomed to fill the frame (images/cards/*).
- The white-clay pictures were tried and rejected; the previous red 3D pictures stay.

## Rules that must survive integration

- **Copy is sacred.** Every string on the post pages is copied verbatim from the live stellar.team post (title, writer, date, article, FAQ, share labels, "N views", "0 comments", "Like post", "Related Posts", "See All", "Comments", "Write a comment..."). Do not add, reword, number or shorten anything. No "read time".
- **Brand**: red `#E8202A`, Figtree for headings, Inter for body. No black blocks in light mode. Never red on red.
- **Theme**: pages switch with `data-theme="dark"` on `<html>` (set by the existing toggle, defaulting from `prefers-color-scheme`). Light is the absence of that attribute.

## Post page anatomy (same on all five)

Order inside `<main class="po po-10">`:

1. `.powrap` → `.popaper` (the white card, 1180px wide, 170px side padding → 840px reading column)
   - `header.pohead` → `.pobyline` (avatar initial, writer, "·", date, "More actions" ⋮ menu with "Share Post") then `.pohero` → `h1` (real text, left-aligned, 44px/700) and `.poimg` with **two** `<img>`: `.polt` (light cover) and `.podk` (dark cover). CSS shows one per theme.
   - `article.poart` → `.pointro` paragraphs, then `section.posec` per heading (`h2` with the red left bar; post 3 also has `h3` sub-heads and two bold "Model" paragraphs).
   - `section.pofaq` (posts 1–3 only; posts 4 and 5 have no FAQ on the live site) → `details.poq` per question.
   - `.poshare` (Share via Facebook / X / LinkedIn / link / Print Post) and `.postats` (views · comments · Like post).
2. `section.ponext.popocks` → "Related Posts" + "See All" (→ `resources.html`) + four `.popk` tiles (roulette pockets: odd tiles red, even plain; ball rolls in on hover). Links go to the other four local post pages.
3. `section.pocom` → "Comments" + textarea.
4. `.powheel` → fixed roulette wheel bottom-right; the inline script turns it with scroll progress.

Reading rhythm (measured on the live post and matched): body 18px / 27px line-height, 27px between paragraphs, lists the same, `h2` 28px/700 with 44px above and 20px below, `h3` 20px. Phone (≤720px): card padding 28px/20px, title 27px, body 17px, paragraphs 24px apart.

## Covers

- Light: the original stellar.team picture, cropped to remove the title band that was baked into it (the title is real text now), and trimmed 2px on every side because the Wix export carries a 1px dark border.
- Dark: the same picture with its white background made transparent and its pink hexagon net kept as a red tint, objects untouched, edges feathered. Generated offline; just ship the PNGs. In dark mode the card is `var(--card)` and the transparent PNG sits on it.
- Both images carry `width`/`height` attributes so the layout does not jump; use the same sizes.

## Static parts (no backend)

Views, comment counts, Like and the comment box are visual copies of the live page. The share buttons share the **live** stellar.team post URL. Keep them visual until a CMS/comments backend exists.

## Suggested mapping in SvelteKit

- One route for posts, e.g. `src/routes/[[lang=lang]]/post/[slug]/+page.svelte`, with the five posts as typed content (title, writer, date, intro[], sections[{h, body[]}], faq[], related[], views, comments). The body items are either a paragraph string, a list (array), a sub-head (`h3`) or a bold paragraph (`b`).
- A `PostCover.svelte` that renders the two `<img>` and lets CSS pick by `data-theme`.
- Move the `.po-10 …` CSS from any post file into the post route's styles; it is identical across the five files. The shared tokens (`--ink`, `--card`, `--brand`, `--brand-tint`, `--card-line`, `--font-head`, `--font-body`) already exist in the main page CSS.
- Related Posts and Resources links use `<slug>.html` in the prototype → map to the post route.

## Files in this folder

`index.html`, `contact.html`, `models.html`, `resources.html`, five post pages, `images/` (5 light + 5 dark covers), `logos/` (tech-stack marks).
