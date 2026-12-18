# almannaromur.is

The Almannarómur website: Astro, with Keystatic as the CMS for news (Á döfinni) and staff. Hosted on Vercel.

## Run it

```sh
npm install
npm run dev        # http://127.0.0.1:4321, CMS at /keystatic
npm run build      # production build
npm run check      # type and template checks
```

Node 22.23 or newer. If Astro fails to start on Windows with "An Application Control policy has blocked this file", run `npm run setup:wasm` (and again after each `npm install`); see `scripts/install-wasm-fallback.mjs`.

## Accessibility

The target is WCAG 2.2 level AA (the web part of EN 301 549, which lög nr. 20/2026 build on).

```sh
npm run build && npm run check:a11y   # axe on every built page, desktop and 320px wide
npm run check:content                 # also lists pictures without a description
```

`check:a11y` needs a Chromium for Playwright (`npx playwright install chromium`, or `CHROMIUM_PATH`). It finds about half of what can go wrong; keyboard, screen-reader and user testing are still needed.

Rules the code follows, so new work keeps them:

- Text contrast at least 4.5:1 (3:1 for large text). Faded text uses `opacity-70` at the lightest.
- Card titles take a `headingLevel`: 2 straight after the page title, 3 under a section heading. Levels in news text are not checked yet (many old articles start at `###`).
- Links to other websites open in a new tab (`src/lib/links.ts`); `Base.astro` adds a hidden "(opnast í nýjum flipa)" / "(opens in a new tab)" to each.
- Anything that opens (project dropdown, phone menu, flip cards, staff cards) closes with Escape. The side of a flip card that is turned away is `inert`.
- A block that scrolls in (`data-reveal`) is shown at once when keyboard focus enters it.
- Videos never start by themselves; text between `{% video %}` and `{% /video %}` is the transcript.
- News cover pictures are silent on cards and described (`coverAlt`) on the article page.
- Long words must not widen the page at 320px: headings and `.prose` break words that do not fit.

## Where things live

| What | Where |
|---|---|
| News articles (Keystatic) | `src/content/news/*.mdoc`, images in `src/assets/images/news/<slug>/` |
| Staff (Keystatic) | `src/content/staff/*.yaml`, photos in `src/assets/images/staff/<slug>/` |
| CMS fields | `keystatic.config.ts` (mirrored in `src/content.config.ts`) |
| Project pages | `src/content/projects/is/` and `en/` (same file name in both languages) |
| Page copy (home, about, solutions) | `src/data/*.ts`, Icelandic and English side by side |
| Navigation labels and other UI text, page URLs | `src/i18n/index.ts` |
| Contact details, newsletter endpoint | `src/data/site.ts` |
| Design tokens and text styles (from Figma) | `src/styles/global.css` |
| Components, one per Figma component | `src/components/` |
| Logos | `src/assets/brand/symbol.svg`, `wordmark.svg`; `wordmark-en.svg` is the English logo (Almannarómur with "AI Iceland"), shown in the header and footer of the English pages |
| Old Framer URLs → new URLs | `src/data/redirects.json` |
| Downloadable files (PDFs) | `public/skra/` |

## Languages

Icelandic is the default and lives at the root (`/`, `/verkefni`, `/lausnir`, `/a-dofinni`, `/um-okkur`). English is under `/en` (`/en/projects`, `/en/solutions`, `/en/about`). News is Icelandic only.

Each route file in `src/pages/` is a thin wrapper around a template in `src/views/` that takes the language as a prop.

### English text

The English text is the professional translation received in November 2026, word for word. A few passages that were not in it were translated in-house on 27 November 2026 and are carried word for word as well, with their spelling brought into line with the American spelling of the professional translation: the introduction on the Projects page; the card texts of Íslenska í tækni, Þín íslenska er málið and New Nordics AI; the text under "Markmið" and "Skorum á Apple" on Íslenska í erlendum lausnum; the four articles of Skerfur's allocation rules; the back of the "Language resources" card; and Anna Margrét Gunnarsdóttir's description. The last short texts were written during the rebuild and approved by Almannarómur on 30 November 2026: the interface labels and messages, the four headings on Íslenska í erlendum lausnum, three card texts (the appeal to Apple on the homepage, UNESCO and Íslenska í erlendum lausnum on the Projects page), two picture descriptions and the description of the Solutions page. Nothing is waiting for a translation now.

