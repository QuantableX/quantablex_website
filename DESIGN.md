---
name: QuantableX
description: Design - Develop - Deploy. The QuantableX banner world, as a stack of full-screen sheets.
colors:
  slab: "#ececec"
  paper-white: "#ffffff"
  ground: "#161616"
  raised: "#1c1c1c"
  sunken: "#111111"
  turn-gap: "#0a0a0a"
  line: "#2a2a2a"
  line-strong: "#3a3a3a"
  button-fill: "#262626"
  button-fill-hover: "#333333"
  ink: "#e6e6e6"
  mark: "#c4c4c4"
  muted: "#9a9a9a"
  dim: "#858585"
  on-slab-muted: "#3a3a3a"
  shade: "#000000"
  light-ground: "#ececec"
  light-raised: "#e2e2e2"
  light-sunken: "#f6f6f6"
  light-turn-gap: "#cdcdcd"
  light-line: "#d2d2d2"
  light-line-strong: "#bcbcbc"
  light-ink: "#141414"
  light-mark: "#2a2a2a"
  light-muted: "#555555"
  light-dim: "#5e5e5e"
  light-slab: "#1a1a1a"
  light-slab-hover: "#000000"
  light-on-slab-muted: "#a8a8a8"
  light-button-fill: "#dcdcdc"
  light-button-fill-hover: "#d0d0d0"
typography:
  display:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 1.4rem + 5.4vw, 6.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.02em"
  headline:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 1.4rem + 4vw, 5.5rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 0.9rem + 1.5vw, 2.125rem)"
    fontWeight: 400
    lineHeight: 1.25
  lead:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 0.6rem + 1.1vw, 1.5rem)"
    fontWeight: 300
    lineHeight: 1.5
  body:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 300
    lineHeight: 1.625
  stage-heading:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.06em"
  label:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
    letterSpacing: "0.16em"
  label-sm:
    fontFamily: "Lexend, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 300
    lineHeight: 1.5
    letterSpacing: "0.16em"
spacing:
  gutter-sm: "16px"
  gutter-md: "32px"
  gutter-lg: "56px"
  header: "72px"
  sheet-top: "112px"
  row-gap: "56px"
components:
  button-slab:
    backgroundColor: "{colors.button-fill}"
    textColor: "{colors.mark}"
    typography: "{typography.label}"
    padding: "0 22px"
    height: "48px"
  button-slab-hover:
    backgroundColor: "{colors.button-fill-hover}"
    textColor: "{colors.ink}"
  button-slab-primary:
    backgroundColor: "{colors.slab}"
    textColor: "{colors.ground}"
    typography: "{typography.label}"
    padding: "0 22px"
    height: "48px"
  button-slab-primary-hover:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ground}"
  stage-row:
    textColor: "{colors.mark}"
    typography: "{typography.display}"
    height: "clamp(4rem, 11.5vh, 7.25rem)"
  stage-row-lit:
    backgroundColor: "{colors.slab}"
    textColor: "{colors.ground}"
  contact-row:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    height: "clamp(6rem, 17vh, 10rem)"
  contact-row-hover:
    backgroundColor: "{colors.slab}"
    textColor: "{colors.ground}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    height: "44px"
  pager-tick:
    backgroundColor: "{colors.mark}"
    width: "16px"
    height: "8px"
  pager-tick-current:
    backgroundColor: "{colors.ink}"
    width: "32px"
    height: "8px"
  pager-flag:
    backgroundColor: "{colors.slab}"
    textColor: "{colors.ground}"
    typography: "{typography.label-sm}"
---

# Design System: QuantableX

## Overview

**Creative North Star: "The Banner, Turned Into Pages"**

Everything here comes from the owner's GitHub banner: a near-black ground, light grey stencil marks, white parallelogram slabs, outlined parallelogram frames and diagonal hatch strips. The site takes that banner and makes it a stack of full-screen sheets. Each sheet holds one idea (the brand, one project, the person, the way out). Going from one to the next works like turning a page: the incoming sheet arrives with the banner's diagonal edge, and the edge straightens as it lands.

The surface is greyscale. All of the energy comes from geometry and from the one white slab. That slab moves through the stage wall, cuts the primary button, flags the pager's sheet names and sweeps under a contact link on hover. Text is Lexend, light for reading and medium in tracked capitals for the words that act as marks. Wordmarks are images sized by height, so every name reads at the same letter size.

