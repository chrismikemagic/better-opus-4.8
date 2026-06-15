# 09 - High-Stakes Mode (optional)

The rest of this repo is built for one developer in one terminal, and that is
the right default. This doc is the exception: the rare change where being wrong
is genuinely expensive (a migration that touches production data, a security-
sensitive boundary, an architecture decision you will live with for a year),
and where you are willing to spend more tokens and coordination to be more
sure.

The patterns in Planning and Review (parallel approach drafts plus a judge,
parallel review lenses plus refuters) are already small fan-outs done by hand.
High-stakes mode is the same patterns run wide and automated. It is opt in. Do
not reach for it on a normal feature. It is how you push Opus 4.8 past top-tier
quality on the changes that deserve it, by spending structure the top tier did
not need.

## When it is worth it

Use the checklist, not the vibe:

- Getting this wrong costs more than the extra tokens and wall-clock.
- The work decomposes into independent pieces (several approaches to compare,
  several files to audit, several dimensions to review).
- A single context cannot hold the whole thing well, or you want several
  independent reads rather than one.

If none of those is true, run the normal loop.

## The patterns, run wide

**Judge panel for planning.** Generate N independent plan drafts, each from a
distinct framing (simplest, most robust, most reuse, smallest diff, risk
first), none seeing the others. Score them with parallel judges on the plan's
real criteria. Synthesize from the winner, grafting the best ideas from the
runners up. This beats one-plan-iterated whenever the solution space is wide,
which is exactly when the stakes are high.

**Adversarial review at scale.** Run the three lenses across the whole diff,
then for every finding spawn three refuters, each with a different angle (does
it reproduce, is the path reachable, does an existing guard already cover it).
Keep only findings that survive a majority trying to kill them. This is the
refuter pattern from [04-review.md](04-review.md), turned up.

**Multi-modal audit.** For a security or correctness sweep, run several finders
in parallel, each searching a different way: by data flow, by trust boundary,
by entity, by recent change. Each is blind to what the others surface. One
search angle never finds everything.

**Loop until dry.** For unknown-size discovery (how many bugs are in this
module), keep spawning finders until two consecutive rounds turn up nothing
new, deduping against everything seen so far. A fixed "find five bugs" misses
the tail.

**Completeness critic.** A final pass that asks what is missing: a code path
not audited, a claim not verified, a file not read. What it finds becomes the
next round.

## How to run it in Claude Code

Two levels, lightest first:

1. **By hand, with subagents.** Everything above can be driven from one session
   by spawning subagents: one per approach, one per lens, one per refuter, each
   with its own context, model, and effort (see
   [06-model-and-effort.md](06-model-and-effort.md)). You read the consolidated
   output and decide. This is enough for most high-stakes changes and keeps you
   fully in the loop.
2. **Deterministic orchestration.** When the fan-out is large or repeated,
   Claude Code's workflow orchestration (dynamic workflows) runs many agents on
   a script you control: fan out, judge, verify, synthesize, loop until a
   condition is met. The control flow is deterministic; the agents do the
   judgment. This is the right tool for a migration with dozens of call sites,
   or an audit across a whole subsystem. Check the current Claude Code docs for
   how to invoke it, since the feature is evolving.

## The human is still the gate

Scale does not remove the gate, it raises the stakes on it. More agents means
more output and more confident-but-wrong findings to filter. The refuters and
the judge exist precisely so that what reaches you is the filtered, survived,
cross-checked set, not the raw fan-out. Agents reviewing agents with no human
in the loop is still how confidently wrong code ships, only faster. You read
the synthesis. You decide.

## Cost honesty

This mode can spend many times the tokens of the normal loop. That is the
trade: you are buying confidence with structure on a change where confidence is
worth it. If the change does not clear the checklist at the top, the normal loop
is not just cheaper, it is correct. Do not let the machinery become its own
justification.

Back to [README](../README.md)
