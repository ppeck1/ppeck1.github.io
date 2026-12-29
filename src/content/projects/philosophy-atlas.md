---
title: "Philosophy Atlas"
description: "Explore 33 questions across ten regions of philosophy. Compare arguments from 67 thinkers and see what evidence connects them."
date: 2026-06-16
tags: ["philosophy", "learning", "knowledge-architecture", "graph", "static-site", "javascript"]
status: active
demo: "/demo/philosophy-atlas/"
demoLabel: "Open Philosophy Atlas"
image: "/assets/project-shots/philosophy-atlas/question.jpg"
imageAlt: "A river at sunset above the opening question about change and the readings by Heraclitus and Parmenides."
featured: true
priority: 6
portfolioGroup: tools
sourceVisibility: none
---

## What makes it the same river?

You come back to a river the next day. The water has moved on. What makes it the same river? Now look at a childhood photograph. What makes that child you?

I built Philosophy Atlas so a reader could make that jump. You can start with a question, compare two answers side by side and follow an idea into a different debate. You can do all of that before you know which philosopher to look up.

Open **Connections** and choose **Disagreements**. [Heraclitus and Parmenides](/demo/philosophy-atlas/#map/lineages/change/heraclitus) give you two ways to read the river. Does the flow make it the same river, or does change belong only to the way things appear?

## What survives loss?

A museum has a bronze horse melted down and recast as a bell. The foundry can account for every ounce. The museum records a loss. Both have a ledger to fill in. Which fact would you write down first?

[Follow the first path](/demo/philosophy-atlas/#map/paths/loss/1) from the foundry to an apprenticeship list and a missing sailor’s letter. Your first choice changes the questions you get along the way.

[![The path from Change and Becoming through Suffering and Liberation to Death and Finitude, with Al-Kindī’s reading of the recast statue.](/assets/project-shots/philosophy-atlas/map.jpg)](/demo/philosophy-atlas/#map/paths/loss/1)

Continue to [Who speaks for us?](/demo/philosophy-atlas/#map/paths/voice/1). Two crews in a fogbound harbor have to choose one person to signal a ferry. By the end, the bell is back. The sculptor supports the decision to recast the horse and objects to the words “We lost nothing” in the minutes. You get to try three ways of rewriting that line.

## What does a line between two people mean?

[Open David Hume’s connections](/demo/philosophy-atlas/#map/lineages/self/hume). Hume looks for a lasting self and finds a succession of perceptions. The Buddha asks whether any changing experience is safe to call “mine.” Those ideas are close enough to compare. How much does that resemblance tell us about what Hume read?

[![David Hume and the Buddha on the Lineages map. The open evidence panel labels possible transmission as a hypothesis and links to Alison Gopnik’s paper.](/assets/project-shots/philosophy-atlas/lineages.jpg)](/demo/philosophy-atlas/#map/lineages/self/hume)

Open **Evidence for this link**. The first source is Alison Gopnik’s proposal that Hume could have encountered Buddhist ideas through the Jesuit college at La Flèche. The next two take you to the arguments themselves. A possible route is still a hypothesis.

[Compare Graham Priest and Nāgārjuna](/demo/philosophy-atlas/#map/lineages/coherence/priest/rel.coherence.priest.nagarjuna) and open **Competing readings**. Here we have a paper in which Priest and Jay Garfield interpret Nāgārjuna. We can be sure they studied the text and still ask whether they read it correctly.

[Descartes and Sextus](/demo/philosophy-atlas/#map/lineages/knowledge/descartes/rel.conflict.descartes.sextus) raise a different problem. Both write about doubt. How much would their words have to resemble each other before you’d conclude that Descartes had read Sextus?

[![The map connects Descartes with Sextus Empiricus. The Competing readings panel shows Tamura’s case for direct reading and O’Mahoney’s objection.](/assets/project-shots/philosophy-atlas/readings.jpg)](/demo/philosophy-atlas/#map/lineages/knowledge/descartes/rel.conflict.descartes.sextus)

## How I built it

The reader, [map](/demo/philosophy-atlas/#map) and [timeline](/demo/philosophy-atlas/#timeline/all/profiles) draw from the same structured records. That lets you follow [a concept across regions](/demo/philosophy-atlas/#map/concepts/substance) or open [a thinker’s profile](/demo/philosophy-atlas/#profile/power/wiredu) in the context of a particular question.

I separated two decisions in the data. How do the arguments relate? What evidence connects the thinkers? A critic can know a text very well. A close resemblance can have an uncertain history. The map shows both judgments, and readers can check the passages behind them.

The build checks that questions and answers point back to each other, that citations resolve to source records and that every connection is reachable. When two records describe the same pair in one region, the reader groups them on one line and preserves distinct readings. Those checks can catch a missing citation. Deciding whether a passage supports a claim takes a reader.

The Atlas covers 33 questions, 123 arguments and 134 concepts across ten regions. Six guided paths offer a place to start. **Save offline** downloads the Atlas as one HTML file. External sources and the original pages on ppeck.me still need a connection.

I used AI to help draft the text, organize the records and build the reader. AI proposed and cross-checked labels for 187 original comparisons. That count measures AI review. It doesn’t mean I personally verified every label or passage. The landscapes and portraits are AI-generated illustrations. The cases are fictional, and the arguments are paraphrases with links to the readings behind them.
