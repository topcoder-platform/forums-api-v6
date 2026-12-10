# forums-api-v6 — Service overview

Owns forum topics, posts, reactions, watch state and moderation. Challenge access and effective topic permissions govern both retrieval and post-commit notifications.

CircleCI promotes an image digest to ECS. The production manifest identifies the service, task family and container-to-image mapping.

Reviewed against [`develop@4b2559b2`](https://github.com/topcoder-platform/forums-api-v6/tree/4b2559b236a0dcff59b71f720e9a40aefc98d610) and [`master@bb89c5e8`](https://github.com/topcoder-platform/forums-api-v6/tree/bb89c5e8bc93436fca0179598c85db4d5d9eafda) on 10 December 2026. The release job identifies the artifact deployed for a particular run.

## Runbook

- [Architecture diagram](runbook-02-architecture.md)
- [Service flow](runbook-03-service-flow.md)
- [Data flow and classification](runbook-04-data-classification.md)
- [API and Swagger reference](runbook-05-api-reference.md)
- [Authentication and authorization](runbook-06-authentication-authorization.md)
- [Secrets and certificate management](runbook-07-secrets-certificates.md)
- [Logging and monitoring](runbook-08-logging-monitoring.md)
- [L1 troubleshooting guide](runbook-09-l1-troubleshooting.md)
- [Deployment and rollback](runbook-10-deployment-rollback.md)
- [Backup, recovery and disaster recovery](runbook-11-backup-recovery-dr.md)
- [Vulnerability and patch management](runbook-12-vulnerability-patch-management.md)
- [Known risks and security exceptions](runbook-13-risks-exceptions.md)

## References and evidence

- [README.md](../README.md) · [.nvmrc](../.nvmrc)
- [Production workflow](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/.circleci/config.yml) · [Production target selection](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/deploy/prod.json) · [Production deployment job](https://app.circleci.com/workflow/cd6a288e-68ad-49b7-bf7c-727cf9a610ec/job/197bf4da-f5e7-4fae-aaed-b86f4bb4fffb) · [Merged production PR](https://github.com/topcoder-platform/forums-api-v6/pull/51)
