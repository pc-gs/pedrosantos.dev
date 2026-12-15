---
title: "What TypeScript keeps when you use satisfies"
description: "How I check a theme against a type and keep the exact brand colour."
date: "2026-08-27"
tags: ["typescript", "til"]
aiAssisted: true
---

I want TypeScript to catch a misspelled colour name in my theme. I also want it to remember the exact value of each colour.

```ts
type Colour = "brand" | "background";

const theme = {
  brand: "#2b5aa8",
  background: "#faf6ef",
} as const satisfies Record<Colour, string>;

type Brand = typeof theme.brand; // "#2b5aa8"
```

The two operators do different jobs here. `as const` keeps the literal values and makes the properties readonly. `satisfies` checks the object against the required keys and value types. Change `brand` to `brnad` and the compiler points to the typo.

If I give the variable a `Record<Colour, string>` annotation instead, the type I get back for `theme.brand` is just `string`. That difference matters when another part of the app depends on the exact set of values.
