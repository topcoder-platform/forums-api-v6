# forums-api-v6 — Secrets and certificate management

Forums data access and cross-domain resource or identity reads use separate database bindings. Check each affected dependency after rotating credentials. Preserve broker or Bus authentication for watch notifications.

## Rotation and verification

ECS resolves configured Parameter Store or Secrets Manager references using the execution role at task launch. The task role governs AWS requests made by application code. Review the binding and custodian of each value before rotation. A replacement task resolves launch-time secret bindings. Stage compatible key or CA overlap where the protocol supports it, deploy through the normal workflow, verify the affected dependency and only then retire the old version.

For TLS, identify the termination point for each affected connection. Record the certificate identifier, expiry, issuer or CA version and renewal owner. Validate a fresh handshake after rotation. Keep private keys, parameter values and connection strings in their managed stores.

Attach the approved rotation record, UTC change time and post-change verification to the restricted audit case. The rotation interval and next due date require the custodian’s current record.

## References and evidence

- [deploy/release.py](../deploy/release.py) · [deploy/MIGRATION.md](../deploy/MIGRATION.md)
- [src/auth/guards/token-roles.guard.ts](../src/auth/guards/token-roles.guard.ts)
- [Production target selection](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/deploy/prod.json)
- [Restricted infrastructure evidence](https://github.com/topcoder-platform/v6-services-iac/blob/dee28e8a34b08f5c049c863f49560f96f01b7ae7/services/forums-api-v6/deploy/prod-baseline.json)
