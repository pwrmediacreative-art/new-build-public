# new-build

Turn an idea into a finished, working build on your own computer, without writing code.

You type `/new-build` and your idea. It asks you a few clickable questions (about 15 minutes), makes a project folder, and builds it step by step. It checks its own work after every step, tests the finished build, and shows you it works. You can walk away while it builds.

**Never used Claude Code?** Read [START-HERE.md](START-HERE.md) instead. It takes you from zero to your first build, one step at a time.

## What it does
- **Checks the idea first:** build it now, save it for later, or add it to a project you already have.
- **Asks questions** until nothing is a guess, then cuts the idea down to a first version that works.
- **Sets a spending cap** and keeps a log of anything that costs money. It asks before going over.
- **Walks you through any accounts and keys** the idea needs, and tests that each one works before building.
- **Builds in phases,** saving after each one so nothing is lost. If you hit a usage limit, it picks up where it left off.
- **Proves it works:** opens the app in your browser, does a real test run of a bot, or runs a pretend customer through an automation.
- **Walks beginners through every step,** including getting any key a build needs, one click at a time (the new-build-help skill).
- **Draws a simple map** of how your project fits together.
- **Offers** to walk you through putting it online. Nothing goes online, gets deleted or costs money without your OK.

## What you need
- A Mac.
- [Claude Code](https://claude.com/claude-code), signed in with a **paid** Claude plan (Pro or Max).
- About 10 minutes for first-time setup. If your Mac is missing a free tool that builds need, setup tells you and helps you install it.

## Install
In Claude Code, type these two lines, one at a time:
```
/plugin marketplace add pwrmediacreative-art/new-build-public
/plugin install new-build@new-build
```
Then close and reopen Claude Code, and type:
```
/new-build <your idea>
```
The first time, it runs a short setup: where to keep projects, how to reach you, your spending cap, and some optional design helpers (installed from the people who made them).

## New Build 2.0 (try it)
`/new-build-2 <your idea>`: the newer, faster version. Up to 3 rounds of clickable questions, keys and spending limits set up first, a plain working version first, and it isn't "done" until a real person has used it and it still works 14 days later. It only asks about things that are hard to undo; everything else it picks, and shows you the list so you can change it. The original `/new-build` still works the same way.

## Use it
- **New idea:** `/new-build a page where my book club votes on the next book`
- **Keep going after a break:** open Claude Code in the project's folder and type `/new-build`.
- **Add something to a project:** in the project's folder, type `add: <what you want>`.
- **Change a setting:** just ask, for example "change my spending cap to $30".

## Update
In Claude Code, type:
```
/plugin marketplace update new-build
/plugin update new-build@new-build
```
Then reopen Claude Code. Your settings are kept in `~/.new-build/` on your Mac, outside the plugin, so updates never erase them.

## Report a problem
Open an issue at **github.com/pwrmediacreative-art/new-build-public/issues**. Say what you typed, what you expected, and what happened instead. Never include your keys.
