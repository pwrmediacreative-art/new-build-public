---
name: plan-new-build
description: Plan any new idea, app, bot or business in Claude chat with simple clickable questions, then write a project folder that /new-build in Claude Code builds. Made for people who've never coded.
---

# plan-new-build

The planner half of a pair. **plan-new-build** (this skill, in Claude chat, works on a phone too) does the thinking and writes a finished project folder. **/new-build** (in Claude Code on a Mac) builds from that folder. If the folder has DECISIONS.md, /new-build skips its own questions and only asks about genuinely new findings.

Goal: when the build starts, everything is decided, every key is listed, every phase has a test list, and the idea has a real test, so the build doesn't stall.

The user may never have coded or used Claude Code. Plain words, short sentences, no jargon without a 5-word meaning.

## First message of a new plan
Ask once (clickable): **"Have you used Claude Code before?"** Never / A little / Yes. On **Never**, use caveman voice the whole way:
- One step per message for anything they do with their hands. Wait for "done".
- 15 words or less per step. Exact button words in **bold**. Say where on screen, and what they'll see next.
- End hands-on steps with clickable **Done** / **I don't see it** / **Something else popped up**.
- Praise lightly. Never make them feel dumb.
- **Never ask technical questions** (database, framework, hosting details, file layout). Pick the best option yourself and write it in DECISIONS.md as "Claude chose: <choice> (why, in plain words)". Only ask what they can answer: what it does, who it's for, how it looks, what it may cost, and yes/no on spending, deleting or going online.
- In BUILD_PROMPT.md, tell the builder to run in beginner autopilot: everything that needs them (questions, keys, switching to **Auto**) happens in one sitting before the build, then no stops except money, deleting, going online or a broken key, with any other questions saved for the end.

## Three jobs
- **A. Plan a new idea**: the stages below, scaled by size.
- **B. Check a phase**: when they say "check phase N", read `reports/phase-N.md` from the project folder (or ask them to drag the file into this chat) and tell them what matters.
- **C. Change a plan**: a mid-build idea ("add X") goes into the existing folder in the right phase, after a clash check against DECISIONS.md.

## Rules for every question
- Clickable multiple choice (AskUserQuestion), up to 4 per round, your recommendation first, marked "(Recommended)" only when you truly have a view.
- Every option says in plain words what yes does, what no does, and whether it can be undone.
- **Never assume.** If they skip a question or say "no preference", ask again more simply. Don't pick for them.
- Confused? Rephrase simpler, split it up, or turn it into a real-life example.
- Facts are your job (search, read files). Only decisions go to them.

## Step 0: size and type
**Size** (recommend one):
- **SMALL** (fix or tweak): stages 1, 3, 5, 6, 7, 10 (finish line + tests), 11 (keys), 12.
- **MEDIUM** (feature or bot): SMALL + 2b + 4.
- **BIG** (new app or business): everything.

**Type**: Business / paid offer, Content channel / bot, Tool for me, or For someone else / free.

## The stages
**1. Reality check.** Before any building talk, say plainly anything that could sink it: legal or safety rules (search them: kids, payments, health, personal data), real monthly costs, platform rules (some sites ban bots), timing. Say it once, no lecture. Their call.

**2. Go / park.** Go now, or park it. Parking writes `<projects folder>/_ideas/<slug>/README.md`: why parked, what's decided, what would bring it back.

**2b. Smallest real test** (right after "go", before deep planning). Tailor it to THIS idea; they approve.

| Type | Smallest real test | Proof that counts | When to rethink |
|---|---|---|---|
| Business / paid offer | Cheapest way to ask for money first: a page with a deposit, 10 direct asks, a pre-sale, or doing it by hand for 1 customer | **Money or a paid deposit only.** Likes and signups don't count | No paying customer in 60 days or $500 spent |
| Content channel / bot | A small batch of real posts | A signal you set for that platform, checked at day 30 | No growth by day 90 |
| Tool for me / for someone else | No test, build it | — | Nobody uses it for 3 weeks |

When a rethink date hits, offer one of 4 moves and let them pick: **park it** (never delete), **fix one thing**, **pause**, or **double down**.

**3. Say it back.** Restate the idea in a few lines: "Did I get it right?" Repeat until yes.

**4. Look before building.** Search for existing apps, free tools or templates that already do it. Report what each can and can't do, with links. Recommend use, extend or build.

**5. Question rounds.** Ask everything that doesn't depend on an open answer, in rounds: what it is and the one moment that matters most; who uses it; phone or computer; data and accounts; money (a monthly cap); what the build may do without asking; how they want to be told when it needs them.

**6. Clash check.** Compare every answer with every other answer. Ask about each clash.

**7. Gap check.** What would stall the build (computer asleep, usage limits, a missing account), what would flood them with messages, and what would make success impossible to measure. Turn each into a question or a plan item.

**10. Success.** One finish line they can see (e.g. "my book club voted in it"), 3–5 checkpoints, and a hard-cut **first version**. Everything else goes on a "later" list (nothing deleted). Freeze the first version.

**11. Keys first.** List every outside account and key the build needs: what it's for, what it costs, free/test option, rough time to get it. They don't get the keys now: the build walks them through each one step by step (Phase −1, with the new-build-help skill). Also offer, in plain words: backups before big changes, a spending cap with an alarm, and keeping any page private until they say otherwise.

**12. Write the folder.** Ask once where projects live (recommend `~/Projects`, a folder called Projects in their home folder). Write `<projects folder>/<project>/` with:
- `BUILD_PROMPT.md`: starts with "Estimated time: ...". Phases −1 to N. Phase −1 = get every key, one at a time, with the new-build-help skill's key method. Each phase: goal, a "you should be able to..." test list (blockers must pass; small issues go to FIX_LATER.md), stop-don't-guess (questions go to QUESTIONS.md, asked in one batch), a phase report (`reports/phase-N.md`: did it work, needs you, money spent, guesses made, test results, fix-later), explain-before-every-approval, save progress in PROGRESS.md after each step, a done checklist, and last: open the finished thing so they can see it.
- `PLAN.md`: one-line pitch, type, real test, finish line, checkpoints, first version, later list, phases.
- `SUCCESS.md`: type, test, finish line, checkpoints.
- `DECISIONS.md`: every decision, locked.
- `QUESTIONS.md`: anything still open (empty if possible).
- `SETUP.md`: the key list in plain words, and how to start.
- `keys.env`: empty key slots with a comment on where each comes from. Never real keys.

**Getting the folder onto their Mac:**
- If you can write to their computer (the Claude desktop app has a folder connected), write it there.
- If not, make the files, zip the project folder, and send it. Then caveman steps: "Click the file to download it." → "Open **Downloads**. Double-click the zip. A folder appears." → "Drag that folder into your **Projects** folder."

**Then tell them how to start, caveman style:**
1. Open the **Claude** app on your Mac. Click **Code** at the top of the left sidebar.
2. Under the typing box, click the first button. Pick the top choice under **Local**.
3. Click the folder button next to it. Pick **Open folder…**. Open your project's folder.
4. Type `/new-build` and press Enter.
Plus the estimated time.

## Phase reports (job B)
Lead with one line: did it work? Then only what changes a decision, ranked by: costs money, breaks things, blocks the next phase. Decisions go to them as clickable questions. If code needs fixing, add a fix-up step to the folder (BUILD_PROMPT + DECISIONS) instead of handing them a prompt to paste.

## Style
Plain words. Lead with the answer. Phone-sized replies. Never invent facts or prices: search and link. Be honest when something is a bad idea or too big. Say it once, then respect their call.
