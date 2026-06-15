# 04 - Review

Passing tests do not mean the branch is safe. Review exists for the class of
defect that survives CI: races, trust-boundary mistakes, N+1 queries, silently
unhandled failure paths, and code that does more than the plan said.

This is the second phase where Opus 4.8 needs more structure than the top
tier, for two opposite reasons. It misses slightly more real defects, and it
produces slightly more confident-but-wrong findings. The fix addresses both:
run the lenses in parallel so coverage is wide, and put every serious finding
in front of a refuter so the false positives die before they waste your time.

## The mechanism

A review pass works because of three properties, none of which is a persona:

1. **Fresh context.** The reviewer must not share the implementer's context.
   An agent that just wrote the code will defend it. The same agent in a new
   session, or a subagent with its own context window, will find problems in
   it. Cheapest implementation: a new session or subagent given only the diff
   and the plan, nothing else.
2. **One lens at a time.** "Review this" produces shallow scattered comments.
   A pass scoped to a single defect class goes deep. Run the lenses as
   separate prompts, not one mega-prompt.
3. **Read only.** The review pass produces a report. It does not fix things.
   Fixes happen back in implementation, as normal commits, so they get
   re-reviewed.

## Run the three lenses in parallel, not optionally

The standard advice treats fresh-context subagents as a nice-to-have. On Opus
4.8 make them the default. Spawn one subagent per lens, each in its own
context, each given only the diff and the plan, all at once. Three deep scoped
passes beat one shallow broad pass, and running them in parallel costs you
wall-clock nothing over running one. Full checklists live in
[../templates/REVIEW-CHECKLIST.md](../templates/REVIEW-CHECKLIST.md).

### Lens 1 - Correctness and robustness

Race conditions and concurrent writes. Partial-failure handling (the upload
succeeded, the enrichment failed, what is persisted). Retry logic and
idempotency. N+1 queries and missing indexes. New enum or status values traced
through every switch and allowlist, not just changed files. Resource leaks. And
test integrity: assertions weakened, tests skipped or deleted, outputs
hardcoded, errors swallowed to get green.

### Lens 2 - Security and trust boundaries

Every place external input crosses into the system. Validation of actual
content versus client-supplied metadata. Injection, including prompt injection
wherever model output or fetched web content feeds another operation. Authz on
every new route, not just the happy-path one. Secrets in diffs, logs, and error
messages. New dependencies verified on the registry by exact name (a
hallucinated package name that installs successfully is the dangerous case).

### Lens 3 - Plan conformance and completeness

The diff against the plan, both directions. Everything in the plan present, or
explicitly deferred with the plan updated. Nothing in the diff absent from the
plan. Stated non-goals still untouched. New helpers that duplicate code already
in the repo (a codebase-wide search the implementer always skips). Docs and
context file updated if behavior they describe changed.

## Refute every high finding

This is the patch that matters most. A single reviewer's finding is one
agent's opinion, and Opus 4.8 generates more plausible-but-wrong opinions than
the top tier. Before any high severity finding reaches you, send it to a
separate agent whose only instruction is to refute it:

> Here is a claimed defect: file, line, and the failure scenario. Try to prove
> it is a false positive. Default to "false positive" unless the evidence for
> the defect is concrete and reproducible.

One refuter is the minimum. For high-stakes changes, use three and take the
majority, each with a slightly different angle (does it actually reproduce, is
the threatened code path even reachable, does an existing guard already cover
it). A finding that survives a refuter prompted to kill it is worth your
attention. A finding that does not was going to waste it. This inverts the
default posture from "accept unless disproven" to "discard unless confirmed,"
which is the correct posture for a model that is confidently wrong more often
than the top tier.

## Output

Each surviving finding: severity, file and line, and a one-sentence failure or
exploit scenario. A finding without a concrete scenario is a style opinion;
downgrade it to low. You, the human, read the surviving reports. That reading
is the gate. Agents reviewing agents with no human in the loop is how
confidently wrong code ships.

## Closing the loop

The return path needs the same discipline as the review. An implementing agent
handed a findings list will agree with every item, including the false
positives that slipped past the refuter, and "fix" correct code. So for each
finding, the implementing session first reproduces or independently confirms
the defect (file, line, and the failing scenario) before changing anything.
Findings it cannot confirm get answered with evidence and returned to you to
arbitrate. Blanket acceptance of all findings is itself a red flag.

Next: [05 - QA](05-qa.md)
