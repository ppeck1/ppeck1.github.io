---
title: "Big Peckture Studio — A Photography Portfolio and Field Journal"
description: "A responsive photography site with five curated galleries, a choice of viewing modes, and Field Notes with photo essays and interactive guides."
date: 2026-09-01
tags: ["nextjs", "photography", "design", "information-architecture", "web"]
status: active
portfolioGroup: creative
sourceVisibility: private
priority: 10
demo: "https://bigpeckturestudio.com/"
demoLabel: "Visit Big Peckture Studio"
image: "/assets/project-shots/big-peckture-studio/gallery.webp"
imageAlt: "Big Peckture Studio’s live gallery showing portraits, events, animals, places, and macro photographs."
links:
  - label: "Browse Field Notes"
    url: "https://bigpeckturestudio.com/field-notes"
---

I wanted someone to be able to look at the photographs first and then decide whether to browse a collection or stay with a single frame. I also wanted to write about making the photographs. That gave me two different kinds of pages to design around the same work.

## The gallery

The homepage opens on a grid. Portraits, Events, Animals, Places, and Product & Macro each open a curated collection with its own link. A viewer can switch between grid and carousel, and the site remembers the choice. The grid makes relationships across a collection easy to see. The carousel gives each photograph room on its own.

I built the site in Next.js and prepared WebP images at multiple sizes. A photograph can appear in more than one collection, so choosing what belongs in a gallery is separate from storing the image.

## Field Notes

A field note can slow the experience down. The Worthington Farmers Market essay follows a morning in photographs. The exposure guide lets a reader change aperture, shutter speed, and ISO and see how the simulated exposure responds.

![A photograph from the published Worthington Farmers Market Field Note.](/assets/project-shots/big-peckture-studio/market.webp)

- [Read the market photo essay](https://bigpeckturestudio.com/field-notes/worthington-farmers-market-2026-10-24)
- [Try the interactive exposure guide](https://bigpeckturestudio.com/field-notes/exposure-triangle-iso-shutter-speed-aperture)
- [Read how I designed the earlier version of the site](/blog/building-the-room-around-the-photograph/)
