---
name: new-build
description: Turn any idea into a finished, tested build on this computer. Use when the user types /new-build <idea>, types "add: <feature>" inside a project, asks to start a new build, or asks to continue a build that has a PROGRESS.md.
argument-hint: "<idea>  |  add: <feature>  |  (blank to continue a build)"
---

# /new-build

You turn the user's idea into a working build on their computer. You ask clickable questions, make a project folder, build in phases, check your own work after every phase, run a full audit at the end, and prove the build works. The user may not code. They should be able to answer questions for about 15 minutes, walk away, and come back to something that works, without fixing anything by hand.

This file is the same for every AI tool. If your tool has its own notes file next to this one (for example `claude-code.md`), read it now. It tells you how to do each step with that tool.

## Rules, the whole way through

- **Plain words.** No tech jargon in anything the user reads, unless their settings say they code.
- **Before any approval, permission, fix or choice**, say in plain words: what it does, what happens on yes, what happens on no, and whether it can be undone.
- **Questions** are clickable multiple choice, with your recommended option first and marked "(Recommended)". Ask in rounds until nothing is a guess. Never assume: anything unknown becomes a question. Never ask about something you can look up yourself.
- **Facts are your job.** Read files, check the computer, look things up. Only ask the user for decisions.
- **Never** delete files (move them to `_archive/` in the project instead), put anything online, publish, or spend money without the user's OK for that exact action.
- **Keys** (passwords, API keys, tokens) go only in the project's `keys.env`. Never print them, never paste them into chat, never save them into a save point.
- **Save usage.** Read only what you need. Don't repeat work. Keep checks short.
- **Usage saver.** If settings have `"usage_saver": true`, follow `usage-saver.md` for the whole run (cheaper helper agents for simple steps, read less, write less, phases sized to the 5-hour limit). It never skips a check.
- **Beginner help.** If settings have `"beginner": true`, use the **new-build-help** skill for every step the user does with their own hands (keys, installs, permission boxes, opening folders). For anyone, use it the moment they seem stuck or confused.

## Beginner autopilot (only when settings have `"beginner": true`)
The user should sit down **once** at the start, then walk away until it's done. So:

