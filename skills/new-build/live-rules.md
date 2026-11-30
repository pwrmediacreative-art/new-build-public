# Live projects that have logins

These rules apply when a project is already online and people sign in to it. For a live bot or automation without logins, rules 2 to 7 still apply.

1. **New features ship switched off.** Put each new feature behind an on/off switch that is on only for the owner's account. The owner tries it on the real site. It's switched on for everyone only after the owner says so.
2. **Before every update:** make a save point and write down in PROGRESS.md how to undo it (for example, which earlier version to put back online).
3. **Updates go online only with the owner's OK** for that update.
4. **After every update, check the live site:** the main pages load, signing in works, and the main thing people come for still works from start to finish. Use a test account, never a real customer's.
5. **If it broke, undo it right away:** put the previous version back online, check the site again, then tell the owner in plain words what happened and what you'll try next.
6. **Anything that touches money** (prices, payments, refunds, ad budgets) needs the owner's yes for that exact change, even when it's just a fix.
7. Also follow every rule listed in `live_rules_extra` in the settings file.
