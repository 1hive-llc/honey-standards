# Honey standards

Shared engineering standards for software built on Honey, the 1Hive governance stack on Gnosis. They exist so that the web app, the CLI, signers, indexers and agent tools behave the same way, and so that anyone building on one piece can rely on the others.

## How the standards are organised

The standards have four layers. A lower layer may add rules but never contradicts a higher one.

1. **[Principles](principles.md)** apply to every Honey project.
2. **[Protocol layer](protocol-layer.md)** defines the behaviour every surface shares: deployments, actions, policy, data, errors and words. It is implemented once, in the Honey SDK, and surfaces reuse it.
3. **Surface guides** cover what is specific to one kind of software:
   - [Web apps](guides/web-app.md)
   - [Command-line tools](guides/cli.md)
   - [Signers and agents](guides/signer-and-agents.md)
   - [Indexers](guides/indexer.md)
4. **Repository guidance** (`AGENTS.md`, `CONTRIBUTING.md`) points to the layers above and adds only what is local to that repository.

The [glossary](glossary.md) fixes the words members see.

## Using the standards in a repository

Add a short section to the repository's `AGENTS.md` or contributing guide:

```markdown
This repository follows the Honey standards: principles, protocol layer and the <surface> guide.
Local rules below add to them and never contradict them.
```

A pull request that cannot meet a rule says which rule and why, and the reviewer decides. A rule that keeps being waived is changed here rather than ignored.

## Related repositories

- [honey-protocol](https://github.com/1hive-llc/honey-protocol): contracts.
- [honey-cli](https://github.com/1hive-llc/honey-cli): command-line tool and signer.

## Contributing

Propose a change with a pull request that states the problem, the rule, how it will be checked and which repositories it affects. Report security issues through the [security policy](SECURITY.md).

## License

[MIT](LICENSE), copyright 1Hive LLC.
