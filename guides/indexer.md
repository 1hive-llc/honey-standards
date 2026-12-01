# Indexers

Rules for indexing Honey deployments. They add to the [principles](../principles.md) and the [protocol layer](../protocol-layer.md).

## Subgraph

1. **The Graph is the standard.** Each deployment is indexed by a subgraph. It runs on a self-hosted graph-node and can also be published to The Graph Network.
2. **Events, not calls.** Mappings use event handlers. Call handlers and block handlers are avoided unless an event does not exist, and the reason is documented.
3. **Our own schema.** The schema is written for Honey's contracts and the protocol layer's actions. Upstream subgraphs may be studied for formulas but not copied.
4. **Entities follow member concepts:** proposals, supports, decisions, votes, challenges, Disputes, Keepers, evidence, members and the common pool. Store raw amounts and let clients format them.
5. **Start at the deployment block** recorded in the manifest.
6. **One subgraph per deployment manifest,** named by chain and deployment, so a client never mixes deployments.

## Running it

7. **Reproducible setup.** The repository ships a configuration that runs graph-node, Postgres and IPFS with one command, for local development and for hosting.
8. **Freshness and health.** Clients read `_meta { block { number hash } hasIndexingErrors }`. Monitoring compares the index block with the chain head from an independent RPC and alerts when it falls behind or reports errors.
9. **Read-your-writes.** Clients that just sent a transaction query with `block: { number_gte: N }` or wait until the index reaches block `N`.
10. **RPC.** Indexing needs an RPC that serves `eth_getLogs` over the deployment's history. Configure a fallback.

## Testing

11. **Mappings have unit tests** (Matchstick or equivalent) with synthetic events.
12. **End-to-end with a local fork:** the same subgraph indexes a local fork that produces a block every five seconds, and the web and CLI end-to-end tests read from it.
13. **Upgrades are versioned.** A schema change is a new deployment version. Clients pin the version they were tested with and move after it has synced.
