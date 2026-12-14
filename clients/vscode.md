# VS Code (GitHub Copilot)

Run **Chat: Open Customizations** > **MCP Servers** > **Add Server** (+) > **HTTP (HTTP or Server-Sent Events)**, enter `https://mcp.statikcms.com/mcp` and the ID `statikcms`. Or add it to `.mcp.json` at the workspace root:

```json
{
  "mcpServers": {
    "statikcms": {
      "type": "http",
      "url": "https://mcp.statikcms.com/mcp"
    }
  }
}
```

Complete the StatikCMS sign-in when prompted (or use **Authenticate** in the server's actions).

Source: [VS Code: MCP servers](https://code.visualstudio.com/docs/copilot/customization/mcp-servers)
