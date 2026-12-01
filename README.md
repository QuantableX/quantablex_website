# quantablex_website

Source code of [quantablex.com](https://quantablex.com), the portfolio website of QuantableX.

> The site is not online yet. Hosting follows.

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

`npm run lint` and `npm run typecheck` check the code.

## Where to change things

| What | File |
| --- | --- |
| Projects (each one becomes its own full-screen sheet) | `src/content/projects.ts` |
| Start page copy: intro, stages, about, contact | `src/content/home.ts` |
| Name, links, contact email | `src/content/site.ts` |
| Navigation, footer and 404 strings | `src/content/ui.ts` |
| Privacy policy (DE is the binding text) | `src/content/privacy.ts` |
| Colours, font and motion | `src/app/globals.css` (`@theme` at the top) |

Every text exists in English and German. English lives at `/`, German at `/de/`.

New screenshots go into `public/images/`. Afterwards run `npm run images` to generate the WebP sizes. Wordmarks go into `public/brand/`. They are cut tight to the ink and sized by height only.

## Stack

Next.js (App Router, static export) and Tailwind CSS (PostCSS plugin). On desktop, one scroll step turns exactly one sheet (`src/components/sheet-controller.tsx`). The turn itself is a CSS scroll-driven animation. When reduced motion is preferred, it becomes fades and a diagonal wipe. Dark is the default; the switch in the header changes to light mode and remembers the choice.

## License

The code is licensed under the [MIT License](LICENSE).

The license does not cover the brand and the content. These remain all rights reserved:

- the names, logos and wordmarks of QuantableX and its products (`public/brand/`, `src/app/icon1.png`, `src/app/icon2.svg`)
- the screenshots (`public/images/`)
- the written texts of the site, including the privacy policy (`src/content/`)

If you build your own site on this code, use your own name, logos, images and texts.
