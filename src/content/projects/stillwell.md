---
title: "Stillwell — A Local Photo Library and Review Workspace"
description: "A Windows development preview for importing, reviewing, organizing, and exporting photographs while preserving the originals."
date: 2026-11-09
tags: ["photography", "python", "windows", "local-first", "workflow", "human-review"]
status: active
portfolioGroup: creative
sourceVisibility: private
priority: 13
image: "/assets/project-shots/stillwell/review.jpg"
imageAlt: "Stillwell Review with an illustrative sample photograph, separate Keep, Maybe, and Reject controls, and a personal star rating."
---

When I come home with a card full of photographs, several choices look similar on a screen. Do I want to keep this frame? Do I like it? What should I remember about it? I built Stillwell so those choices could stay independent throughout the review.

## From import to export

Stillwell can register photos where they are or make verified copies into a collection. In Review I can move through a set, mark Keep, Maybe, or Reject, and give an image its own rating, tags, and notes. A Reject decision is reversible and leaves the file in place.

The Library carries those decisions into browsing and filtering. When I want to edit a photograph, Stillwell can hand a protected working copy to an editor and attach the saved result. I can then compare versions or preview an export before confirming it. A contact-sheet profile can keep chosen labels and omit sensitive details such as locations or filenames.

![Stillwell’s Contact-sheet profiles dialog over Settings, with photo tags selected and file names and linked profiles omitted.](/assets/project-shots/stillwell/contact-sheet.png)

## Where suggestions fit

Manual review and export work without models. Optional AI suggestions sit beside the photographer’s records. Model assessments retain their own scores and reasons, while proposed tags and captions go through human review before they are applied. My rating and my cull decision remain separate records.

## Current state

Stillwell is a Windows development preview. A portable **0.120.0-dev** build was packaged locally on December 1. The Review screenshot is from **0.52.0-dev** and the contact-sheet screenshot is from **0.106.0-dev**. Both show generated sample photographs.
