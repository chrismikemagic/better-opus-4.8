# Plan: <title>

Date: <YYYY-MM-DD>
Author: <you> + <agent/model>
Status: draft | approved | shipped

## Problem

<What is wrong or missing, in plain terms. Two or three sentences.>

## Non-goals

This change will NOT:

- <thing it will not do>
- <thing it will not do>
- <thing it will not touch>

## Premises

Falsifiable claims this plan depends on. Each must be verified by a fresh agent
that has not seen this plan's reasoning (a subagent, or a clean session given
only the premise and the code). Mark each.

- [ ] <premise> -> confirmed/refuted at `file:line`
- [ ] <premise> -> confirmed/refuted at `file:line`
- [ ] Library/API: we are on `<lib> <version>` and `<API we need>` exists in it
      -> confirmed/refuted against current docs

Do not move past draft with any premise unverified or refuted.

## Approaches considered

Generate these as independent drafts, then judge. Do not let one pass invent
all three.

### Approach A - <framing, e.g. simplest>
<sketch, tradeoffs>

### Approach B - <framing, e.g. most robust>
<sketch, tradeoffs>

### Approach C - <framing, e.g. most reuse / smallest diff>
<sketch, tradeoffs>

**Judge / pick:** <which one, why, and which ideas from the others to graft in.>

## Design

<The chosen approach in enough detail to implement. Name existing code to reuse
so the implementer does not write a duplicate. A data-flow or state diagram here
is worth the few minutes.>

## Failure modes

- Partial failure: <what happens, what is persisted>
- Retry / idempotency: <behavior>
- Concurrent access: <behavior>
- Empty / oversized / invalid input: <behavior>

## UI states (if applicable)

- Empty: <>
- Loading: <>
- Error: <>
- Success: <>
- Narrow viewport: <>

## Test plan

- <case> at <unit/integration/e2e> level, proves <which failure mode>
- <case> at <level>, proves <what>

## Steps

1. <step> (own commit, references this plan)
2. <step>
3. <step>

## Retro (fill after shipping)

- Premises that turned out wrong: <>
- Not in the plan but should have been: <>
- What the agent repeatedly misunderstood: <>
- Routing: -> context file line, or -> plan template line
