# RKC privacy

RKC has no usage telemetry and does not upload repository content to its
maintainer. Your coding agent reads project files, tests, configuration and
Git changes to understand the repository. The agent may send this context to
its model provider. Check your agent's permissions and provider policies
before using RKC on private code. Distribution platforms may separately
record downloads, installs or usage.

## What stays on disk

- Create inspects the repository before asking you to approve documentation
  changes. Generated Markdown may describe internal architecture, paths and
  project decisions. It stays in the repository after uninstall. Review it
  before sharing or committing.
- Create stores research and review notes outside the repository in
  `~/.rkc-plugin/temp/` (Claude Code plugin) or `~/.rkc/temp/` (npm).
  Notes can include repository paths, revision identifiers and findings.
  Successful runs remove their notes by default. Interrupted runs, failed
  cleanup and requested retention can leave notes on disk. Once a run is
  inactive, review and remove its individual `create-docs-*` directory if
  you no longer need it. Plugin removal leaves plugin notes in place.

## Installation and updates

Claude Code manages plugin downloads and updates. The plugin uses its bundled
prompt and does not run the npm update check.

The npm installation stores versions, settings and cached update status under
`~/.rkc/`. After Create, Update or Audit it may request public package metadata
from `registry.npmjs.org`. This request identifies the package and includes
no repository content. A successful check is cached for seven days. A failed
check can retry after one day. To disable automatic checks, run
`npx --yes repository-knowledge-compiler@latest doctor --disable-update-checks`.
Running npx itself can still contact npm.

For sensitive concerns, follow the [private reporting guidance](SECURITY.md).
