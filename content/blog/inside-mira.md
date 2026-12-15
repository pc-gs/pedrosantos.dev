---
title: "Who gets the click in Mira?"
description: "A pen that sits above every window has to know when to get out of the way. Here’s how Mira handles a live demo across multiple displays."
date: "2026-12-15"
project: "mira"
tags: ["Tauri", "macOS", "React"]
draft: true
coWritten: true
process:
  notes: "Based on the public Mira README and its description of presenter mode and the window architecture."
  humanEdit: "Draft prepared with AI for the portfolio redesign. Pending author review."
---

Imagine you’re sharing a screen. You circle a button to show someone where to look. A second later you want to press that same button. The first gesture belongs to the pen. The next one belongs to the app beneath it.

Both start with a mouse button going down at roughly the same coordinates. How does the computer tell them apart?

## Borrowing the pointer

In Mira’s presenter mode, the answer is the Option key. Hold it and the transparent window above the app takes the pointer. Move the mouse to draw. Release Option and the window lets clicks through again.

The marks can stay visible while the app underneath is already accepting input. They fade on their own. **The lifetime of a stroke is independent of the lifetime of the gesture that made it.** That separation is what lets you click a button while it’s still circled.

## One canvas per display

Connect a second screen and the toolbar still needs one answer to “which pen is selected?” The canvases, on the other hand, each have their own bounds and marks.

Mira keeps the settings in a small React toolbar. A Rust core creates an overlay for each display, registers shortcuts and relays events. Each overlay renders its own canvas. The toolbar can change the pen once and both displays hear about it.

## A quick test on your next call

Share a single application window, then draw over it. You can see the ink, but the person on the other end might see only the app. The ink lives in a separate window. Share the whole display and both layers travel together.

You can follow the events in [Mira’s source code](https://github.com/pc-gs/MIRA) or go straight to [the React drawing hook](https://github.com/pc-gs/MIRA/blob/HEAD/src/hooks/useDrawing.ts).
