# 07 - Context Hygiene

Every agent works inside a context window, and everything in the session spends
it: files read, command output, your corrections, the agent's own dead ends.
The window filling up is not the problem. The problem is that quality degrades
long before the window is full. The agent starts forgetting constraints stated
an hour ago, re-reading files it already read, and contradicting decisions it
already made. There is no error message for this. It just gets quietly worse.

## Treat context as a budget

The context window is not a transcript, it is a budget. A 5,000-line log paste,
an unscoped "read the whole repo," or three failed attempts left in the
conversation are all withdrawals. A session that spends carelessly runs out of
quality in the middle of the task.

Spend less in the first place:

- **Exploration goes in subagents** or a separate session. "Find every caller
  of X" can burn ten files' worth of context. Only the one-line answer needs to
  come back.
- **Read scoped, not whole.** Point the agent at the function, not the file.
  The file, not the directory.
- **Do not paste what you can reference.** Big logs and stack traces go in a
  file the agent reads selectively.
- **Failed attempts are toxic residue.** After a reset-and-retry, the failed
  attempts are still in context, degrading the next attempt. That is a signal
  to reset the session, not just the branch.

## The rule, and why the 1M window changes it

The classic guidance is the 40% rule: when context usage passes about 40%,
reset deliberately at the next clean boundary, rather than waiting for the tool
to force a summary near the limit. That logic still holds. Degradation starts
well before the limit, a clean reset needs headroom, and acting early lets you
pick the boundary instead of having one picked for you.

Opus 4.8 ships with a 1M token window, and that changes how you should read the
percentage. 40% of 1M is 400,000 tokens, which is an enormous amount of
accumulated session before you reset, and the large window actively tempts you
to skip the reset because "there is plenty of room left." Two adjustments:

1. **The percentage is a worse proxy on a big window, not a better one.** A
   model can be deep into context rot at 30% of a 1M window. Treat the symptoms
   below as the real trigger and the percentage as a backstop, not the other
   way around.
2. **Lower the auto-compact threshold so the backstop fires earlier.** Set
   `CLAUDE_AUTOCOMPACT_PCT_OVERRIDE` to a smaller value (for example 40 or 50)
   so the tool's forced summary does not wait until you are near the limit and
   already working with a degraded agent.

## Watch for rot regardless of the number

Reset at any usage level when you see these:

- The agent re-reads files it already read this session.
- It re-asks questions you answered.
- It contradicts a decision recorded earlier in the same session.
- It forgets a constraint from the context file or plan.
- Its plan for the next step has quietly drifted from the plan document.

Two of these in short order means the session is done. Write the handoff,
clear, reseed. On the 1M window these symptoms, not the percentage, are your
primary signal.

## Compact or clear

| | Compact (summarize in place) | Clear or fresh session |
|---|---|---|
| When | Mid-task, working state is not written down anywhere yet | Between tasks or phases, or after dead ends polluted the session |
| What survives | A summary the tool writes (lossy, partly out of your control) | Only what is in your artifacts: plan doc, handoff note, commits |
| Risk | Summary silently drops a constraint or decision | You forgot to write something down before clearing |

Rule of thumb: if the plan document and a handoff note capture everything worth
keeping, clear. A fresh session seeded from artifacts beats a compacted one.
Compaction is for when they do not yet.

Before either, write the state down. Fill in
[../templates/SESSION-HANDOFF.md](../templates/SESSION-HANDOFF.md): current
step, decisions made, next action, open questions. Same artifact contract as
every phase. If the state is not written down, it does not survive the reset.

## Claude Code specifics

Verified against https://code.claude.com/docs at time of writing. These change,
so re-check them.

- **`/context`** shows current usage as a breakdown. This is the ground-truth
  number, but per the section above, do not let a comfortable percentage on the
  1M window override the rot symptoms.
- **`/compact`** summarizes in place and accepts focus instructions. Use them:
  `/compact preserve the plan decisions, the current step, and the failing test
  output`. A persistent `# Compact instructions` section in CLAUDE.md applies to
  every compaction, including automatic ones.
- **`/clear`** starts fresh and is non-destructive. The old conversation stays
  under `/resume`. Reseed by pointing the new session at the committed plan and
  the handoff note.
- **Auto-compact** fires near capacity by default. Lower it with
  `CLAUDE_AUTOCOMPACT_PCT_OVERRIDE` as above.
- A **custom status line** can display live usage. The status line input
  includes a `context_window.used_percentage` field. Setup:
  https://code.claude.com/docs/en/statusline

Next: [08 - Failure modes](08-failure-modes.md)
