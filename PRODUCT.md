# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Azure AI platform and FinOps operators who need one authenticated view of Foundry inventory, token usage, capacity planning, and data-sync health across the Azure subscriptions they can access.

## Product Purpose

Foundry Billing gives operators a unified portal for discovering Azure AI Foundry resources, understanding token consumption, sizing provisioned throughput, and monitoring the collection pipeline. Success means operators can inspect usage and inventory, plan PTU capacity, and verify data freshness without assembling those views from separate Azure tools.

## Positioning

The product combines Foundry resource discovery, usage analytics, PTU sizing, and sync operations in one portal.

## Operating Context

- Operators sign in with Microsoft Entra ID.
- A scheduled worker discovers hubs, projects, deployments, and agents, then imports Azure Monitor token metrics.
- Operators review dashboard summaries, inventory, usage analytics, PTU cost comparisons, and sync history.
- Operators can manually trigger a sync when they need current data.

## Capabilities and Constraints

- Discovers resources across subscriptions accessible to the configured Azure identity.
- Provides 30, 60, and 90 day usage analysis and deployment-level token data.
- Calculates PTU sizing and compares Global, DataZone, and Regional purchase modes.
- Uses an Azure-native deployment path.
- Uses a server-side OpenID Connect BFF session; browser code must not store access tokens.
- Requires Microsoft Entra authentication for application access.

## Brand Commitments

- Product name: Foundry Billing.
- Product terminology follows Azure AI Foundry, Azure Monitor, and provisioned throughput terminology.

## Evidence on Hand

- Product behavior and setup documentation in `README.md` and `docs/`.
- Architecture, authentication, deployment, database, and sync diagrams in `docs/images/`.
- The repository contains no product screenshots, testimonials, customer claims, benchmarks, or case studies; future work must not fabricate them.

## Product Principles

- Unify related billing and operations work instead of sending operators across disconnected tools.
- Keep usage and inventory traceable to discovered Azure resources.
- Make capacity planning actionable alongside observed consumption.
- Preserve Azure-native identity and deployment boundaries.
- Surface sync freshness and failures rather than implying data is current.

