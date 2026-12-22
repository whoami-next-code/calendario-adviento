---
name: Milagros Rosario — My Magical Advent Calendar
description: A hand-pieced advent quilt of cream linen, dusty-rose and pine patches, cherry running stitch, and gold thread on the last patch.
colors:
  linen: "#fff8f0"
  linen-warm: "#fffcfa"
  rose: "#e8b8c4"
  pastel: "#f5dde3"
  cherry: "#a93650"
  cherry-deep: "#7d2740"
  gold: "#d6b477"
  pine: "#526b5b"
  pine-deep: "#3b4e41"
  ink: "#3a2428"
  ink-soft: "#5c3d44"
  stitch: "#a93650"
  cream-cloth: "#f7efe4"
  gold-cloth: "#e7d3a4"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 4.2rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2rem, 5vw, 2.8rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.6rem, 3vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  script:
    fontFamily: "Caveat, Segoe Script, cursive"
    fontSize: "clamp(1.6rem, 3vw, 2.4rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "normal"
  name:
    fontFamily: "Caveat, Segoe Script, cursive"
    fontSize: "clamp(3rem, 8vw, 5.4rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "normal"
  body:
    fontFamily: "Source Sans 3, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  label:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.04em"
  count:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.55
    letterSpacing: "0.02em"
  cloth-label:
    fontFamily: "Caveat, Segoe Script, cursive"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
  prize-name:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(1.8rem, 4vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "-0.03em"
rounded:
  none: "0"
spacing:
  stitch-label: "5px"
  stitch-btn: "8px"
  stitch-patch: "10px"
  stitch-panel: "12px"
  gap-quilt: "10px"
  gap-head: "18px"
  pad-panel: "22px"
  pad-welcome: "36px 28px 32px"
  pad-stage: "28px 0 64px"
  btn-pad: "14px 24px"
  btn-min: "48px"
components:
  button-primary:
    backgroundColor: "{colors.cherry}"
    textColor: "{colors.linen-warm}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.btn-pad}"
    height: "{spacing.btn-min}"
  button-primary-hover:
    backgroundColor: "{colors.cherry-deep}"
    textColor: "{colors.linen-warm}"
  button-quiet:
    backgroundColor: "{colors.linen-warm}"
    textColor: "{colors.cherry-deep}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "{spacing.btn-pad}"
    height: "{spacing.btn-min}"
  button-quiet-hover:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.cherry-deep}"
  panel-linen:
    backgroundColor: "{colors.linen}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "{spacing.pad-panel}"
  cloth-label:
    backgroundColor: "{colors.cream-cloth}"
    textColor: "{colors.cherry-deep}"
    typography: "{typography.cloth-label}"
    rounded: "{rounded.none}"
    padding: "5px 8px 4px"
  patch-rose:
    backgroundColor: "{colors.rose}"
    textColor: "{colors.cherry-deep}"
    rounded: "{rounded.none}"
  patch-cherry:
    backgroundColor: "{colors.cherry}"
    textColor: "{colors.linen-warm}"
    rounded: "{rounded.none}"
  patch-pine:
    backgroundColor: "{colors.pine}"
    textColor: "{colors.linen-warm}"
    rounded: "{rounded.none}"
  progress-track:
    backgroundColor: "{colors.pastel}"
    rounded: "{rounded.none}"
    height: "16px"
  script-name:
    textColor: "{colors.cherry-deep}"
    typography: "{typography.name}"
  coupon-scrap:
    backgroundColor: "{colors.cream-cloth}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "22px 18px 18px"
---

# Design System: Milagros Rosario — My Magical Advent Calendar

## Overview

**Creative North Star: "The Hand-Pieced Memory Quilt"**

The page is a quilt laid on cream linen: unequal cloth patches, cherry running stitch, and handwritten labels sewn beside block-cap numbers. Depth comes from fabric photography, stitch plates, and a warm offset shadow, not from glass, chrome, or a card UI. The first viewport is a full linen field; a stitched linen panel holds the name in handwriting, a miniature unequal quilt, and one cherry cloth label as the action.

