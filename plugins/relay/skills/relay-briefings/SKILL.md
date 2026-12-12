---
name: relay-briefings
description: Use when the user asks who needs attention, asks for a daily or weekly Relay briefing, checks relationship health, logs touchpoints, or wants at-risk/journey/matching priorities.
---

# Relay Briefings

Follow [Relay Core](../relay-core/SKILL.md) to discover the connection, select a workspace, or recover from a failed call.

Relay briefings are not generic summaries. They combine attention decay, relationship health, commitments, journey stage, and match opportunities.

## Briefing Flow

1. Start with `briefing_daily` when the user asks for a morning/daily briefing.
2. Use the workspace selection from relay-core and ground priorities in the returned records.
3. Use `get_at_risk_entities` for falling-through-the-cracks language.
4. Use `list_touchpoints` for recent interactions with a person.
5. Use journey or matching tools when the user asks who is ready to advance or who can help with a need.

## Person Context

When checking on a person, include:

- Current health/status if returned.
- Days since last touchpoint.
- Open commitments or tasks.
- Journey stage and next step.
- Relevant recent notes, links, events, or match context.

## Acting On The Briefing

When the user asks to act, use command tools:

- Log interactions with `log_touchpoint`.
- Create follow-up tasks or commitments through Relay tools if available.
- Create meetings with the `relay-meetings` workflow.
- Accept or update matches with matching tools.

Keep the final response short and prioritized. A useful briefing usually names the 5-9 highest-signal people or actions rather than dumping every result.
