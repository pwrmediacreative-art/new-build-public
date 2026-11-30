# Final audit (built in)

Used at the end of a build when the user has no audit skill of their own. Write the results to `AUDIT.md` in the project: one line per check, with **pass** or **fail** and the evidence (a file, an output line, a number, a screenshot).

1. **Success.** For the finish line and each checkpoint in SUCCESS.md: is it met? Show the evidence.
2. **Fresh start.** Follow SETUP.md exactly, as if you were a new user on this computer: install, start, use. Every step must work as written. Fix SETUP.md if it's wrong.
3. **Tests.** Run every automatic test. All pass. Money, math and customer messages all have tests.
4. **Wrong input.** Try empty, silly and very large inputs on each place the user types or uploads something. Nothing crashes, and the error messages are plain words.
5. **Screens** (if any). Check the main screens at phone width and desktop width. Text is readable and nothing overlaps. Buttons do what they say.
6. **Keys.** No key appears in any saved version (`git log -p | grep -E` for key-like strings). `keys.env` is ignored.
7. **Spending.** SPEND.md matches what was really used, and it's under the cap.
8. **Clean folder.** No leftover test junk. Old files are in `_archive/`, not deleted.
9. **Plain words.** README/SETUP and anything the user reads makes sense to someone who doesn't code.
10. **Done-checklist** in PLAN.md: every line ticked or explained.

Fix every **fail** that blocks the finish line, then re-run that check. Anything else goes in FIX_LATER.md.
End AUDIT.md with one plain sentence: "Ready" or "Not ready because …".