Block caps in a condensed display face carry titles, progress, patch numbers, and buttons. A casual script carries the recipient’s name, cloth labels (`retazo N`), poems, and the closing line. Source Sans 3 carries the reading copy. The palette is dusty rose, pastel rose, cream, warm white, cherry, soft gold, and pine; catalog chambray and funeral black never appear.

Confirmed rejections from the shipped world: the equal numbered card grid; flat unstitched buttons; gold running stitch on any patch except the twenty-fourth.

**Key Characteristics:**
- Cream linen ground tiled at 280px, with a faint grain overlay at 0.18 opacity
- Unequal pieced patches on an 8-column quilt (4 columns below 860px)
- Photographic cherry running stitch as the frame language; gold stitch reserved for patch 24
- Buttons as stitched fabric labels, square, never pills
- Handwritten cloth labels beside condensed block-cap numerals

## Colors

Warm cloth dyes: cream linen as the field, rose and pine as patch cloth, cherry as stitch and action, gold as metal thread.

### Primary
- **Cherry** (#a93650): Running stitch, primary cloth buttons, finale patch cloth, gift body, selection-adjacent accents. The only saturated red in the world.
- **Cherry Deep** (#7d2740): Hover on primary buttons, script name on the welcome panel, numerals and labels on light patches, quiet-button type.

### Secondary
- **Pine** (#526b5b): Pine and pine-stripe patch cloth; illustration fills.
- **Pine Deep** (#3b4e41): “Siguiente retazo” and quiz/riddle feedback.

### Tertiary
- **Gold** (#d6b477): Gold cloth patches, gift ribbon, burst bits, star appliqué, and the gold running stitch on patch 24.
- **Gold Cloth** (#e7d3a4): Fallback fill under the gold fabric photograph.

### Neutral
- **Linen** (#fff8f0): Page ground and linen-panel fill under the linen photograph.
- **Linen Warm** (#fffcfa): Quiet-button fill, primary-button type, numerals on dark patches.
- **Rose** (#e8b8c4): Dusty-rose patch cloth and stripe fallback; text selection fill.
- **Pastel** (#f5dde3): Pastel patch cloth, progress-track fill, quiet-button hover.
- **Cream Cloth** (#f7efe4): Cream patch fallback, cloth-label scrap, letter and coupon paper.
- **Ink** (#3a2428): Body type and display titles on linen.
- **Ink Soft** (#5c3d44): Lede and progress notes.
- **Stitch** (#a93650): Alias of cherry; the thread color of every non-finale seam.

### Named Rules
**The Gold-Last Rule.** Gold running stitch frames only the twenty-fourth patch. Every other seam is cherry thread.

**The Cloth-Not-Chrome Rule.** Surfaces are linen, pieced fabric, or lining photographs. Catalog chambray, funeral black, cool gray, and generic Christmas red-green stay off the page.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif)
**Body Font:** Source Sans 3 (with Segoe UI, sans-serif)
**Label/Script Font:** Caveat (with Segoe Script, cursive)

**Character:** Condensed block caps for anything that must read as sewn lettering on cloth; a casual script for names, labels, and intimate lines; a quiet sans for the sentences she actually reads. Self-hosted woff2; no editorial serif ships in this world.

### Hierarchy
- **Display** (700, clamp(2.4rem, 5vw, 4.2rem), 0.92, uppercase, −0.03em): Stage title “La colcha de Milagros”.
- **Headline** (700, clamp(2rem, 5vw, 2.8rem), 0.92, uppercase, −0.03em): Surprise, finale, and revisit titles.
- **Title** (700, clamp(1.6rem, 3vw, 2.5rem), −0.03em): Patch numerals. Cream, pastel, gold, rose, and stripe patches use cherry-deep; cherry and pine patches use linen-warm.
- **Name** (600, clamp(3rem, 8vw, 5.4rem), 1.1): Welcome heading “Milagros Rosario” in cherry-deep.
- **Script** (600, clamp(1.6rem, 3vw, 2.4rem), 1.1, cherry): Default script voice; poems at 1.7rem cherry-deep; complete banner at 1.7rem; finale close at 2rem.
- **Body** (400, 1.125rem, 1.55): Reading copy. Lede max 38rem, ink-soft. Finale letter max 38ch at 1.2rem. Below 520px, body drops to 1.05rem.
- **Label** (700, 1.15rem, 0.04em, uppercase): Cloth-button lettering.
- **Count** (400, 1.5rem, 0.02em, uppercase): Progress tally. Inherits body weight; the display face is loaded from 500–700.
- **Cloth label** (400, 1rem, Caveat, cherry-deep): “retazo N” scraps on each patch.

### Named Rules
**The Two Hands Rule.** Block caps name the object; handwriting names the person and the scrap. Do not set the welcome name in display caps, and do not set buttons in script.

**The Caps Carry the Quilt Rule.** Titles, patch numbers, progress, and buttons are uppercase condensed display. Body copy stays sentence case.

## Layout

The page is a linen field. Welcome content sits in a centered linen panel (`min(920px, 100%)`) with a 12-scrap miniature quilt (`1.5fr 0.7fr 1.2fr 0.8fr` × rows 72px / 48px / 84px, gap 7px). The stage is `min(1180px, calc(100% − 28px))` with 28px top and 64px bottom padding.

The header is a two-column cloth pair (1.1fr / 0.9fr, gap 18px). The quilt is an 8-column grid with 10px seams, 14px padding, auto rows `minmax(78px, 1fr)`, and `min-height: 72vh`. Each of the 24 patches occupies an unequal `grid-column` / `grid-row` span; several are wide, tall, or both. Patch 24 is the wide-tall cherry finale.

Below 860px the header stacks, the quilt becomes 4 columns, auto rows `minmax(84px, auto)`, patches default to one column, `[data-wide]` and the finale span 2, and `[data-tall]` spans 2 rows with min-height 148px. Below 520px, cloth buttons go full width and the gallery becomes two columns. Surprise dialogs cap at `min(560px, 100%)` and `min(86vh, 760px)`.

Rhythm that repeats: 8–10px seams, 22px panel padding, 14px 24px button padding, 48px minimum control height.

### Named Rules
**The Unequal Patch Rule.** The calendar is a pieced quilt of unequal rectangles. Equal numbered cards are not a layout of this world.

## Elevation & Depth

Hybrid cloth depth: linen and fabric photographs sit on the page, then a warm ink shadow lifts panels, buttons, and patches. There is no glass, no backdrop blur, and no hard zero-blur offset.

### Shadow Vocabulary
- **Cloth lift** (`box-shadow: 0 10px 24px rgba(58, 36, 40, 0.16)`): Linen panels, primary buttons, the quilt field.
- **Quiet lift** (`box-shadow: 0 6px 16px rgba(58, 36, 40, 0.1)`): Quiet cloth buttons.
- **Patch lift** (`box-shadow: 0 6px 12px rgba(58, 36, 40, 0.12)`): Patch faces and linings.
- **Finale glow** (`box-shadow: 0 10px 22px rgba(169, 54, 80, 0.28)`): The twenty-fourth patch face.
- **Numeral seat** (`text-shadow: 0 1px 0 rgba(58, 36, 40, 0.18)`): Patch numbers on dark cloth only.

A fixed grain layer at 0.18 opacity sits above the linen. Modal layers use a veil of `rgba(58, 36, 40, 0.46)` and dim inactive patches (`saturate(0.7) brightness(0.92)`).

### Named Rules
**The Warm Lift Rule.** Shadows are offset and blurred, tinted with ink `rgba(58, 36, 40, …)`. Hover lifts cloth by 2px (buttons) or 4px (patches); press seats a button by 1px.

## Shapes

Every interactive cloth is a sharp rectangle (`border-radius: 0`). Panels, patches, buttons, labels, progress tracks, letters, coupons, and gallery figures keep square corners. Frames are not CSS strokes: they are repeating stitch photographs inset 4–10px (buttons 8px, patches 10px, panels 12px, cloth labels 5px). The gift is a cherry box, cherry-deep lid, and 10px gold ribbon. Appliqué bows and stars are drawn SVG, not emoji.

### Named Rules
**The Square Cloth Rule.** Corners stay square. Rounding would read as a card, not a scrap.

**The Stitch-Plate Rule.** Edges are cherry (or gold, on patch 24) running-stitch images, never a 1px CSS border as the visible frame.

## Components

Stitched, tactile, quiet. Controls feel like sewn labels; patches feel like cloth that can turn.

### Buttons
- **Shape:** Square cloth label, no radius, min-height 48px, padding 14px 24px.
- **Primary:** Cherry fabric photograph over cherry fill, linen-warm type, 8px stitch inset, cloth-lift shadow.
- **Hover / Focus:** Hover lifts 2px and shifts fill to cherry-deep. Focus-visible is a 2px cherry outline, offset 3px. Active seats 1px.
- **Quiet:** Cream fabric over linen-warm, cherry-deep type, quiet-lift shadow, 8px cherry stitch inset. Hover fill is pastel.

### Cloth labels
- **Style:** Absolute scrap at left 10px / bottom 8px, cream fabric, Caveat 1rem cherry-deep, 5px 8px 4px padding, 5px stitch inset.
- **Use:** One label per patch, copy `retazo N`.

### Patches / Quilt
- **Corner Style:** Square, no radius, min-height 72px (84px below 860px).
- **Background:** Fabric photograph per `data-fabric` (`rose`, `pastel`, `cherry`, `pine`, `cream`, `gold`, `stripe`, `pine-stripe`) with the matching token as fallback color.
- **Shadow Strategy:** Patch lift; hover/focus lifts 4px and brightness 1.04.
- **Border:** 10px cherry stitch inset; finale uses 12px gold stitch and finale glow.
- **Turn:** Face hinges from left; open state rotates the face −168deg and reveals a lining photograph (`rose`, `cream`, `pine`, or `cherry`). Flip duration 0.7s on the shared ease.
- **Appliqué:** Optional cherry bow (top-right) or gold star (bottom-left) as drawn SVG.

### Linen panels
- **Corner Style:** Square.
- **Background:** Linen photograph tiled at 220px over linen fill.
- **Shadow Strategy:** Cloth lift.
- **Border:** 12px cherry stitch inset (8–10px inset from the panel edge).
- **Internal Padding:** 22px 22px 20px on stage panels; welcome panel 36px 28px 32px, gap 16px.

### Progress
- **Track:** 16px tall, pastel fabric, no radius.
- **Fill:** Horizontal cherry stitch plate, width animated 0.6s.
- **Copy:** Count in display caps; note in ink-soft; next-patch line in pine-deep, weight 600.

### Surprise, finale, revisit
- **Veil:** Full-viewport ink at 0.46.
- **Cloth:** Linen panel with stitch frame, grid gap 12px.
- **Art:** 88px authored SVG illustrations in the palette.
- **Letter:** Cream paper that unfolds from scaleY(0.18).
- **Coupon:** Cream fabric scrap with an 8px cherry stitch inset, square corners, and 22px 18px 18px padding. Prize tickets add the prize name in display caps and a redeem cloth label. After redeeming, that label becomes a quiet cream button marked “Premio canjeado”.
- **Gift:** 120px (finale) or 92px (mini); lid rotates −118deg when open.

### Navigation
There is no site nav. A skip link, the enter label, patch buttons, and cloth labels inside dialogs are the wayfinding. Escape and veil click close layers.

## Do's and Don'ts

### Do:
- **Do** keep the cream linen photograph as the page ground and as the fill of every linen panel.
- **Do** piece the calendar as unequal patches with cherry running stitch and a handwritten `retazo` scrap.
- **Do** reserve gold running stitch for the twenty-fourth patch only.
- **Do** set actions as square stitched cloth labels: cherry fabric for the primary act, cream fabric for quiet acts.
- **Do** pair Big Shoulders Display caps with Caveat handwriting and Source Sans 3 body, all self-hosted.
- **Do** lift cloth with warm ink shadows (`0 10px 24px rgba(58, 36, 40, 0.16)`) and honor `prefers-reduced-motion`.

### Don't:
- **Don't** lay the 24 days as an equal numbered card grid.
- **Don't** round panels, patches, or buttons into pills or soft cards.
- **Don't** introduce chambray, funeral black, cool gray chrome, or a generic red-and-green Christmas UI.
- **Don't** use gold stitch as a general accent on ordinary patches.
- **Don't** frame linen panels, patches, or cloth buttons with a CSS hairline instead of the stitch plates.
- **Don't** set buttons in script or the recipient’s name in block caps.
