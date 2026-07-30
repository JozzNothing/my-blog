---
title: "Immersive Mode and Interactive Components"
date: 2025-10-25T10:00:00+08:00
draft: false
description: "A demo of Demius immersive reading, PJAX, shortcodes, music/video embeds, and partial encryption."
summary: "A closer look at the immersive reading button, floating toolbar, shortcode components, video and music playback, and partial encrypted content."
tags: ["Immersive Mode", "Shortcodes", "Media"]
categories: ["Feature Demos"]
---

In the previous article, we looked at the overall Demius layout. This article focuses on interactive experience: the immersive reading button, floating toolbar, shortcode components, and multimedia content.

## Enable Immersive Reading and Floating Tools

`hugo.toml` already contains the related configuration. Make sure these switches are enabled:

```toml
[params]
tocOpen = true
pjax = true
stickyHeader = true
```

Post pages will then show floating buttons. Readers can switch to immersive mode, return to the top, or enable dark mode with one click.

## Common Interactions

{{< tabs tabs="Immersive Reading,Floating Tools,Quick Actions" default="1" >}}
  {{< tab >}}
  - Post pages show an "Immersive Reading" button.
  - After clicking it, the sidebar and header are hidden, leaving only the article body.
  - Click again or press `Esc` to exit.
  {{< /tab >}}
  {{< tab >}}
  The floating toolbar supports:
  1. Jumping to the top or bottom
  2. Switching between dark and light mode
  3. Opening the site-wide music player
  {{< /tab >}}
  {{< tab >}}
  - `pjax = true`: page transitions without a full refresh
  - `tocOpen = true`: table of contents opens by default
  - `stickyHeader = true`: the header stays visible while scrolling
  {{< /tab >}}
{{< /tabs >}}

## Video and Music

You can embed media with shortcodes. If you prefer local files, place audio files under `static/audio`, then use the music shortcode in your post.

## Partial Content Encryption

Some release notes or internal plans may be intended for selected readers only. Use the `encrypt` shortcode:

{{< encrypt password="demo" hint="Enter demo to unlock the sample content" >}}
### Preview Update
- v2.9.1 will introduce a new visitor information widget.
- Visitor cards will support IP location and article reading depth.
- An RC version is planned for late November.
{{< /encrypt >}}

## Step-by-Step Guide

{{< timeline >}}
  {{< timeline-item "1️⃣ Import Configuration" "Copy hugo.toml and replace the base information" "success" "check" >}}
  {{< /timeline-item >}}
  {{< timeline-item "2️⃣ Add Data" "Edit data/*.yaml so data pages take effect immediately" "info" "plus" >}}
  {{< /timeline-item >}}
  {{< timeline-item "3️⃣ Add Media" "Insert music, video, encrypt, and other shortcodes in posts" "warning" "star" >}}
  {{< /timeline-item >}}
{{< /timeline >}}

With these components, you can turn Demius into a blog that is both polished and flexible. Next, try changing the demo data or writing your own posts to see what pages you can build.