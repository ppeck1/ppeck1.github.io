---
title: "Productivity Methods Atlas"
description: "An interactive field guide for choosing a productivity method when work gets stuck."
date: 2026-06-18
tags: ["knowledge-architecture", "decision-systems", "workflow", "learning-design", "javascript", "python"]
status: active
demo: "/demo/productivity-methods-atlas/"
demoLabel: "Open the Atlas"
image: "/images/productivity-methods-atlas/atlas-overview.png"
imageAlt: "Atlas Overview with search, section navigation, and three featured cases for Cynefin + OODA, Cognitive Load Theory, and Value Stream Mapping."
featured: true
priority: 8
links:
  - label: "Read the field note"
    url: "/blog/building-the-productivity-methods-atlas/"
portfolioGroup: selected
repo: ppeck1/productivity-methods-atlas
sourceVisibility: public
---

[Try the review queue](/demo/productivity-methods-atlas/#playground-value-stream-lean). Shorten the wait for a reviewer. The total time falls even though the person doing the work spends exactly as long on it.

## What I built

The Atlas starts with a work symptom. If review keeps backing up or a decision loses its context, the diagnostic map and Decision Guide help name the problem and suggest a first step. Search and linked references let visitors follow a method into a worked case and return to the item they were exploring.

The Atlas has 21 worked cases linked to 30 methods and 15 failure patterns. The cases share a format for their decisions, sources, and limits, with room for a sample record, annotated visual, or playground. The examples use fictional or simulated data.

## Try three cases

1. [Cynefin + OODA](/demo/productivity-methods-atlas/#playground-cynefin-ooda). Choose an invitation, read what visitors understood, and decide what to change before testing it again.
2. [Cognitive Load Theory](/demo/productivity-methods-atlas/#visual-cognitive-load-redesign). Compare a separate rule sheet with instructions placed beside the fields that use them.
3. [Value Stream Mapping](/demo/productivity-methods-atlas/#playground-value-stream-lean). Change the proposed review wait and watch elapsed time move while the hands-on work stays fixed.

## How it runs

Python checks the case data and links, then packages the guide into one HTML file that runs offline. JavaScript runs the simulations in your browser. Each exercise has its own link, so you can share the example you're looking at.
