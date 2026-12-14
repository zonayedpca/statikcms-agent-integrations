# Gemini CLI

Install this repository as an extension:

```sh
gemini extensions install https://github.com/zonayedpca/statikcms-agent-integrations
```

Then, inside Gemini CLI, sign in to StatikCMS:

```
/mcp auth statikcms
```

Or, without the extension, add it to `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "statikcms": {
      "httpUrl": "https://mcp.statikcms.com/mcp"
    }
  }
}
```

Sources: [Gemini CLI extensions](https://geminicli.com/docs/extensions/reference/) · [MCP servers with Gemini CLI](https://geminicli.com/docs/tools/mcp-server/)
