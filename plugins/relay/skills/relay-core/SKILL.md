---
name: relay-core
description: Use when a task mentions Relay, relational intelligence, entities, people, notes, links, events, journeys, matching, canvases, widgets, or composing Relay MCP tools into a workflow.
---

# Relay Core

Use the Relay tools available in this session. Describe results in the words a person uses in Relay: workspaces, people, meetings, and notes.

## Connect to the workspace

For a Relay link or an online workspace request, start with the hosted Relay MCP connection. It works with the Mac app closed. Search the host's callable tool catalog, including deferred tools, for `list_authorized_orgs` (in Codex, `mcp__relay__list_authorized_orgs`). Call it. A loaded skill, an empty MCP resource list, and an installed app each tell you nothing about whether this call works.

Match a link's `space` UUID to an authorized workspace and its `/entities/<id>` to the entity. If the workspace is missing or a call returns permission denied, ask for access to that workspace. Keep that boundary on every route.

- **Missing tools.** Check the assistant's Relay connection in this session. In Codex, look under **Settings → Plugins → MCPs → From plugins → relay**. A separate `relay-local` entry has its own status. With a terminal on the affected host, `codex mcp list` shows registration. Missing tools alone do not establish an authentication failure.
- **Sign-in needed.** If the host offers **Authenticate**, reports a 401 after refresh, or reports a failed refresh, offer its sign-in or reconnect action in chat when available. Otherwise direct the user to **Authenticate** on the Relay entry or the host's connector settings. In a Codex terminal, the equivalent is `codex mcp login relay`. On a new computer choose **Connect another device**. On the same computer, replace only its recognized connection. Once sign-in finishes, reconnect in the chat and call `list_authorized_orgs` again before resuming the user's task.
- **Other startup failures.** For a timeout or service error, identify the failed step and retry a read when the service is reachable. If tools still fail to load, report the host's connection error and the affected device. The hosted HTTP endpoint is `https://relaynotes.com/api/v1/mcp`.
- **Local access.** If MCP is unavailable, or the user requests native access, check for an installed `relay` CLI with `relay --help`. Check the target deployment and `relay account status --json` for the intended selected workspace. Discover live actions with `relay actions list --server --json`, then use `relay action run <action-id> --arguments <json>` only for a supported operation with known inputs. The CLI calls the server using its native session and can run with the app closed. The plugin and the Mac app can each be installed without the CLI.
- **Mac app.** When the host exposes Relay App Intents, use the listed action for the operation, such as Find Relay notes, Read Relay note, or Rename Relay note. Check the installed version's capabilities. A rename changes the title. For an unsupported action, unavailable CLI, or app crash, return to hosted MCP when available. Opening a Relay link or driving the editor with computer use is a separate UI workflow. Ask before switching to it.
- **Uncertain write.** After a timeout or crash, read the same entity from the server before switching routes or retrying. If a local edit may still be queued, preserve it and reconcile before issuing another write. Report which changes the server confirms and which are pending. If both routes are unavailable, identify the failed check and the recovery step on the affected device.

## Edit an existing note

Use `entity_get` in the link's workspace. Read the complete authored RelayMark body (shown under **Description** in the MCP response) and its **Body revision**. If the result is truncated, obtain the full body before editing. Apply the requested changes to that body, preserving other sections, formatting, and references. Call `entity_update` with the same workspace and entity IDs, the full revised `body`, and its original `expected_body_revision`. On a stale revision, read again and apply only the outstanding changes. Verify the requested changes by reading the entity back through the server. Use the same guarded workflow on another route only if it exposes the full source and revision contract.

## Mental Model

- Everything important is an entity with a type: people, notes, links, events, groups, projects, tasks, canvases, and custom vertical objects.
- User actions should go through Relay commands exposed as MCP tools. Use the tools the connected client actually lists and check their current inputs.
- Prefer composition over duplication: resolve entities, search context, act through a command, then return links/IDs and a short human summary.
- If a tool creates, updates, deletes, syncs, publishes, or sends anything, state the intended action before calling it unless the user already gave explicit permission.

