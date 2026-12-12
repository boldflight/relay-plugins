---
name: relay-meetings
description: Use when creating, updating, preparing, publishing, or syncing Relay meetings/events, especially when the user asks to invite people and attach notes, links, or related context.
---

# Relay Meetings

Follow [Relay Core](../relay-core/SKILL.md) to discover the connection, select a workspace, or recover from a failed call.

Use Relay's event workflow as a composed command sequence. Do not manually create calendar records outside Relay.

## Prepare for a meeting

Use the workspace selection in relay-core. Resolve the attendees and find the meeting, recent notes, and commitments. Summarize what changed and suggest questions for the meeting. When the user asks to save the prep, create a note and return its ID.

## Create A Meeting

1. Parse the requested date/time/timezone. If the user says a relative day such as Friday, resolve it to an absolute date before creating the event.
2. If the user names a Relay organization, or multiple organizations are available, call `list_authorized_orgs` and use the right `organization_id` on every tool call.
3. Resolve attendees with `people_resolve`. Use people entity IDs for `attendee_entity_ids`; do not make up email addresses.
4. Search for requested prep material with `context_search`, starting with exact titles or phrases.
5. Search for adjacent context if requested: same project/group, recent notes mentioning attendees, links with matching terms, prior related events.
6. Call `event_create` with:
   - `name`
   - ISO `starts_at` and `ends_at`
   - `attendee_entity_ids`
   - `context_entity_ids`
   - `organization_id` if selected or required
   - `sync_to_google: true` when the user asks for Google/calendar sync
   - `publish: true` when the user asks for a public event link or non-Relay access
7. Report the created event, invited people, attached context cards, Google sync status, and public URL if returned.

## Relay Demo Pattern

For: "Create a meeting for Friday, invite Aaron, Andrew, and Justin, attach my notes Relay Demo, add relevant notes or links."

Use:

1. `people_resolve` with `["Aaron", "Andrew", "Justin"]`
2. `context_search` with `"Relay Demo"`
3. `context_search` with attendee names plus `"Relay Demo"` or related project/group terms
4. `event_create` with resolved attendee IDs and selected context IDs

## Guardrails

- If any attendee has multiple plausible matches, ask before creating the meeting.
- If no exact note is found, attach only clearly relevant context and say what was missing.
- If the user asks to invite people, the event should be synced to Google only through Relay's event command, not via a separate Google Calendar tool.
