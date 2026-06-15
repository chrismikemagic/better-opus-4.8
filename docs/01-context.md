# 01 - Context Files

Before any of the loop runs, the agent needs an accurate picture of the
project. That picture is a single context file at the repo root: `CLAUDE.md`
for Claude Code, `AGENTS.md` for tools that read that convention. It is the
standing prerequisite for everything else.

## Keep it under a page

A long context file is not a more helpful one. Everything in it is loaded on
every turn, so it spends context budget continuously, and the longer it is
the more of it the model quietly ignores. The discipline is the same as the
rest of this repo: small and accurate beats large and aspirational.

What belongs in it:

- **What the project is**, in two or three sentences.
- **Exact commands**: how to install, run, test, lint, typecheck. Real
  commands that work today, copied from a terminal, not from memory.
- **Boundaries**: directories and files the agent must not touch. Generated
  code, vendored code, secrets, anything where an edit is always a mistake.
  Honor-system boundaries are weaker than enforced ones, so back the
  important ones with your tool's permission settings too.
- **Conventions the code actually follows**: the test framework, the naming
  pattern, where new modules go. Describe what is true, not what you wish
  were true.
- **Known traps**: the thing that looks wrong but is intentional, the
  migration mid-flight, the one file that is generated and must not be hand
  edited.

What does not belong in it:

- Aspirational style guides nobody follows.
- Long architecture essays. If the agent needs to understand a subsystem, it
  can read the subsystem.
- Anything that changes per task. That goes in the plan document, not here.

## Compact instructions

Claude Code re-reads the root context file from disk after a compaction, so a
short `# Compact instructions` section in `CLAUDE.md` survives every reset and
steers what the summary keeps. Use it to name the things that must never be
dropped: the current plan decisions, the active constraints, the failing test
output. See [07-context-hygiene.md](07-context-hygiene.md).

## It is a living file

The retro at the end of the loop feeds this file. When the agent repeatedly
misunderstands the same thing, that misunderstanding becomes one line here.
That is how the context file gets accurate over time instead of rotting.

Templates: [../templates/CLAUDE.md.example](../templates/CLAUDE.md.example).

Next: [02 - Planning](02-planning.md)
