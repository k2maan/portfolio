---
name: Ketuman Vishwakarma
description: A builder portfolio in plum-black ink on white, with flat lavender fields and a plum-black Work band.
colors:
  paper: "#ffffff"
  ink: "#1f1a26"
  muted: "#5e5868"
  line: "#e7e4ee"
  field: "#d6d8fc"
  field-ink: "#1f1a26"
  field-muted: "#45417a"
  panel: "#f0f0fd"
  accent: "#4b45a0"
  band: "#1f1a26"
  band-ink: "#efedf6"
  band-muted: "#aaa4b6"
  band-line: "#3a3344"
  band-accent: "#d6d8fc"
  paper-dark: "#18151d"
  ink-dark: "#f1eff6"
  muted-dark: "#aaa4b6"
  line-dark: "#2d2834"
  field-dark: "#cfd1f9"
  panel-dark: "#23202a"
  accent-dark: "#cfd1f9"
  band-dark: "#28232f"
  theme-color: "#d6d8fc"
  theme-color-dark: "#cfd1f9"
typography:
  display:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3rem, 1.6rem + 6vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.4vw, 3.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  email:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 0.9rem + 3vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  figure:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "1em"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  title:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title-story:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.5vw, 1.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title-role:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.3vw, 1.25rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  handle:
    fontFamily: "Funnel Display, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.5vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
  body-large:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-compact:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  small:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Funnel Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  control: "4px"
  shot: "10px"
  panel: "14px"
  round: "999px"
spacing:
  gutter: "20px"
  gutter-wide: "40px"
  wide: "1080px"
  intro-top: "96px"
  projects-top: "80px"
  projects-bottom: "112px"
  band-top: "96px"
  band-bottom: "104px"
  contact-top: "88px"
  entry-row: "18px"
  story-row: "32px"
  index-gap: "56px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "7px 16px"
  button-primary-hover:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.paper}"
  skip-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
  nav-link:
    textColor: "{colors.field-ink}"
    typography: "{typography.small}"
    rounded: "{rounded.control}"
    padding: "6px 10px"
  theme-toggle:
    textColor: "{colors.field-ink}"
    rounded: "{rounded.control}"
    size: "36px"
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.field-ink}"
  band:
    backgroundColor: "{colors.band}"
    textColor: "{colors.band-ink}"
  portrait:
    rounded: "{rounded.round}"
    size: "176px"
  portrait-narrow:
    rounded: "{rounded.round}"
    size: "96px"
  shipped-dot:
    backgroundColor: "{colors.field-ink}"
    rounded: "{rounded.round}"
    size: "16px"
  shipped-dot-hover:
    backgroundColor: "{colors.accent}"
  tooltip:
    backgroundColor: "{colors.field-ink}"
    textColor: "{colors.field}"
    typography: "{typography.caption}"
    rounded: "{rounded.control}"
    padding: "2px 9px"
  index-entry:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "18px 0"
  preview-stage:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.panel}"
  entry-shot:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.panel}"
    padding: "clamp(10px, 3vw, 20px)"
  story-row:
    backgroundColor: "{colors.band}"
    textColor: "{colors.band-ink}"
    padding: "32px 0"
  story-figure:
    textColor: "{colors.band-accent}"
    typography: "{typography.figure}"
  story-aside:
    textColor: "{colors.band-accent}"
    typography: "{typography.small}"
    padding: "0 0 0 14px"
  role-row:
    textColor: "{colors.band-ink}"
    padding: "14px 0"
---

# Design System: Ketuman Vishwakarma

## Overview

**Creative North Star: "Plum ink on lavender"**

A one-page portfolio with no metaphor. Plum-black ink on white paper, framed by two flat lavender fields: one holds the intro at the top, the other the contact band at the bottom. Between them the Projects index sits on paper, beside a sticky lavender preview, and Work sits on a full-bleed plum-black band where lavender becomes the light. deep lavender is the one interaction colour.