A switch in the header turns the world to light mode: the same grey ladder, inverted, with a dark slab and wordmarks inverted to dark grey. Dark is the default. Motion carries the world, and the reduced-motion path counts as a full state in its own right. The owner's own Windows has animation effects off, so the build ships a complete version in which nothing slides: elements fade, and the page turn becomes a diagonal wipe.

**Key Characteristics:**
- Near-black sheets, one screen each on desktop. One scroll step turns exactly one sheet.
- A white skewed slab is the only highlight, and it moves.
- Parallelograms and hatch strips from the banner bleed off the sheet edges.
- Lexend 300 for reading, Lexend 500 in uppercase for the marks.
- Square corners everywhere. Diagonals replace radius.
- Colour beyond grey is reserved for state.

## Colors

A strict greyscale ladder from deep black to paper white, with no hue at all.

### Primary
- **Banner Slab** (slab): the banner's white parallelogram. It is used for the lit stage row, the primary button, the about sheet's stage chips, the hero's bottom-right and the project sheet's bottom-left slab, the contact-row hover sweep, the pager flag, the selection highlight and the skip link. Text on it is always ground.
- **Paper White** (paper-white, `--color-slab-hover`): the primary button on hover.

### Neutral
- **Ground** (ground): the default sheet and page background. On slab it is the ink colour.
- **Raised Ground** (raised): the about sheet. This one step up separates the person from the work.
- **Sunken Ground** (sunken): reserved. It was the fill behind the framed project screenshots; since they fade into the page (`.blend`), no surface uses it.
- **Turn Gap** (turn-gap): a deeper black that shows through the incoming sheet's diagonal edge during a turn.
- **Hairline** (line) and **Strong Hairline** (line-strong): row dividers, list rules and the borders of `dl` rows. line-strong also colours the hatch on the footer and 404 page, the 404 numeral, and the stage line while the slab covers it.
- **Button Fill** (button-fill) and its hover (button-fill-hover): the secondary slab button.
- **Ink** (ink): headings, the project summary and hover targets.
- **Mark** (mark): the base text colour, the stage words at rest, the decor strokes and hatch.
- **Muted** (muted): descriptions, stage lines, the scroll cue and footer text.
- **Dim** (dim): small tracked labels (`dt` terms, list captions) and part descriptions.
- **On-Slab Muted** (on-slab-muted): secondary text while a slab covers it (stage lines, contact details on hover).
- **Shade** (shade): the veil over an outgoing sheet. It reaches 0.7 opacity in dark mode and 0.25 in light mode (`--shade-opacity`).

### Light mode
`html[data-theme="light"]` overrides the same tokens (the `light-*` values above): ground #ececec, raised #e2e2e2, ink #141414, slab #1a1a1a, and so on. The slab becomes dark, so text on it is still `ground`. Wordmark images (`.wordmark`) are inverted with `filter: invert(1)`, which turns #c4c4c4 into dark grey. The switch sits at the right of the header. The choice is stored in localStorage (`quantablex-theme`), and an inline head script applies it before the first paint. Dark is the default, because it is the brand's own ground.

### Named Rules
**The Grey Until It Means Something Rule.** Chrome, type and decoration stay on the grey ladder. Colour beyond grey is reserved for state (none ships yet). The only colour on the page comes from product screenshots, because those are evidence of the work, not decoration.

**The One Slab Rule.** A view has one lit white slab of emphasis at a time: the slab passing through the stage wall, the primary button, the current pager tick. Static decor slabs stay at the sheet edges and bleed off them.

## Typography

**Display Font:** Lexend (with ui-sans-serif, system-ui, sans-serif), self-hosted through next/font
**Body Font:** Lexend
**Label Font:** Lexend, uppercase and tracked

**Character:** A single geometric sans in three gears. At 300 it is calm reading text. At 400 it handles statements and labels. At 500 in uppercase capitals it acts as the stencil wordmarks' spoken counterpart.

