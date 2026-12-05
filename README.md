# Honey standards

Shared engineering standards for software built on Honey, the 1Hive governance stack on Gnosis. They exist so that the web app, the CLI, signers, indexers and agent tools behave the same way, and so that anyone building on one piece can rely on the others.

## Start here

- **See it running:** [preview.1hive.org](https://preview.1hive.org) is the Honey app on a test DAO. It uses DEMOHNY, a test token with no value. Wallets that held HNY on 28 November 2026 received some; if yours didn't, ask in the 1Hive Discord.
- **Using an agent?** Point it at this repository and have it read [`.honey`](.honey) first. It lists the commands, checks and rules for working here.
- **Found a problem or have an idea?** [Open an issue](https://github.com/1hive-llc/honey-standards/issues/new/choose) in this repository. Bugs, confusing wording and ideas are all welcome.
- **Want to change something?** Read [CONTRIBUTING.md](CONTRIBUTING.md). A pull request merges once CI passes. Changes to CI and repository rules also need a maintainer review (see [CODEOWNERS](.github/CODEOWNERS)).

## How the standards are organised

The standards have four layers. A lower layer may add rules but never contradicts a higher one.

1. **[Principles](principles.md)** apply to every Honey project.
2. **[Protocol layer](protocol-layer.md)** defines the behaviour every surface shares: deployments, actions, policy, data, errors and words. It is implemented once, in the Honey SDK, and surfaces reuse it.
3. **Surface guides** cover what is specific to one kind of software:
   - [Web apps](guides/web-app.md)
   - [Command-line tools](guides/cli.md)
   - [Signers and agents](guides/signer-and-agents.md)
   - [Indexers](guides/indexer.md)
4. **Repository guidance** lives in a root `.honey` Markdown file that links to the applicable shared layers and adds local rules. `CONTRIBUTING.md` and `AGENTS.md` point to it.

The [glossary](glossary.md) fixes the words members see.

## Using the standards in a repository

Use the [`.honey` format](dot-honey.md) to write repository guidance and add
the two entry points.

A pull request that cannot meet a rule says which rule and why, and the reviewer decides. A rule that keeps being waived is changed here rather than ignored.

## Related repositories

- [honey-app](https://github.com/1hive-llc/honey-app) — web app.
- [honey-sdk](https://github.com/1hive-llc/honey-sdk) — shared protocol reads, verification, and unsigned actions.
- [honey-cli](https://github.com/1hive-llc/honey-cli) — command-line tool and signer.
- [honey-protocol](https://github.com/1hive-llc/honey-protocol) — contracts.
- [honey-subgraph](https://github.com/1hive-llc/honey-subgraph) — governance event index.

## Contributing

See the [repository contributor guide](.honey) for local rules and checks.

## License

[MIT](LICENSE), copyright 1Hive LLC.
