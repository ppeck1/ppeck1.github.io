---
title: "Pigeon Eviction — An Offline Android Game"
description: "An Android release candidate for a quick strategy game. Play solo or pass one phone between two players."
date: 2026-11-16
tags: ["android", "kotlin", "jetpack-compose", "game-dev", "offline", "accessibility"]
status: active
portfolioGroup: creative
sourceVisibility: none
priority: 11
image: "/assets/project-shots/pigeon-eviction/feature.png"
imageAlt: "Pigeon Eviction title art with illustrated pigeons lined up on wires."
links:
  - label: "Game privacy policy"
    url: "/pigeon-eviction/privacy/"
---

Fifteen pigeons sit on five wires. On your turn, choose as many birds as you want from one wire, then shoo them. Whoever shoos the last bird loses. I built Pigeon Eviction around that one rule and the small problem it creates: how much should you take now, and what are you leaving for the next player?

## See a round

<figure>
  <video controls playsinline preload="none" poster="/assets/project-shots/pigeon-eviction/trailer-cover.jpg" aria-label="Pigeon Eviction Android gameplay trailer" style="display: block; width: 100%; max-width: 22rem; margin-inline: auto;">
    <source src="/assets/project-shots/pigeon-eviction/trailer.mp4" type="video/mp4" />
    <track kind="captions" src="/assets/project-shots/pigeon-eviction/trailer.en.vtt" srclang="en" label="English" default />
    <a href="/assets/project-shots/pigeon-eviction/trailer.mp4">Open the gameplay trailer</a>
  </video>
  <figcaption>The trailer shows a complete shared-device round, with pauses cut between turns, followed by solo play and the Bird Book.</figcaption>
</figure>

## What I built

- Three solo difficulty levels for practicing against the game.
- Two-player turns on one Android device, with an explicit handoff after each move.
- Stars for strong solo choices and a Bird Book for earned collectibles.
- On-device saves that preserve a match in progress, plus independent sound and reduced-motion settings.

<p style="display: flex; gap: 1rem; flex-wrap: wrap; justify-content: center;">
  <img src="/assets/project-shots/pigeon-eviction/shared-turn.png" alt="Two-player mode with three birds selected on one wire and the Shoo button available." style="width: 15rem;" loading="lazy" />
  <img src="/assets/project-shots/pigeon-eviction/bird-book.png" alt="The Bird Book showing collected pigeon portraits and silhouettes for undiscovered birds." style="width: 15rem;" loading="lazy" />
</p>

## Release evidence

The screenshots and trailer come from the signed **Android 1.9.0 release candidate**, built with Kotlin and Jetpack Compose. Release verification covered solo and shared play on the signed APK in airplane mode, restoring an in-progress turn after reopening, and checking the move rules separately from the interface. The build targets Android 8 and newer.

The game stores progress on the device. The [privacy policy](/pigeon-eviction/privacy/) explains what is saved and how Android backup can restore it.
