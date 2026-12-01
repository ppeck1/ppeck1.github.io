---
title: "E-MyR Portfolio (Astro Rebuild)"
description: "An Astro portfolio shaped like a clinical chart, with shareable case studies and build checks for what goes public."
date: 2026-02-10
tags: ["astro", "information-architecture", "ui", "content-system", "github-pages"]
status: active
github: "https://github.com/ppeck1/ppeck1.github.io"
demo: "https://ppeck.me"
image: "/assets/preview.png"
imageAlt: "E-MyR portfolio preview showing an EMR-style portfolio interface."
priority: 20
portfolioGroup: tools
sourceVisibility: public
---

> **TL;DR:** Rebuilt a single-file EMR-style resume into a structured Astro application with real routing, modular components, and deployable infrastructure… while preserving the clinical interface as a functional system, not just a visual theme.

---

## Problem

The original site was a **single HTML application** with embedded data, UI, and logic.

It worked… but it did not scale:

- All content (resume, experience, documents, blog) lived inside one file
- UI rendering, data structure, and interaction logic were tightly coupled  
- No real routing → nothing was linkable or indexable  
- Any change risked breaking unrelated parts of the system  
- “Cool interface” existed, but **no underlying content architecture**

---

## Diagnosis

The issue wasn’t visual—it was structural.

The system lacked:

- **Separation of concerns** (data, UI, routing)
- **Stable content primitives** (projects, posts, documents)
- **Addressability** (URLs that can be shared, indexed, or referenced)
- **Deployment reliability** (build pipeline vs static file drop)

In practice:
> It behaved like a demo… not a system.

---

## Treatment

Full rebuild using **Astro as a structured content system**.

### Architectural shift

From:
- Single HTML file
- Embedded JSON + DOM rendering
- Runtime composition

To:
- **File-based routing**
- **Componentized UI**
- **Static build output (dist/)**
- **Content collections (blog + projects)**

---

### System design

**1. EMR interface preserved as shell**
- `/` remains the “chart”
- Demographics, History, Diagnosis (Projects), Notes, and Documents each have their own Astro component.
- Meds and Labs sit inside History. The chart opens directly, with an optional intro replay in the dock.

**2. Real routing layer introduced**
- `/blog/[slug]` → individual posts
- `/projects/[slug]` → case studies
- Eliminates “dead-end UI” problem

**3. Content becomes first-class**
- Markdown-driven blog + project entries
- No longer hardcoded into UI
- Supports iteration without layout risk

**4. Asset layer normalized**
- PDFs (resume, credentials) moved to `/public/assets/`
- Direct download paths (`/assets/*.pdf`)
- Eliminates runtime link ambiguity

**5. Deployment pipeline**
- GitHub Actions checks and builds the static site.
- GitHub Pages publishes successful builds from the main branch.

---

## Choosing what goes public

A project starts as an authored Markdown case. I can feature it in Selected Work, give it a place among the supporting cases, or keep it as a draft while the evidence is still coming together. GitHub can fill in a public repository’s language and activity date. The case file decides what appears in the portfolio.

Drafts stay out of both the project list and generated routes. A private-source project can still show an approved screenshot or a public demo. Only an explicitly public source gets a repository link or GitHub preview image. The [publication checks](https://github.com/ppeck1/ppeck1.github.io/blob/main/docs/publication.md) build the site and scan the generated pages before deployment.

---

## What changed (materially)

### Before (HTML system)
- UI, data, and logic tightly coupled
- Resume stored as embedded JSON + HTML rendering
- Links were indirect and sometimes inconsistent
- No reliable extension model

### After (Astro system)
- UI = components
- Data = content files / assets
- Routing = file-based
- Build = deterministic output

---

## What this demonstrates

### 1. Translation layer thinking
You are not just “building a site” — you are:

- Taking a domain (clinical EMR structure)
- Mapping it into UI architecture
- Then mapping that into a maintainable system

That is **informatics thinking**, not frontend styling.

---

### 2. Structure over surface
The key shift:

> From “interface that looks like a system”  
> → “system that happens to have an interface”

---

### 3. Constraint-aware design
The rebuild directly addresses:

- content drift
- scaling friction
- deployment reliability
- linkability / credibility

---

### 4. Real-world production concerns
- Static build pipeline (Astro)
- GitHub Actions deployment
- Asset path correctness (`/public/assets`)
- Publication checks for draft routes, private source links, and stray authoring markers

---

## Status

Active.

The chart, individual case routes, and publishing checks are in use. I update the case files as releases and evidence change.

---

## Bottom line

This project is no longer a “creative resume.”

It is a **structured, deployable system** that demonstrates:

- EMR patterns mapped into sustainable web architecture
- workflow thinking applied to software
- ability to turn an idea into a maintainable architecture

That is the actual signal.