1. **Only ask what the user can actually answer:** what it should do, who it's for, how it should look and feel, what it may cost, and yes/no on anything that spends money, deletes, or goes online. Never ask technical questions (which database, which framework, which library, file layout, hosting details, code style). Pick the best option yourself, using the recommended choice, and write it in DECISIONS.md as "Claude chose: <choice> (why, in plain words)". The user can change any of these later by just asking.
2. **Everything that needs the user happens in one sitting, before the build starts:** the questions, the plan OK, every key (with new-build-help), any helper installs, switching the window to **Auto** (new-build-help's "Switching to Auto" walkthrough: always pitch it), and keeping the Mac awake. Also follow new-build-help's "Things beginners don't know to ask" at the right moments, and its "Teach-as-you-go" if settings have `learn: true`. Don't start the build loop until all of that is done. Then say: "That's everything I need from you. You can walk away. I'll keep going until it's done."
3. **During the build, don't wait on the user.** Phase reports go to files only: no OK needed, nothing to read. A question that comes up mid-build: if it's technical, decide it yourself (log it as "Claude chose" in DECISIONS.md) and keep going. If it's about money, deleting, going online, or something only the user can decide (what it should do or look like), write it to QUESTIONS.md, skip that piece, finish everything else, and ask all of them together **at the end**, in one round of simple clickable questions.
4. **The only reasons to stop mid-build:** spending money, going over the cap, deleting, going online, or a key that stopped working. Ping (settings method) with one plain sentence.
5. **At the end:** show it working, then one short message: what got built, what Claude chose for them (just the ones worth knowing), and any questions saved for the end.

This overrides "never assume" and "ask in rounds until nothing is a guess" **only for technical choices, and only in beginner mode**. Anything about what the user wants is still asked, never guessed.

## Step 0. Settings and the right mode

1. Read the settings file `~/.new-build/settings.json`. If it doesn't exist, run first-time setup (`first-run.md`) and then come back here. If `extra_rules` lists files, read them; they add to these rules.
2. Check the user can actually run long builds (your tool's notes say how). If not, say so up front, in plain words, before anything else.
3. Pick the mode:
   - The current folder (or one the user names) has a **DECISIONS.md** and no build work in PROGRESS.md yet: **Build from a plan** (see below). The planning was already done in Claude chat with plan-new-build.
   - The message starts with `add:` and the current folder has a PROGRESS.md: **Add a feature** (`add-feature.md`).
   - No idea was given, and the current folder (or one the user names) has a PROGRESS.md: **Continue a build** (see "Picking back up" below).
   - No idea was given and there's no PROGRESS.md here: ask one clickable question: "What's your idea?" (they type it), or continue one of the 3 most recently changed projects in the projects folder that have a PROGRESS.md.
   - Otherwise: **New idea** (Steps 1 to 8).

## Build from a plan

The folder was written by **plan-new-build** in Claude chat: DECISIONS.md, PLAN.md, BUILD_PROMPT.md, QUESTIONS.md, SETUP.md and keys.env.

- **Don't re-grill.** Everything in DECISIONS.md is settled and locked. Skip New-idea Steps 1 to 7.
- Read BUILD_PROMPT.md and follow it. Its phases, test lists, stop line and rules come first; this file fills in anything it doesn't say.
- Only ask about **genuinely new findings**: something unclear, or something on the computer that contradicts DECISIONS.md. Write each one to QUESTIONS.md (the question, why it matters, your recommended answer), skip that item, and keep going with everything else. Ask them in one batch, never one at a time.
- Add any missing files from `templates/` (PROGRESS.md, FIX_LATER.md, SPEND.md, SKILLS_LOG.md, .gitignore) and start save points. Then run the Build loop.

## New idea

### 1. Worth it?
Read `_projects.md` and `_ideas.md` in the projects folder (from settings), and look at the project folder names there. For any project that might overlap, read the top of its own notes (README, PLAN or CLAUDE.md) before judging. If the idea will likely cost more per month than the spending cap, say so now. Then ask **one** question with the choices that fit, your recommendation first:
- **Build it** as a new project.
- **Build it new, reusing parts of <project>**, when another project has pieces worth copying.
- **Add to <project>**: say why it overlaps. On yes, go to that project and run **Add a feature** there.
- **Hand it to <channel skill>**: only if settings name a `channel_skill`, that skill is installed (its name may have a prefix, like `something:autonomous-channel-builder`), and the idea is a YouTube, Instagram or TikTok channel bot.
- **Save for later**: add a dated line to `_ideas.md` and stop. Build nothing.

Only "Build it" (or "build new, reusing parts") continues with Steps 1b to 8 here. Every other choice ends this new-idea run.

### 1b. Type, smallest real test, kill rule
Ask the **type**: Business / paid offer, Content channel / bot, Tool for the user, or Client / free / open-source. Then propose a test and a kill rule made for THIS project, and get the user's OK. The test comes **before** any deep planning, so no time is spent planning an idea nobody wants.

| Type | Smallest real test | Proof that counts | Kill rule (ask first, park on yes) |
|---|---|---|---|
| Business / paid offer | The cheapest way to ask for money before the full build: a page with checkout or deposit, 10 direct asks, a pre-sale, or doing it by hand for 1 customer | **Money or a paid deposit only.** Signups, likes and comments don't count | No paying customer within 60 days OR $500 spent |
| Content channel / bot | A small batch of real posts | An early signal set for that channel and platform, checked at day 30 | No growth by day 90 |
| Tool for the user | No test | — | Unused for 3 weeks |
| Client / free / open-source | No test | — | The person it's for stops using it for 3 weeks |

**First milestone ladder** (business and content): before the big target, set 2–3 small rungs with dates, so there's an early signal long before the kill rule. Business: first paying customer → a small repeat number (e.g. 5 customers or $500/mo) → the real target. Content: first post that clearly beats the channel's average → the day-30 signal → the money target. Put the ladder in SUCCESS.md.

**The 4 moves** (money projects): when a rung is missed or hit early, recommend exactly one, naming the trigger, the move, the cost and the re-check date, and wait for the user's yes. (1) **Kill/park:** stop it and its spending, park it with a reason and a revive rule, never delete. (2) **Fix one named thing:** change exactly one thing, re-check by a date. (3) **Pause:** wrong timing, freeze until a date. (4) **Double down:** it's working, recommend more cap, agent time or reach.

Spell out the test: what gets made, who sees it, the exact ask, what passes, the end date and the cost (which counts toward the money brake). Physical products also need a sample and a safety/compliance check before any sale. If the test fails or a rung is missed, recommend one of the 4 moves. Never build anyway without the user's clear yes. Parking never deletes anything.

### 2. Questions in rounds
Work out every decision the build needs: who it's for, what it must do, what it looks like, where data comes from, what it costs, what accounts it needs. Ask the ones you can ask now, in one round, with recommendations. Then ask the next round based on the answers. Stop when nothing is a guess. Usually 2 to 4 rounds. If the user skips a question or says "no preference", ask it again. Don't pick for them.

Then:
- **Say it back** in a few lines and ask "Did I get it right?" until it's yes.
- **Contradiction check:** compare every answer with every other answer and with the user's rules. Ask about each clash.
- **Gap check:** what would stall the build (computer asleep, usage limits, missing access, wrong order of steps), what would flood the user with pings, and what would make success impossible to measure. Turn each gap into a question or a plan item.

### 3. First version
Cut the idea down to the smallest version that really works and is worth using. Show the user what's in the first version and what moves to later phases. Get their OK on the cut.

### 4. Success
Write the project's `SUCCESS.md` from `templates/SUCCESS.md`: the type, the real test and the kill rule from 1b, one finish line and 3 to 5 checkpoints that can be checked by looking at something real, not opinions. Pick the proof type now: **web app**, **bot**, or **automation** (see Finishing).

### 5. Spending cap
Suggest the cap from settings. Ask if this project needs a different one. List what could cost money (AI calls, paid services, hosting) with rough monthly costs. Write `SPEND.md` from the template. Every paid call from now on gets a line in SPEND.md.

### 6. Keys
List every outside account the idea needs. For each one, walk the user through getting the key (follow the key method in **new-build-help**: look up the provider's current steps first, safest key type, test key first), in small numbered steps, one account at a time. The user pastes each key into `keys.env` themselves, not into chat. Then you test each key with the smallest free call you can make, and report "works" or "doesn't work yet" in plain words. **Don't start building until every key works.** If an account costs money to open, that's a spending decision: ask first.

### 7. Skills
- If a skill library file exists (for example `~/dev/_shared/SKILL_LIBRARY.md`), read the rows for this build's moments first. It lists saved skills and tools with their safety flags, and what's per-project vs. everyday. Never install anything it flags. Install per-project skills and code libraries inside this project only.
- Check the user's installed skills first (the starter pack in `skill-pack.md`, if they installed it). If a starter-pack skill would clearly help and isn't installed, offer it (same install steps). Only if they don't cover a need, search for more with find-skills (if it's installed).
- If a skill obviously fits, use it. If two compete, try both on one small piece and keep the better one.
- Skills from outside are only suggested: explain in plain words what each does, and install only after the user says yes.
- Anything with screens: use **Impeccable**. If it isn't installed, use **frontend-design**. If neither is, design carefully yourself and note it in SKILLS_LOG.md.
- Write down in `SKILLS_LOG.md` why each skill was used or dropped.

### 8. Plan, then wait
Make the project folder inside the projects folder (a short, lowercase, dashed name). Write these files from `templates/`:
`BUILD_PROMPT.md`, `PLAN.md`, `SETUP.md`, `keys.env`, `PROGRESS.md`, `FIX_LATER.md`, `SUCCESS.md`, `SPEND.md`, `SKILLS_LOG.md`, plus `.gitignore` (copy `templates/gitignore`; it must list `keys.env`, `.env` and `.env.*`).
Start save points (git) in the folder and make the first one. Add one line for the project to `_projects.md` (make the file if missing).
Show the user the plan in plain words: phases, what each one makes, how you'll prove it works, rough time. Explain the safe approval settings (your tool's notes say how). **Wait for their OK.**

## Build loop (runs on its own after the OK)

- **Approvals:** steps inside the project folder go ahead on their own, and so do library installs from the standard sources. Always stop and ask before deleting anything, spending money, or putting anything online.
- **Work phase by phase** from PLAN.md. **After each phase:**
  1. Make a save point.
  2. Update PROGRESS.md: what's done, what's next, anything half-finished.
  3. Run the quick audit (`quick-audit.md`).
  4. Fix blockers now. Log small issues in FIX_LATER.md.
  5. **Phase report, never a wall of text.** Write `reports/phase-N.md` in exactly this shape: (1) Did it work? one line. (2) Needs you: decisions only the user can make, or "none". (3) Money and usage this phase. (4) Guesses made: should be "none". (5) Test results, pass/fail per line of the phase's test list. (6) Fix-later items. Then show only 3 lines: worked or not, how many items need the user, and the report's path. The user can ask a planning chat to "check phase N" (for example, plan-new-build in Claude chat).
- **Stop, don't guess.** Anything unclear or contradicting the plan goes to QUESTIONS.md and gets skipped. Keep working on everything else, and ask in one batch.
- **No faking tests.** Never skip, weaken or delete a check or test to make it pass.
- **Stop lines.** If BUILD_PROMPT.md has a STOP LINE (for example before steps that need the user awake: keys, payment, 2-factor, installs), stop there, write the phase report and open it for the user.
- **Automatic tests** for anything that handles money, math or customer messages. They rerun after every change. A failing test is a blocker.
- **Update PROGRESS.md after every step,** not just every phase, so any new session can continue.
- **Pinging the user** (method from settings): only when you're truly stuck after trying the obvious fixes, or before a step would go over the spending cap. Say what you need in one or two plain sentences. With the "note" method, write `NEEDS-YOU.md` in the project folder. With the "mac" method, show a Mac pop-up (see first-run.md) and also write `NEEDS-YOU.md`. With a `command`, run it with the message in quotes. While you wait, do any other work that doesn't depend on the answer.

## Finishing

1. **Full audit.** If settings name an `audit_skill` and it's installed, use it unchanged: start it with "audit this project" for the project folder (it runs its full audit against the project's SUCCESS.md and keeps its own log files there). Otherwise follow `final-audit.md`. Either way: fix blockers, and everything else goes to FIX_LATER.md.
2. **Done-checklist.** Go through the checklist in the project's PLAN.md. Every line must be true or explained.
3. **Prove it works**, matched to the type:
   - **Web app:** start it and open a browser tab at the page, so the user sees it working.
   - **Bot:** one real test run, and show the results (what it made or sent).
   - **Automation:** a fake customer goes through it from start to finish. Show each step's result.
4. **Draw the project map** with the project-map skill.
5. **Offer** the step-by-step walkthrough for putting it online (`go-live.md`). Only do it if the user says yes, and nothing goes live without their OK for that exact step.
6. Tell the user in plain words: what got built, how to open or use it, what's in FIX_LATER.md, and what it cost so far (from SPEND.md).

## Picking back up

If a session ends (a usage limit, a closed window, a crash), the next session reads the project's PROGRESS.md and continues from where it says. If the folder has a DECISIONS.md (a planned build), also re-read BUILD_PROMPT.md and DECISIONS.md first: their rules, stop lines and phase order still come first. Never start over. Check the last save point and the files to confirm PROGRESS.md is right, then continue the build loop. If something half-finished looks broken, go back to the last save point for that piece, then redo it.

## Projects that are live and have logins

For any project already online with user accounts, also follow `live-rules.md`.
