# Principles

These apply to every Honey project, whatever it is built with.

1. **Members hold authority.** People decide and sign. Software prepares, explains and checks. An agent or automated signer acts only within limits that a person set in advance, and it refuses when it is unsure.

2. **One implementation of protocol behaviour.** How an action is read, checked, built and explained is defined once in the [protocol layer](protocol-layer.md). Surfaces present it and never re-implement it. If two surfaces disagree, the protocol layer is fixed and both follow it.

3. **Standards before custom work.** Use established Ethereum standards and widely used tools wherever they fit: wallet discovery and connection, sign-in, contract signatures, batched calls, readable signing, The Graph for indexing. Custom code needs a stated reason.

4. **Plain language.** Members see what is happening and what to do next, in words they already use. Internal terms stay internal. Protocol words are explained once, where they first matter, using the [glossary](glossary.md).

5. **Honest data.** Show where data came from and how fresh it is. Never show unknown as zero, missing as empty, or old as current. When something cannot be read, say so and say what the member can do.

6. **Fresh at the moment of action.** Re-read what an action depends on when it is confirmed or submitted. If a value the person saw has changed, show the new value and ask again. Never refuse only because time has passed or a block was produced.

7. **Fail closed, explain clearly.** When a check fails, nothing is signed or sent, and the refusal says what failed, why and what to do next.

8. **Secrets never travel.** Keys, passphrases, seed phrases and session secrets never appear in arguments, prompts, logs, tests, issues or commits.

9. **Proven where it runs.** Work is done when it works for a real person on the real network: tests on a local chain that behaves like Gnosis (a block every five seconds), then one complete run on a live test deployment with a real wallet. Passing tests alone is not done.

10. **Build to be built on.** Every repository is written to be public: synthetic fixtures only, no private names or hosts, documented interfaces, versioned releases and a security policy. Pieces are reusable on their own.
