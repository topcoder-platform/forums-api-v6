# forums-api-v6 — Architecture diagram

Owns forum topics, posts, reactions, watch state and moderation. Challenge access and effective topic permissions govern both retrieval and post-commit notifications.

```mermaid
flowchart LR
    inputNode["Members and forum clients"] -->|"HTTPS"| serviceNode["forums-api-v6 on ECS"]
    serviceNode -->|"store topics and posts"| dep0["Forums PostgreSQL"]
    serviceNode -->|"resolve visibility"| dep1["Challenge and resource data"]
    serviceNode -.->|"dispatch watch notifications"| dep2["Bus API"]
```

CircleCI promotes an image digest to ECS. The production manifest identifies the service, task family and container-to-image mapping.

## References and evidence

- [src/forums/forums-access-policy.service.ts](../src/forums/forums-access-policy.service.ts) · [src/forums/posts.controller.ts](../src/forums/posts.controller.ts) · [src/forums/event-bus.service.ts](../src/forums/event-bus.service.ts)
- [Production target selection](https://github.com/topcoder-platform/forums-api-v6/blob/bb89c5e8bc93436fca0179598c85db4d5d9eafda/deploy/prod.json)
- [Restricted infrastructure evidence](https://github.com/topcoder-platform/v6-services-iac/blob/dee28e8a34b08f5c049c863f49560f96f01b7ae7/services/forums-api-v6/deploy/prod-baseline.json)
