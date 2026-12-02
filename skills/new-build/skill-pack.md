# Starter skill pack

The skills that make builds better on any project. Offered once in first-time setup (and any time the user says "install the starter pack"). Every one installs **from the people who made it**, never copied. All free.

## The pack (say each in one plain line)

| Skill | What it does, in plain words | How it installs |
|---|---|---|
| **superpowers** | Makes Claude plan first, test its work, and fix bugs carefully instead of guessing | `claude plugin install superpowers@claude-plugins-official` |
| **mattpocock-skills** (grill-me, grilling, handoff) | Asks you sharp questions until the plan is clear; hands work to a fresh session cleanly | `claude plugin install mattpocock-skills@claude-plugins-official` |
| **frontend-design** | Backup helper for good-looking screens | `claude plugin install frontend-design@claude-plugins-official` |
| **Impeccable** | Makes screens look professional | `npx -y skills add pbakaus/impeccable --skill impeccable -g -a claude-code -y` |
| **find-skills** | Finds an extra skill mid-build when one would help | `npx -y skills add vercel-labs/skills --skill find-skills -g -a claude-code -y` |
| **constraint-driven-development** | Writes down the quality bar so shortcuts can't sneak in | `npx -y skills add addyosmani/agent-skills --skill constraint-driven-development -g -a claude-code -y` |
| **api-and-interface-design** | Keeps the parts of the app talking to each other cleanly | same, with `--skill api-and-interface-design` |
| **performance-optimization** | Makes slow apps fast | same, with `--skill performance-optimization` |
| **ci-cd-and-automation** | Sets up automatic checks every time something changes | same, with `--skill ci-cd-and-automation` |
| **security-review** (ECC) | Checks logins, payments, forms and keys so nothing leaks or lets strangers in | `npx -y skills add https://github.com/affaan-m/ECC/tree/main/skills/security-review -g -a claude-code -y` |
| **click-path-audit** (ECC) | Follows every button to the end to find parts that work alone but break together | `npx -y skills add https://github.com/affaan-m/ECC/tree/main/skills/click-path-audit -g -a claude-code -y` |
| **production-audit** (ECC) | Before launch, checks "will this break when real people use it?" on your own computer | `npx -y skills add https://github.com/affaan-m/ECC/tree/main/skills/production-audit -g -a claude-code -y` |
| **safety-guard** (ECC) | Makes Claude stop and ask before risky commands, like deleting everything | `npx -y skills add https://github.com/affaan-m/ECC/tree/main/skills/safety-guard -g -a claude-code -y` |
| **claude-code-setup** (Anthropic) | Looks at your project and suggests helpful add-ons you wouldn't think of (suggests only, changes nothing) | `claude plugin install claude-code-setup@claude-plugins-official` |

(`npx` rows need Node. If Node is missing, install it first: new-build-help has the walkthrough.)

## Light pack (for Pro plans / usage saver)
Every installed plugin adds a little to every message, so with usage saver on, recommend only the skills that pay for themselves: **Impeccable**, **frontend-design** and **find-skills**. They are small: only their one-line descriptions sit in every message until a build actually uses them. Offer the full pack as the second choice, and say plainly: "The full pack makes builds a bit smarter but uses up your 5-hour limit faster."

## How to offer it
One clickable question: **Install all (Recommended)** / **Let me pick** / **Skip for now**. With usage saver on: **Light pack (Recommended)** / **Full pack** / **Let me pick** / **Skip for now**. Say: "These are free add-ons that make your builds better. They come straight from the people who made them. Takes about 2 minutes. You can remove any of them later." First check which are already installed (names may have a prefix, like `superpowers:brainstorming`) and only offer the missing ones.

## How to install (try in this order, quietly)
1. **Automatic.** Run the commands yourself, all of them, then report one line: "Installed 8 of 9."
   - If a `claude plugin install` line says the store is missing, run `claude plugin marketplace add anthropics/claude-plugins-official` once, then retry.
   - If it says `claude: command not found` (common in the desktop app), the `claude plugin` rows can't be done automatically. Use step 2 for just those.
   - If an `npx` row fails because Node is missing: do the Node walkthrough (new-build-help), then retry.
   - Anything else fails: retry once. Still failing: step 2 for that one, or skip it and log it in the settings file. /new-build works without any of them.
2. **Walk them through it, caveman style** (new-build-help rules: one step per message, wait for **Done**):
   1. "Look at the typing box. Click the **+** button next to it."
   2. "Click **Add plugins**. (If you see **Plugins** instead: click it, then **Browse plugins**.)"
   3. "A list opens. Type **superpowers** in the search box." (use the plugin's name)
   4. "Click it. Click **Install**."
   5. "If it asks who it's for, pick the one that says **for you** (or **user**)."
   6. Repeat 3–5 for each remaining plugin, one at a time.
   7. At the end: "Press **Cmd + Q** to quit Claude. Open it again. That turns them on."
3. **Still stuck?** Say it plainly: "This one won't install right now. No problem: your builds still work. We can try again later by typing **install the starter pack**." Log it and move on. Never leave them stuck on a skill.

## After installing
Anything new only shows up after a restart. Tell them once, at the very end: "Press **Cmd + Q**, then open Claude again." Save what got installed in `~/.new-build/settings.json` under `helper_skills`.
