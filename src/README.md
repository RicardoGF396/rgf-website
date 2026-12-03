# Project structure

Feature-based layout. Three zones inside `src/`, with dependencies allowed in
one direction only:

```
app/  ──▶  features/  ──▶  components/ · lib/ · config/ · hooks/ · types/
                                      (shared)
```

## Zones

| Zone               | Holds                                                              | Rules                                                                                   |
| ------------------ | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| `app/`             | Routing only: `layout.tsx`, `page.tsx`, `loading.tsx`, `error.tsx` | Pages compose features. **Nothing may import from `app/`.**                             |
| `features/<name>/` | A self-contained slice of the product                              | Reachable from `app/` **only** through its `index.ts`. Must not import another feature. |
| everything else    | Code shared across features                                        | Must **never** depend on a feature.                                                     |

## Anatomy of a feature

```
features/lab/
├── components/          UI private to the feature
│   ├── counter.tsx
│   └── experiment-grid.tsx
├── lib/                 data access, pure logic
│   └── experiments.ts
├── types.ts
└── index.ts             ← the public API; the only entry point
```

Add `hooks/` or `api/` as needed. A feature only grows the folders it uses:
`home/` and `about/` have just `components/` and `index.ts`.

## The two rules that matter

**1. A feature is consumed only through its `index.ts`.**

```ts
import { ExperimentGrid } from "@/features/lab"; // ✅
import { Counter } from "@/features/lab/components/counter"; // ❌
```

The barrel is the contract. Everything you do not export there stays free to
move, rename or delete without breaking callers.

**2. Features do not import each other.**

```ts
// inside features/home/
import { experiments } from "@/features/lab"; // ❌

import { experiments } from "../lab/lib/experiments"; // ❌ (also caught)
```

When two features need the same thing, that thing is not feature code: lift it
to `@/components`, `@/lib` or `@/config`.

## This is enforced, not just documented

`boundaries/feature-boundaries` ([tools/oxlint-plugin-project-boundaries.mjs](../tools/oxlint-plugin-project-boundaries.mjs))
resolves every import to a real path before judging it, so relative-path escapes
are caught too. Run `pnpm lint`.

A second local rule, `component-order/order`, fixes the statement order inside
components and hooks: hooks → derived values → handlers → effects → early
returns → return.
