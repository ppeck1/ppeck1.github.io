---
title: "Project Atlas - Local-First Project Command Center"
description: "A local Windows command center for accepted project state, next actions, evidence, and human-reviewed AI proposals."
date: 2026-06-11
tags: ["flutter", "local-first", "sqlite", "project-management", "workflow", "desktop"]
github: "https://github.com/ppeck1/project-atlas"
repo: "ppeck1/project-atlas"
pinned: true
status: active
demo: "https://github.com/ppeck1/project-atlas/releases/tag/v1.4.2"
demoLabel: "Download for Windows"
image: "/assets/project-shots/project-atlas/capsule.png"
imageAlt: "Project Atlas Capsule showing the accepted state and next action for a synthetic demo project."
featured: true
priority: 2
portfolioGroup: selected
sourceVisibility: public
---

Project work scatters across notes, folders, terminals, and conversations. Project Atlas brings the accepted project state and the next justified action into one local Windows application.

## What I built

The Flutter desktop app uses Drift and SQLite to keep a durable working record. Capsule holds accepted intent, decisions, risks, and evidence. Today and Workboard turn that record into an execution view. Projects, Sources & Health, and Library keep supporting material available without flattening it into one summary.

Human edits to accepted project truth retain revision history and reject stale saves. Agent-originated changes enter a proposal queue; they cannot silently become accepted state.

## What the workflow makes visible

- What is accepted, what is proposed, and what has changed since the current view loaded.
- Which work is ready, blocked, stale, or waiting for a decision.
- Which local sources support a project and when they were last observed.
- Which optional integration is allowed to see or change which fields.

## From the project record to the next action

I open Capsule to see which decisions and risks are already accepted and what action the available evidence supports. From there, Workboard shows which items I can start and which still need review, a decision, or a dependency to clear.

![Project Atlas Workboard showing ready work, decisions, blocked items, and work in progress for synthetic projects.](/assets/project-shots/project-atlas/workboard.png)

Both screenshots come from a synthetic workspace captured with the 1.4.2+3 Windows build. The [capture manifest](https://github.com/ppeck1/project-atlas/blob/main/docs/screenshots/capture_manifest.json) records the fixture and build. The [v1.4.2 release](https://github.com/ppeck1/project-atlas/releases/tag/v1.4.2) includes the Windows download.

## Data and integration boundaries

The database stays local. Explicitly enabled integrations can transmit selected data. The trusted local MCP surface is separate from a narrower remote projection with authentication, operator-approved aliases, and a small tool allowlist. Integration secrets use the Windows secret-storage boundary described in the repository.

## Verification and limits

The repository includes migration, policy, adapter, service, and UI checks, Windows release builds, and a repository/release privacy audit. [Current CI](https://github.com/ppeck1/project-atlas/actions) and the [security policy](https://github.com/ppeck1/project-atlas/blob/main/SECURITY.md) record those boundaries.

This is a local desktop tool. Remote connector operation requires operator-managed configuration and authentication. Local-first storage does not make every optional integration offline or remove the need to protect the database.

## What this demonstrates

Desktop product design, versioned local data, explicit evidence and review state, stale-write protection, and constrained integration surfaces.
