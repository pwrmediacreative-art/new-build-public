# Quick audit (after every phase)

Short and cheap. Look at real evidence: run the thing, read the output. Don't trust memory.

| # | Check | How | Blocker if it fails? |
|---|---|---|---|
| 1 | It still starts and runs | Start the app, bot or script for a moment, or run its smoke test | **Yes** |
| 2 | Automatic tests pass | Run the test command (money, math and customer-message tests are required) | **Yes** |
| 3 | This phase's goal is met | Compare against the phase in PLAN.md and show the evidence (a screenshot, output or file) | **Yes** |
| 4 | No keys in saved files | `git grep -nIE "(sk-|api[_-]?key|secret|token)[A-Za-z0-9_=:\"' -]{12,}"` finds nothing real, and `git check-ignore keys.env` says it's ignored | **Yes** |
| 5 | Spending is under the cap | SPEND.md total so far, and what the next phase will cost | **Yes** if the next phase would go over |
| 6 | PROGRESS.md is current | It says what's done and what's next | No, fix it now anyway |
| 7 | Nothing was deleted or put online | Removed files are in `_archive/`, and nothing was deployed or published without an OK | **Yes** |
| 8 | Plain words | Anything the user will read (SETUP.md, screens, messages) has no jargon | No, goes to FIX_LATER |

Write one line per phase in PROGRESS.md: `Quick audit after Phase N: 8/8 pass` (or which failed and what you did).
Blockers get fixed before the next phase. Everything else goes in FIX_LATER.md.