The page is light, and it plays back when touched. One display face carries the name, headings, project names and figures; one text face does all the reading. No drop shadows, no gradients, no photography beyond one portrait. Projects are a wall of cards, each in its own project's colour. The intro is something to play with: the name's letters swell and can be dragged, the portrait throws sparkles when clicked, and a word in the lead cycles through kinds of projects and lights their dots. Nothing moves until someone touches it, apart from the dots dropping in and one stretch across the name on load.

**Key Characteristics:**
- Lavender fields bookend the page; a plum-black band holds Work between paper sections.
- One display face set big and tight; one text face for all reading.
- Flat throughout. Depth comes from fields, the band and panels, never drop shadows.
- 14px panels for media, 4px corners for every control, circles only for the portrait and dots.
- Project colour lives on the project wall only: each card is tinted with its project's own hue.
- New projects are a data edit in `lib/data.ts` (including a `tint`); the wall and the strip take them without change.

## Colors

A warm-cool palette in two lights: plum-black ink and lavender, with deep lavender for interaction.

### Primary
- **Lavender Field** (`field`): the background of the intro and contact band, the sticky project preview stage, and the text-selection colour on paper. Also the browser theme colour (`theme-color` in light, `theme-color-dark` in dark, set in `app/layout.tsx`). It is the colour people remember the site by.
- **deep lavender Green** (`accent`): hover of the primary button and shipped dots, and the focus outline on paper. Lightens to `accent-dark` in dark mode.

### Secondary
- **Plum Band** (`band`): the full-bleed Work section. The same plum-black as the ink in light mode; lighter (`#28232f`) in dark mode, with a 1px band-line edge top and bottom (`--band-edge`), so it still reads as a band against the dark paper.
- **Band Lavender** (`band-accent`): the light inside the band. Story figures, the aside rule and text, and the focus outline in Work.

### Neutral
- **Paper** (`paper`): the page background between fields. Dark mode: `paper-dark`, a plum-black.
- **Plum Ink** (`ink`): all text on paper, the primary button fill, the skip link. Dark mode: `ink-dark`.
- **Muted Plum** (`muted`): section leads, project kind and year. Dark mode: `muted-dark`.
- **Hairline** (`line`): rules between project entries. Dark mode: `line-dark`.
- **Pale Panel** (`panel`): the panel behind each project's own screenshot on narrow screens. Dark mode: `panel-dark`.
- **Field Ink / Field Muted** (`field-ink`, `field-muted`): text on the lavender fields, the strip baseline, dots and tooltip; muted for year labels, the contact line, copy status and colophon. Unchanged in dark mode.
- **Band Ink / Band Muted / Band Line** (`band-ink`, `band-muted`, `band-line`): text, secondary text (figure labels) and rules inside the band. Story body text is band ink mixed 88% toward the band.

### Named Rules
**The Bright Field Rule.** The lavender fields never go dark. In dark mode only the paper, the panel, the band and what sits on them change; field ink stays dark on lavender.

**The Two Fields, One Band Rule.** Full-bleed lavender appears only at the top (intro) and bottom (contact). The plum band holds Work and nothing else. Inside the page, lavender shows up only as the preview stage and the band's light.

**The One Lavender Rule.** deep lavender is for interaction only: hover and focus. It never fills a surface or colours static text.

**The Project Tint Rule.** Each project has a `tint` in `lib/data.ts`, picked from its own screenshot. Its card is that tint mixed into the paper (`--tint-mix`: 44% light, 26% dark; 58% and 34% on hover). Secondary text on a card is ink mixed 74% toward the tint, never grey. Tints appear nowhere else on the page.

## Typography

**Display Font:** Funnel Display (weights 500, 600, 700; fallback Helvetica Neue, Arial)
**Body Font:** Funnel Sans (fallback Helvetica Neue, Arial)

**Character:** A slightly wide, confident display face set tight and heavy for names and numbers, paired with its own text cut for calm reading at 17px.

