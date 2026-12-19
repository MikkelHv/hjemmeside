# Handoff contract

## Inputs

Read [portfolio context](../CONTEXT.md), the current task's issue or PR, the relevant current source and the [handoff template](../_templates/handoff.md). Recheck branch heads and hosting status; do not assume an old status file is current.

## Process

At a natural boundary record the user outcome, current branch and revision, verified evidence, authorization and constraints, remaining risks, next owner and one concrete next action. Link to authoritative records instead of copying their contents. Keep private information and secrets out of this public repository.

## Output

A concise dated handoff in the appropriate issue or PR, or in a private work record when it contains private information. No handoff resets an account quota or starts work by itself.

## Example

The [context rollout example](examples/context-rollout.md) demonstrates a dated handoff. It is historical; inspect the linked PR for the current state.

## Check

A fresh reader must be able to find the goal, user constraints, current source, exact revision, evidence and next step without the prior chat. Check local links and explicitly identify stale or unavailable information before acting. Run only the checks relevant to the change; application builds and deployments require their normal authorization and environment.
