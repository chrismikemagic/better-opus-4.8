# 02 - Planning

Code is the most expensive place to discover a scope mistake. Planning moves
that discovery into a document, where fixing it costs a sentence. This is also
the phase where the gap to the top tier is widest, so it is where this repo
adds the most structure.

## When to plan

- **Trivial** (typo, copy change, dependency bump): no plan. Just do it.
- **Small** (single-file bugfix, isolated function): a one-paragraph plan in
  the prompt. What changes, what proves it worked.
- **Non-trivial** (multiple files, behavior change, feature, migration): full
  plan document. Use [../templates/PLAN.md](../templates/PLAN.md).

If you are unsure which bucket a task is in, that uncertainty is the signal.
Plan it.

## What a plan must pin down

1. **Problem statement and non-goals.** Agents over-deliver by default.
   Writing "this will NOT add caching, refactor auth, or touch the schema"
   prevents the most common scope creep.
2. **Premises.** Falsifiable claims the plan depends on. "The API already
   returns `updated_at`." "Sessions are stored server side." Every premise
   gets verified before implementation. How to verify them is the next
   section, and it is the part most workflows get wrong.
3. **Approach with real alternatives.** Two or three candidate approaches
   with honest tradeoffs and a stated reason for the pick. How to generate
   approaches that are actually distinct is covered below.
4. **Failure modes.** Partial failure, retry, concurrent access, empty or
   oversized input. Asking for a data-flow or state diagram here forces
   hidden assumptions into the open.
5. **Test plan.** What gets tested, at which level, and which cases prove the
   failure modes are handled.
6. **UI states** (if there is a UI): empty, loading, error, success, narrow
   viewport. Unspecified states get implemented as whatever is easiest, which
   is usually nothing.

## Verify premises with a fresh agent, not the one that wrote them

This is the first patch over a top-tier assumption. The standard advice is
"have the agent verify each premise against the code." The problem: the agent
that wrote "the API returns `updated_at`" is primed to confirm it. That is the
exact self review bias the field already accepts for code review, and it
applies to premises just as hard. The top tier model partly escapes it
through sheer capability. Opus 4.8 does not.

The fix is mechanical. Verify the premises in a separate context that never
saw the plan's reasoning:

- In Claude Code, hand the premise list to a subagent (its own context
  window) whose only job is to confirm or refute each premise against the
  code, citing file and line. It does not see why the plan wants the premise
  to be true.
- Without subagents, open a fresh session, paste only the premise list and
  the relevant paths, and ask it to verify.

Each premise comes back marked confirmed or refuted with a file and line. Do
not present a plan with unverified or refuted premises. Wrong premises are the
top cause of plans that fall apart mid-build, and a fresh agent catches them
that the author would have waved through.

Library and API claims are premises too. If the plan leans on a fast-moving
library, make its current API a premise and verify it against that version's
docs, not the model's training-time memory.

## Generate approaches in parallel, then judge

This is the second patch. A single pass asked for "two or three approaches"
tends to return one approach it actually believes in and two strawmen built
to lose. The top tier model diverges honestly in one pass. Opus 4.8 needs the
divergence forced.

Force it by generating the candidates independently:

- Spawn separate passes, each with a different framing, and do not let them
  see each other. Useful framings: the simplest thing that could work, the
  most robust thing, the one that reuses the most existing code, the one with
  the smallest diff.
- Then a separate judge pass scores the candidates on the plan's real
  criteria (correctness, blast radius, reversibility, fit with the codebase)
  and recommends one, grafting the best ideas from the runners up.

You, the human, read the judge's writeup and pick. The point is not
automation. It is that three genuinely independent drafts plus a judge give
you the solution-space coverage the top tier does in its head, and they expose
the tradeoff you would otherwise never have seen. For the heavy version of
this pattern, see [09-high-stakes-mode.md](09-high-stakes-mode.md).

## The planning conversation

Do not accept the first plan, even after the judge. One round of adversarial
questioning before approving is cheap and high value:

- "What is the strongest argument this is the wrong approach?"
- "Which premise, if false, breaks this plan?"
- "What is the smallest version of this that is still useful?"

That last question replaces what role-based systems call a "CEO review." You
do not need a persona to ask it.

## Claude Code specifics

- **Plan mode** puts Claude Code in a read-only research state: read, search,
  propose, but no edits until you approve. Cycle with Shift+Tab or start a
  session in it. This makes "no code until the plan is approved" mechanical
  instead of honor system.
- **Effort matters most here.** Run this phase at the highest effort the tool
  offers (`xhigh`). Planning is where extra thinking budget most directly
  substitutes for model tier. See [06-model-and-effort.md](06-model-and-effort.md).
- Save approved plans into the repo at `docs/plans/<date>-<slug>.md`. A
  committed plan survives compaction and session restarts, and the retro
  needs it.

## Retro: closing the loop

After shipping, spend five minutes comparing the plan to what happened. Which
premises were wrong. What was not in the plan but should have been. What the
agent repeatedly misunderstood. Each finding lands in one of two places: a
correction to the context file (recurring misunderstandings), or a new line
in the plan template (recurring blind spots). Small, and it compounds.

Next: [03 - Implementation](03-implementation.md)
