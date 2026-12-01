# Web apps

Rules for member-facing web apps. They add to the [principles](../principles.md) and the [protocol layer](../protocol-layer.md). Each rule names how it is checked. A rule without an automated check is a review item that the pull request addresses.

## Journeys

1. **Design journeys before features.** Every change belongs to a named member journey, such as: read and discuss; support a proposal; create a proposal; become a Keeper and help resolve a Dispute. A pull request names its journey and states the member's goal, entry point, steps, success state and how they recover from each failure. A screen that belongs to no journey does not ship.
2. **Approved design first.** A new or changed journey is designed, with final copy, and approved by the product owner before it is built. The build is compared with the approved design at matching sizes and states.
3. **One primary action per screen.** It says what will happen (`Support with 120 HNY`, `Approve 50 HNY for the deposit`), not how (`Prepare`, `Preview`, `Submit`).
4. **Every state is designed:** loading, empty, partial data, error, wrong network, not connected, not eligible, waiting for wallet, confirming, confirmed and failed. Each tells the member what they can do next.

## Words

5. **Plain language** following the [glossary](../glossary.md). Check: a copy lint fails the build when internal terms appear in member-facing text, plus a copy review for any change to text.

## Wallets

6. **Standard connection.** EIP-6963 wallet discovery, a maintained wallet library, and WalletConnect for mobile wallets and Safe.
7. **Smart accounts are members.** Sign-in (EIP-4361) accepts ERC-1271 and ERC-6492 signatures, so a Safe can sign in. Multi-step actions use EIP-5792 batching when the wallet supports it, and separate transactions otherwise.
8. **Network check** before every write, with an offer to switch. The flow resets if the network changes mid-flow.
9. **Track every transaction to the end:** waiting for wallet, sent, confirming, confirmed or failed. Never show success before the receipt. Link the transaction in the Gnosis explorer. Members can keep browsing while it confirms, and the page updates once the index has the new state.
10. **The app never holds keys or signs for a member.**

## Speed and freshness

11. **Budgets.** On a mid-range phone over a throttled connection: first content under 1.5 s, an interactive list under 2.5 s, a detail page under 1 s. Check: timing tests in CI against an indexed test environment; a regression fails the build.
12. **Cache by content.** Cached data is replaced when the index block or the underlying data changes, not on every new block.
13. **Show freshness.** If the index is more than about a minute behind or reports errors, say so in plain words.

## Quality

14. **Accessible to WCAG 2.2 AA.** Transaction progress is announced in a polite live region and failures in an alert. Every flow works by keyboard and at 320 px width. Check: automated accessibility tests on every route.
15. **Review the rendered app.** Screenshots of every changed state at phone and desktop widths, light and dark, are reviewed before a change reaches the product owner. Screenshots are kept out of Git.
16. **Security basics.** A strict content security policy, no third-party scripts, sanitised Markdown, rate limits on every write, request size limits and the client address taken only from a trusted proxy. Dependencies are pinned and audited.
17. **Test like Gnosis.** End-to-end tests run on a local fork that produces a block every five seconds, with a local index. Each write flow is completed once on a live test deployment with a real browser wallet and with a Safe through WalletConnect, and the pull request links the transactions.
