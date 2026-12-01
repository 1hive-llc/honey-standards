# Command-line tools

Rules for Honey command-line tools, such as `honey`. They add to the [principles](../principles.md) and the [protocol layer](../protocol-layer.md). A command-line tool serves two audiences: people at a terminal, and scripts or agents that read its output.

## Output

1. **Two outputs.** Default output is for people and may change to read better. `--json` is the stable interface for scripts and agents, versioned with the tool.
2. **One result format.** Every `--json` result uses the same envelope: success flag, data, structured warnings, and on failure an error with a code, a plain reason and a next step from the protocol layer's catalogue.
3. **Stable exit codes.** `0` for success or requested help; non-zero for any failure.
4. **Warnings stay visible.** Collateral, loss and signing warnings appear in both the human output and the JSON.
5. **Plain human output.** Human output uses the [glossary](../glossary.md) words and puts amounts in tokens, not raw units. Technical detail is behind `--verbose` or in the JSON.

## Writes

6. **Build, then submit.** Commands that change the chain build an unsigned transaction and show it. Only the submit command sends, and it re-runs the protocol layer's re-check, policy and simulation at that moment.
7. **Confirmation fits the audience.** At a terminal, show a plain summary of the action and its effects and ask for a yes or no. For scripts and agents, require the exact confirmation value from the built transaction, so an unattended caller cannot confirm something different from what was built.
8. **Signing paths.** In order of preference: a Safe transaction for shared funds; WalletConnect for a person's wallet; an interactive keystore unlocked at the terminal; a signer service for narrow, pre-approved automation (see [signers and agents](signer-and-agents.md)). Raw private keys are accepted only on a local test chain.
9. **No secrets in arguments or files under version control.** Passphrases come from an interactive prompt or a secret channel that never reaches logs or transcripts.

## Reads

10. **Same data as the web.** Reads use the protocol layer's subgraph client and batched RPC reads and report index freshness in the result.
11. **Bounded by default.** Lists are paged with a sensible default and maximum. Commands never scan unbounded event history.

## Testing

12. **Synthetic and local.** Continuous integration uses synthetic fixtures and a local fork with a local index. It never uses live RPC, signs or needs contributor secrets.
13. **Live check for writes.** A new or changed write command is run once on a live test deployment, signed by a person, before release, and the release notes link the transaction.
