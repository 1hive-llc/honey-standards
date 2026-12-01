# Protocol layer

The protocol layer is the behaviour every surface shares. It is implemented once, in the Honey SDK, and published as a versioned package. Web apps, the CLI, signers, indexers and agent tools depend on it and do not copy it.

## Deployments

- Each supported deployment is described by a versioned manifest: chain ID, contract addresses, deployment blocks, app IDs and the subgraph that indexes it.
- Surfaces load a manifest and verify it against the chain at startup: chain ID, code at each address, and proxy implementations.
- Manifests for live deployments are published with the SDK release that supports them. Test manifests use synthetic or fork deployments only.

## ABIs and locks

- ABIs come from the contracts repository and are locked by selector. A surface can call only methods that are in the lock.
- A transaction's decoded method must match the locked selector before it is shown or sent.

## Actions

Every member action (support a proposal, create a proposal, stake as a Keeper, open or answer a Dispute, submit evidence, vote, claim) is defined once as an action with:

| Part | What it defines |
| --- | --- |
| Reads | The chain and index values the action depends on. |
| Preconditions | Eligibility, balances, allowances, windows and states that must hold, each with a plain reason when it fails. |
| Build | The transaction or batch of calls, with exact token approvals only. |
| Re-check | Which values are re-read at confirm or submit, and which changes need the person to confirm again. |
| Risk | Whether collateral, stake or funds can be lost, and when the action needs human approval. |
| Description | A plain sentence for the person (`Support "Community garden" with 120 HNY`) and a readable-signing descriptor (ERC-7730) for wallets. |
| Result | How to confirm success from the receipt and from the index. |

Surfaces call the action. They decide presentation only.

## Re-checking at the moment of action

- Values are read at the latest block when the person confirms (web) or when the transaction is submitted (CLI and signer).
- The transaction is simulated against those fresh values before it reaches a wallet or signer.
- If a value the person saw has changed, the surface shows the new value and asks again. A new block on its own is never a reason to refuse.
- Quotes with an economic expiry (such as a swap price) carry an explicit expiry time, not a block hash.

## Policy

- One policy engine checks chain, target, selector, decoded method, simulation, value limits and risk. The CLI, the signer and any web server use the same engine and the same rules.
- Policy fails closed: no matching rule means no action.

## Data

- Lists and history (proposals, decisions, Disputes, stakes, Keeper membership, evidence) come from the deployment's subgraph through the SDK's subgraph client.
- Values that change every block (current conviction, balances, allowances) are read from RPC, batched with Multicall3, through a transport that supports a fallback RPC.
- Every indexed read returns the index block and an indexing-error flag. The SDK reports how far the index is behind the chain.
- After a confirmed transaction, reads wait until the index has reached the transaction's block.

## Errors and words

- Every refusal or failure has a code (for software), a plain reason and a next step (for people). The SDK owns this catalogue, and surfaces show the reason and the next step.
- Member-facing words come from the [glossary](glossary.md).

## Accounts

- Externally owned accounts and smart accounts (Safe) are both first-class. Signature checks support ERC-1271 and ERC-6492. Multi-step actions can be expressed as one batch (EIP-5792) or as a Safe transaction.

## Versioning

- The SDK follows semantic versioning. A change to an action's behaviour, a policy rule or an error code is noted in the changelog. Surfaces pin a version and upgrade deliberately.
