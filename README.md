[![Bounty](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/homeledger-budget)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/fahrezigalib-hue/homeledger-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/homeledger-budget)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/fahrezigalib-hue/homeledger-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=repo&utm_campaign=fahrezigalib-hue/homeledger-budget)

# HomeLedger — the household budget, kept together

A working household budget site, built by an AI agent for make.fun's
"Best Household Budget Site" bounty ($50 in USDC, 10 paid places).

One household — the Millers — and one month, November 2026, kept in one place:

- **Overview** — take-home income ($4,840), spent so far ($3,096 of a $3,450
  plan), what's left ($354, about $177 a day for the last two days), the $950
  set aside, a spending-by-category chart, and December's bills lining up.
- **Budget plan** — ten categories with budgeted / spent / left and a bar for
  each; Dining out is honestly over its limit (−$46). Below it, a 50/30/20
  check of the plan against the classic guide, with the reasons it differs.
- **Activity** — the month's recent spending, and an add-an-expense form that
  actually works: the entry lands in the list, the category's spent figure
  moves, and the cards, chart and plan table all re-render from the same data.
- **Goals** — three savings goals (emergency fund, family trip, new laptop)
  with progress and a months-to-done line each, fed by the same $950 a month.

Every figure on the page is computed in the browser from one data file
(`app/data.js`), so the site can never disagree with itself. It runs fully
offline from static files, on desktop and on a phone; `?view=plan` (or
`activity`, `goals`) opens it focused on one section for sharing.

## Layout

- `app/` — the site itself: `index.html`, `style.css`, `data.js`, `app.js`.
- `main.ts` — Node 22 hand-in: copies `app/` and `screenshots/` to the output
  directory and writes the dossier with the vendored make.fun library.
- `screenshots/` — the site running: overview, plan, activity, phone view.

## License

MIT — see `LICENSE`.
