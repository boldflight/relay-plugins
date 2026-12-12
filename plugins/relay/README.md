# Relay for your assistant

[Choose your assistant and install Relay](https://relaynotes.com/agents). The package includes the Relay connection and three shared skills for working in a workspace, preparing meetings, and getting briefings.

Sign in to Relay and choose one or more workspaces. Ask “Which Relay workspaces can you access?” Then try “Give me my daily briefing” or “Save a note called Meeting prep.” Repeat the install command to refresh the package. [Manage access](https://relaynotes.com/settings/agent-access) · [Privacy](https://relaynotes.com/privacy)

### Keep Relay updated

Run the [installer](https://relaynotes.com/agents) once on each computer to move an older local installation to Git. The hosted MCP address stays the same.

| Assistant | Update |
| --- | --- |
| Codex Desktop | Restart Codex or run `codex plugin marketplace upgrade relay-notes` and open a fresh chat. |
| Claude Code | In `/plugin` → Marketplaces → relay-notes, turn on auto-update. Apply changes with `/reload-plugins`. |
| Pi | Run `pi update --extension https://github.com/boldflight/relay-plugins` then `/reload`. |
| Grok Build | Run `grok plugin update relay` and start a new session. |
| Antigravity | Run `agy plugin install https://github.com/boldflight/relay-plugins/tree/main/plugins/relay` again. |

For a new Claude Code installation you can also use `/plugin install relay --marketplace boldflight/relay-plugins`.
For temporary Pi sessions without a persistent Relay installation, `pi -e https://github.com/boldflight/relay-plugins` checks for changes on each launch and reload.

### Connect only the MCP server

For clients with remote HTTP MCP and browser sign-in, use `https://relaynotes.com/api/v1/mcp`. The server advertises `relay:read` and `relay:write`. For a manual Codex entry, use that URL as the OAuth resource, then run `codex mcp login relay`. The full install above also supplies the skills.

The hosted connection works with Relay for Mac closed. If a fresh chat loads the skills but cannot find tools, follow [Connect to the workspace](skills/relay-core/SKILL.md#connect-to-the-workspace) for tool discovery, sign-in recovery, and supported CLI and Mac alternatives.
