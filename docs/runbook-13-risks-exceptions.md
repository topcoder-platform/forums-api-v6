# forums-api-v6 — Known risks and security exceptions

## Operational risk

On a report of missing mail, check whether the post committed and whether the watcher remained eligible. Recreating the post can duplicate content.

## Exception status

Formal acceptance requires the restricted Security exception register. No approval identifier, expiry or residual-risk sign-off for this scenario was established by this source review.

## Accountability

The service owner tracks mitigation and closure evidence. Security maintains any formal acceptance, affected environment and artifact, compensating control, review date and expiry. Confirm current status in that register for the audit period.

## References and evidence

- [src/forums/forums-access-policy.service.ts](../src/forums/forums-access-policy.service.ts) · [src/forums/posts.controller.ts](../src/forums/posts.controller.ts)
- [README.md](../README.md)
- [Vulnerability and patch management](runbook-12-vulnerability-patch-management.md)
