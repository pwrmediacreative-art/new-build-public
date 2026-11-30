---
name: project-map
description: Draw a simple map of a project showing its pieces, how they connect, what runs when and where keys are used, as one HTML page. Use at the end of a /new-build build, after every "add:", or when the user asks to map, draw or explain how a project fits together. A 3D style is available on request.
---

# Project map

Draws a picture of how a project works, for someone who doesn't code. Output: `project-map.html` and `project-map-data.js` in the project folder. Open the page in any browser.

## 1. Read the project (facts only; don't ask)
Read only what you need: PLAN.md, PROGRESS.md, SETUP.md, SUCCESS.md if there, the main code files' names and top lines, any schedule files (cron, launchd, scheduled jobs, workflow files), and the **names** of keys in `keys.env` (never the values: use `grep -E '^[A-Z_]+=' keys.env | cut -d= -f1`, which shows names whether filled in or not). Find:
- **pieces**: the parts someone would point at: screens, code that does a job, bots, stored data, outside services (APIs, payment, email), schedules, important files. Aim for 4 to 20. Group tiny files into the piece they belong to.
- **links**: what passes between pieces, in plain words ("sends the bill amount").
- **runs**: anything that happens on its own, and when ("every day at 9am").
- **keys**: each key name, which service it's for, which pieces use it.
- **phases**: from PLAN.md, each phase with status done, now or later.
- **status** per piece: working (tested), building, broken (a failing test or known bug), planned.

## 2. Write `project-map-data.js`
```js
window.MAP_FACTS = {
  "project": "Name",
  "summary": "One plain sentence: what it does.",
  "updated": "YYYY-MM-DD",
  "pieces": [{"id": "short-id", "name": "Plain name", "kind": "screen|code|bot|data|service|schedule|file", "what": "What it does, in plain words", "where": "main file or folder", "status": "working|building|broken|planned"}],
  "links":  [{"from": "id", "to": "id", "what": "what passes between them"}],
  "runs":   [{"what": "what happens", "when": "when, in plain words", "piece": "id"}],
  "keys":   [{"name": "KEY_NAME", "service": "Company", "used_by": ["id"]}],
  "phases": [{"name": "Phase 1: first version", "status": "done|now|later"}]
};
```
Rules: plain words only, no key values ever, every `from`, `to`, `piece` and `used_by` must be a real piece id. Check the file loads before moving on (for example `node -e "global.window={};require('./project-map-data.js');console.log(window.MAP_FACTS.pieces.length)"` if node is installed).

## 3. Copy the page
- **Default: flat map.** Copy `flat-map.html` (next to this file) to `<project>/project-map.html`, unchanged.
- **3D style:** only if the user asks, or the project has 15 or more pieces and the user said yes when offered. Copy `factory-3d.html` instead. It needs internet to load its 3D library, so say so.
Never edit the copied page. Only `project-map-data.js` changes from project to project.

## 4. Show it
Open `project-map.html` in the browser, glance at it (or take a screenshot if your tool can), and fix the data if something looks wrong: missing pieces, an arrow to nowhere, jargon. Tell the user in one or two sentences what the map shows.

## Updating
On every `add:` (and whenever the project changes shape), redo steps 1, 2 and 4. The page itself stays the same. Mention what changed on the map.

## Keep out
No personal details from outside the project, no key values, and no file contents beyond names and short plain descriptions.
