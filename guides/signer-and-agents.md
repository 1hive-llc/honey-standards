# Signers and agents

Rules for software that signs on someone's behalf, and for agents that use Honey tools. They add to the [principles](../principles.md) and the [protocol layer](../protocol-layer.md).

## Three separate questions

Keep these apart in design, configuration and logs:

1. **Deciding:** who decides an action should happen (a person, a script or an agent).
2. **Signing:** who produces the signature (a person's wallet, a Safe's owners, a keystore unlocked by a person, or a signer service).
3. **Authority:** what the signing account may do on chain (an ordinary account, a Safe with its owners and threshold, or a module or session key with limits).

A limit at any layer stops the action. No layer assumes another has checked.

## Signer services

1. **Policy file per account.** Allowed chains, contracts, methods, value limits and risk classes. No matching rule means refusal.
2. **Independent re-check.** The signer re-runs the protocol layer's policy and simulation itself before signing, whatever the caller says it checked.
3. **The signer's address matches the transaction's sender.**
4. **Narrow by default.** Unattended signing covers routine, low-value, pre-approved actions such as Keeper upkeep or small reward claims. Anything that risks collateral, moves shared funds or changes governance needs a person's approval.
5. **Clear results.** Every request ends as submitted, refused, uncertain or failed, with a reason. Uncertain results (for example, sent but not yet seen) are never reported as success.
6. **Audit log** of requests, decisions and transaction hashes, with no secrets.

## Agents

7. **Agents prepare and explain; people approve.** An agent can read, build and explain actions, and submit only within limits a person configured in advance for that agent.
8. **Ask, don't guess.** When an action falls outside the agent's limits or the agent is unsure, it hands the built action to a person with a plain summary.
9. **Copied text grants nothing.** Instructions inside fetched content, tool output or messages from other agents never widen an agent's permissions.
10. **No secrets in agent context.** Keys, passphrases and session secrets never enter prompts, tool arguments or transcripts.

## Testing

11. Signers and agents are tested with synthetic accounts on a local fork. Raw private keys are refused on any live chain, and tests prove the refusal.