## Common Workflow Shape

1. Call `list_authorized_orgs` and confirm the intended workspace if several match. Pass the chosen `organization_id` to every later Relay tool.
2. Resolve named people or entities in that workspace.
3. Search for relevant notes, links, groups, prior events, and open tasks.
4. Run the narrow command tool that performs the durable action.
5. Include resulting Relay IDs, public URLs, Google sync status, and attached context in the response when available.
6. If the tool response includes an undo hint or undo token, mention that undo is available.

## Turn a list into assigned tasks

Call `list_authorized_orgs` and select the workspace the user named. Ask them to choose if several authorized workspaces fit. For a task or a list of tasks, call the discovered `typed_entity_create` tool with that `organization_id`, a new UUID `request_id`, `type: "task"`, and an ordered `items` array. One item creates one task. Keep repeated bullets if the user included them.

Assign only when the user asks. For “assign them to me and make them due today”, supply shared `references: {"assignee":"me"}` and `fields: {"due_date":"today"}`. Relay resolves both in the selected workspace using the signed-in user and their local calendar. In a shared workspace "me" is the Person there with the user's verified email. If there is none, the row fails with a message saying what to do; pass that on and don't create a Person on your own. Other assignees use the exact authorized Person name. Omit assignment or scheduling when the user leaves it open.

Each row needs a short `name`. Preserve supporting details, people, dates and conditions in that row’s `fields.description`. Row fields and references override shared values by key. People mentioned in the text stay part of the reminder unless the user assigns it to them. A task to email someone or schedule a meeting creates the reminder only.

Report the saved count and any failed rows by name and reason. After an uncertain delivery, retry the identical ordered request with the same request ID. For corrected failed items, use a fresh request ID and send only those rows.

## Organizing work

- One workspace holds many kinds of work. Don't make a new workspace for a topic.
- Reuse an existing project or collection before creating one: search first. Keep projects few and broad, and divide the detail with tags (`tag_entity`).
- File a task in a project with `fields.project_entity_id`. A new project's `fields.description` becomes its paper.
- Write who is responsible, including an agent, and the details in the task's description (its paper). Agents are not assignees.
- Change a task's status, priority, project, assignee or dates with `task_update`, not `entity_update` attributes. `entity_get` shows them, so read back to confirm.
- List a project's tasks, or tasks by tag, assignee or status, with `task_list`. Narrow `entity_search` with `entity_type` (a slug such as `task`) and `tags`.
- To rewrite a paper's body, read it with `entity_get` first and pass its **Body revision** as `expected_body_revision` to `entity_update`. If someone changed it since, the write is refused: read again and apply your change to the current body.
- `get_type_catalog` is brief by default. Pass `slugs` for the full fields of the types you need.

## Tool Families To Look For

- Identity and discovery: `people_resolve`, `entity_search`, `entity_get`, `context_search`.
- Account scope: `list_authorized_orgs` and the optional `organization_id` argument available on Relay tools.
- Meeting and calendar work: `event_create`, event read/update tools, and Google sync flags.
- Relationship attention: `briefing_daily`, `get_at_risk_entities`.
- Touchpoints and commitments: `log_touchpoint`, touchpoint history, commitment tools.
- Journeys and matching: `journey_status` for a person's journeys, `matching_suggest`, match accept/update tools.
- Tasks: `typed_entity_create`, `task_list`, `task_update`, `entity_get`.
- Composition: `get_type_catalog` (brief by default; pass `slugs` for the full fields of the types you need), `create_canvas`, `add_to_canvas`.

## Response Style

Be concrete. Use names, dates, IDs, and links returned by Relay. Do not invent emails, event links, notes, or sync state. If resolution is ambiguous, show the candidates and ask for the missing choice before mutating data.

## Task results from a terminal agent

For work assigned from a Relay Task, including agents hosted in Rex, read
[the task-result workflow](references/task-results.md). Rex hosts execution;
the agent client's authenticated Relay MCP owns reads and writes.
