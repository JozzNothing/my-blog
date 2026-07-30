---
title: "Hello Demius: A Quick Start"
date: 2025-10-24T10:00:00+08:00
draft: false
description: "Run through the basic Demius theme features in about ten minutes: three-column layout, sidebar widgets, card styles, and immersive interactions."
summary: "Run through the basic Demius theme features in about ten minutes: three-column layout, sidebar widgets, card styles, and immersive interactions."
tags: ["Theme Basics", "Components", "Release Notes"]
categories: ["Product Updates"]
---

Demius is a Hugo theme designed for personal sites and content creators. Its goal is to balance **modern visual design** with **comfortable content reading**. The default site uses a three-column masonry homepage, modular sidebars, rich components, data pages, and interactive effects.

## Core Experience

- **Multi-column cards and immersive reading**: the homepage supports one, two, and three-column layouts, while post pages can switch into a distraction-free reading mode.
- **Full feature switches**: common use cases are already assembled in `[params]` inside `hugo.toml`, so you can copy and adjust the configuration directly.
- **Data pages**: Music Planet, Watch Planet, Gear, Wishlist, and other pages are driven by `data/*.yaml` files.
- **Shortcodes**: buttons, timelines, tabs, encrypted blocks, and other components bring complex layouts into Markdown.

{{< button href="/about/" color="primary" size="large" icon="fas fa-play" target="_blank" rel="noopener" >}}View About Page Demo{{< /button >}}

{{< button href="https://example.com" color="success" icon="fas fa-bolt" >}}Visit Online Demo{{< /button >}}

## Collapsible Details

{{< collapse "Theme Highlights (Open by Default)" "open" "chevron" >}}
- Automatic dark/light mode support, with glass and transparent background styles
- Cascading menus, dynamic announcements, link pages, and friends feed components
- Smooth PJAX page transitions with a progress indicator
{{< /collapse >}}

{{< collapse "Use Cases" "" "plus" >}}
1. Personal blogs and weekly notes
2. Portfolios, event logs, and data walls
3. Sites that combine navigation, short notes, and data pages in one theme
{{< /collapse >}}

## Timeline Example

{{< timeline >}}
  {{< timeline-item "2025-10-10" "v2.7.0 · Three-Column Masonry" "success" "star" >}}
  Added homepage masonry animation and transparent card mode for richer article lists.
  {{< /timeline-item >}}

  {{< timeline-item "2025-10-24" "v2.8.0 · Data Universe" "info" "plus" >}}
  Data pages, Music Planet, and Watch Planet were added, making it easy to populate cards with `data/*.yaml`.
  {{< /timeline-item >}}

  {{< timeline-item "2025-11-10" "v2.8.8 · Reading Experience" "warning" "check" >}}
  Site-wide PJAX, top announcements, floating tools, and immersive reading shipped together.
  {{< /timeline-item >}}
{{< /timeline >}}

## Next Steps

- Use `hugo.toml` as the base configuration for your own site.
- Replace the demo `data/*.yaml` and `content/*.md` files with real data.
- For detailed component options, read the theme README or visit the documentation site.

Want to go deeper? The next article shows more interactive components and encrypted content examples.