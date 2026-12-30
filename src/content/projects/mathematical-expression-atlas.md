---
title: "Mathematical Expression Atlas — A Visual Field Notebook"
description: "An offline math playground where stories, formulas, shapes, and graphs describe the same changing relationship."
date: 2026-10-27
status: active
draft: false
github: https://github.com/ppeck1/mathcards
repo: ppeck1/mathcards
demo: https://ppeck.me/mathcards/?v=0.35.0&build=c7754700
demoLabel: Open the atlas
pinned: true
featured: false
priority: 5
trial:
  label: "Try a 30-second lesson."
  url: https://ppeck.me/mathcards/#card/ratio-scale
image: /images/projects/mathcards-shared-workbench-0-34.png
imageAlt: "Two function-composition modules share one graph, with lime and rose curves showing how changing the operation order changes the result."
tags:
  - math
  - learning
  - visualization
  - local-first
  - javascript
portfolioGroup: selected
sourceVisibility: public
---

I made the Mathematical Expression Atlas because I really enjoy math. Thinking of it as a way to describe relationships precisely has changed how I see it. I wanted a place to follow those relationships, change something, and see what the expression was saying.

The result is a browser-based field notebook: short stories beside working calculations and interactive visuals. A variable has a place in the explanation, a role in the formula, and a visible effect in the scene.

## Try a lesson

Four portions take 300 g of flour. If two more people come to dinner, how much more flour will you need? Open the 30-second lesson and move the slider from four to six. Watch what changes and what stays at 75 g per person.

For a different kind of map, [explore the Code Language Library](/demo/code-language-library/) to see how programming languages, runtimes and tools fit together.

## The problem

A changing number gives me part of the explanation. I also want to see what grew, which direction turned, what stayed fixed, and where an approximation began to miss.

The challenge was to keep those views connected. A story can make an idea approachable, but its numbers need to agree with the formula. A diagram can make a relationship visible, but its shape needs to represent the quantity being discussed. A definition needs to be available when an unfamiliar symbol interrupts the thought.

## What I built

The quantitative lessons have declared inputs, a mathematical model, and distinct visual representations. Guided introductions use worked examples and reasoning stages for proof, notation and other ideas that benefit from a conceptual explanation. The shared interface provides controls, smooth motion, readable number updates, comparison pins, and saved experiments.

The stories follow the selected variable through three stages:

1. Locate it in a concrete situation.
2. Follow its contribution through the calculation.
3. Find the resulting change in the visual.

Geometry and Graph views offer different ways to inspect the relationship. Selected lessons also have 3D views where a surface or spatial relationship helps explain the mathematics.

The Workbench brings two modules into one shared playground. I can switch between them without losing their inputs, chosen view, camera, pins or inspection settings. Compatible graphs appear together on the same axes. In the image above, changing the order of two functions produces two different curves; the difference stays visible in the same space.

## One crate, two averages

One lesson keeps twelve crate weights visible while highlighting a chosen group of four. Initially, the selected crates average 12.75 kg, while the full population averages 10.75 kg.

Move the highlighted crate from 14 kg to 26 kg. The selected mean rises to 15.75 kg; the population mean rises to 11.75 kg. The same twelve-kilogram change is divided by four in one calculation and twelve in the other. Both mean lines move on the chart, at different rates.

The comparison uses the same large “Selected 4 / All 12” readout on phones and desktop, with one mass control. The full playground opens when I want to try other inputs or views.

## A map and a reference

The atlas organizes the current collection into eight territories and twenty-four areas. A searchable index explains terms and notation and links them to cards that actually use them. Beneath the search, a collapsible visual catalog lets me browse the full collection of symbols and notation. A learner can move from a symbol to a definition, into a working example, and outward to related concepts.

The topographic map opens with all eight territories visible, including on a phone. Each territory's summit height represents its available lesson count, with one lesson between contour levels. Elevation describes the collection's coverage; difficulty and prerequisites belong to the lessons and their connections. Select a territory, then an area, to reach its lessons. The separate Concept connections view explains the relationships between ideas.

## Structure that leaves room to grow

Concept records, models, stories, visuals, definitions, and map placement are separate parts. New lessons use the shared host's controls and animation clock. The application runs locally in a browser without an account, API key, or installation.

The collection now reaches across number theory, geometry, probability, information, computation, neural models and thermodynamics. A game-theory sandbox starts with a duel and continues into mixed strategies and repeated games. Each quantitative lesson connects a bounded model to its story and visuals; the broader introductions keep their worked examples and definitions close by.

Explore groups the library by territory and topic, with search when I know what I am looking for. Subjects connects the book roadmap to the available lessons. The index links unfamiliar words and symbols back to the cards that use them.

Recent work has focused on continuity and readability. Keyboard navigation reaches the map, index, notebook and lesson tools. An unfinished number stays correctable when I leave and return, a collapsed story pauses without losing its controls, and long phone readouts wrap without breaking the numerical values apart.

The reference index is built ahead of time, alongside the offline app. Opening the page uses those prepared links, which removed the long startup wait while keeping definitions and their card references together. The build checks the actual offline bytes and rejects stale generated files before deployment.

That modularity matters because the front-end design is still developing. I want to improve how an idea feels without rebuilding the mathematics underneath it.

## Which version opens here?

The workstation carries the **0.35.0 public beta** ([build c7754700](https://github.com/ppeck1/mathcards/tree/c7754700)). I keep a snapshot here so the examples are repeatable. The [live atlas](https://ppeck.me/mathcards/) follows the latest published version.

## Current state

Six learning paths help you choose a first lesson. The collection includes 175 interactive models and 192 guided introductions, with 1,839 worked examples and 3,613 searchable reference entries.

Try a prediction, compare the result with your guess, then save the experiment in Notebook. In the Workbench, link the two inputs and try x = 3. Applying the same functions in opposite orders gives 49 on one curve and 19 on the other.

The lessons are teaching drafts. Automated checks cover the calculations, keyboard navigation and saved experiments. I’m still gathering feedback from learners and mathematics reviewers and checking the experience on physical devices and with screen readers.

The same discipline matters in clinical informatics and healthcare AI. I want to know which inputs a model uses, where its assumptions stop holding and how its results were checked.

The purpose is personal and practical: make mathematics easier to explore as a language for describing what changes, what relates, and what can be inferred under stated conditions.

## Explore

- [Source code on GitHub](https://github.com/ppeck1/mathcards)
- [Build manifest](https://github.com/ppeck1/mathcards/blob/main/dist/build-manifest.json) and [0.35.0 beta release notes](https://github.com/ppeck1/mathcards/blob/main/docs/RELEASE_0_35_0.md)
- [Read why I started building it](/blog/math-as-description/)
