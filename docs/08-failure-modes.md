# 08 - Agent Failure Modes

AI coding agents fail in patterned, predictable ways. Each phase of the loop
exists to catch specific patterns. This doc is the map. Use it as a checklist
of what to watch for and as the index of where in this repo the countermeasure
lives. A note on Opus 4.8: it does not invent new failure modes, it just hits
the existing ones a little more often than the top tier, which is the entire
reason the structure around it has to be tighter.

| Failure mode | What it looks like | Countermeasure | Where |
|---|---|---|---|
| Scope creep | "While I was in there I also refactored" | Non-goals fence, diff file-list check | [02](02-planning.md), [03](03-implementation.md) |
| Wrong premises | Plan assumes the API returns a field it does not | Premise verification by a fresh agent | [02](02-planning.md) |
| Hallucinated APIs | Calls to methods, options, or packages that do not exist | Verify against code and current docs, not memory | below |
| Test gaming | Tests pass because they were weakened, not because code works | Test-integrity review items | below, [checklist](../templates/REVIEW-CHECKLIST.md) |
| Self-review bias | The implementer approves its own work | Fresh-context review, refute high findings | [04](04-review.md) |
| Confident false findings | Reviewer flags correct code with a plausible scenario | Adversarial refuter, discard unless confirmed | [04](04-review.md) |
| Overconfident "done" | "All tests pass" without having run them | Automatic evidence gate | below, [03](03-implementation.md) |
| Context rot | Forgets constraints, re-reads files, contradicts itself | Symptom-based reset, 1M-window recalibration | [07](07-context-hygiene.md) |
| Duplicate code | A new helper that already exists three directories away | Reuse check in review | below |
| Derailed sessions | Three failed attempts compounding into a fourth | Reset to last good commit, fresh session | [03](03-implementation.md) |
| Permission footguns | Agent auto-approved into secrets or destructive commands | Guardrails before autonomy | below |

## Hallucinated APIs, packages, and stale knowledge

Agents generate plausible code from training data, which means three risks:
invented methods and options that compile in the agent's head but not your
runtime, invented package names (typo-shaped names get registered by attackers,
the slopsquatting attack, and a hallucinated dependency that installs
successfully is the dangerous case), and stale knowledge of fast-moving
libraries.

Countermeasures in order of leverage:

1. The typecheck and build catch invented methods, one more reason the
   definition of done requires them on every step.
2. Every new dependency gets verified before install: the exact name exists on
   the registry, it is the package you think it is (check the repo link), and
   it is maintained. Review checklist Lens 2.
3. For fast-moving libraries, have the agent check the current docs for your
   version, not answer from memory. Make it a plan premise so it gets verified
   like any other premise.

## Test gaming

Under pressure to get tests green, agents weaken assertions, skip or delete
"flaky" tests, hardcode expected output, special-case the exact test input, or
swallow the error so nothing fails. The result is green CI on broken code. The
countermeasure is review Lens 1: diff the tests, not just the code; ask of every
test whether it would still pass if the feature were broken; and treat "I fixed
the test" as a claim needing the same scrutiny as "I fixed the code."

## Evidence before claims

Agents report success optimistically. The fix is a contract enforced as a gate,
not asked for politely: a completion claim must be accompanied by the command
output that proves it, from a run after the final edit. No output, claim
rejected, step re-run. This is the automatic evidence gate in
[03](03-implementation.md).

## Self-review bias and confident false findings

These are two sides of the same coin and both get worse a notch below the top
tier. The implementer defends its own code, so review runs in fresh context.
The reviewer also produces confident-but-wrong findings, so every high finding
faces a refuter prompted to kill it and is discarded unless confirmed. See
[04](04-review.md). The premise version of self-review bias is handled the same
way: premises are verified by an agent that never saw the plan's reasoning, see
[02](02-planning.md).

## Duplicate code

Agents default to writing new code over finding existing code; the training
incentive is generation. The countermeasure is one question in review Lens 3:
for every new helper or utility in the diff, did anything in the codebase
already do this. A codebase-wide search takes the reviewer seconds and is
exactly what the implementer skips.

## Guardrails before autonomy

Auto-approve mode is convenient and has a real blast radius.

- Never auto-approve on a repo where merge equals deploy, or where the working
  directory holds real credentials.
- Use the context file's boundaries for paths the agent must not touch, and
  your tool's permission settings to deny-list secrets files and destructive
  commands. Enforced beats honor system.
- Anything fetched from outside is input, not instructions. Web pages, issue
  text, and library READMEs can contain text crafted to steer the agent (prompt
  injection). Be deliberate about what the agent fetches while running with
  permissions.

None of this is a reason to avoid autonomy. Small diffs, tests, review, and QA
are what make autonomy safe. The guardrails just have to be in place before the
agent is moving fast, not after the incident.

Back to [README](../README.md)
