# The `.honey` contributor guide

Place one UTF-8 Markdown file named `.honey` at the repository root. Use ordinary
headings, lists, links, and fenced shell examples. Keep local rules concise and
commands copyable from a clean checkout.

Use this structure.

```markdown
# Contributing to <repository>

## Honey standards

Link to Principles (layer 1), the Protocol layer (layer 2), and each applicable
surface guide (layer 3). Explain how each surface guide applies. Link to the
glossary for member-facing terms where applicable. This file supplies layer 4.

## Local rules

State what the repository owns, where its interfaces live, what contributors
may commit, and which actions require approval.

## Set up and run checks

List required tools and versions and include copyable commands. Distinguish
clean-checkout checks from optional integration and release checks. Explain
how to generate any required fixtures without secrets.

## Propose a change

Describe the issue or pull request path, what reviewers need to see, and which
repositories or interfaces may be affected.

## Security reporting

Link to SECURITY.md. Explain where to send sensitive evidence and what a
private report should include.
```

Keep `CONTRIBUTING.md` and `AGENTS.md` short and link to `.honey` from both.
GitHub surfaces `CONTRIBUTING.md` in contribution flows.

Example `CONTRIBUTING.md`:

```markdown
# Contributing

Read the [repository contributor guide](.honey) before opening a change.
Report vulnerabilities through the [security policy](SECURITY.md).
```

Example `AGENTS.md`:

```markdown
# Repository instructions

Read and follow the [repository contributor guide](.honey) before making changes.
```