### Hierarchy
- **Display** (500, clamp to 6.25rem, line-height 1, 0.02em, uppercase): the stage words DESIGN / DEVELOP / DEPLOY and the contact names GITHUB / LINKEDIN. On desktop, stage words are sized from the row (78% of the row height). The contact names use clamp(3rem, 1.6rem + 6vw, 7.5rem).
- **Headline** (500, clamp to 5.5rem, line-height 1, tight tracking, sentence case): sheet headings that are words, not wordmarks (about). On the privacy page it scales down to 2.25rem to 3rem.
- **Title** (400, clamp to 2.125rem, line-height 1.25): the project's one-line claim and the contact statement (clamp(1.625rem, 1rem + 2vw, 2.75rem)).
- **Lead** (300, clamp to 1.5rem): the single sentence under the brand wordmark, max 32ch.
- **Body** (300, 1rem to 1.125rem, line-height 1.625): descriptions and about paragraphs, max 44 to 46ch.
- **Stage Heading** (500, 1.25rem, 0.06em, uppercase): column heads that repeat a stage word, led by a small slab chip.
- **Label** (400, 0.875rem, 0.16em, uppercase): navigation, the language switch, slab buttons, the scroll cue and back links.
- **Label Small** (300, 0.75rem, 0.16em, uppercase, dim): `dt` terms and the caption naming a list directly beneath it.

### Named Rules
**The Height, Not Width Rule.** Wordmarks (QuantableX, the Q-mark, product marks) are tight-cropped images sized by height only. Never set their width, and never re-typeset a name that has a wordmark.

**The Three Weights Rule.** Use only 300, 400 and 500. Bold does not exist here; emphasis comes from size, case and the slab.

## Layout

The page is a vertical stack of sheets. On desktop (min-width 64rem and min-height 40rem), every sheet is exactly one viewport (100dvh), and `SheetController` pages them. One wheel gesture, arrow key, Page Up/Down or Space moves exactly one sheet in one eased scroll: 750ms, or 450ms with reduced motion. In-page links and keyboard focus land on whole sheets. Without JavaScript, `scroll-snap-type: y mandatory` is the fallback. Below that size, sheets are at least 100svh tall and the page scrolls freely.

Content sits in a container with a 90rem max width. Gutters are 16px, then 32px from sm, then 56px from lg. Sheets reserve 112px at the top for the fixed 72px header. On desktop, two-column sheets use a 12-column grid split 5 / 7 (text left, the work or the tools right), vertically centred, with a 48 to 56px column gap. Vertical rhythm on desktop is set in vh clamps (for example clamp(1.5rem, 4vh, 2.5rem)), so a sheet never overflows one screen.

The project sheet is the exception on the right. Its copy column keeps the container's left edge and a width of about 5/12 of it (22.5 to 31rem, `--copy`), and its type scales with that width (`--summary-size`, `--lede-size`), so EN and DE keep the same line count. The work column runs past the container up to 5rem from the sheet edge, which leaves the pager ticks clear. On wide screens the screenshot gains the most this way (1914 px: 1000 px wide instead of 788).

The header is fixed over the sheets and solid. Its background takes the tone of the sheet in view (`data-tone` on each sheet, mirrored to `html[data-sheet-tone]`), so nothing shows through it. It holds the Q-mark on the left, then Work / About / Contact, EN / DE and the theme switch on the right. The sheet pager is fixed at the right edge, vertically centred, desktop only. Reload and back/forward return to the sheet that was in view: `SheetController` keeps the place in sessionStorage and restores it itself (`history.scrollRestoration = "manual"`), because the browser's anchor-based restoration was thrown off by the page turn's transforms and left the page between two sheets. On mobile, everything stacks in a single column. Stage lines drop under their stage word. Contact details drop under the name. The nav collapses to the language and theme switches.

**The Sheet Is The Unit Rule.** One sheet carries one subject. A new project is a new sheet, never a card in a grid.

## Elevation & Depth

The system is flat, with no drop shadows. Depth comes from three things only: tonal steps of ground (sunken < ground < raised < slab), the page turn's sink and shade (the outgoing sheet scales to 0.92, moves down 55%, and sits under a black veil that reaches 0.7 opacity), and the deeper turn-gap black revealed through the diagonal edge. The only box-shadow in the build is the inset 2px focus ring on clip-pathed buttons. The one exception to flatness is the pager flag: it floats over content, so a drop-shadow traces its cut edge in ground colour and adds a soft shadow beneath.

**The Flat Sheet Rule.** Surfaces never float. When something needs to come forward, it gets a lighter ground or the slab, never a shadow.

## Shapes

