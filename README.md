# @nibras/ui

The **shared design system** for the **Nibras Bank** micro-frontend mesh. In a polyrepo, this is how
squads share a consistent UI **without a monorepo**: one repo owns the design system; every squad's
repo depends on it.

> **Nibras Bank is a fictional bank** built to demonstrate a micro-frontend architecture. It is not a
> real financial institution and is not affiliated with any company of a similar name.

Part of a five-repo example:

- **[nibras-bank-shell](https://github.com/hafisn07/nibras-bank-shell)** — the host (platform team)
- **[nibras-bank-accounts](https://github.com/hafisn07/nibras-bank-accounts)** — Accounts squad (`/accounts/*`)
- **[nibras-bank-payments](https://github.com/hafisn07/nibras-bank-payments)** — Payments squad (`/payments/*`)
- **[nibras-bank-cards](https://github.com/hafisn07/nibras-bank-cards)** — Cards squad (`/cards/*`)
- **nibras-bank-ui** (this repo) — shared `@nibras/ui`

## Components

`Button` · `Card` · `StatCard` · `Amount` (AED formatting) · `Badge` · `NavBar`.

## How consumers use it

Each squad's repo installs it as a dependency (here via a **git dependency**, so the whole example
runs with zero registry setup):

```jsonc
"dependencies": { "@nibras/ui": "github:hafisn07/nibras-bank-ui" }
```

```tsx
import { NavBar, StatCard, Amount } from "@nibras/ui";
```

Consumers scan its built classes with Tailwind: `@source "../node_modules/@nibras/ui/dist";`

## In a real organization

Publish this to **npm** or **GitHub Packages** and depend on it by **semver**. **Renovate** (config in
each repo) then opens automatic PRs across every squad's repo when a new version ships — how you keep
many teams across many repos in sync without one monorepo. The git dependency is the zero-setup demo
stand-in.
