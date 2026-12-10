# forums-api-v6 — L1 troubleshooting guide

## Initial triage

1. Record the UTC onset, affected operation, observed status and scope of impact. Identify the last successful request or event without collecting its payload.
2. Compare desired and running ECS task counts, deployment events and the latest task probe for `/v6/forums/health`. Determine whether the first failure coincided with a new task revision.
3. Compare post commit time, effective topic visibility and watcher selection before checking Bus delivery. Keep private post text and ban details out of the incident channel.

## Post saved without a watcher notification

On a report of missing mail, check whether the post committed and whether the watcher remained eligible. Recreating the post can duplicate content.

If the affected state remains ambiguous, escalate to the service on-call with the revision, time window, correlation reference and dependency observations. Route suspected disclosure or incorrect authorization to Security through the restricted incident channel. Leave write retries, replay and rollback with the incident owner.

## Read-only ECS triage

With the production account and region selected, obtain the cluster and service from the linked target. This query returns rollout counts without fetching task environment values.

```bash
aws ecs describe-services --cluster "$ECS_CLUSTER" --services "$ECS_SERVICE" \
  --query 'services[].{desired:desiredCount,running:runningCount,pending:pendingCount,deployments:deployments[].[status,rolloutState,runningCount,desiredCount]}'
```

A healthy primary deployment with continuing business failures directs the investigation to the request or consumer path. Repeated task starts or a failed rollout directs it to the service events, stopped reason and application log stream.

## References and evidence

- [Production task probe](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/deploy/prod-healthcheck.json)
- [src/forums/forums-access-policy.service.ts](../src/forums/forums-access-policy.service.ts) · [src/forums/posts.controller.ts](../src/forums/posts.controller.ts) · [src/forums/event-bus.service.ts](../src/forums/event-bus.service.ts)
- [Logging and monitoring](runbook-08-logging-monitoring.md)
- [Deployment and rollback](runbook-10-deployment-rollback.md)
- [Production target selection](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/deploy/prod.json)