When Icelandic text is added without English, leave headings and short labels in Icelandic, use placeholder text ("Lorem ipsum …") for body text, and mark the spot `untranslated`, so that a search of `src/` for `Lorem ipsum` and `untranslated` finds everything that is waiting.

## Links

A link to another website opens in a new tab; a link within the site stays in the same tab. This is automatic for links written in articles and project pages (`markdoc.config.mjs`). In components, use `externalLinkAttrs(href)` from `src/lib/links.ts`.

## Old addresses

Addresses of the old Framer site that changed are redirected (`src/data/redirects.json`); most of them held Icelandic letters and now use plain ones. `scripts/old-urls.json` lists every address the old site had on 27 November 2026 (its sitemap and every internal link).

```sh
npm run build && npm run check:redirects                       # checks the build output
npm run check:redirects -- https://your-preview.vercel.app     # checks a deployed site
```

Run the second form against the Vercel preview before switching DNS. In Vercel, add both `almannaromur.is` and `www.almannaromur.is` to the project and let one redirect to the other.

## Keystatic

Locally Keystatic edits the files in this folder. On the deployed site it uses Keystatic Cloud (project `almannaromur/almannaromur`, set in `keystatic.config.ts`) and commits to GitHub. Editors sign in at `/keystatic` and are invited to the team at https://keystatic.cloud; no environment variables are needed. A saved change triggers a Vercel rebuild and is live about a minute later.

### News articles

Besides text, headings, lists, images and tables, the article editor offers these blocks (the "+" menu):

| Block | Use |
|---|---|
| Tilvitnun | Pull quote with the speaker's name and title underneath |
| Fellilisti | Expandable row: a title, and text that opens under it |
| Örvalisti | A list drawn with arrows instead of dots |
| Myndatexti | Caption under an image |
| Mjó mynd | An image shown narrower than the text column |
| Hnappur | A centred yellow button with a link |
| Blár kassi | Pale blue box with a bold first line, for example around a table of grants |
| Línubil í fyrirsögn | A line break inside a heading |

Fields beside the text: "Ábending við hlið greinar" (yellow box, with an optional link) and "Texti í ramma" (bold text in a bordered box) sit to the left of the text on desktop. "Brennipunktur myndar" sets which part of the cover stays visible when it is cropped.

The news page lists ten items; "Sjá fleiri fréttir" shows ten more each time, within the chosen category (`PAGE_SIZE` in `src/pages/a-dofinni/index.astro`). Without JavaScript every item is listed.

`npm run check:content` validates every article and project page against the block definitions and reports anything that would not render. Run it after editing `.mdoc` files by hand. The dev server reads the block definitions (`markdoc.config.mjs`) and the content fields (`src/content.config.ts`) only when it starts: restart `astro dev` after changing either, or pages using a new block fail with "Undefined tag".

An empty-looking paragraph that holds a non-breaking space (`&nbsp;`) is a deliberate gap carried over from the old site.

### Staff

"Lýsing" is the text shown over a person's portrait on hover (on tap on phones), together with the email address.

## One-off migration scripts

- `scripts/migrate-news.mjs` pulled the news articles from the old Framer site.
- `scripts/remigrate-news-bodies.mjs` rebuilt the article bodies block by block from the old site (spacing, quotes, expandable rows, side boxes).
- `scripts/match-paragraph-breaks.mjs` matched paragraph spacing on the project pages to the old site.
- `scripts/fetch-page-assets.mjs` pulled page images and staff photos.

They, and the `cheerio` and `turndown` dev dependencies, can be deleted once the migrated content has been signed off.
