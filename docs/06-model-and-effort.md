# 06 - Model and Effort

> Claude Code on Anthropic models only. If you use another stack, the general
> principle still transfers: spend your largest thinking budget on planning and
> review judgment, and the least on mechanical execution. The specific commands
> below are Claude Code.

Model lineups, versions, and prices change. This doc names aliases, which track
the current recommended model in each tier, rather than version numbers. Run
`/model` with no argument to see what your account offers today, and check
https://code.claude.com/docs for current behavior.

## Two axes, not one

Almost every model-routing guide treats this as a single decision: which model.
That misses the cheaper lever. Output quality is set by two axes:

1. **Model tier.** How capable the underlying model is.
2. **Effort, the thinking budget.** How much reasoning the model spends before
   it answers.

The top tier model is strong on both at once. When you run a notch below, on
Opus 4.8, you can hold quality by pushing the second axis up where it counts.
A high effort Opus 4.8 plan is much closer to a top tier plan than a default
effort one. This is the single cheapest move in the whole repo, and it is the
one the original workflow guides leave out.

## The model tiers

| Alias | Tier | Use in this workflow |
|---|---|---|
| `fable` | Most capable (Mythos class, above Opus) | The hardest planning and the highest-stakes reviews, when you have it and the stakes justify it |
| `opus` | Most capable Opus | The default top of this workflow: heavy implementation, complex review, hard planning |
| `sonnet` | Balanced daily driver | Routine implementation, most coding |
| `haiku` | Fast and efficient | Mechanical tasks: renames, formatting, exploration and search subagents |
| `opusplan` | Opus in plan mode, Sonnet on execution | The plan-then-implement boundary, automated |
| `best` | The most capable model your account has | Set and forget top tier |
| `default` | Recommended for your account | Fine if you do not want to think about it |

This repo is written assuming `opus` (Opus 4.8) is your working top tier. The
whole point is that you do not need to reach for `fable` on every hard task to
get top-tier results.

## The effort axis

Claude Code exposes a thinking budget you control with `/effort`. Opus 4.8
defaults to a high effort level, and `xhigh` is available for hard work. Higher
effort means more reasoning per turn: better planning, deeper review, fewer
silent wrong calls. It costs latency and tokens, so you spend it where judgment
lives and pull it back where the work is mechanical.

| Phase | Model | Effort | Why |
|---|---|---|---|
| Plan | `opus` | `xhigh` | Decisions are cheapest to change here and capability compounds. Max budget. |
| Premise verify | `opus` (fresh subagent) | high | A focused confirm-or-refute pass, judgment but narrow. |
| Approach drafts | `opus`, parallel | high each | Several independent passes, then judge. |
| Implement, routine | `sonnet` | default | Mechanical execution does not need the budget. |
| Implement, hard step | `opus` | high to `xhigh` | Spend it only on the steps the plan flagged as hard. |
| Review, three lenses | `opus`, parallel | `xhigh` | Reviewing is judgment work. Do not economize here. |
| Review, refuters | `opus` | high | Adversarial verification of high findings. |
| QA | `sonnet` | default | The methodology does the work. |
| Exploration subagents | `haiku` | low | Searching a codebase does not need a frontier model or a big budget. |

The shape to remember: tier and effort both peak at Plan and Review, both
bottom out at exploration, and implementation sits in the middle and spikes
only for the hard steps. That allocation is how Opus 4.8 spends its way to
top-tier output on the phases that decide quality.

## When to still reach for fable

Routing to `xhigh` Opus covers the large majority of hard work. Keep `fable`
for the genuinely exceptional case: a planning problem so ambiguous or
multi-step that even a maxed-out Opus plan feels thin, or a review where being
wrong is very expensive and you want the strongest possible second read. That
is a deliberate escalation for a specific task, not your everyday default. The
gotcha below is why the everyday-default part matters.

## How to switch

In order of precedence:

1. `/model <alias|name>` mid-session, or `/model` for the picker.
2. `/effort <level>` for the thinking budget.
3. `claude --model <alias|name>` at launch.
4. `ANTHROPIC_MODEL` environment variable.
5. `model` field in your settings file.

**Gotcha:** in recent Claude Code versions, choosing a model in the `/model`
picker saves it as your default for new sessions. Press `s` in the picker to
use it for the current session only. Otherwise one `fable` session quietly
becomes your everyday default and the routing falls apart.

## Make the routing durable with subagents

Manual switching does not survive a busy session. Subagent markdown files in
`.claude/agents/` accept model and effort settings in frontmatter. Define them
once and the right configuration runs every time:

- An `explore` subagent pinned to `haiku` at low effort.
- A `review` subagent pinned to `opus` at `xhigh`, read only.
- A `premise-check` subagent pinned to `opus`, given only premises and code.

That is how the table above becomes automatic instead of something you
remember to do.

## Fast mode

Fast mode for Opus 4.8 is a research preview that runs the same Opus model with
faster output, not a smaller model. It does not lower capability, so it is safe
for any phase. Toggle it with `/fast`. It changes speed, not quality, so it is
orthogonal to everything in this doc.

## Fable notes (verify against current docs)

- Requires a recent Claude Code version. If `fable` does not appear in your
  picker, run `claude update`.
- Not available under zero-data-retention configurations.
- Runs with additional safety classifiers. A flagged request can cause Claude
  Code to re-run on Opus with a notice. `/model fable` switches back.

Next: [07 - Context hygiene](07-context-hygiene.md)
