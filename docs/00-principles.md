# 00 - Principles: Capability and Structure Are Substitutes

## The thesis

The top tier model produces good work because it can hold a lot in its head
at once. It tracks every constraint you gave it, notices when its own
assumption was wrong, considers several approaches before committing, and
tells you when you are about to do something dumb. None of that is magic. It
is capability, and capability is expensive.

Run a notch below the top, on Opus 4.8, and you lose a slice of that. The
mistake is to conclude you have lost the quality. You have not. You have lost
the part the model was doing silently in its head, and you can move that work
out of its head and into the structure around it. A second agent checks the
first. Several approaches get generated separately instead of in one pass. A
refuter argues against every confident claim. More thinking budget gets spent
where judgment matters.

Capability and structure are substitutes. Where you cannot buy capability,
you buy structure. That is the entire repo.

## Why no personas

Telling a model it is a "senior engineer" or a "QA lead" has negligible, and
sometimes negative, effect on accuracy. The well-known role-based setups do
not work because of the costume. They work because of three things hiding
underneath it:

1. **Scoped rubrics.** Each pass looks for one class of problem. Scope creep
   is a different search than race conditions.
2. **Separate passes.** Review happens in a different pass, ideally a
   different context, than implementation, so the reviewer is not anchored on
   the implementer's reasoning.
3. **Constrained actions.** A pass that can only read and comment behaves
   differently from one that can rewrite the code.

This repo keeps those three and states them directly. Every "role" becomes a
named lens: a checklist, a scope, and a rule about what the pass may modify.

## Why a fixed loop

An agent told "build feature X" makes dozens of silent decisions about scope,
architecture, error handling, and tests. The failure is not that it cannot
make them. It is that they are made implicitly, in the middle of writing
code, where you cannot see or veto them. This hurts more on Opus 4.8 than on
the top tier, because the slightly weaker model makes slightly more of those
silent calls wrong.

The loop forces decisions to the surface at the cheapest moment to change
them. Scope surfaces in planning, before code exists. Architecture surfaces
in the plan document, where a fix costs a sentence. Correctness surfaces in
review, before merge. "Works on the happy path but the UI is broken" surfaces
in QA, with a screenshot, before a user sees it.

## Why small scope

Parallel multi-agent fleets are real, but they solve a problem most
developers do not have and import problems most do not want: merge
coordination, context fragmentation, and reviewing more code than you can
read. On one to three repos the bottleneck is not agent throughput. It is
your review bandwidth. Every phase here produces a short artifact sized to be
actually read by a human. The optional fan-out in
[09-high-stakes-mode.md](09-high-stakes-mode.md) exists for the rare change
that justifies the extra coordination cost, and it is opt in.

## The contract

Every phase follows the same contract:

- **Input:** a written artifact from the previous phase.
- **Output:** a written artifact for the next phase.
- **Gate:** a human reads the artifact before the next phase starts.

If a phase has no artifact, it did not happen. "I reviewed it" with nothing
written down is not a review.

Next: [01 - Context files](01-context.md)