Corners are square, with no radius anywhere. The form language is the banner's parallelogram:
- **Skewed slabs** at -20deg: the stage-wall slab, the contact-row slab, pager ticks and about-sheet stage chips.
- **Clip-path parallelograms**: buttons have a 12px slant (`.slab-button`).
- **Soft-edged screenshots** (`.blend`): project screenshots have no frame. A mask fades their dark background into the page on all four sides: in the dark theme over 6% of the width at the sides and 7% of the height at the top and bottom; in the light theme over 4% and 5% with an eased curve, so the dark image reads as a soft plate instead of a grey smudge. The screenshot asset itself carries the margin: the image is rendered on a larger canvas in its own dark background tone (`quantsuite-<app>.png`, 2722 x 1510, one per QuantSuite app). The fade only touches that margin (the product starts about 7% in from the sides and 8% from the top and bottom), so the whole product stays visible, with no frame or mat. New screenshots get the same treatment. On desktop the image is capped at min(54vh, 100dvh − 22.5rem), and the project grid splits 5/7, widening to 5/8 from 87.5rem.
- **Banner-edge decor** at -30deg: outlined parallelogram frames (1.5px stroke in mark at 60 to 80%) and a filled slab that bleeds off the sheet edge, as in the banner. Every sheet carries a set, desktop only: the hero on the right (frame and hatch at the top, slab and hatch at the bottom), the project sheet the same set mirrored to the left (its work column owns the right side), the about sheet a frame and hatch at the top left and a hatch at the bottom right, the contact sheet a hatch at the top right.
- **Hatch strips** (`.hatch`): a repeating -55deg gradient with 3px stroke and 10px gap. They follow currentColor and sit at sheet edges, in mark at 50 to 80%.
- **Page turn edge**: the incoming sheet's top edge starts 22vh lower on the left than on the right, then straightens.

Hairlines (1px line or line-strong) structure every list as rows. Boxes and cards are not used.

## Components

### Buttons (slab buttons)
- **Character:** banner slabs cut into buttons, not pills.
- **Shape:** a parallelogram clip-path with a 12px slant. Minimum height 48px, 22px side padding, 12px gap to a 16px icon.
- **Primary:** slab fill with ground text. Hover brings paper white.
- **Secondary:** button-fill with mark text. Hover moves to button-fill-hover with ink text. Transitions run 200ms ease on colour only.
- **Focus:** clip-path cuts off outlines, so the ring is an inset 2px shadow, in ink on secondary and in ground on primary.

### Stage Wall (signature)
Three hairline-ruled rows: a stage word on the left, a stage line on the right. A white slab skewed -20deg takes turns through the rows on a 7.2s cycle, a third of the cycle per row, after a 1.1s intro. It wipes in from the left, holds, and leaves to the right. The word under it turns ground and returns to mark once the slab's left end has cleared it. Hovering the wall pauses the cycle. On desktop, the slab's right end is pulled in by row height × 0.182 so its skewed edge ends at the content edge. Rows enter with a 900ms skewed slide, staggered by 110ms.

### Sheet Turn (signature)
A scroll-driven page turn using `animation-timeline: view()`, active only on desktop sheet mode. The incoming sheet's clip-path goes from diagonal to straight across its entry range. The outgoing sheet's content sinks and its shade darkens across its exit range. The scroll that drives it comes from `SheetController`'s eased page step, so a single wheel tick plays the whole turn. Without scroll-timeline support the sheets still page, just without the edge. `.sheets` clips sideways overflow (`overflow-x: clip`); the entering clip-path extends 300% below the sheet so it never cuts off the content sinking beneath. Content blocks inside a sheet reveal on entry, rising from 6vh with a fade.

### Contact Rows
These are huge display-capital links in ink on the ground sheet, separated by line-strong hairlines. On hover and focus, a slab skewed -20deg sweeps in from the left (500ms, ease-out-expo), and the text turns ground. The detail line and the arrow go from muted to on-slab-muted.