### Hierarchy
- **Display** (700, clamp 3rem to 6rem, 0.92, -0.04em): the name in the intro only, one word per line (`width: min-content`).
- **Headline** (700, clamp 2.25rem to 3.5rem, 1.1, -0.035em): section headings: Projects, Work, Say hello.
- **Email** (600, clamp 1.5rem to 3rem, -0.03em): the large copy-email address in Contact, with a 2px underline.
- **Figure** (700, the size of the text around it, -0.02em, tabular numbers): the number inside each work story sentence.
- **Title** (700, clamp 1.5rem to 2rem, 1.1, -0.03em): project names in the index.
- **Title story** (700, clamp 1.25rem to 1.5rem, 1.1, -0.025em): work story titles.
- **Title role** (600, clamp 1.0625rem to 1.25rem, 1.1, -0.02em): role and organisation in Experience.
- **Handle** (700, 18px, -0.01em): "k2maan" in the header.
- **Lead** (400, clamp 1.125rem to 1.375rem, 1.45): the intro paragraph, max 34em.
- **Body large** (400, 18px): the one line under "Say hello", max 32em.
- **Body** (400, 17px, 1.6): all running text and section leads (section leads max 30em, story bodies max 38em).
- **Body compact** (400, 16px): project summaries in the open index entry on wide screens, max 34em.
- **Small** (400, 15px): header nav links and story asides.
- **Label** (400, 14px): project kind and year, figure labels, copy confirmation. Tabular numbers for years.
- **Caption** (500 for tooltips, 400 otherwise; 13px): shipped-strip year labels and tooltips, the colophon.

Headings default to Funnel Display 600, 1.1, -0.02em, balanced wrapping; each role above sets its own weight and size. Paragraphs use `text-wrap: pretty`.

### Named Rules
**The No Eyebrow Rule.** Headings stand alone. No small uppercase labels above them, no kickers.

**The Plain Voice Rule.** Copy is first person, sentence case, specific and plain. No em dashes, no hype.

## Layout

One centred column, max 1080px (`wide`) plus gutters. Gutters are 20px, 40px from 760px. The header is absolutely positioned over the intro field (20px padding).

