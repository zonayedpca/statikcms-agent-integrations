# Cursor

Add StatikCMS to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "statikcms": {
      "url": "https://mcp.statikcms.com/mcp"
    }
  }
}
```

StatikCMS supports OAuth dynamic client registration, so no client ID is needed: sign in when Cursor asks.

Source: [Cursor docs: MCP](https://cursor.com/docs/context/mcp)
