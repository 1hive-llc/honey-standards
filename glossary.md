# Glossary

Words members see, and words they should not see. Use these in interfaces, help text, CLI human output and documentation for members. Link the first use on a screen to the matching wiki page.

## Use

| Word | Meaning |
| --- | --- |
| Proposal | A request for the community's support. A **funding** proposal asks for tokens from the common pool; a **signaling** proposal asks for support only. |
| Support | Staking tokens on a proposal to add conviction to it. Members can withdraw support at any time. |
| Conviction | Support that grows the longer tokens stay staked. A proposal passes when its conviction reaches its threshold. |
| Threshold | The conviction a funding proposal needs. It is higher for larger requests. |
| Common pool | The community's shared funds that funding proposals draw from. |
| Decision | A yes-or-no vote with a fixed voting period. |
| Agreement | The community's rules. Proposals and decisions can be challenged when they break them. |
| Challenge | Disputing a proposal or decision under the Agreement. It needs collateral, which can be lost. |
| Collateral | Tokens locked while a challenge or action is open, returned or lost depending on the outcome. |
| Dispute | A challenge that Keepers resolve. |
| Keeper | A verified member who stakes tokens to help resolve Disputes and is rewarded for doing it well. |
| Evidence | A statement or link that a party adds to a Dispute. |
| Verified member | A member whose identity has been verified, which lets them become a Keeper. |

## Keep internal

These belong in code, logs and developer documentation, not in member-facing text: block number, block hash, quote, preview, simulation, calldata, selector, ABI, checkpoint, manifest, raw amount, contract or role names, error codes, attestation.

Use the member words instead. Example: not "Refresh the identity quote before previewing" but "The deposit changed to 12 HNY. Check the new amount and confirm again."

Member-facing text never uses "court" or "jurors". Use "Disputes" and "Keepers".