- **Intro:** 96px top, 36px bottom. Below 860px the portrait (96px) sits above the name; from 860px it sits to the right of the name at 176px, with a fluid gap of clamp(56px, 7vw, 104px). Lead at 28px below, contact links (8px by 20px gaps) at 24px, strip at 48px.
- **Section heads:** heading and lead stacked with 12px gap, left-aligned, the same in every section at every width (the lead used to jump right-aligned to a far column from 860px; that read inconsistently once Work and Contact were single-column).
- **Projects:** 80px top, 112px bottom, the wall 40px under the head. From 960px the wall is a 12-column grid with 16px gaps: the first four projects are big tiles (7+5, then 5+7 columns, at least 500px tall), the rest small tiles of 3 columns. Below 960px the wall is a row of cards swiped sideways.
- **Split sections:** Work and Contact share one layout (`.split`, `.side`). The main column holds the section heading and its content; the side column holds one short list (Experience, Find me elsewhere). From 960px the side column is 260 to 320px wide, 72px from the main column, starts level with the section heading (its title 10px down, at the heading's cap height), and sits behind a 1px rule on its left running the full height of the section's content. Below 960px it follows the main column 56px down, behind the same rule turned horizontal, with 32px padding. The rule takes the section's own colour through `--side-rule`: band line on the band, field ink at 18% on the field. The side title is the same in both (Title story size, 700, playful letters) and its list starts 16px below. Any future side column follows this rule.
- **Work band:** 72px top and 80px bottom, 96px and 104px from 860px. Main column: the heading with its lead under it (max 40em), then the stories 36px below, 22px apart. Side column: Experience.
- **Contact:** 88px top, 40px bottom, colophon 96px below the links.
- **Breakpoints:** 520px (tighter nav padding, every other year label hidden), 760px (wide gutter), 860px (two-column intro, section heads and stories), 960px (index beside preview).

## Elevation & Depth

Flat. Depth comes from colour: lavender fields, the plum band, the lavender preview stage and the pale panel. Hairline rules (1px `line` on paper, 1px `band-line` in the band, 1.5px field ink under the strip) separate items.

### Shadow Vocabulary
- **Portrait ring** (`box-shadow: 0 0 0 1.5px var(--paper)`): a thin paper-coloured ring around the portrait on the lavender field. It is an outline, not elevation, and the only box-shadow in the system.

### Named Rules
**The No Drop Shadow Rule.** No drop or ambient shadows, on any surface or state. Use a field, the band, a panel or a rule instead.

## Shapes

Screenshots have no panel: 10px corners and a 1px hairline edge. Every project screenshot is stored at 16:10 (1600x1000, in `public/projects/`, padded by repeating its own edge pixels), so all frames are the same size. Every control (buttons, nav links, theme toggle, skip link, tooltips, focus rings) has 4px corners. Full circles only for the portrait and the shipped dots.

**The Square Control Rule.** Anything you click that is not a dot has 4px corners. No pill buttons.

## Components

### Header
Plain, on the intro field in field ink. The handle on the left; Projects / Work / Contact (15px, 6px 10px padding, 6px 7px under 520px) and the theme toggle on the right. Hover adds a 9% field-ink tint behind the link. No underline on nav links.

### Theme toggle
A 36px square with 4px corners and an 18px half-filled circle icon, the same shape in both themes. Same hover tint as nav links. A saved choice is applied in `<head>` before paint; until one is saved the site follows the system.

### Buttons
- **Shape:** 4px corners.
- **Primary:** ink fill, paper text, weight 500, 7px 16px. The first link of each project.
- **Hover / Focus:** fill turns deep lavender over 0.2s; focus is the shared outline.
- **Secondary:** further links are plain underlined text at weight 500.

### Intro
The lavender field: name and portrait, the lead, a row of contact links (copy-email button, GitHub, LinkedIn, X, each with an 18px icon and 8px gap, weight 500, underline only on hover), then the shipped strip.

### Playful headings
The name, every section heading (Projects, Work, Experience, Say hello, Find me elsewhere) and the "k2maan" handle in the header use the same component, `components/playful-text.tsx`. In the handle the letters only swell (no dragging, since it is a link) and take field muted; its box is locked to its resting width, so the nav links beside it never move. The name sets one word per line; the others run on. The heading is split into letters (screen readers get the plain name through `aria-label`). With a mouse over it, each letter's nearness to the pointer (smoothstep over a reach of 2.2 times the letter height) takes its weight from the resting 700 up to 760, lifts it up to 0.02em, and mixes it toward the section's light (field muted on the fields, deep lavender on paper, band lavender on the band), all following within 0.22s. Far letters never drop below the resting weight: an earlier version thinned them to 340, which made the heading look regular on hover and bold again on leave. The colour shift is what makes it read on the band's light text. Each heading's box is locked to its resting width (measured after the font loads and on resize), so swelling letters never push the portrait or a section lead. The reach scales with the type, so small headings react like the big name. On load, after 0.5s, the name alone gets one sweep: a virtual pointer crosses it left to right over 1.6s, swelling every line at once, then it settles. Moving the real pointer onto it cancels the sweep (Funnel Display is loaded as a variable font for this). Any letter can be dragged; it turns slightly with the drag and takes the section's light while held (field muted on the fields, deep lavender on paper, band lavender on the band), and springs home with a small overshoot on release (0.7s). A tap without a drag makes the letter hop. Touch drags allow vertical panning, so the page still scrolls.

### Portrait sparkles
The portrait never moves with the name; it has its own motion. With a mouse it leans toward the pointer like the project cards, but more strongly (up to 20 degrees each way, perspective 420px), and comes forward to 1.05, following within 0.15s and easing back over 0.8s on leave. The lift is mouse-only (`hover: hover`), since a tap leaves :hover stuck on touch screens. A press (pointer down, so a tap answers the moment the finger lands; pointer only, as it is a toy, not a control, and the photo keeps its alt text) squishes it to 0.92 and back (0.5s) and throws four-point sparkles (authored SVG, fixed positions measured from the portrait's centre): from 860px, eight 18px sparkles out of both sides over 0.85s; under 860px, where the portrait sits against the left edge, five 13px sparkles up and to the right over 1s, all inside a 340px screen. Field ink, white and field muted, each flying out, turning and shrinking away, staggered 30 to 50ms. Never on hover.

### Kind word
Under the lead, on its own line, "So far: 8 products." The count and noun form a button (dashed underline, full stop included). Resting the mouse on it deals the kinds one by one every 0.9s ("2 web apps", "2 browser games", "1 Chrome extension", most-made first, then back to the total), each dropping in from above; leaving puts it back to the total. A click moves on one kind and keeps it after the pointer leaves. The year strip dims every dot of another kind to 25%; pointing at a dot only names it. Every label sits in one grid cell with only the current one visible, so the button keeps the width of the longest label, and the line never wraps (`white-space: nowrap`; the longest, "1 Chrome extension.", fits a 340px screen). An earlier version ended the lead's sentence with "small [products]", which broke onto its own line at some widths.

### Strip job bands
Pointing at a job band darkens it (field ink 10%) and dims every dot from outside its years, so it shows what was made during that job.

### Handle
The "k2maan" handle swells like the headings (see Playful headings). A letter-by-letter hop was tried earlier and removed as too strong.

### Work rows
With a mouse, a story row's title slides 6px right and its figure grows to 1.1 and brightens to band ink; a role row's title slides and its period brightens.

### Header nav highlight
One 4px field-ink-9% highlight slides between nav links and the theme toggle as the pointer or focus moves along them (0.35s), instead of each link lighting on its own. Arriving from outside the nav, it appears under the pointer instead of sliding in from where it last was. The theme icon turns in (rotate and scale, 0.5s) when the theme changes.

### Copy email
A button, not a mail link. Clicking copies the address (with a hidden text field fallback) and confirms "Copied to clipboard" for two seconds through `aria-live`.
- **Text** (intro): mail icon plus the address; the label itself becomes the confirmation.
- **Large** (contact): the address in the Email type role, 2px underline at 30% that goes solid on hover; the confirmation sits beside it in 14px field muted.
- **Burst:** every copy sends seven 7px dots (field ink and field muted, like the strip's) out of the button and fades them (0.7s). The text variant's label rolls in. Both buttons press to 0.98.

### Shipped strip (signature)
A line of years from the first project to the current year, with one 16px field-ink dot per project stacked upward (8px gaps; each dot has a 24px hit area, so targets meet WCAG 2.2 target size without overlapping) over a 1.5px field-ink baseline. Year labels sit 8px below in 13px tabular field muted (every other one hidden under 520px). Hover or focus scales a dot to 1.25 and darkens it to field muted, and shows a 4px field-ink tooltip with lavender text, opening left in the last three years. A dot only names its project: hover or keyboard focus shows the tooltip, and on touch screens a tap shows it until the next tap. Dots don't link or scroll anywhere. No caption. Behind the dots, each job from `timeline` in lib/data.ts is a faint band over its years (field ink at 5% on the lavender, with a 1px field-ink-22% rule at its start), running from the axis to the top of the plot (at least 112px tall). The company sits inside the band's top corner in 13px 600 field muted, with the title in 13px regular below (hidden under 520px). An ongoing job runs to the end of the line. The dots stay the subject; the bands are context. Years before the first job stay blank.

### Project wall (signature)
Every project is a card on a 14px panel in its own tint (see the Project Tint Rule). The card holds the name (Title role; 1.375rem on small tiles) with kind and year on the right, the summary (16px, 15px on small tiles), the primary link as an ink button with an outward arrow, further links underlined, and the screenshot at the bottom. The screenshot sits low, cut off by the card's bottom edge and turned 1.5 degrees (alternating direction); on hover it straightens and rises (0.6s). Only the buttons are links: the card is not a click target and keeps the default pointer, so it never suggests the whole card opens. Projects with no live site show only their Source button; there is no "Source only" note. On wide screens with a mouse the card's surface leans up to 3 degrees toward the pointer (the card's hit area never moves) and the tint deepens. The lean holds still while the pointer is on a link, so a button never slides out from under the pointer and flickers. A button turns deep lavender, and its arrow nudges up and right, only when it is itself hovered. Small tiles set kind and year under the name, and their links at 15px with a slightly tighter button, so two links share a line. Under 960px the cards are a row 84% wide (at most 420px), 14px apart, with CSS scroll-snap, bleeding to the screen edges; there the screenshot leads each card, straight and whole (10px corners, 14px inset), so cards with shorter text end with space at the bottom rather than a gap in the middle. Under reduced motion there is no lean and no rise. The card surface and screenshot keep their own layers for good (`will-change: transform`); letting the browser drop the layer when a lean ended made the card just left flicker.

### Project index (retired)
Replaced by the project wall on 2026-12-02 because the user disliked its feel. Kept here for history:
Every project in one ordered list with hairline rules. Each entry head is a full-width button: the name in the Title role, then kind and year in 14px muted on the right.
- **Wide (960px and up):** only the active entry is open; its body expands with a `grid-template-rows` 0fr to 1fr transition (0.5s), showing the summary (16px), the primary button, other links and "Source only" when relevant. Closed names are ink mixed 45% toward paper and go full ink on hover; the open name does not move. Pointing (after a 90ms delay), clicking, focusing or following a strip link sets the active entry. Beside the list, a sticky 16:10 stage holds every screenshot; the active one fades in (opacity, 0.35s) over the others. Screenshots have no frame: 10px corners and a 1px `line` hairline (as a box-shadow ring) so light screenshots still have an edge on white. On narrow screens (under 960px) there is no preview: the list becomes a horizontal row of cards that bleeds to the screen edges, 84% of the width each (at most 420px), 16px apart, with CSS scroll-snap (`x mandatory`) so a swipe moves one card and the next one peeks in. Each card shows its screenshot on top, then the name on its own line, kind and year, the description and links, always open. Nothing on a phone listens to the page scroll. An earlier version that opened projects as the page scrolled was removed, because its scroll correction fought iOS momentum scrolling and threw the page to the end of the list.
- **Narrow:** every entry is open and shows its own screenshot on a 14px pale panel (padding clamp 10 to 20px), image 16:10 with 8px corners, linked to the project.

### Work stories
Each story is one or two plain sentences in the Lead size (clamp 1.125 to 1.375rem, 1.5), written in `line` in `lib/data.ts`: `**text**` is a bold lead-in in band ink (600), and `{figure}` is where the story's figure sits. The figure is set in the display face (700, tabular) in band lavender on a soft band-lavender marker (14%, 4px corners, 0.16em padding), and counts up once on first view; an invisible copy of the final figure holds its width, so the sentence never reflows while it counts. The rest of the sentence is band ink at 80%. With a mouse, hovering a story pops its figure to 1.08 and deepens the marker. Two earlier layouts (figure-led rows, then a two-by-two grid) read like a stats dashboard and were replaced on 2026-12-02.

### Roles
In the side column under "Experience": one row per role, 22px apart, with no rules between them. From 960px the dates sit above the role; between 560 and 959px the dates take a 7.5em column (15px Funnel Display 600, band lavender, tabular) and the role sits beside them: role and linked organisation in the Title role size, then the note in 15px band ink at 72%. On hover the role's title slides 4px and the dates brighten.

### Contact band
The closing lavender field, laid out as a split section. Main column: the "Say hello" headline, one 18px field-muted line and the large copy-email button. Side column: "Find me elsewhere" over a list of profiles, one row each: the 18px icon, the site name (18px display 600), the handle in 15px field muted, and the outward arrow at the row's end. A row takes the 9% field-ink hover tint with 4px corners, and its arrow nudges up and right. A 13px colophon closes the field across both columns. A latest-project card and a résumé link were tried here and removed: the first repeated the Projects section, and the résumé carries personal details.

### Links and focus
Body links inherit colour with a 1px underline at 35% opacity, 0.22em offset, going solid on hover. Focus is a 2px deep lavender outline, 3px offset, 4px radius; on the fields and in the header (which sits on the intro field) it switches to field ink, in the band to band lavender. Deep lavender turns lavender in dark mode, so it must never be the ring on a field. Selection on paper is lavender with field ink; on the fields it inverts.

### Motion
One easing, `cubic-bezier(0.16, 1, 0.3, 1)`, except the dots' drop. The only load-time entrance is the dots dropping 48px onto their year and bouncing twice (0.9s, 70ms stagger after 250ms). The theme icon, the kind word and the copy label animate only after they are first used, never on load. Everything else answers a touch: the name and section headings, the portrait lean and sparkles, the job bands, the Work rows, the kind word, the nav highlight, the copy burst, the card lean and screenshot rise. Work figures count up from zero once, the first time they scroll into view (1.1s, ease-out); figures already on screen at load are left alone, and the server renders the final figure. Under `prefers-reduced-motion` the drop, the letter swell and drag, the portrait squish and sparkles, the card lean and rise, the burst, the count-up and smooth scrolling are off; colour and state changes stay.

## Icons and link preview

- **Tab icon** (`app/icon.tsx`, and `app/favicon.ico` built from it at 16, 32 and 48px): a lowercase k in Funnel Display 700, field ink on a lavender rounded square.
- **Home-screen icon** (`app/apple-icon.tsx`): the same k, full-bleed lavender, since iOS rounds the corners itself.
- **Link preview** (`app/opengraph-image.tsx`, 1200x630, drawn at build time from `lib/data.ts`): the lavender field split in two. Left (52px top and bottom, 64px side): the 64px portrait in a 2px white ring beside "k2maan" (28px 700); the name in two lines at 84px, 0.92, -3.2px; and at the foot, "Forward Deployed Engineer at Bluecore" and "So far: 8 products." (26px 600, field muted, the count in field ink over a 3px dashed rule, like the kind word). Right: the four newest projects in a two-by-two grid of 236x255 cards, 16px apart, 52px from the edges, each its tint mixed 44% into white with 14px corners: name (24px 700), kind and year (15px 600 field muted), and its screenshot at the bottom, 8px corners, turned 2 degrees (alternating), running off the card's bottom edge. Its address carries a fingerprint of what it shows (the count and the four cards' names, kinds, years and tints) through `generateImageMetadata`, so a change gives it a new address and link previews fetch the new picture instead of a cached one; bump `DESIGN_VERSION` there when the layout changes or a shown project gets a new screenshot. The alt text lists the count and the four names. The image renderer cannot read WOFF2, so it uses the Fontsource WOFF builds in `lib/fonts/` (OFL).

## Do's and Don'ts

### Do:
- **Do** keep the lavender fields bright in dark mode (`field-dark`) with dark field ink; darken only the paper, panel and band.
- **Do** keep Work on the plum band, with lavender (`band-accent`) as its only light.
- **Do** use deep lavender only for hover and focus.
- **Do** use 4px corners on every control, 14px on media panels, 8px on screenshots, and circles only for the portrait and dots.
- **Do** set the name, headings, project names, story titles and figures in Funnel Display, and everything else in Funnel Sans, at the sizes in the type hierarchy.
- **Do** show each project's real screenshot, with its primary link as an ink button.
- **Do** add projects by editing `lib/data.ts`; the index, preview and strip pick them up.
- **Do** write copy in plain first person, sentence case.
- **Do** respect `prefers-reduced-motion` for any new motion.

### Don't:
- **Don't** add drop or ambient shadows; the portrait's paper ring is the only box-shadow.
- **Don't** put eyebrows or kickers above headings.
- **Don't** use em dashes in copy.
- **Don't** use pill-shaped or fully rounded buttons.
- **Don't** add more full-bleed lavender fields or plum bands; two fields bookend the page and one band holds Work.
- **Don't** add looping or constant animation; the dots dropping on load is the one entrance, and everything else waits to be touched.
- **Don't** use terminal, console or operating-system window looks.
