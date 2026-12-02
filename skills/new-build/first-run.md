# First-time setup

Runs once, when `~/.new-build/settings.json` doesn't exist. Goal: done in under 10 minutes. Keep it friendly and short.

## 1. Say hello
One or two sentences: what /new-build does, and that setup is a few quick questions plus a check of the computer's tools.

## 2. Check the computer (facts: don't ask, look)
Check for each of these, quietly, and only mention what's missing:
- **Paid plan / long builds:** see your tool's notes.
- **git** (save points). On a Mac, if it's missing, running `xcode-select --install` opens Apple's installer window. The user clicks Install. It takes 5 to 10 minutes and is free. Explain that first, and ask before starting it.
- **Node.js 22 or newer** (needed for web apps and for installing helper skills). If it's missing, explain it in plain words, then offer the official free installer from nodejs.org (the LTS version). The user opens the download and clicks through it. Ask before downloading anything.
- **python3** is optional. Only mention it if a build needs it later.

**Speed matters here.** If git or Node is missing, ask about both in one question, then start both installs **right away, before the questions**, so they download while the user answers. Say honestly: "On a brand-new Mac these two downloads take about 10 minutes; on most Macs setup takes about 5."

While tools install, carry on with the questions below.

## 3. Ask (clickable, recommended first; questions 1-4 in one round, then 5)
1. **Where should projects live?** Suggest `~/Projects`. Other options: `~/Documents/Projects` (warn it may sync to iCloud), or a folder they name.
2. **How should I reach you when a build needs you?** Recommended: a note in the project folder (`NEEDS-YOU.md`). Other option: a Telegram message. That takes about 3 more minutes; see "Telegram" below.
3. **Default monthly spending cap per project?** Recommended: $20. Others: $10, $50, $0 (free services only).
4. **Do you write code yourself?** Recommended: No (everything is explained in plain words). Other: Yes (shorter, more technical updates).
5. **Have you used Claude Code before?** Options: "Never, walk me through everything" (sets `beginner: true`: every hands-on step comes one tiny step at a time, via the new-build-help skill), "A little", "Yes, I'm comfortable". If they pick Never, use new-build-help's caveman voice for the rest of setup too.

## 4. Helper skills (ask once, install from their makers)
Explain each in one line, and say that each one comes straight from the people who made it:
- **Impeccable** makes screens look professional. `npx -y skills add pbakaus/impeccable --skill impeccable -g -a claude-code -y`
- **find-skills** finds an extra skill mid-build when one would help. `npx -y skills add vercel-labs/skills --skill find-skills -g -a claude-code -y`
- **frontend-design** is a backup design helper. See your tool's notes for how to install it.

First check which are already installed: look at the list of skills your tool shows you (names may have a prefix, like `something:impeccable`). Only offer the missing ones, recommending all of them, in one question. Install only the ones the user says yes to, all at once. They need Node, so wait for Node to finish installing first. If one fails to install, note it in the settings file and carry on: /new-build still works without them. If anything new was installed, tell the user to close and reopen the window once, at the very end of setup.

## 5. Save
Write `~/.new-build/settings.json`:
```json
{
  "version": 1,
  "projects_folder": "~/Projects",
  "ping": { "method": "note" },
  "spend_cap_usd_month": 20,
  "user_codes": false,
  "beginner": false,
  "host": "vercel",
  "audit_skill": null,
  "channel_skill": null,
  "extra_rules": [],
  "live_rules_extra": [],
  "helper_skills": { "impeccable": true, "find-skills": true, "frontend-design": true }
}
```
Create the projects folder, plus `_projects.md` ("# My projects", one line per project) and `_ideas.md` ("# Ideas for later") inside it if they're missing.
This file lives outside the plugin, so updates never erase it. To change a setting later, the user can just ask: "change my spending cap to $30".

## Telegram (only if chosen)
1. In Telegram, message **@BotFather**, send `/newbot`, and pick any name. BotFather replies with a key.
2. Create `~/.new-build/keys.env` with two empty lines, `TELEGRAM_BOT_TOKEN=` and `TELEGRAM_CHAT_ID=`, and open it for the user. They paste the key after `TELEGRAM_BOT_TOKEN=` and save. They never paste it in chat.
3. The user sends their new bot any message, such as "hi".
4. Run `bash <script>/telegram-ping.sh --setup`, where `<script>` is `<plugin folder>/setup` for a plugin install, or `~/.claude/skills/new-build/setup` for a personal-skills install. It finds the chat ID and sends a test message. Ask the user to confirm it arrived.
5. Set `"ping": { "method": "telegram", "command": "bash <script>/telegram-ping.sh" }`, using the real folder path from step 4.
If anything fails, fall back to the note method and say so.

## Finish
Tell the user setup is done, what was saved, and how to start: `/new-build <your idea>`.