### Navigation
- **Header:** fixed and solid in the current sheet's tone (300ms colour transition). Labels are uppercase and tracked, in muted, going to ink on hover, with 44px tap targets. The language switch lights the current language and shows the other at 70% opacity, which keeps 4.5:1 in both themes. Switching the language happens live, without a reload, and moves nothing: every translated text on the start page is wrapped in `SameSize`, which keeps the other language's version invisible in the same grid cell, so each block is as large as its longest language. Text that sits next to other items is never padded on its own: the header menu reserves the width of the whole list (items spread evenly with justify-between), and a label beside a neighbour is aligned towards it, so gaps stay natural in both languages. Buttons that carry text use the same label in both languages (GitHub, Download) and share one width. The theme switch is a 44px icon button (sun in dark mode, moon in light mode), labelled with the action.
- **Sheet pager:** one slanted tick per sheet (8px high, -20deg). Rest ticks are 16px wide in mark at 45%. The current tick is 32px wide in solid ink. On hover or focus the sheet name slides out as a slab flag: a parallelogram with a 10px slant, label-small in ground, traced by a ground-coloured drop-shadow so it reads even over a slab. The pager uses plain anchors, so it works without script.
- **Scroll cue:** a 3px track with a mark bar that falls through it on a loop (2.2s), plus an uppercase label and a down arrow.

### Data Rows and Part Lists
Hairline-ruled rows. A `dt` in label-small dim sits in a 7.5rem column, with its value in mark at 0.875rem. Product parts show a product wordmark at 18px high (60% opacity, 100% on hover) with its description on the right.

### Project Slideshow
When a project's parts carry screenshots (QuantSuite: one per app), the screenshot becomes a slideshow (`AppSlideshow`). The slides share one size and lie in one grid cell, so the frame never changes size; switching cross-fades them in 450ms, which is also the reduced-motion form. The parts list is the control: each row is a tab, the selected row's wordmark and description are at full strength and its hairline turns ink. Beside the "Selected apps" label sit a 44px pause/play button and two 44px chevron buttons (muted, ink on hover) around a counter in label style ("01 / 04"). Arrow keys move along the rows, Home and End jump to the ends (they do not page the sheet there), and a horizontal swipe on the image steps on touch screens. The slideshow plays on its own, as the owner asked: the next slide every 10 seconds, only while at least half of it is on screen, and also with reduced motion (the cross-fade is that form already). A choice by hand restarts the 10 seconds; the pause button stops it until it is pressed again (WCAG 2.2.2); keyboard focus inside holds it, a mouse click does not. While it plays, the live region is quiet, and a 2px ink bar fills the hairline above the list from left to right over the 10 seconds (`.slide-progress`, mounted with the timer and keyed by slide, so both restart together); the owner chose that line over the selected row's. Paused or held, the bar goes and the plain hairline stays. The selected row always keeps its ink hairline. The first slide is the project's `firstPart` (QuantZen).

### Icons
Authored SVGs on a 24px grid with a 1.5px stroke and square caps, matching the wordmarks' cuts: arrow-right, arrow-up-right and download. They follow currentColor.

### Reduced Motion (first-class state)
Under `prefers-reduced-motion: reduce`, which is also what Windows reports with animation effects off, nothing slides, scales or wipes sideways:
- The hero rise and stage entry become fades.
- The stage slab sits in place and fades through its turn.
- The contact slab fades in over 300ms.
- A page step is a 450ms scroll instead of 750ms.
- The scroll cue bar rests.
- Content reveal is off.
- The page turn keeps its diagonal clip wipe and the shade, but drops the sink.
Treat this path as a designed state and review it alongside the motion path.

## Do's and Don'ts

### Do:
- **Do** keep every surface on the grey ladder and the slab. Introduce colour only to signal state.
- **Do** size every wordmark by height and keep it tight-cropped.
- **Do** cut emphasis as parallelograms: slabs at -20deg, edge decor at -30deg, hatch at -55deg.
- **Do** let decor slabs, frames and hatch bleed off sheet edges, as in the banner.
- **Do** give every motion a reduced-motion counterpart built from fades, with nothing sliding, and review both.
- **Do** move focus rings inside (an inset 2px ring) on anything with a clip-path.
- **Do** keep one subject per sheet and fit desktop sheets into one screen with vh-clamped spacing.

### Don't:
- **Don't** put kicker or eyebrow labels above headings. A small tracked label may only name the list or term directly beside or beneath it.
- **Don't** round corners or use pills, and don't wrap content in cards. Rows and hairlines carry structure.
- **Don't** use drop shadows for depth. Use a tonal ground step or the slab.
- **Don't** use bold weights (600 and up). Stay with Lexend 300 / 400 / 500.
- **Don't** set more than one moving white slab in a view.
- **Don't** treat the QuantableX wordmark and Q-mark PNGs as final art. They are placeholders cut from the banner until the owner's SVGs arrive.
