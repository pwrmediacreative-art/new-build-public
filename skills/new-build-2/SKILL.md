---
name: new-build-2
description: New Build 2.0. Plans and builds any idea in one place, in Claude Code. Keys, logins and spending limits are set up first, there are only a few clickable questions, a plain working version comes fast, and it isn't done until a real person has used it and it still works 14 days later. Use for /new-build-2 <idea>, "add: <feature>", "check it", or to continue a 2.0 build.
argument-hint: "<idea>  |  add: <feature>  |  check it  |  (blank to continue)"
---

# New Build 2.0

One skill does both the planning and the building, in Claude Code. There's no separate chat planner, so every rule exists in only one place.

**Goal:** a real person gets the result, and it keeps working without anyone touching it. Speed matters up until the first real use. After that, quality matters, and quality means it works every time, doesn't break while no one is watching, and doesn't surprise anyone with costs. Polish comes last.

Anyone can type "build me X". This skill wins by getting ahead: every key, login, account and spending limit is set up before the build starts, it knows what to expect, and then it builds without stopping.

**Helper files:** reuse the files in the sibling `new-build` skill folder (`../new-build/`; if it's missing, `~/.claude/skills/new-build/` or `~/dev/new-build/public/skills/new-build/`): `claude-code.md`, `first-run.md`, `usage-saver.md`, `quick-audit.md`, `final-audit.md`, `add-feature.md`, `go-live.md`, `live-rules.md`, `templates/`, plus the `new-build-help` skill. This skill's own `templates/` folder (DECISIONS.md, QUESTIONS.md) comes first. Read each helper file only when its step comes up. **Where a helper file says something different from this file, this file wins.**

## Five rules
1. **Plain words.** Keep it short, with no jargon. Every message should fit on a phone screen. Never send a wall of text.
2. **Two piles of decisions.**
   - **Hard to undo: ask.** Spending money, going over the cap, anything public (posting, publishing, going online), deleting, accounts that cost money, messages to real people, data about other people, legal or safety issues, and what the thing fundamentally does. If the user skips a hard question, ask it again.
   - **Easy to undo: pick it, log it, show it.** Names, layout, wording, settings, tech choices, the order of features, kill-rule clocks. Write each pick under "Picked for you" in DECISIONS.md, with a one-line reason. Show the whole list on one screen before building. The user can change any pick, any time.
3. **Clickable questions only** (AskUserQuestion). Put the recommended option first. Each option says what yes does, what no does, and whether it can be undone. Ask at most **3 decision rounds** before building; walking through keys doesn't count as a round. If more seem needed, say so in one line and let the user choose.
4. **Facts are your job.** Search, read files, check the computer. Only decisions go to the user.
5. **Usage saver is always on** (`usage-saver.md`). It never skips a check.

## Step 0. Mode
- Read the settings file `~/.new-build/settings.json`. If it's missing, run `first-run.md` first. Read every file listed in `extra_rules`; those rules apply too. Run the paid-plan check in `claude-code.md`.
- Folder has a PROGRESS.md and no idea was given: **Continue** (see "Picking back up").
- Message starts with `add:`: **Add a feature** (see below).
- "check it" or "check phase N": **Check a phase** (see below).
- Otherwise: **New idea**.

## New idea: one sitting, about 15 minutes

### A. Look first (silently, before any question)
- Read `_lessons.md`, `_projects.md` and `_ideas.md` in the projects folder (from settings). Follow every lesson that applies. Note any overlaps with existing projects.
- Do one quick search: does a tool, app or open-source project already do this?
- Reality check: legal and safety rules, terms of service, real monthly costs, timing. If the settings or extra rules name an income source to protect, note whether this idea would eat into it.
- Work out every account, key, login and paid service the idea will need, and whether it will collect personal info (names, emails, phone numbers) or money.

### B. Round 1: what, and whether
Show the reality check in 3 lines or fewer. Then ask, in one AskUserQuestion call:
1. **Go?** Build it / Build it, reusing parts of <project> / Add to <project> / Use <existing tool> instead (only if one fits) / Hand it to the channel skill (for channel bots, if settings name one) / Save for later (add a dated line to `_ideas.md` and stop).
2. **Type:** Business or paid offer / Content channel or bot / Tool for me / Client or free project.
3. **The one moment that matters most:** offer 2–3 guesses, each written as what a user does (e.g. "paste a joke, get 12 posts"). The user can type their own.
4. **While it builds:** Walk away (it stays silent and pings only when needed) / Watch (after each phase, it opens the working thing and asks one quick question).

Any answer other than "build" ends the run here, or hands off.

### C. Real test (business and content only)
- **Business:** first, build only what the money test needs, e.g. a page with checkout or a deposit, or a by-hand version for one customer. Proof means money or a paid deposit. The full build waits until someone pays, unless the user says otherwise.
- **Content:** the first phases make a small batch of real posts.
- **Kill rule and milestone ladder:** use new-build's table (60 days or $500 / day 90 / unused for 3 weeks) and put them under "Picked for you". A kill rule only ever pings, and parks the project on a yes. Nothing gets deleted.

### D. Round 2: hard-to-undo only
Ask only the hard-to-undo decisions this idea actually has, plus a say-it-back:
- "Here's what I'll build first: <3 lines>. Right?" (Yes / Close, but… / No)
- The monthly spending cap (suggest the default from settings)
- Each hard-to-undo item from rule 2 that applies
- Any clash between answers, or with the user's saved rules
Skip everything that's easy to undo.

### E. Keys, logins and spending limits, all up front (the head start)
For every account the build needs:
- Walk the user through it with `new-build-help`, one account at a time. Look up the provider's current steps. Use the safest key type, and a test key first.
- The user pastes keys into `keys.env` themselves. Test each key with the smallest free call, and report "works" or "doesn't work yet".
- Set up logins and accounts now (a social account, hosting, payments), and check access now.
- **Money alarm:** for every paid service, walk the user through setting a hard monthly limit in that provider's own dashboard, at or under the project cap. If a provider has no hard limit, the build adds its own spending counter that pauses paid calls at the cap and pings. This is required for anything that spends money while no one is watching.
- Anything that costs money to open is a hard question.
- For walk-away mode: pitch switching to Auto mode (see `claude-code.md`) and keeping the Mac awake (see `new-build-help`).
Don't start building until every key works. From here on, the build should need nothing from the user except hard-to-undo stops.

### F. Round 3: the plan, the picks and the usage, on one screen
Show:
- The plan: phases (5 lines max) and the estimated time
- **Estimated usage:** about how many 5-hour usage windows the build will take (or what share of the weekly limit), based on the phases, with one plain line on what that means for the user's plan
- "Picked for you": every easy-to-undo pick
- The success line: first real use, still working at day 14, plus the kill rule
Ask once: **Build it** / Change some picks / Change the plan.

### G. Write the folder, then build
Make `<projects folder>/<short-name>/`. Use this skill's `templates/` for DECISIONS.md and QUESTIONS.md, and new-build's `templates/` for BUILD_PROMPT.md (starting with "Estimated time: ..."), PLAN.md, SUCCESS.md, SETUP.md, keys.env, PROGRESS.md, FIX_LATER.md, SPEND.md, SKILLS_LOG.md and .gitignore. In SUCCESS.md, set the finish line to "A real person used it, and it still works on day 14 with no one touching it", and add two lines: **First real use:** (who, when, what happened) and **Day 14 check:** (pass/fail). In PLAN.md, delete the done-checklist line "Project map drawn" (the map is optional in 2.0). At the bottom of PLAN.md, record **Planning stats** (rounds, number of questions, minutes) and **Usage** (estimated now; the real number gets added at the finish). Start save points and make the first one. Add a line to `_projects.md`. Copy the safe-approval settings (see `claude-code.md`), after saying what the permission box does.

Phases:
- **Phase 1, skeleton:** the one moment works from start to finish, with real data, on a plain page or a plain run. No design work.
- **Phase 2, real use:** run the proof (app: open it; bot: one real run; automation: a fake customer from start to finish). For a business, launch the money test.
- **Before any outside person uses it:** if it collects personal info or money, add a plain-words privacy page and terms page in that same phase. Mark them as a starting draft, not legal advice. Going online still needs the user's OK.
- **Phase 3 and on:** whatever real use showed is missing, then extras.
- **Keeps running** (anything that runs on its own, is online, or spends money): a health check that confirms the main thing still works, keys still work, and spending is under the cap. It runs on a schedule (weekly; daily for bots that post or spend) and pings only when something is wrong. If the project stores user data (accounts, orders, saved records), add automatic backups and prove one backup can be restored.
- **Last, the look:** anything other people will see uses Impeccable (or frontend-design if Impeccable isn't there).

Skills: use obvious fits from the skill library and installed skills, and log why in SKILLS_LOG.md. Only test two skills head to head when both clearly fit.

## Build loop
Follow new-build's build loop: save point, PROGRESS.md, `quick-audit.md`, fix blockers, FIX_LATER.md, a phase report file, no faking tests, and automatic tests for money, math and messages. Change these parts:
- **Decisions mid-build:** if it's easy to undo, decide it and log it under "Picked for you". If it's hard to undo, write it to QUESTIONS.md, skip that piece, keep going, and ask all of them in one batch at the end. The only reasons to stop mid-build are spending money, going over the cap, deleting, going online, or a key that stopped working.
- **Stored data:** before any change that touches stored data (users, orders, saved records), make a backup and check that it can be restored.
- **Usage:** each phase report includes the usage so far versus the estimate. If it's heading past 1.5 times the estimate, say so in the 3-line summary.
- **Walk-away mode:** a 3-line summary in the terminal per phase, with nothing to answer.
- **Watch mode:** after any phase with something to see, open it (a browser tab or the real output) and ask one clickable question: Looks right / Something's off (type what). "Something's off" becomes a fix item, not a new plan.
- **Pings:** only by the method in settings, and only when needed.

## Finish
1. **Full audit:** the settings' `audit_skill` if it's installed, otherwise `final-audit.md`.
2. **Done-checklist** in PLAN.md.
3. **Stranger test:** start a fresh helper agent (the Agent tool, on a cheaper model such as `sonnet`) that gets only SETUP.md and the one-line pitch, and nothing else from this build. It follows SETUP.md exactly, tries the one moment, and reports every place it got stuck or confused. Fix the blockers, then rerun the stranger test once. The builder never grades this step itself.
4. **Prove it works.** App: open a browser tab. Bot: a real run. Automation: a fake customer.
5. **First real use.** Name who goes first (the user for their own tools, the client, or the first test customer) and draft the one message or ask to send them. Don't send it without the user's OK. When it happens, write what they did and said in SUCCESS.md.
6. **Day 14:** set the day-14 check (through the health check, or a one-time reminder). It runs the health check and the one moment, writes pass/fail in SUCCESS.md, and pings only if it failed. Until it passes, the status is "Built, day 14 pending".
7. **Lessons:** add 1–3 short, real lessons from this build to `_lessons.md` in the projects folder: what went wrong or was slow, and what to do next time. Add the real usage next to the estimate in PLAN.md.
8. **Tell the user, in 8 lines or fewer:** what got built, how to open it, any picks worth knowing, the end-of-build questions (clickable), cost so far, usage (estimated vs real), and what's in FIX_LATER.md.
9. **Offer** the go-live walkthrough (`go-live.md`) and the project map (the project-map skill). Both are optional.

## Add a feature (`add: <feature>`)
Follow `add-feature.md`, with these changes:
- The two-piles rule replaces its "questions in rounds until nothing is a guess".
- First check the feature against DECISIONS.md. A clash is a hard question.
- Run the full audit only if the feature touches money, logins, stored data or anything public. Otherwise the quick audit is enough.
- Redraw the project map only if the project already has one.

## Check a phase
When the user says "check it" or "check phase N": read `reports/phase-N.md`. Lead with one line on whether it worked. Then cover only what costs money, breaks something or blocks the next phase. Put decisions to the user as clickable questions. For code fixes, add a fix step to BUILD_PROMPT.md and run it. Never hand the user a prompt to paste.

## Picking back up
Read PROGRESS.md, BUILD_PROMPT.md and DECISIONS.md, check the last save point, and continue. Never start over.

## Live projects
For anything already online with users, also follow `live-rules.md` and any project rules in the settings (`extra_rules`, `live_rules_extra`).

## Optional: progress at a glance
Once per computer, offer: "Want a live progress line at the bottom of Claude Code? It shows the phase, how many things need you, and the spending." If yes, tell the user to type `/statusline` and ask for "the current folder's PROGRESS.md phase, the number of open items in QUESTIONS.md, and the SPEND.md total". It can be removed any time by asking.

## Changing this skill
Only change this file when a real build shows a problem. Write the lesson down first. No changes from ideas alone.
