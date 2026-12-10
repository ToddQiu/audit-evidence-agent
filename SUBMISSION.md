# Devpost 提交文案草稿（英文，提交时复制粘贴，链接到时再填）

## Title
Audit Evidence Agent — which Jira work is missing audit evidence?

## Tagline (one line)
Ask in plain language; get a risk-ranked audit checklist with sources — no more opening every issue to check attachments.

## Category
Apps for Business Teams

## Bonus prizes
- [x] Best Agents — Rovo/Assignable agents (`rovo:agent` + 4 reusable `action` modules)
- [ ] Best app with Atlassian MCP
- [ ] Best apps with Teamwork Graph integration
- [ ] Best Marketplace published app

## Description (paste into Devpost)
Finance and audit teams ask the same question every quarter: which completed work is still missing an invoice, a contract, or an approval? Today that means opening every Jira issue and checking attachments one by one.

Audit Evidence Agent is a Rovo agent built on Forge. Ask "Which issues are missing audit evidence in AUDIT-DEMO?" and it:
1. Lists the issues in the project (Jira).
2. Checks each issue's attachments, labels and status, and scores missing evidence — missing invoice +40, missing contract +30, missing approval +30, no assignee +10, Done-but-incomplete +20 (cap 100; 70+ High).
3. Searches Confluence before calling anything missing, in case the contract or policy lives there instead of on the issue.
4. Returns a table — Issue | Missing evidence | Risk | Source (issue key + attachment filename) — plus the top 3 items to chase first, with owner and next step.

It is read-only: all four actions are GET, it cannot create, edit or delete anything, and it runs as the chatting user, so it can only see what that user is allowed to see. It never invents evidence — every claim cites a source, and a "not found" is reported as not found.

## How it meets the technology requirement
Built on Atlassian Forge (`rovo:agent` module) and integrates with Jira and Confluence via `@forge/api` (`asUser()`). Four actions: `get-audit-issues`, `check-issue-evidence`, `search-confluence-evidence`, `generate-audit-checklist`.

## Installation instructions (for judges)
1. Open the installation link: [PASTE LINK HERE]
2. Select your Jira + Confluence site and approve the read-only scopes (`read:jira-work`, `read:jira-user`, `read:confluence-content.summary`, `read:confluence-space.summary`).
3. In Jira, create a project with key `AUDIT-DEMO` and the 8 demo issues in `demo-data/seed-issues.md` (or use your own project key — the agent asks for it if it is not in the conversation).
4. In Rovo, open Audit Evidence Agent and ask: "Generate this quarter's audit checklist for AUDIT-DEMO"

## Demo video
[PASTE PUBLIC YOUTUBE LINK HERE — under 5 minutes]

## Built with
Forge, Rovo, Jira, Confluence, Node.js 24
