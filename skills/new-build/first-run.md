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

While a tool installs, carry on with the questions below.

## 3. Ask (one round, clickable, recommended first)
1. **Where should projects live?** Suggest `~/Projects`. Other options: `~/Documents/Projects` (warn it may sync to iCloud), or a folder they name.
2. **How should I reach you when a build needs you?** Recommended: a note in the project folder (`NEEDS-YOU.md`). Other option: a Telegram message. That takes about 3 more minutes; see "Telegram" below.
3. **Default monthly spending cap per project?** Recommended: $20. Others: $10, $50, $0 (free services only).
4. **Do you write code yourself?** Recommended: No (everything is explained in plain words). Other: Yes (shorter, more technical updates).

## 4. Helper skills (ask once, install from their makers)
Explain each in one line, and say that each one comes straight from the people who made it:
- **Impeccable** makes screens look professional. `npx -y skills add pbakaus/impeccable --skill impeccable -g -a claude-code -y`
- **find-skills** finds an extra skill mid-build when one would help. `npx -y skills add vercel-labs/skills --skill find-skills -g -a claude-code -y`
- **frontend-design** is a backup design helper. See your tool's notes for how to install it.

Recommend all three. Install only the ones the user says yes to. If one fails to install, note it in the settings file and carry on. /new-build still works without them.

## 5. Save
Write `~/.new-build/settings.json`:
```json
{
  "version": 1,
  "projects_folder": "~/Projects",
  "ping": { "method": "note" },
  "spend_cap_usd_month": 20,
  "user_codes": false,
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
4. Run `bash <plugin folder>/setup/telegram-ping.sh --setup`. It finds the chat ID and sends a test message. Ask the user to confirm it arrived.
5. Set `"ping": { "method": "telegram", "command": "bash <plugin folder>/setup/telegram-ping.sh" }`, using the real folder path.
If anything fails, fall back to the note method and say so.

## Finish
Tell the user setup is done, what was saved, and how to start: `/new-build <your idea>`.
