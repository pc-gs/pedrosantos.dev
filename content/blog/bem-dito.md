---
title: "When “make a question” is right"
description: "One extra word turns a useful correction into a bug. A small test for bem-dito, the macOS writing app I’m building and using."
date: "2026-12-18"
project: "bem-dito"
tags: ["macOS", "Swift", "writing", "Portuguese", "AI"]
coWritten: true
process:
  notes: >-
    I’ve started building and using bem-dito. I asked AI to help turn that
    experience into a post. It checked the app’s local correction rules and
    drafted the two examples below. They’re illustrations, not excerpts from
    anyone’s messages.
---

> Can I make a question about the next release?

If you speak Portuguese, you can probably hear the sentence underneath that one. *Posso fazer uma pergunta?* The verb *fazer* comes along for the ride.

In English, I **ask** a question. I can, however, **make** a mistake. Very generous of English to give me that option.

I’ve started building and using [bem-dito](/work/bem-dito), a little app that lives in the menu bar on my Mac. It can underline *make a question* as I type and explain the correction in Portuguese. A small rule running on the Mac handles that particular phrase.

Now imagine I’m working on the typography for this site.

> Can I make a question mark bigger without changing the rest of the text?

The same suggestion would leave me trying to *ask a question mark bigger*. Good luck with that.

## What should happen while I’m typing?

Stop both sentences just after *question*. The app has seen exactly the same words. I might even pause in exactly the same place while I look for the name of the font.

Waiting for a pause gives a writing tool a chance to check the sentence. It doesn’t tell the tool whether I’ve finished the thought.

Here’s the test I want for bem-dito. Type the first sentence and check that it suggests *ask*. Go back, put the cursor after *question* and type *mark*. The underline should disappear on its own. I shouldn’t have to dismiss anything.

There’s a funny way to measure progress on a writing app. Sometimes the best thing it can do is take back its advice.
