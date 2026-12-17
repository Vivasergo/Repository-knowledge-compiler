# Repository Knowledge Compiler (RKC)

Where is a rule implemented, which code depends on it, and which tests cover it?
RKC helps Claude Code answer those questions by building a Markdown map of
your repository. Each task points to the relevant files, tests and project
conventions. Follow the links and check the source before changing behavior.

## Get started

Use Claude Code with plugin support and Node.js 22 or later on your PATH.
If you already installed RKC, open the repository you want to document
and run `/rkc:help`. It reports what documentation exists without editing files.

To install from GitHub with Claude Code 2.1.275 or later, run this in Claude Code.

```text
/plugin install rkc --marketplace Vivasergo/Repository-knowledge-compiler
```

For earlier clients, see the [two-step setup](https://github.com/Vivasergo/Repository-knowledge-compiler/blob/main/plugins/README.md).
Use one installation of the rkc plugin at a time.

## Try three tasks

1. **Create a map.** Run `/rkc:create-docs` and ask where a shipping fee is calculated.
   Claude inspects the project first. Review its proposed scope before approving writes.
   Start at the root `AGENTS.md` and follow the links to the rule and its tests.
   Create also updates README navigation and creates or reconciles supporting
   Markdown, often under `docs/ai/`. Future agents may use these instructions.
2. **Update a rule.** After changing the free shipping threshold in code and tests,
   run `/rkc:update-docs`. Review the documentation diff for the new boundary.
   This command authorizes edits to affected documentation.
3. **Check for drift.** Run `/rkc:audit-docs` to compare documentation with code.
   By default, you get a report without file edits.

[Try the shipping example](https://github.com/Vivasergo/Repository-knowledge-compiler/tree/main/examples/directory-demo)
in a separate folder. Review generated content before committing. Coverage
depends on available evidence and the model you use.

## Files and privacy

Claude Code uses your configured model and permissions to examine the repository.
The bundled Node.js helper reports the version, checks Markdown and manages
temporary research notes. Create normally removes notes from
`~/.rkc-plugin/temp/` on success. Interrupted runs or requested retention can
leave notes there. Uninstalling the plugin leaves project documentation intact.

RKC has no separate usage telemetry. Your model provider and distribution
platform may process data under their own policies.
[Privacy](PRIVACY.md)
and [security](SECURITY.md)
explain the scope and how to report concerns.

## Troubleshooting

If commands are missing, check that RKC is enabled in `/plugin` and run
`/reload-plugins`. If a helper fails, check `node --version` in the same
environment. The npm command `/rkc-help` belongs to a separate installation.

[Get help](https://github.com/Vivasergo/Repository-knowledge-compiler/issues)
with your plugin version and a minimal example free of private code or credentials.
[MIT license](https://github.com/Vivasergo/Repository-knowledge-compiler/blob/main/LICENSE).
