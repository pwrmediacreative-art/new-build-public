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

## Step 0. Settings and the right mode

1. Read the settings file `~/.new-build/settings.json`. If it doesn't exist, run first-time setup (`first-run.md`) and then come back here. If `extra_rules` lists files, read them; they add to these rules.
2. Check the user can actually run long builds (your tool's notes say how). If not, say so up front, in plain words, before anything else.
3. Pick the mode:
   - The message starts with `add:` and the current folder has a PROGRESS.md: **Add a feature** (`add-feature.md`).
   - No idea was given, and the current folder (or one the user names) has a PROGRESS.md: **Continue a build** (see "Picking back up" below).
   - No idea was given and there's no PROGRESS.md here: ask one clickable question: "What's your idea?" (they type it), or continue one of the 3 most recently changed projects in the projects folder that have a PROGRESS.md.
   - Otherwise: **New idea** (Steps 1 to 8).

## New idea

### 1. Worth it?
Read `_projects.md` and `_ideas.md` in the projects folder (from settings), and look at the project folder names there. For any project that might overlap, read the top of its own notes (README, PLAN or CLAUDE.md) before judging. If the idea will likely cost more per month than the spending cap, say so now. Then ask **one** question with the choices that fit, your recommendation first:
- **Build it** as a new project.
- **Build it new, reusing parts of <project>**, when another project has pieces worth copying.
- **Add to <project>**: say why it overlaps. On yes, go to that project and run **Add a feature** there.
- **Hand it to <channel skill>**: only if settings name a `channel_skill`, that skill is installed (its name may have a prefix, like `something:autonomous-channel-builder`), and the idea is a YouTube, Instagram or TikTok channel bot.
- **Save for later**: add a dated line to `_ideas.md` and stop. Build nothing.

Only "Build it" (or "build new, reusing parts") continues with Steps 2 to 8 here. Every other choice ends this new-idea run.

### 2. Questions in rounds
Work out every decision the build needs: who it's for, what it must do, what it looks like, where data comes from, what it costs, what accounts it needs. Ask the ones you can ask now, in one round, with recommendations. Then ask the next round based on the answers. Stop when nothing is a guess. Usually 2 to 4 rounds.

### 3. First version
Cut the idea down to the smallest version that really works and is worth using. Show the user what's in the first version and what moves to later phases. Get their OK on the cut.

### 4. Success
Write the project's `SUCCESS.md` from `templates/SUCCESS.md`: one finish line and 3 to 5 checkpoints that can be checked by looking at something real, not opinions. Pick the proof type now: **web app**, **bot**, or **automation** (see Finishing).

### 5. Spending cap
Suggest the cap from settings. Ask if this project needs a different one. List what could cost money (AI calls, paid services, hosting) with rough monthly costs. Write `SPEND.md` from the template. Every paid call from now on gets a line in SPEND.md.

### 6. Keys
List every outside account the idea needs. For each one, walk the user through getting the key, in small numbered steps, one account at a time. The user pastes each key into `keys.env` themselves, not into chat. Then you test each key with the smallest free call you can make, and report "works" or "doesn't work yet" in plain words. **Don't start building until every key works.** If an account costs money to open, that's a spending decision: ask first.

### 7. Skills
- Check the user's installed skills first. Only if they don't cover a need, search for more with find-skills (if it's installed).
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
- **Automatic tests** for anything that handles money, math or customer messages. They rerun after every change. A failing test is a blocker.
- **Update PROGRESS.md after every step,** not just every phase, so any new session can continue.
- **Pinging the user** (method from settings): only when you're truly stuck after trying the obvious fixes, or before a step would go over the spending cap. Say what you need in one or two plain sentences. With the "note" method, write `NEEDS-YOU.md` in the project folder. With a `command`, run it with the message in quotes. While you wait, do any other work that doesn't depend on the answer.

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

If a session ends (a usage limit, a closed window, a crash), the next session reads the project's PROGRESS.md and continues from where it says. Never start over. Check the last save point and the files to confirm PROGRESS.md is right, then continue the build loop. If something half-finished looks broken, go back to the last save point for that piece, then redo it.

## Projects that are live and have logins

For any project already online with user accounts, also follow `live-rules.md`.
