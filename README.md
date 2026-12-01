# quantablex_website

Source code of **[quantablex.com](https://quantablex.com)**, the portfolio website of QuantableX: *Design - Develop - Deploy*.

![The start page: the QuantableX wordmark above the Design, Develop and Deploy wall](docs/images/hero.png)

## What the site does

- One full-screen sheet per scroll step: the start page, one sheet per project, about and contact.
- English at `/`, German at `/de/`. The language switch changes the text in place, without a reload.
- Dark by default, with a light mode that remembers the choice.
- A static export: no server code, no tracking, no cookies, fonts served from the site itself.

![One scroll step turns exactly one sheet: from the start page to QuantSuite, then to the about sheet](docs/images/page-turn.gif)

| A project sheet | The about sheet in light mode |
| --- | --- |
| ![The QuantSuite sheet with its screenshot, stack and apps](docs/images/project.png) | ![The about sheet in light mode with the tools of each stage](docs/images/about-light.png) |

## Design decisions

- **Taken from the GitHub banner.** Near-black ground, grey stencil wordmarks, white parallelogram slabs and diagonal hatch strips. One typeface (Lexend), one grey ladder, no accent colour.
- **A page per scroll.** On desktop, one wheel step, key press or link turns exactly one sheet (`src/components/sheet-controller.tsx`). The turn is a CSS scroll-driven animation: the incoming sheet arrives with the banner's diagonal edge, the outgoing one sinks back and dims. Browsers without scroll-driven animations still turn the sheets, only without the edge. Without JavaScript, the page snaps from sheet to sheet.
- **Reduced motion is respected.** With reduced motion, sheets fade and wipe instead of moving, and a turn takes 450 ms instead of 750 ms.
- **Content lives in data.** Projects, copy and the privacy policy are plain files in `src/content/`. Adding a project means adding one entry.
- **Light mode without a flash.** The light theme inverts the same grey ladder. An inline script applies the stored choice before the first paint.
- **Accessible.** Keyboard paging, visible focus, a skip link and the correct `lang` per page, checked with axe in both themes.

## Quality

Measured on 1 December 2026 on the four pages (`/`, `/de/`, `/privacy/`, `/de/datenschutz/`):

| Check | Result |
| --- | --- |
| Lighthouse 13, mobile: Performance | 97 to 100 |
| Lighthouse 13, mobile: Accessibility, Best Practices, SEO | 100 |
| axe-core 4.14, dark and light, mobile and desktop | no violations |

## Run it

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

`npm run lint` and `npm run typecheck` check the code.

### In Docker

```sh
docker build -t quantablex-site .
docker run --rm -p 8080:8080 quantablex-site   # http://localhost:8080
```

The image builds the static export and serves it with [Caddy](https://caddyserver.com) as an unprivileged user. It sends security headers (including a Content Security Policy) on every response, 404s included, caches hashed assets for a year and answers unknown paths with the site's own 404 page. A `security.txt` names the contact for security reports. It keeps no access log, so no visitor IP addresses are stored. TLS is handled in front of the container.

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

Next.js (App Router, static export), React, TypeScript and Tailwind CSS (PostCSS plugin). The page turns use CSS scroll-driven animations. Caddy serves the build.

## License

The code is licensed under the [MIT License](LICENSE).

The license does not cover the brand and the content. These remain all rights reserved:

- the names, logos and wordmarks of QuantableX and its products (`public/brand/`, `src/app/icon1.png`, `src/app/icon2.svg`)
- the screenshots (`public/images/`, `docs/images/`)
- the written texts of the site, including the privacy policy (`src/content/`)

If you build your own site on this code, use your own name, logos, images and texts.
