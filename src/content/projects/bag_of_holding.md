---
title: "Bag of Holding - Knowledge with Provenance and Human Review"
description: "A local document workbench that keeps sources, review decisions, authority, and currentness visible."
date: 2026-04-24
tags: ["systems", "knowledge-architecture", "constraint", "LLM", "governance", "local-first", "python", "fastapi", "sqlite"]
status: active
github: "https://github.com/ppeck1/Bag-of-Holding"
repo: "ppeck1/Bag-of-Holding"
pinned: true
image: "/assets/Images/projects/boh/boh_dashboard_screenshot.jpg"
imageAlt: "Bag of Holding dashboard showing corpus health, canonical count, conflicts, and document state."
featured: true
priority: 3
portfolioGroup: selected
sourceVisibility: public
---

Bag of Holding keeps source documents, their authority, and their review history together. I built it around a problem I recognize from clinical operations: finding a document is only part of the work. Someone also needs to know whether it is current, what supports it, and who accepted it.

## What I built

A local FastAPI and SQLite workbench combines document intake, search, lifecycle transitions, relationship inspection, and human-reviewed AI proposals. Authority and review state are explicit data, with append-only history and reversible lifecycle actions.

The model can propose metadata. It cannot make a document canonical. An operator reviews the proposal, and the system records the outcome.

## Follow a document through the system

1. **Start with an ordinary Markdown file.** The October source update lets me index UTF-8 Markdown as it is. Bag of Holding preserves the original bytes and treats a new file as draft evidence until an operator reviews it.
2. **See what changed.** When a managed source changes, goes missing, or becomes invalid, the observation is recorded alongside earlier revisions. An incomplete scan leaves the source state uncertain.
3. **Review before promoting.** I can inspect conflicts, relationships, and proposed metadata changes, then record an accepted lifecycle transition with its history.
4. **Retrieve cited evidence.** An exact identifier or phrase search returns cited evidence from the indexed snapshot and reports whether coverage of that snapshot was complete, partial, or unknown. A read-only local HTTP client carries those citations and coverage details to other tools.

![Retained isolated-demo dashboard](/assets/Images/projects/boh/boh_dashboard_screenshot.jpg)

The dashboard, library, and relationship view make that state inspectable. The screenshots on this page are retained captures from an earlier isolated demo. They show the interface, not newly captured acceptance evidence for the latest source update.

![Retained isolated-demo relationship view](/assets/Images/projects/boh/boh_atlas_screenshot.jpg)

## The public and private boundary

The public repository is a sanitized source export. It includes portable application code, demo material, and a public test inventory. Private corpora, runtime databases, credentials, operational MCP deployment, and other-project integration tooling remain outside it.

The [October public source update](https://github.com/ppeck1/Bag-of-Holding/blob/main/docs/PUBLIC_UPDATE_2026_10.md#verification-boundary) documents what the export includes and how its checks are scoped. Public CI reports the exported suite's result; counts from the complete private system are not public test results.

## What this demonstrates

- A data model that separates document content from accepted authority.
- Human review enforced at the write boundary.
- Search and retrieval that retain provenance and freshness information.
- A deliberate, documented split between reusable source and operational data.

## Current limits

This remains a local development platform. Clean-machine packaging, remote tenant isolation, large-corpus performance, general passage relevance, and unattended operation have not been qualified. PDF/image OCR is unavailable. The retained screenshots do not establish those capabilities.

## Explore

- [Repository and current quickstart](https://github.com/ppeck1/Bag-of-Holding)
- [Public export manifest](https://github.com/ppeck1/Bag-of-Holding/blob/main/PUBLIC_EXPORT_MANIFEST.txt)
- [Public verification details](https://github.com/ppeck1/Bag-of-Holding/blob/main/docs/PUBLIC_UPDATE_2026_10.md)
