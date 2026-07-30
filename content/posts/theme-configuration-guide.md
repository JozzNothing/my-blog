---
title: "Demius Theme Configuration Guide"
date: 2025-01-01
draft: false
description: "Setup notes and required files for using the Demius Hugo theme."
summary: "A guide to the pages, data files, configuration, and development workflow used by the Demius theme."
tags: ["Theme", "Configuration", "Hugo"]
categories: ["Documentation"]
---

## Configuration Notes

### Before You Start

This repository contains the complete source code for the Demius theme. Some files are included only so the Hugo official theme gallery can periodically fetch and display the theme. They are not required when you use the theme in your own Hugo site.

Before using the theme in a site, you can remove these theme-repository-only files:

- `theme.toml` - theme metadata used by the Hugo official theme gallery.
- `images/` - theme screenshots used by the Hugo official theme gallery.
- `hugo.toml` - the example configuration file from the theme repository, not your site configuration file.

Your own site configuration should live in the root directory of your Hugo site. `hugo.toml` and `theme.toml` have different purposes: `hugo.toml` configures your Hugo site, while `theme.toml` describes the theme for the Hugo theme gallery.

### Required Page Files

After enabling the theme, create these pages under your site's `content/` directory. Example files are available in the theme repository under `demius2/content/` and can be copied directly into your site.

| Page file | Description | Front matter example |
| --- | --- | --- |
| `about.md` | About page | `type: "page"`, `layout: "single"` |
| `data.md` | Statistics page | `type: "data"`, `layout: "data"` |
| `friends-circle.md` | Friends circle page | `type: "friends-circle"`, `layout: "friends-circle"` |
| `gallery.md` | Gallery page | `type: "gallery"`, `layout: "gallery"` |
| `gear.md` | Gear page | `type: "gear"`, `layout: "gear"` |
| `links.md` | Links page | `type: "links"`, `layout: "links"` |
| `message.md` | Message board page | `type: "message"`, `layout: "message"` |
| `music-planet.md` | Music planet page | `type: "music-planet"`, `layout: "music-planet"` |
| `bangumi-planet.md` | Bangumi planet page | `type: "bangumi-planet"`, `layout: "bangumi-planet"` |
| `booklist.md` | Novel list page | `type: "booklist"`, `layout: "booklist"` |
| `shuoshuo.md` | Status updates page | `type: "shuoshuo"`, `layout: "shuoshuo"` |
| `supporters.md` | Supporters page | `type: "supporters"`, `layout: "supporters"` |
| `wishlist.md` | Wishlist page | `type: "wishlist"`, `layout: "wishlist"` |
| `go.md` | Redirect landing page | `layout: "go"` |
| `search/_index.md` | Search page | Standard search page configuration |

### Required Data Files

After enabling the theme, create these files under your site's `data/` directory. Example files are available in the theme repository under `demius2/data/`.

| Data file | Description | Usage |
| --- | --- | --- |
| `carousel.yaml` | Carousel configuration | Home page carousel data source |
| `gallery.yaml` | Gallery data | Images shown on the gallery page |
| `gear.yaml` | Gear data | Items shown on the gear page |
| `bangumi-planet.yaml` | Bangumi data | Bangumi planet page data |
| `music-planet.yaml` | Music data | Music planet page data |
| `wishlist.yaml` | Wishlist data | Wishlist page data |
| `supporters.yaml` | Supporters data | Supporters page data |
| `links.yaml` | Links data | Links page data |
| `popup.yaml` | Popup configuration | Popup announcement data |

### Configuration File

The complete example configuration is in the theme repository's root `hugo.toml`. Use it as a reference for your own site configuration.

```toml
baseURL = "https://example.com"
languageCode = "en-us"
title = "Demius Theme"
theme = "demius"

[module.hugoVersion]
  min = "0.146.0"
  extended = true

[params]
  homeColumns = 3
  darkMode = true
  pjax = true
  stickyHeader = true

[params.floatToolbar]
  enable = true
  showImmersiveMode = true

[params.carousel]
  enable = true
  showOnPages = ["home"]

[params.topAnnouncement]
  enable = true
  mode = "shuoshuo"

[params.comment]
  enable = true
  system = "artalk"
```

## Development Notes

### Use Hugo Extended

If you use Hugo Extended, Hugo can process CSS through Hugo Pipes automatically. No extra build step is required for normal theme usage.

### Use Hugo Standard

If you use the standard Hugo build instead of Hugo Extended, Hugo cannot process every CSS import through the same pipeline. In that case, use the tooling under `yilai/` to merge the CSS files:

```bash
cd yilai
npm install
npm run build:css
```

The command generates `assets/css/main-merged.css`. If needed, update the layout file that loads the main stylesheet so it uses the merged CSS file.

### Repository Structure

```text
demius-blog/
|-- archetypes/          Default front matter templates
|-- assets/              CSS and JavaScript source files
|-- layouts/             Page, section, shortcode, and component templates
|-- static/              Built-in static assets
|-- content/             Optional demo content for theme development
|-- data/                Optional demo data for theme development
|-- hugo.toml            Example theme configuration
|-- theme.toml           Theme metadata for the Hugo gallery
|-- demius2/             Example pages and data files
|-- yilai/               Development tooling
|-- images/              Theme screenshots
|-- LICENSE
`-- README.md
```
