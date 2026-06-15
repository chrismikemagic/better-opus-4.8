# Review Checklist

Run each lens as a separate read-only pass in fresh context. In Claude Code, one
subagent per lens, all in parallel, each given only the diff and the plan. See
[../docs/04-review.md](../docs/04-review.md).

Output format for every finding:

`[HIGH|MED|LOW] file:line - finding. Scenario: <one sentence failure/exploit>.`

No concrete scenario means it is a style opinion. Downgrade to LOW.

Every HIGH finding must then survive a refuter (a separate agent told to prove
it is a false positive, defaulting to false positive). Discard HIGH findings the
refuter kills.

---

## Lens 1 - Correctness and robustness

- [ ] Race conditions and concurrent writes.
- [ ] Partial-failure handling: one step succeeds, the next fails, what is
      persisted and is it consistent.
- [ ] Retry logic and idempotency.
- [ ] N+1 queries, missing indexes, accidental full scans.
- [ ] New enum or status values traced through every switch and allowlist, not
      just changed files.
- [ ] Resource leaks (connections, file handles, listeners).
- [ ] Error paths leave valid state, not half-written data.
- [ ] Test integrity: any assertion weakened, any test skipped or deleted, any
      expected value changed, any error swallowed to get green. Each must be
      justified by the plan or it is a finding.
- [ ] Would each new test still pass if the feature were broken? If yes, the
      test proves nothing.

## Lens 2 - Security and trust boundaries

- [ ] Every external input validated by actual content, not client-supplied
      metadata.
- [ ] Injection: SQL, command, and prompt injection wherever model output or
      fetched content feeds another operation.
- [ ] Authz on every new route and action, not just the happy path.
- [ ] Secrets absent from diffs, logs, and error messages.
- [ ] Every new dependency verified: exact name on the registry, correct repo
      link, maintained. A name that installs but is not what you meant is the
      dangerous case.

## Lens 3 - Plan conformance and completeness

- [ ] Everything in the plan is present, or explicitly deferred with the plan
      updated.
- [ ] Nothing in the diff is absent from the plan.
- [ ] Stated non-goals are untouched.
- [ ] Every new helper checked against the codebase: did something already do
      this.
- [ ] Docs and context file updated if behavior they describe changed.
- [ ] Diff file list contains no surprise files.
