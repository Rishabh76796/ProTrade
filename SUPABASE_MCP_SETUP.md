# Supabase MCP Setup for ProTrade

## Overview

This workspace now exposes the local Supabase MCP endpoint to both:

- VS Code through `.vscode/mcp.json`
- OpenCode through `opencode.json`

The local Supabase stack also continues to power the app itself:

- API: `http://127.0.0.1:54321`
- MCP: `http://127.0.0.1:54321/mcp`
- Database: `postgres://postgres:postgres@127.0.0.1:54322/postgres`
- Studio: `http://127.0.0.1:54323`

## Prerequisites

- Supabase CLI available through `npx supabase`
- Docker Desktop running
- Node.js and npm

## Quick Start

### 1. Open the workspace in VS Code

The `supabase-start` task is configured to run automatically on folder open.

If VS Code asks whether automatic tasks are allowed for this workspace, approve it once.

### 2. Start the local Supabase stack manually if needed

```powershell
npm run dev
# or
npx supabase start
```

### 3. Use it from VS Code

VS Code reads `.vscode/mcp.json`, which points to the local MCP endpoint:

```json
{
  "servers": {
    "supabase-local": {
      "type": "http",
      "url": "http://127.0.0.1:54321/mcp"
    }
  }
}
```

### 4. Use it from OpenCode

OpenCode reads `opencode.json`, which now includes:

```json
{
  "mcp": {
    "supabase_local": {
      "type": "remote",
      "url": "http://127.0.0.1:54321/mcp",
      "enabled": true
    }
  }
}
```

## Workspace Files

- `.vscode/mcp.json`: VS Code MCP registration
- `opencode.json`: OpenCode model and MCP configuration
- `.env.local`: local Supabase API and database values used by the app
- `supabase/config.toml`: Supabase local stack ports and services

## Available Tasks

- `supabase-start`
- `supabase-stop`
- `supabase-reset`

`supabase-start` is also configured with `runOn: "folderOpen"` so the local stack comes up automatically when the workspace opens in VS Code.

Once Supabase is running, `F5` still launches the app with the existing Chrome debug config.

## Troubleshooting

### Docker is not running

If `npx supabase start` fails with a Docker prerequisite error, start Docker Desktop first.

### MCP endpoint is unavailable

Check these in order:

1. `npx supabase status`
2. Open `http://127.0.0.1:54321`
3. Open `http://127.0.0.1:54321/mcp`

### OpenCode CLI does not start on Windows

On this machine, the global `opencode` command currently reports that its Windows platform package is missing. Reinstalling the CLI so the matching `opencode-windows-x64` or `opencode-windows-x64-baseline` package is present should fix that launcher problem.

## References

- Supabase local development docs: https://supabase.com/docs/guides/local-development
- VS Code MCP docs: https://code.visualstudio.com/docs/copilot/customization/mcp-servers
- OpenCode MCP docs: https://opencode.ai/docs/mcp-servers
