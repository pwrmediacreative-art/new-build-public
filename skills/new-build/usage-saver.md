# Usage saver

On when `~/.new-build/settings.json` has `"usage_saver": true`. First-time setup turns it on automatically for Pro plans (the $20 plan with a limit that resets every 5 hours), and the user can turn it on or off any time ("turn usage saver off"). Goal: get the whole build done inside as few 5-hour windows as possible, without ever lowering the quality checks.

## 1. Pick the cheapest brain for each step
- Do the planning, the hard decisions and the final check yourself.
- Hand simple, mechanical work to a helper agent on a smaller model (the Agent tool's `model` option: `haiku` for very simple steps, `sonnet` for normal coding). Simple work means: copying templates, renaming, writing boilerplate files, running tests and reporting pass/fail, searching for where something is, filling in PROGRESS.md. Give the helper only the files it needs and one clear job. Check its result in a few lines, not by redoing it.
- Never use helper agents just to go faster. Each one starts from zero and costs extra. Use them only when they are cheaper than doing it yourself.
- If the user's model picker shows a cheaper default model than the one they're on, mention it once at the start of the build, in one plain line, with what it changes. Don't change it for them.

## 2. Read less
- Never read a whole big file to find one thing. Search for it, then read only that part.
- Don't re-read a file you just wrote or edited.
- Read templates once per build, not once per phase.
- Don't open `node_modules`, build output, lock files, images or logs unless a test points there.

## 3. Write less
- Phase reports: 3 lines in the chat, details only in the report file.
- No recaps of what you just did. No long explanations unless the user asks.
- Questions: one round with up to 4 clickable questions beats many single questions.

## 4. Keep the conversation short
- After each phase, everything needed to continue is in PROGRESS.md and the save point. When a phase ends and the conversation is long, tell the user in one line: "Type `/compact` and press Enter. It shrinks our chat so the next phase costs less. Nothing gets lost." (In beginner mode, walk it caveman style.)
- For a brand-new phase after a long day, a fresh session (`/new-build` in the project folder) is cheaper than a long one.

## 5. Plan around the 5-hour window
- Size phases so each one fits in roughly one window. Big phases get split.
- When the limit is close, finish the current small step, update PROGRESS.md, make a save point, and stop cleanly. Tell the user in plain words: "We hit the limit for now. It resets in about [time]. Then open the project and type `/new-build`."
- Do the cheap, mechanical phases (setup, templates, tests) with helpers on smaller models, and save the user's main model for design and hard bugs.

## 6. Fewer always-on add-ons
Every installed plugin adds a little to every message. With usage saver on, the starter pack recommends the **light pack** (see `skill-pack.md`) and offers the full pack only if the user asks.

## Never trade away
Usage saver never skips the quick audit, the tests, the key checks, the stop-don't-guess rule or the explanations before an approval. It cuts waste, not checks.
