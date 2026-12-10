# forums-api-v6 — Authentication and authorization

## Trust decision

Human moderation requires the administrator role. Machine moderation requires moderate:forums. Challenge eligibility, forum role and locks still govern other operations according to the effective topic.

## Verification

For an authorized test identity, compare the requested operation, caller class and target resource with the policy in the linked implementation. Verify an allowed case and the corresponding denial in a controlled environment. Retain the policy revision and outcome. Omit credentials, raw claims and personal identifiers from audit evidence.

## References and evidence

- [src/auth/guards/token-roles.guard.ts](../src/auth/guards/token-roles.guard.ts) · [src/forums/moderation.controller.ts](../src/forums/moderation.controller.ts)
- [src/auth/guards/token-roles.guard.spec.ts](../src/auth/guards/token-roles.guard.spec.ts)
- [Data flow and classification](runbook-04-data-classification.md)
