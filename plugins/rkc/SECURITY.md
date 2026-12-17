# RKC security

## Working with a repository

Use an agent with access limited to the project you intend to document.
RKC's skills guide the agent. Your host enforces tool and file permissions.

- Help inspects the project. Audit reports findings by default.
- Create reads project files first, then asks for approval before writing
  documentation. Review the proposed scope, including uncommitted changes.
  Create writes or reconciles `AGENTS.md`, which agents may read in future
  sessions. Inspect these instructions before accepting the changes.
- Invoking Update authorizes edits to affected documentation. Deleting
  existing documents requires explicit approval.

The documentation workflow protects application code, dependencies, lockfiles,
CI/CD, secrets, production configuration, Git history and unrelated changes.
Inspect the diff before committing. Keep confidential data out of examples,
reports and support requests. See [privacy and retention](PRIVACY.md).

## Reporting a concern

For general help, use [GitHub Issues](https://github.com/Vivasergo/Repository-knowledge-compiler/issues).

For a security or privacy issue, use **Report a vulnerability** on the
[Security page](https://github.com/Vivasergo/Repository-knowledge-compiler/security)
if available. Otherwise, ask [the maintainer](https://github.com/Vivasergo)
for a private channel via a public issue without describing the vulnerability.

Privately include the RKC version, installation method, operating system and a
minimal example using synthetic data. Omit credentials, private code, research
notes and conversation logs.
