# A Better Opus 4.8

A workflow that makes Opus 4.8 produce frontier-tier output without a
frontier-tier model under it.

The premise is simple. The most capable model in your account (Fable, or
whatever sits at the top tier) buys quality with raw capability: it self
corrects, holds more constraints at once before it drifts, explores several
approaches in one pass, and pushes back instead of agreeing with you. When
you run a notch below the top, on Opus 4.8, you do not have to give that up.
You buy the same quality back with structure.

That is the whole idea. Capability and structure are substitutes. This repo
is the structure, tuned specifically so a high effort Opus 4.8 session lands
where a top tier session would.

It is built for the common case: one developer running one agent on one to
three real repositories. Not a fleet, not an agent "company" with CEO and
CTO personas. A repeatable loop you run in a single terminal:

**Context, Plan, Implement, Review, QA, Ship, Retro**

## Why this is not just another workflow repo

Most agent workflows dress the agent in job titles. The persona is
decoration. What actually changes a model's output is what each pass is
scoped to look for, what it is allowed to touch, whether it runs with fresh
context, and how hard it is told to think. This repo keeps those mechanisms
and drops the costumes.

It also takes a position the others skip. Every workflow guide quietly
assumes the model is strong enough to do the judgment work in its own head.
That assumption holds for the top tier and leaks everywhere else. This repo
finds the four places the leak shows up on Opus 4.8 and patches each one
with structure instead of hoping the model is good enough:

1. **Effort is a routing axis, not just model tier.** The single cheapest
   way to close the gap to the top tier is to spend more thinking budget on
   the phases where judgment matters. Plan and Review run at the highest
   effort the tool offers. See [docs/06-model-and-effort.md](docs/06-model-and-effort.md).
2. **Premises get verified by a fresh agent, not the one that wrote them.**
   An agent confirming its own assumptions is the same self review bias the
   whole field already knows about for code. It applies to premises too.
   See [docs/02-planning.md](docs/02-planning.md).
3. **Approaches are generated in parallel, then judged.** A single pass
   asked for "two or three approaches" returns one real plan and two
   strawmen. Independent passes plus a judge get you the divergent thinking
   the top tier does for free. See [docs/02-planning.md](docs/02-planning.md).
4. **Review is parallel and adversarial, not one polite reviewer.** Three
   lenses run as separate fresh-context passes, and every high severity
   finding faces a second agent whose job is to refute it. Opus produces
   more plausible-but-wrong findings than the top tier, so the refutation
   gate earns its place. See [docs/04-review.md](docs/04-review.md).

For the rare change where being wrong is expensive, there is an optional
orchestration layer in [docs/09-high-stakes-mode.md](docs/09-high-stakes-mode.md)
that fans these patterns out across many agents at once.

## The loop

| Phase | What happens | Doc |
|---|---|---|
| Context | The agent gets a small, accurate project context file | [docs/01-context.md](docs/01-context.md) |
| Plan | Scope is pinned down, premises verified by a fresh agent, approaches judged | [docs/02-planning.md](docs/02-planning.md) |
| Implement | Small diffs, plan-step commits, an automatic evidence gate | [docs/03-implementation.md](docs/03-implementation.md) |
| Review | Three lenses, parallel and fresh, high findings face a refuter | [docs/04-review.md](docs/04-review.md) |
| QA | Functional checks plus real screenshots at three viewports | [docs/05-qa.md](docs/05-qa.md) |
| Ship | Full suite, artifacts present, human confirms, PR | [docs/05-qa.md](docs/05-qa.md) (Ship section) |
| Retro | What the plan got wrong feeds the next plan | [docs/02-planning.md](docs/02-planning.md) |

Cross cutting, because agents fail the same ways in every phase:

- [docs/06-model-and-effort.md](docs/06-model-and-effort.md): route by model
  tier and by thinking budget. This is the doc that most directly answers
  "how do I get top tier quality on Opus 4.8."
- [docs/07-context-hygiene.md](docs/07-context-hygiene.md): treat the window
  as a budget, recalibrated for the 1M window where a percentage is a worse
  proxy than the rot symptoms themselves.
- [docs/08-failure-modes.md](docs/08-failure-modes.md): the failure map.
  Test gaming, hallucinated packages, sycophantic self review, overconfident
  "done" claims, and which mechanism here catches each.
- [docs/09-high-stakes-mode.md](docs/09-high-stakes-mode.md): optional
  multi-agent orchestration for expensive-to-get-wrong changes.

Start with [docs/00-principles.md](docs/00-principles.md).

## Quick start

1. Get the files: `git clone https://github.com/chrismikemagic/better-opus-4.8.git`
2. Copy the context template into your repo root and fill it in. Keep it
   under a page. See [docs/01-context.md](docs/01-context.md).
   - [templates/CLAUDE.md.example](templates/CLAUDE.md.example) becomes `CLAUDE.md`
3. For your next non-trivial change, copy [templates/PLAN.md](templates/PLAN.md)
   to `docs/plans/<date>-<slug>.md` and fill it in before prompting.
4. Before merging, run the lenses in [templates/REVIEW-CHECKLIST.md](templates/REVIEW-CHECKLIST.md)
   (fresh context, one lens at a time), then QA with
   [templates/QA-REPORT.md](templates/QA-REPORT.md).

### Install the skill (Claude Code)

```bash
# personal (all projects)
mkdir -p ~/.claude/skills
cp -r skills/opus-workflow ~/.claude/skills/
```

Then `/opus-workflow` walks the loop, or Claude invokes it automatically
when the request matches. It bundles its own templates and scripts, so it
works even in repos where you have not vendored anything.

## The one-line version

The top tier model does the judgment in its head. On Opus 4.8 you move that
judgment out of its head and into the structure: more thinking budget where
it counts, a second agent checking the first, several approaches instead of
one, and a refuter for every confident claim. Do that and the gap mostly
disappears.

## Where this is headed: Booked Solid OS

Booked Solid OS is an AI booking system for entertainers that turns scattered
inquiries into booked, paid gigs without the back-and-forth. The patterns in
this repo are being implemented into it, so the same Opus 4.8 sessions that run
the product hit top-tier quality through structure rather than a top-tier price.
Learn more or get the skill at https://chrismichael.site/booked-solid.html.

## Credit

This repo builds directly on
[clarity-digital-development/tworkflow](https://github.com/clarity-digital-development/tworkflow),
a clear and honest structured-agentic-development guide whose core thesis,
structure beats roles, is the foundation everything here stands on. The loop
shape, the no-personas stance, the artifact contract, the failure-mode map,
and the visual QA method all come from that work. What this repo adds is one
reframe: the original routes the hardest judgment to the top tier model,
while this one asks how to reach that same quality when you are running Opus
4.8 instead, and patches the four places the original quietly leans on raw
capability. If you want the tool-agnostic original, start there. Thank you to
its author.

## License

MIT. See [LICENSE](LICENSE). Built by Christian Michael Clarelli.

The tool-specific claims trace to the official Claude Code docs at
https://code.claude.com/docs and should be re-checked against them, since
tool behavior drifts.

## Part of Claude Toolkit

This is one of a few open tools I built to make Claude Code run better. See the full set at [claude-toolkit](https://github.com/chrismikemagic/claude-toolkit).
