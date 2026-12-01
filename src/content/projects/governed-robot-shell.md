---
title: "Governed Robot Shell - Language-to-Action Simulator"
description: "A robotics architecture prototype that checks language-derived actions against a finite registry and current robot state, with a mock body and optional simulator."
date: 2026-06-16
tags: ["robotics", "llm", "safety", "governance", "safety-gate", "audit-log", "python"]
github: "https://github.com/ppeck1/governed-robot-shell"
repo: "ppeck1/governed-robot-shell"
pinned: false
status: active
image: "/assets/project-shots/llm-robot-shell/governed-robot-shell-hero.jpg"
imageAlt: "Governed Robot Shell architecture diagram showing Perception, Parse, Intent, Planner, Safety Gate, and Subsystem Dispatch, with labels for Authority Boundary, Audit Log, and E-stop override."
featured: true
priority: 5
portfolioGroup: research
sourceVisibility: public
---

I built this prototype to see what happens between interpreting a request and letting a robot act on it. The current shell maps text to a controlled intent. The planner chooses from a finite action registry, and a gate checks that action against the current robot state before sending it to the mock body or optional simulator.

## What the simulator shows

The command-line tool, dashboard, and scenarios share the same runtime. In the recorded dashboard example, the gate accepts an expression command and blocks a movement command. A review-only mode shows how the runtime would handle a proposal. The runtime records events in an append-only log that can be exported and replayed.

The June 11 checkpoint recorded **27 passing local tests** covering the action registry, gate behavior, simulator, dashboard hooks, and proposal preview. [Simulator screenshots and verification](https://github.com/ppeck1/governed-robot-shell#current-status)

## Current limits

The mock body is the default. The optional simulator covers bounded expressions and symbolic cues. The servo backend is a scaffold, and locomotion is outside the current build. The verified scope is software behavior in mock and simulated runs. Physical safety and deployment still require separate validation.
