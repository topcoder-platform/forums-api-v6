# forums-api-v6 — Data flow and classification

## Personally identifiable information (PII)

**Participation and moderation.** Posts associate an author handle with their text. Watches, read state and moderation records can identify individual members, and IP-ban records contain IP addresses. Private posts and imported or user-entered text may also contain contact details. [schema.prisma](../prisma/schema.prisma)

**Notifications.** Watch delivery resolves eligible members’ email addresses. Keep recipient lists, moderation IPs, private post excerpts and member-specific reading history restricted, including during investigation of a missed notification. [forums-watch-notification.service.ts](../src/forums/forums-watch-notification.service.ts) · [forums-member-directory.service.ts](../src/forums/forums-member-directory.service.ts)

## Data in motion

Resolve the effective topic and challenge context. Apply access, lock and moderation policy before persisting a post or topic change. After commit, identify eligible watchers and request notifications. An email failure needs separate reconciliation from the original post transaction.

| Boundary | Data or operation | Handling |
| --- | --- | --- |
| Business data | Post content, private topic membership, moderation records and watch subscriptions | Public only for explicitly public topics, otherwise restricted. |
| Forum tables | Posts, watches, reads, reactions, bans and effective topic ancestry | Private posts and moderation data remain restricted even when the parent category is publicly discoverable. |
| Watch notifications | Eligible watchers and referenced topic or post | Evaluate recipient eligibility before including forum content in notification delivery. |
| Diagnostic record | Time, operation, status and redacted correlation reference | Internal operational data. Restrict access to any identifier that can be joined back to a person. |
| Authentication boundary | Credentials, tokens and signed capabilities used by this workload | Restricted. Keep values out of URLs shared for support, exports and scan evidence. |

## Persistence and disclosure

Human moderation requires the administrator role. Machine moderation requires moderate:forums. Challenge eligibility, forum role and locks still govern other operations according to the effective topic.

Use the classifications above as engineering handling guidance. The data owner supplies the applicable retention period and deletion schedule for each production store and export.

## References and evidence

- [prisma/schema.prisma](../prisma/schema.prisma) · [src/forums/forums-access-policy.service.ts](../src/forums/forums-access-policy.service.ts) · [src/forums/posts.controller.ts](../src/forums/posts.controller.ts) · [src/forums/event-bus.service.ts](../src/forums/event-bus.service.ts)
- [Architecture diagram](runbook-02-architecture.md)
- [Backup, recovery and disaster recovery](runbook-11-backup-recovery-dr.md)
