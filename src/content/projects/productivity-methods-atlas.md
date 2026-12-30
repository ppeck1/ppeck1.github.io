---
title: "Productivity Methods Atlas"
description: "An interactive field guide for choosing a productivity method when work gets stuck."
date: 2026-06-18
tags: ["knowledge-architecture", "decision-systems", "workflow", "learning-design", "javascript", "python"]
status: active
demo: "/demo/productivity-methods-atlas/"
demoLabel: "Open the Atlas"
image: "/images/productivity-methods-atlas/atlas-overview.png"
imageAlt: "The Atlas offers three workplace situations. The review queue example compares a 300-minute workflow with a 120-minute proposal."
featured: true
priority: 8
links:
  - label: "Read the field note"
    url: "/blog/building-the-productivity-methods-atlas/"
portfolioGroup: selected
repo: ppeck1/productivity-methods-atlas
sourceVisibility: public
---

[Try the review queue](/demo/productivity-methods-atlas/#playground-value-stream-lean). Set the wait to 180 minutes. The proposed workflow still saves 40 minutes. Can you find the change that accounts for the difference?

## What I built

The Atlas starts with a work symptom. If review keeps backing up or a decision loses its context, the diagnostic map and Decision Guide help name the problem and suggest a first step. Search and linked references let visitors follow a method into a worked case and return to the item they were exploring.

The Atlas connects 21 illustrated cases to 30 methods and 15 failure patterns. Eight playgrounds let readers try a different decision, and three practice activities give them feedback. The examples use fictional data.

I put the controls and results together so a reader can see the effect of a change on a phone. The charts use labels and patterns as well as color. Each case has a small diagram and a direct link to its exercise or sample record.

## Try three cases

1. [Can the label arrive sooner?](/demo/productivity-methods-atlas/#playground-value-stream-lean) Change the review queue and see how much time goes to hands-on work and waiting.
2. [Where should the instructions go?](/demo/productivity-methods-atlas/#visual-cognitive-load-redesign) Enter a loan date and confirmation code, reveal the rules and correct either field.
3. [Which invitation would you send?](/demo/productivity-methods-atlas/#playground-cynefin-ooda) Choose an invitation, see how visitors interpreted it and decide what to try next.

## How it runs

Python checks the case data and links, then packages the guide into one HTML file that runs offline. JavaScript runs the simulations in your browser. Each exercise has its own shareable link. A separate local connection can bring up a method’s cited passages in Bag of Holding. The public demo runs independently of that private library.
