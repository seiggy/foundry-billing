---
name: Foundry Billing
description: A technical operations console with a guided manual for understanding and running Azure AI Foundry billing.
colors:
  console-canvas: "#0c111b"
  console-panel: "#111927"
  console-panel-strong: "#152133"
  console-panel-muted: "#0f1724"
  console-text: "#94a3b8"
  console-text-strong: "#e2e8f0"
  console-border: "#223047"
  signal-teal: "#4fd1c5"
  docs-canvas-deep: "#080c13"
  docs-text: "#a8b5c8"
  docs-text-strong: "#edf2f8"
  docs-text-muted: "#718096"
  docs-border-soft: "rgba(148, 163, 184, 0.14)"
  docs-signal-soft: "rgba(79, 209, 197, 0.12)"
  docs-signal-line: "rgba(79, 209, 197, 0.36)"
typography:
  display:
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.1rem, 4vw, 3.4rem)"
    fontWeight: 600
    lineHeight: 1.1
  headline:
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.75rem, 4vw, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.1
  title:
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1.1rem"
    fontWeight: 600
    lineHeight: 1.1
  body:
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Inter, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.08em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, 'Liberation Mono', Menlo, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.5
  docs-display:
    fontFamily: "Onest, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(3.2rem, 7vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  docs-page-title:
    fontFamily: "Onest, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(2.35rem, 5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.035em"
  docs-section:
    fontFamily: "Onest, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "clamp(1.55rem, 3vw, 2rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  docs-body:
    fontFamily: "Onest, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  docs-label:
    fontFamily: "Onest, 'Segoe UI', system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
    fontSize: "0.68rem"
    fontWeight: 700
    lineHeight: 1.65
    letterSpacing: "0.11em"
  docs-mono:
    fontFamily: "'Cascadia Code', 'SFMono-Regular', Consolas, monospace"
    fontSize: "0.82rem"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  field: "0.8rem"
  compact-surface: "0.9rem"
  surface: "1rem"
  pill: "999px"
  docs-inline: "0.35rem"
  docs-nav: "0.55rem"
  docs-result: "0.65rem"
  docs-field: "0.7rem"
  docs-code: "0.8rem"
  docs-surface: "1rem"
  docs-map: "1.25rem"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
components:
  button-action:
    backgroundColor: "{colors.console-panel-muted}"
    textColor: "{colors.console-text-strong}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.85rem"
  nav-tab:
    backgroundColor: "{colors.console-panel}"
    textColor: "{colors.console-text}"
    rounded: "{rounded.surface}"
    padding: "1rem 1.1rem"
  nav-tab-active:
    backgroundColor: "{colors.console-panel-strong}"
    textColor: "{colors.console-text-strong}"
    rounded: "{rounded.surface}"
    padding: "1rem 1.1rem"
  panel:
    backgroundColor: "{colors.console-panel}"
    textColor: "{colors.console-text}"
    rounded: "{rounded.surface}"
    padding: "1.25rem"
  input:
    backgroundColor: "{colors.console-panel-muted}"
    textColor: "{colors.console-text-strong}"
    rounded: "{rounded.field}"
    padding: "0.7rem 0.85rem"
  chip:
    backgroundColor: "{colors.console-panel-muted}"
    textColor: "{colors.console-text-strong}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.55rem"
  docs-compact-action:
    backgroundColor: "{colors.console-panel-muted}"
    textColor: "{colors.docs-text-strong}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.8rem"
  docs-nav-item:
    backgroundColor: "{colors.docs-canvas-deep}"
    textColor: "{colors.docs-text}"
    rounded: "{rounded.docs-nav}"
    padding: "0.48rem 0.75rem"
  docs-nav-item-active:
    backgroundColor: "{colors.console-panel-strong}"
    textColor: "{colors.docs-text-strong}"
    rounded: "{rounded.docs-nav}"
    padding: "0.48rem 0.75rem"
  docs-search-field:
    backgroundColor: "{colors.console-canvas}"
    textColor: "{colors.docs-text-strong}"
    rounded: "{rounded.docs-field}"
    padding: "0.65rem 0.75rem"
  docs-code-block:
    backgroundColor: "{colors.docs-canvas-deep}"
    textColor: "{colors.docs-text-strong}"
    rounded: "{rounded.docs-code}"
    padding: "1.15rem 1.25rem"
---

# Design System: Foundry Billing

## Overview

**Creative North Star: "The Operations Console and Guided Operations Manual"**

Foundry Billing has two coordinated surfaces. The application is a dense, dark Operations Console for inventory, consumption, capacity, and sync state. The documentation is its Guided Operations Manual: a focused reading surface that helps operators orient to the real system, choose a job, follow verified instructions, and retain their place across architecture, build, deployment, and operations.

Both surfaces share the cool navy tonal stack, restrained Signal Teal, explicit state, stable geometry, and instrument-grade code and values. The console remains compact and data-forward; the manual adds a more editorial Onest reading hierarchy, persistent task-grouped wayfinding, and a bounded reading column without turning into a themed blog or disconnected card wall.

**Key Characteristics:**
- Dark cool-toned operational canvas shared across application and documentation
- Signal Teal reserved for interaction, selection, focus, and meaningful state
- Bordered tonal surfaces with depth shown only by active state or modal necessity
- Rounded information surfaces and pill-shaped compact actions
- Dense console numerics paired with a spacious, guided Onest reading surface
- Task-oriented documentation topology with responsive wayfinding

## Colors

The shared palette is a narrow cool-neutral stack; documentation slightly brightens reading text and deepens the page floor while retaining the application's single teal signal.

### Primary
- **Signal Teal** (`{colors.signal-teal}`): Marks focus, links, selected navigation, primary documentation action, and meaningful operational state.

### Neutral
- **Console Canvas** (`{colors.console-canvas}`): Anchors both surfaces.
- **Console Panel** (`{colors.console-panel}`): Carries application panels and documentation maps, dialogs, and coverage cells.
- **Console Panel Strong** (`{colors.console-panel-strong}`): Distinguishes selected or hovered controls and navigation.
- **Console Panel Muted** (`{colors.console-panel-muted}`): Supports fields, chips, compact actions, and code.
- **Console Text / Strong** (`{colors.console-text}`, `{colors.console-text-strong}`): Preserve the application text hierarchy.
- **Console Border** (`{colors.console-border}`): Separates surfaces, rows, fields, and navigation rails.
- **Manual Deep Canvas** (`{colors.docs-canvas-deep}`): Deepens the documentation gradient, code blocks, and mobile drawer.
- **Manual Text / Strong / Muted** (`{colors.docs-text}`, `{colors.docs-text-strong}`, `{colors.docs-text-muted}`): Provide reading, heading, and metadata contrast on the manual.
- **Manual Soft Border** (`{colors.docs-border-soft}`): Defines quiet inline and note boundaries.
- **Manual Signal Wash / Line** (`{colors.docs-signal-soft}`, `{colors.docs-signal-line}`): Provide restrained teal wash and interaction borders without adding another hue.

### Named Rules

**The Signal, Not Paint Rule.** Signal Teal marks interaction, selection, focus, or meaningful operational state; it does not become a general surface fill.

**The Tonal Stack Rule.** Build hierarchy by moving among canvas, panel, strong panel, muted panel, and the manual's deep canvas before introducing another hue.

## Typography

**Application Display Font:** Inter (with Segoe UI and system sans-serif fallbacks)  
**Documentation Display and Body Font:** Self-hosted, licensed Onest (with Segoe UI and system sans-serif fallbacks)  
**Label/Mono Font:** UI monospace in the application; Cascadia Code with SFMono-Regular and Consolas fallbacks in documentation code

**Character:** Inter keeps the Operations Console neutral and instrument-like. Onest gives the manual a clear reading voice without separating it from the product's technical world. Only shipped 400 and 700 Onest files are assumed; intermediate requested weights may be browser-resolved, not new font assets.

### Hierarchy
- **Application Display / Headline / Title:** Preserve the incumbent 600-weight Inter ramp for identity, metrics, and panel titles.
- **Application Body / Label / Mono:** Preserve the incumbent compact body, uppercase labels, and tabular exact-value treatment.
- **Manual Display** (700, `{typography.docs-display.fontSize}`, 0.98): Documentation-home thesis only.
- **Manual Page Title** (700, `{typography.docs-page-title.fontSize}`, 0.98): Article and home headings, balanced and limited to short measures.
- **Manual Section** (700, `{typography.docs-section.fontSize}`, 1.2): Major reading landmarks with generous preceding space.
- **Manual Body** (400, `1rem`, 1.65): Instructions and explanations, limited to 72ch inside a 49rem reading column.
- **Manual Label** (700, `0.68rem`, `0.11em`, uppercase): Task-group headings and compact structural metadata.
- **Manual Mono** (400, `0.82rem`, 1.65): Block code; inline code is slightly reduced relative to surrounding text.

### Named Rules

**The Instrument Readout Rule.** Use tabular numerals for metrics, costs, timestamps, and values that operators compare vertically.

**The Licensed Reading Voice Rule.** Documentation uses the repository's self-hosted Onest 400 and 700 assets; do not replace them with a network font or use Onest to displace Inter in the Operations Console.

## Layout

The application retains its full-height vertical stack, auto-fitting operational grids, 2rem desktop shell padding, and 900px single-column collapse. Wide data tables scroll rather than compress.

The documentation uses a Guided Operations Manual topology: a sticky 4.5rem masthead above a 17rem task-grouped sidebar, a flexible center with a 49rem reading measure, and a 14rem page outline. The home view omits the outline and widens to a 72rem stage. Navigation groups work by reader job—Understand, Build, and Ship—while the home pathways also expose Integrate and Plan.

At 1180px the page outline is hidden rather than compressed. At 820px the frame becomes a single content column, the sidebar becomes an off-canvas drawer with a scrim, header actions collapse to compact controls, the home hero and pathway split stack, and the purpose-built mobile system map replaces the desktop architecture image and moves before the introduction. At 520px pathway rows and the article footer collapse further.

## Elevation & Depth

Both surfaces are flat by default. Borders, tonal layering, and selected fills establish structure. The application reserves rings for active navigation and selected controls. Documentation adds only an active-navigation inset marker, a status halo, a subtle system-map edge wash, and the native modal search shadow needed to separate its overlay; resting cards and reading surfaces remain shadowless.

### Shadow Vocabulary
- **Active Signal Ring** (`0 0 0 1px color-mix(in srgb, var(--accent) 40%, transparent)`): Reinforces selected application navigation.
- **Selected Inset Ring** (`inset 0 0 0 1px rgba(79, 209, 197, 0.35)`): Reinforces selected application options.
- **Manual Active Rail** (`inset 2px 0 0 var(--signal)`): Marks only the current documentation destination.
- **Search Modal Lift** (`0 28px 90px rgba(0, 0, 0, 0.55)`): Separates the open search dialog from its dark scrim.

### Named Rules

**The Active-Only Depth Rule.** Resting surfaces are flat; depth belongs to selected state, focus, status, or the open modal layer.

## Shapes

The incumbent application keeps softly rounded 1rem information surfaces, 0.9rem nested surfaces, 0.8rem fields, and full pills. The manual uses a tighter hierarchy: 0.35rem inline code and keycaps, 0.55rem navigation rows, 0.65rem results and map interiors, 0.7rem search fields, 0.8rem code blocks, 1rem dialogs and content surfaces, and a 1.25rem system-map frame. Compact actions remain pills. One-pixel borders carry nearly every interactive or containing edge.

**The Two Silhouettes Rule.** Use softly rounded rectangles for information and reading surfaces, and pills for compact actions, filters, tags, statuses, and documentation utilities.

## Components

Components are technical, explicit, and responsive.

### Buttons
- **Application:** Preserve the incumbent pill actions, muted fill, border, 1px hover lift, and teal keyboard focus.
- **Documentation:** Search, repository, menu, hero, edit, and copy controls use compact pill geometry; only the primary hero action receives a Signal Teal fill.
- **Hover / Focus:** Border or text shifts to the signal treatment; keyboard focus uses a 2px Signal Teal outline. Honor reduced-motion preferences.

### Chips
- **Application:** Preserve neutral pill statuses and kind markers with state expressed through border and text.
- **Documentation:** Keycaps and code-copy utilities are compact labels, not decorative badges.

### Cards / Containers
- **Application:** Preserve Console Panel and Muted Panel cards, 1rem/0.9rem radii, borders, and shadowless resting state.
- **Documentation:** The system map, coverage grid, search dialog, code blocks, and images are bounded containers; prose sections and guide pathways remain structurally open rather than becoming card grids.

### Inputs / Fields
- **Application:** Preserve bordered muted fields and teal focus rings.
- **Documentation Search:** A native dialog contains one dark search field with signal border, immediate local results, and Escape dismissal. Search is dependency-free and filters the maintained page index in browser code.

### Navigation
- **Application:** Preserve descriptive route tiles and the 900px single-column behavior.
- **Documentation:** Keep persistent job-grouped sidebar navigation, auto-generated in-page outline, and active-only tonal/rail state. Hide the outline at 1180px; convert the sidebar to a focusable drawer and scrim at 820px.

### Code
- **Style:** Inline code is softly bordered; block code uses the deep canvas, 0.8rem corners, horizontal overflow, and instrument-grade mono.
- **Behavior:** Dependency-free JavaScript adds a pill Copy action to each article code block, reports Copied for 1.6 seconds, then restores the label.

### System Map
- **Style:** The architecture map is treated as evidence, framed as a 1.25rem technical surface with a short labeled caption.
- **Responsive:** Use the dedicated vertical mobile SVG at 820px and below; do not shrink the desktop topology until labels become unreadable.

### Content Evidence
- **Synthetic examples:** Any synthetic sample, scenario, metric, testimonial, benchmark, or customer-like content must be explicitly labeled as synthetic or illustrative. Never let an example read as observed product evidence.

## Do's and Don'ts

### Do:
- **Do** preserve the Operations Console tokens and components for the application while using Onest and the documentation scale only on the manual.
- **Do** use the shared tonal stack and reserve Signal Teal for focus, links, selection, primary action, and meaningful state.
- **Do** organize documentation navigation around reader jobs and keep articles within the 49rem reading measure.
- **Do** hide the outline at 1180px, use the drawer at 820px, and switch to the dedicated mobile system map.
- **Do** keep search and code-copy dependency-free, keyboard accessible, and reduced-motion aware.
- **Do** label synthetic examples explicitly.

### Don't:
- **Don't** add resting card shadows; borders and tonal surfaces carry structural depth.
- **Don't** turn documentation sections into a wall of disconnected reference cards.
- **Don't** replace licensed self-hosted Onest with a network font or apply it to the Operations Console.
- **Don't** squeeze the outline, sidebar, architecture map, or wide operational tables until they become unreadable.
- **Don't** present synthetic examples, claims, screenshots, testimonials, or benchmarks as real evidence.
