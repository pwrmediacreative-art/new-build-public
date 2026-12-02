# Notes for Claude Code

How to do /new-build's steps in Claude Code. The main steps are in SKILL.md.

## Clickable questions
Use the AskUserQuestion tool: up to 4 questions per call, 2 to 4 options each. Put your recommended option first and add "(Recommended)" to its label. Use one call per round. Each question must make sense on its own, because the user may see only the question box.

## Paid plan check (Step 0)
Long builds need a paid Claude plan (Pro or Max) or a funded API account. Check quietly:
```bash
grep -oE '"(organizationType|billingType)": *"[^"]*"' ~/.claude.json
```
(If that's blocked, search `~/.claude.json` for `organizationType` with your file-search tool instead.)
- `claude_pro`, `claude_max`, `claude_team` or `claude_enterprise`: fine. On Pro, mention that big builds may pause at the usage limit and pick back up later.
- An API key and no plan: fine, but every step costs money. Say so and suggest a low spending cap.
- Nothing, or a free plan: tell the user up front that /new-build needs a paid plan, and stop.

## Skills
Use the Skill tool. Names: `impeccable`, `frontend-design:frontend-design` (or `frontend-design`), `find-skills`, `new-build:project-map` and `new-build:new-build-help` (just `project-map` and `new-build-help` when installed as personal skills in `~/.claude/skills/`), plus whatever `audit_skill` and `channel_skill` say in settings. A skill installed during this session may only show up in the next one. If so, say so and use the backup.

Installing frontend-design (after the user's yes):
```bash
claude plugin install frontend-design@claude-plugins-official
```
If that says the store is missing, run `claude plugin marketplace add anthropics/claude-plugins-official` first.

## Safe approvals (Step 8 and the build loop)
Copy `templates/claude-settings.json` to `<project>/.claude/settings.json`. In plain words, it means:
- inside the project folder, file changes and normal build steps (installing libraries, running tests, making save points) go ahead without asking;
- deleting files, putting anything online, publishing and sending code to GitHub **always** stop and ask;
- the agent can't open `keys.env`, so keys never show up in the chat.

These settings apply to any Claude Code session opened **in the project folder**, including every pick-up session.
Claude Code always asks once before saving this file. Tell the user beforehand: "You'll see one permission box for the safe-approval settings. Click Allow." If no one is there to click, carry on without it and note it in PROGRESS.md.

When you show the plan (Step 8), offer two ways to run the build:
1. **(Recommended)** Keep going in this window. For no interruptions, the user switches this window's permission mode to **Auto** (or "Accept edits") with the mode picker, which handles safe steps by itself and still stops for risky ones. You can't change the mode yourself, so tell them where it is.
2. Open a new Claude Code window in the project folder and type `/new-build`. It continues from PROGRESS.md with the project's safe settings.

## Checking keys without seeing them
Never read `keys.env` with a file-reading tool, and never print it. To check which keys are filled in, show only the names:
```bash
grep -E '^[A-Z_]+=.+' keys.env | cut -d= -f1
```
Test a key by running a tiny script that loads keys.env and prints only "works" or the error message, never the key.

## Proving a web app works
Start it (for example `npm run dev`) in the background, wait until it answers, then open a tab: `open http://localhost:<port>`. If a built-in browser tool is available, also take a screenshot to confirm it shows what it should.

## Usage limits and picking back up
If the usage limit hits, the session pauses. When the user comes back, they open Claude Code in the project folder and type `/new-build` (no idea needed). You read PROGRESS.md and continue. Tell them this in one line when the build starts.

## Helpers
For big, separate pieces of work, you can hand them to helper agents. Give each one the plan section and the files it may touch, and check its work before you mark the step done.
