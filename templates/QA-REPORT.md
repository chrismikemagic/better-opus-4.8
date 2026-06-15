# QA Report: <title>

Date: <YYYY-MM-DD>
Branch: <branch>
Plan: <link to docs/plans/...>

## Flows tested

Derived from the diff (routes, pages, commands affected), plus a smoke pass on
entry points.

- [ ] <flow> - states: empty / loading / error / success / invalid
- [ ] <flow> - states: <>
- [ ] Smoke: home, login, primary action

## Visual QA

Screenshots at 375 / 768 / 1440 px for each affected page and state. For visual
changes, before-and-after pairs from main and the branch.

For each screenshot, check:

- [ ] Layout integrity, no overlap or broken grid
- [ ] No overflow or clipping
- [ ] Contrast and truncation readable
- [ ] Loading / empty / error states actually render (not a blank void)
- [ ] Focus states visible

Attach: `qa-375.png`, `qa-768.png`, `qa-1440.png` (per page/state).

## Findings

`[HIGH|MED|LOW] <where> - <what>. <scenario>.`

- <finding>
- <finding>

## Fixes

Each bug fixed as its own commit, with a regression test reproducing the exact
failure, then the flow re-verified.

- <bug> -> commit <hash>, regression test <name>
- <bug> -> commit <hash>, regression test <name>

## Verification output

Paste the test/lint/typecheck output from the run after the final fix.

```
<output>
```

## Verdict

- [ ] PASS - safe to ship
- [ ] FAIL - blockers remain: <list>
