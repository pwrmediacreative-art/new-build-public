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

## 2b. Usage saver (decide quietly from the plan check)
If the plan check shows **Pro** (`claude_pro`), set `usage_saver: true` and tell the user in one plain line: "You're on the $20 plan, so I'll work in a way that saves your usage: cheaper helpers for simple steps, short messages, and only the add-ons you need." On Max, Team or Enterprise, leave it off. Either way the user can switch it later ("turn usage saver on/off").

## 3. Ask (clickable, recommended first; questions 1-4 in one round, then 5-7)
1. **Where should projects live?** Suggest `~/Projects`. Other options: `~/Documents/Projects` (warn it may sync to iCloud), or a folder they name.
2. **How should I reach you when a build needs you?** Recommended for beginners: **a pop-up on your Mac** (`"ping": {"method": "mac"}`: run `osascript -e 'display notification "<message>" with title "Your build needs you" sound name "Glass"'` and also write `NEEDS-YOU.md`). Otherwise recommended: a note in the project folder (`NEEDS-YOU.md`). Other option: a Telegram message. That takes about 3 more minutes; see "Telegram" below.
3. **Default monthly spending cap per project?** Recommended: $20. Others: $10, $50, $0 (free services only).
4. **Do you write code yourself?** Recommended: No (everything is explained in plain words). Other: Yes (shorter, more technical updates).
5. **Have you used Claude Code before?** Options: "Never, walk me through everything" (sets `beginner: true`: every hands-on step comes one tiny step at a time, via the new-build-help skill), "A little", "Yes, I'm comfortable". If they pick Never, use new-build-help's caveman voice for the rest of setup too.
6. **(Only if Never or A little) Want me to teach you as we go?** Options: "Yes, short lessons" (sets `learn: true`: one plain sentence after each step and a list of new words in LEARNED.md; uses a little more of your limit), "No, just build it". Recommend Yes for Never.
7. **(Only if Never or A little) Want Claude to explain what it builds, everywhere?** This turns on Claude Code's built-in **Explanatory** style: after each piece of work, Claude adds a short note on what it made and why. Options: "Yes, explain as you go" (Recommended for Never), "No thanks". Say: "It uses a bit more of your limit. You can switch it off any time by saying **turn explain mode off**." On Yes: in the desktop app, set the output style to Explanatory with its settings tool (the user approves it); otherwise add `"outputStyle": "Explanatory"` to `~/.claude/settings.json`, keeping everything else in that file. It starts in the next new conversation.

## 4. Starter skill pack (ask once, install from their makers)
Follow `skill-pack.md` (next to this file): one clickable question (Install all / Let me pick / Skip), install automatically, and walk the user through by hand, caveman style, only for any that can't install automatically. A failed install never blocks setup. The `npx` installs need Node, so wait for Node to finish first. If anything new was installed, tell the user to quit and reopen the app once, at the very end of setup.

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
  "learn": false,
  "usage_saver": false,
  "host": "vercel",
  "audit_skill": null,
  "channel_skill": null,
  "extra_rules": [],
  "live_rules_extra": [],
  "helper_skills": { "superpowers": true, "mattpocock-skills": true, "frontend-design": true, "impeccable": true, "find-skills": true, "constraint-driven-development": true, "api-and-interface-design": true, "performance-optimization": true, "ci-cd-and-automation": true }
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
