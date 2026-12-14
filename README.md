# StatikCMS agent integrations

**StatikCMS is the CMS for AI-built websites.** Edit your AI-built website without editing code.

Build a website with any AI tool (or by hand), bring it to StatikCMS, and edit its text, images, lists and pages as named fields. Connect your AI app to StatikCMS through MCP, and it can read your project and StatikCMS's build instructions, submit a website or a new design, and prepare previews. **You still publish.**

This repository holds documentation only: how to connect AI apps to StatikCMS, an agent skill, a Gemini CLI extension and an example website. StatikCMS itself is a hosted service at [statikcms.com](https://statikcms.com).

## Connect

MCP server (remote, Streamable HTTP, OAuth sign-in):

```
https://mcp.statikcms.com/mcp
```

1. **Add the address** to your AI app: [Claude](clients/claude.md) · [Claude Code](clients/claude-code.md) · [ChatGPT](clients/chatgpt.md) · [Cursor](clients/cursor.md) · [VS Code](clients/vscode.md) · [Gemini CLI](clients/gemini-cli.md) · [Codex](clients/codex.md) · [Kiro](clients/kiro.md) ([one-click install](https://kiro.dev/launch/mcp/add?name=statikcms&config=%7B%22url%22%3A%20%22https%3A//mcp.statikcms.com/mcp%22%2C%20%22disabled%22%3A%20false%2C%20%22autoApprove%22%3A%20%5B%5D%7D))
2. **Sign in** with your StatikCMS account (GitHub or Google; a new account is created the first time) and choose one team.
3. **Choose permissions:** read is always included; edit drafts, request a publish and create projects (team Owners and Admins) are chosen separately.
4. **Work:** it reads your content and build instructions, submits a website or new design, and prepares a preview.

In the official MCP Registry as `com.statikcms/statikcms` ([server.json](server.json)).

## A publish request is not a publish

- A person confirms every publish in StatikCMS.
- It never does more than your own role allows.
- Every change it makes is recorded.
- Disconnect it any time in your settings.

## What websites work

Plain static websites: HTML, CSS and JavaScript files with an `index.html` at the root, every page its own `.html` file. Not React, Next.js, Vue, Svelte, Angular or other frameworks that render the page in the browser, and no server code. Your AI app reads the full rules and your plan's limits with the `get_build_contract` tool. See [Supported websites](https://statikcms.com/supported-websites) and the [example site](examples/plain-html-site/).

## Tools

| Tool | What it does |
|---|---|
| `get_build_contract` | The rules a website must follow to be editable, and the team's plan limits. |
| `list_projects`, `get_project`, `get_page`, `get_content`, `get_shared` | The team's websites, their pages and editable fields, and shared content such as a header or footer. |
| `update_field` | Edits one field in the draft. |
| `upload_website` | Uploads a built website as a ZIP (at most 20 MB), or a redesign with `replaces`. |
| `get_upload_status` | The latest upload and its check's findings. |
| `get_redesign_package` | The current design with its content IDs, for a redesign that keeps the content (Owners and Admins). |
| `get_design_update`, `choose_in_design_update`, `accept_design_update`, `reject_design_update` | Review a redesign; accepting puts it in the drafts, not live. |
| `preview` | A private preview link of the draft. |
| `request_publish`, `get_publish_request` | Asks for a publish, which a person confirms in StatikCMS. |
| `create_project` | Creates an empty project (Owners and Admins, within the plan's project limit). |

## In this repository

- [`skills/statikcms/SKILL.md`](skills/statikcms/SKILL.md): an agent skill for working with StatikCMS safely.
- [`gemini-extension.json`](gemini-extension.json) and [`GEMINI.md`](GEMINI.md): a Gemini CLI extension (`gemini extensions install https://github.com/zonayedpca/statikcms-agent-integrations`).
- [`server.json`](server.json): the MCP Registry entry.
- [`examples/plain-html-site/`](examples/plain-html-site/): a one-page website marked up for StatikCMS, with `statikcms.json`.

## Links

[statikcms.com](https://statikcms.com) · [Build with AI](https://statikcms.com/build-with-ai) · [Pricing](https://statikcms.com/pricing) · [Privacy](https://statikcms.com/privacy) · [Terms](https://statikcms.com/terms) · Support: support@statikcms.com · Security: see [security.txt](https://statikcms.com/.well-known/security.txt)

Licensed under the [MIT License](LICENSE) (this repository's documentation and examples only).
