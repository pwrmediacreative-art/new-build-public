# Putting it online (walkthrough)

Only when the user says yes to "Want me to walk you through putting it online?". Every step that changes something online needs its own OK. Explain each step before doing it: what it does, what yes means, what no means, and whether it can be undone.

The standard host is in settings (`host`, normally **Vercel**). These steps are for Vercel.

## First, is Vercel the right fit?
- **Websites and web apps:** yes.
- **A bot or automation that runs on a schedule** (like once a day): usually yes, using Vercel's scheduled jobs. On the free plan, schedules can run at most once a day.
- **A bot that must run all the time** (always listening): Vercel can't do that. Tell the user in plain words, and offer to keep it running on their own computer on a schedule instead. Ask before setting anything up.

## Cost, in plain words
Vercel's free "Hobby" plan is for personal, non-commercial projects. If the project makes money or is for a business, Vercel's terms need the paid "Pro" plan (about $20 a month per person). Check Vercel's pricing page for today's price, tell the user, and **ask before choosing anything paid**.

## Steps
1. **Account.** The user makes a free Vercel account at vercel.com (signing in with email or GitHub is fine). They do this part themselves.
2. **Sign in from this computer.** Run `npx vercel login`. A browser window opens, and the user approves it. Nothing goes online yet.
3. **Keys.** For every key in `keys.env` that the live version needs, the user adds it in the Vercel project's settings, under Environment Variables, by pasting it in themselves. Or run `npx vercel env add <NAME>`, which asks them to paste it. Never paste keys into chat.
4. **Preview first.** With the user's OK, run `npx vercel` to make a private preview link. Open it and check that the main things work. Fix any problems locally and repeat.
5. **Go live.** With a separate OK, run `npx vercel --prod`. Open the live link and check it again.
6. **Record it.** Add the live link, the date and how to undo it (in Vercel's dashboard, under Deployments, pick the previous version and choose "Promote") to PROGRESS.md and SETUP.md.
7. **Own web address** (optional). Only if the user asks: buying a domain costs money, so ask first.

From now on, the project counts as **live**. If it has logins, `live-rules.md` applies to every future change.
