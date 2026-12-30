---
title: "Building the Productivity Methods Atlas"
description: "How a map of work symptoms became an interactive field guide with 21 cases for choosing and testing a response."
date: 2026-12-01
tags: ["systems", "workflow", "learning", "local-first"]
draft: false
image: "/images/productivity-methods-atlas/atlas-overview.png"
imageAlt: "An illustrated field guide showing three workplace problems and a comparison of two review queues."
---

A team usually knows where work feels stuck before it knows why. A packed review queue, a decision without an owner, and an instruction people keep missing call for different responses. I built the Atlas to make that distinction part of choosing a method.

## Start with a symptom

I organized the map around things someone can observe, such as work waiting for review or a decision losing its context. The Decision Guide turns each symptom into a first step. From either route, visitors can open a case, look up the method it uses, and return to the item they were exploring. The method catalog and failure patterns give those visits somewhere to go when the first example raises another question.

## Give the reader a decision to make

The three featured cases show what a method does through a decision, a redesigned form, and a change to a workflow. The figures and tallies are fictional. They make the decision and its assumptions visible.

### Cynefin + OODA

Choose an invitation for a library repair demonstration. One version draws nine requests for details in 20 conversations, compared with four for the other. Three people who ask about the higher-interest invitation also ask whether they can leave an item for repair. That note gives the team a reason to revise the wording and test it again. [Try the invitation exercise](/demo/productivity-methods-atlas/#playground-cynefin-ooda).

### Cognitive Load Theory

Try entering an equipment loan. Show the instructions beside the fields, correct a mistake, then compare the two guide layouts. Your practice score stays separate from the fictional results. The same four fictional volunteers tried the old guide first. The caption explains that practice could account for some of the change. [Try the loan form](/demo/productivity-methods-atlas/#visual-cognitive-load-redesign).

### Value Stream Mapping

Trace a museum label request from intake to delivery. Both workflows show 40 minutes of hands-on work. The proposal shortens the clarification wait and changes the review queue. When I placed the workflows one after the other on a phone, the slider and the proposed result were a screen apart. I moved both bars beside the control on desktop and immediately below it on mobile. Try the 220-minute preset to see the two workflows finish together. [Try the review-wait slider](/demo/productivity-methods-atlas/#playground-value-stream-lean).

<figure class="media-frame">
  <img src="/images/productivity-methods-atlas/atlas-value-stream.png" alt="Value Stream Mapping playground comparing 300 staffed minutes for the current workflow and 120 for the proposed workflow. Both use 40 minutes of hands-on work." loading="lazy" decoding="async" />
  <figcaption>The proposal saves 40 minutes by clarifying the ticket and another 140 by shortening the review queue.</figcaption>
</figure>

## Make it easy to try and easy to extend

The 21 cases share a format for the setting, decision, steps, result, sources, and limits. A case can add a sample record, a visual, or a playground. I kept the demo in one HTML file with the data, styles, and JavaScript embedded. A reader can open it offline or follow a link straight to an exercise on the portfolio.

[Read the project overview](/projects/productivity-methods-atlas/) or [open the Productivity Methods Atlas](/demo/productivity-methods-atlas/).
