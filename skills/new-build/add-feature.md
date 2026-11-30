# add: <feature>

Used inside an existing /new-build project, when the user types `add: <feature>`.

1. **Read** the project's PROGRESS.md, PLAN.md and SUCCESS.md. If a build is half-finished, say so and offer to finish it first (recommended).
2. **Fit check.** Does the feature fit this project, or is it really a new project? Does it clash with anything already built? Suggest: add it here (recommended when it fits), save it for later (in the projects folder's `_ideas.md`), or start a new project.
3. **Questions in rounds** until nothing is a guess.
4. **Smallest version** of the feature that works. Anything bigger becomes a later phase.
5. **Update the files:** add the next phase to PLAN.md (with its checkpoint and done-checklist lines), add a checkpoint to SUCCESS.md if needed, update SPEND.md if it costs anything, and update SKILLS_LOG.md if a skill helps.
6. **New keys?** Same as Step 6 of a new build: walk the user through each one and test it. Don't build until they work.
7. **Wait for the OK**, then run the build loop for the new phase.
8. **If the project is live with logins**, follow `live-rules.md`: the feature ships switched off, on for the owner only.
9. **After:** quick audit, full audit, prove it works, and **redraw the project map** with the project-map skill. Tell the user what changed in plain words.
