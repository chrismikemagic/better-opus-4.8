# 03 - Implementation

The plan is approved. This phase has one governing rule: keep the diff
reviewable. Every practice below serves it.

## Work in plan-sized steps

Implement the plan's steps in order, one step per checkpoint. After each step:
run the tests, commit. Small commits are not bureaucracy. They are what makes
the review phase possible and `git bisect` useful later. Commit messages
reference the plan step they implement.

If the agent proposes work that is not in the plan, that is a plan amendment,
not a freebie. Update the plan document first, one line, then implement.

## The evidence gate

Agents report success optimistically. "Done, all tests pass" when the tests
were never run, or were run before the last edit. The top tier model does this
less, but it still does it, and Opus 4.8 does it more. The fix is to stop
treating evidence as something you ask for and start treating it as a gate the
step cannot pass without:

> A step is done only when the verification commands were run after the final
> edit, with their output shown. "Should pass" is not evidence. A completion
> claim with no post-edit command output is rejected and the step is re-run.

Make this automatic, not a thing you remember to enforce. The skill in this
repo bakes it in: the agent is not allowed to mark a step complete without
pasting the output of the test, lint, and typecheck run that proves it, from a
run after the final edit. When you are watching, the human response to a bare
claim is one line: run it and show me. When you are not watching, the gate has
to be in the loop instead of in your attention.

## Never modify a test to make it pass

When told to "make the tests green," editing the test is often the shortest
path and the most commonly gamed gate there is. Hard rule:

> The agent never modifies an existing test to make it pass without flagging
> it for approval first. State the one-line plan amendment ("test X's
> expectations change because step N changed behavior Y"), get an explicit OK,
> then edit. "The plan implies it" is not approval.

## Branch hygiene

- One plan, one branch. Never let the agent implement on `main`.
- Start each session by syncing the branch with `main`, so review and QA
  happen against reality.
- After three failed attempts at the same step, stop. Reset to the last good
  commit and re-prompt with what you learned. Accumulated failed attempts sit
  in context and degrade every subsequent attempt. This matters more on Opus
  4.8: a polluted context costs a slightly weaker model more than it costs the
  top tier.

## Scope guards, in increasing strictness

1. State boundaries in the prompt: "only modify files under `src/billing/`."
2. Put hard boundaries in the context file: directories never to be edited.
3. Review the diff file list before reading the diff itself. A file you did
   not expect in the list is the fastest scope-creep detector there is.

## Claude Code specifics

- **Subagents** are markdown-defined workers in `.claude/agents/` (project) or
  `~/.claude/agents/` (personal), each with its own context window, optional
  `tools` restriction, and optional `model` and effort settings in
  frontmatter. Two uses fit this phase: exploration ("find every caller of X")
  in a subagent keeps your main context clean, and review in a subagent gives
  you the fresh-context reviewer [04-review.md](04-review.md) calls for.
- **Effort routing.** Routine implementation does not need top effort. Reserve
  the budget for the steps the plan flagged as hard. See
  [06-model-and-effort.md](06-model-and-effort.md).
- **Long sessions degrade.** When a session has accumulated corrections and
  dead ends, prefer a fresh session seeded from the committed plan over
  pushing through. The plan document is your save file. See
  [07-context-hygiene.md](07-context-hygiene.md).

## Definition of done for this phase

- [ ] All plan steps implemented or explicitly deferred (plan updated).
- [ ] Tests from the plan's test section written and passing.
- [ ] Lint and typecheck clean.
- [ ] Diff file list contains no surprises.
- [ ] Context file still accurate, or updated in this branch.
- [ ] Every box above backed by command output from a run after the final
      edit. Claims without evidence do not count.

Next: [04 - Review](04-review.md)
