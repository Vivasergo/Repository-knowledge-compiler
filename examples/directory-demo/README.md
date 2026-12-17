# RKC demo · Shipping fees

Use this sample to try the four RKC skills in Claude Code. The sample needs
Node.js 22 or later and Git. It has no package dependencies or external services.

## Prepare a separate repository

From the root of a fresh RKC checkout, copy only the two JavaScript files
into a new sibling folder. Keep this guide outside the demo so the agent
can discover the rule directly from the code and tests. The commands below
work in Bash and PowerShell. Stop if the destination already exists.

```sh
mkdir ../rkc-shipping-demo
node -e "for (const f of ['shipping.mjs','shipping.test.mjs']) require('node:fs').copyFileSync('examples/directory-demo/'+f,'../rkc-shipping-demo/'+f,1)"
cd ../rkc-shipping-demo
git init
node --test shipping.test.mjs
```

All four tests should pass. Open **only this new folder** in Claude Code
with the RKC plugin enabled. Run the following scenarios in order. Review
each change in your editor. No Git commits are required.

## 1. Discover and document

Run `/rkc:help`. Confirm that it reports the documentation state without
changing files. Then run the following command and review the proposed scope
before approving documentation creation.

```text
/rkc:create-docs Document the shipping rule, the exact threshold case in cents and the test command.
```

Follow the route from `AGENTS.md` to the rule. A subtotal of 5000 cents
qualifies for free shipping. Both JavaScript files should be unchanged.

## 2. Change one boundary and update the docs

Make these two edits yourself in the demo folder.

| File                | Find                                    | Replace with                              |
| ------------------- | --------------------------------------- | ----------------------------------------- |
| `shipping.mjs`      | `subtotalCents >= 5000`                 | `subtotalCents > 5000`                    |
| `shipping.test.mjs` | `assert.equal(shippingCents(5000), 0);` | `assert.equal(shippingCents(5000), 399);` |

Run `node --test shipping.test.mjs` again. All four tests should pass.

```text
/rkc:update-docs Review the changed shipping.mjs and shipping.test.mjs and update only the affected documentation.
```

Verify that shipping costs 399 cents at exactly 5000 cents and is free
at 5001 cents. The agent should preserve both manual edits.

## 3. Introduce a documentation error and audit it

In the document describing shipping, replace the threshold sentence with
“Shipping is free at exactly 5000 cents.” Save the file. Leave the code and
tests as they were in scenario 2.

```text
/rkc:audit-docs Check the documented shipping rule against its implementation and tests. Report findings without editing files.
```

The report should identify the incorrect sentence, cite the source and
boundary test, and explain the actual fee. Verify that the incorrect
sentence remains in place and the audit changed no files.
