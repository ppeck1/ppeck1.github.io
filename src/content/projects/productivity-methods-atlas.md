---
title: "Productivity Methods Atlas"
description: "An interactive field guide for choosing a productivity method when work gets stuck."
date: 2026-06-18
tags: ["knowledge-architecture", "decision-systems", "workflow", "learning-design", "javascript"]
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
portfolioGroup: tools
sourceVisibility: none
---

## What I built

The Atlas starts with a work symptom. If review keeps backing up or a decision loses its context, the diagnostic map and Decision Guide help name the problem and suggest a first step. Search and linked references let visitors follow a method into a worked case and return to the item they were exploring.

The Atlas has 21 worked cases linked to 30 methods and 15 failure patterns. The cases share a format for their decisions, sources, and limits, with room for a sample record, annotated visual, or playground. The examples use fictional or simulated data.

## Try three cases

1. [Cynefin + OODA](/demo/productivity-methods-atlas/#playground-cynefin-ooda). Choose an invitation, read what visitors understood, and decide what to change before testing it again.
2. [Cognitive Load Theory](/demo/productivity-methods-atlas/#visual-cognitive-load-redesign). Compare a separate rule sheet with instructions placed beside the fields that use them.
3. [Value Stream Mapping](/demo/productivity-methods-atlas/#playground-value-stream-lean). Change the proposed review wait and watch elapsed time move while the hands-on work stays fixed.

## How it runs

The demo is one HTML file with the data, styles, and JavaScript embedded. The same file can run offline or open directly at a case on the portfolio.

<details>
  <summary>Try the Atlas on this page</summary>
  <div class="demo-embed demo-embed-wide">
    <div class="demo-bar">
      <span>Productivity Methods Atlas</span>
      <a href="/demo/productivity-methods-atlas/" target="_blank" rel="noopener">Open full screen -&gt;</a>
    </div>
    <iframe
      src="/demo/productivity-methods-atlas/"
      width="100%"
      height="760"
      title="Productivity Methods Atlas interactive demo"
      loading="lazy"
    ></iframe>
  </div>
</details>
