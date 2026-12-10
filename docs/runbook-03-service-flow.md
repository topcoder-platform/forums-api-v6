# forums-api-v6 — Service flow

## Processing sequence

1. Resolve the effective topic and challenge context. Apply access, lock and moderation policy before persisting a post or topic change.
2. After commit, identify eligible watchers and request notifications. An email failure needs separate reconciliation from the original post transaction.

## Failure at the boundary

On a report of missing mail, check whether the post committed and whether the watcher remained eligible. Recreating the post can duplicate content.

Compare post commit time, effective topic visibility and watcher selection before checking Bus delivery. Keep private post text and ban details out of the incident channel.

## References and evidence

- [src/forums/forums-access-policy.service.ts](../src/forums/forums-access-policy.service.ts) · [src/forums/posts.controller.ts](../src/forums/posts.controller.ts) · [src/forums/event-bus.service.ts](../src/forums/event-bus.service.ts)
- [L1 troubleshooting guide](runbook-09-l1-troubleshooting.md)
