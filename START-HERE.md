# Start here (never used Claude before? perfect)

You'll type your idea. Claude asks you some easy click-the-answer questions. Then it builds the thing on your Mac while you do something else. No code.

Setup takes about 15 minutes, one time. Do one step, then the next.

---

## Step 1. Get Claude Pro (the paid plan)
1. Go to **claude.ai** and make an account.
2. Go to **claude.ai/upgrade**. Pick **Pro**. (Check the price there. You can cancel any time.)

Why: the building part (called Claude Code) only works on a paid plan.

## Step 2. Get the Claude app on your Mac
1. Go to **claude.ai/claude-code/desktop-download?platform=mac**. It downloads the Mac app.
2. Open the file. Drag **Claude** into **Applications**.
3. Open **Claude** from Applications. Sign in with the same account.

## Step 3. Turn on the builder (one copy-paste)
**First, accept the invite.** You got an email from GitHub saying you were invited to **new-build-public**.
- Open it. Click **View invitation**. Click **Accept invitation**.
- No email? Go to **github.com/notifications** while signed in, or ask your friend to resend it.
- Stay signed in to GitHub in your web browser. The download link below only works while you're signed in.

1. Click this link. It downloads one file: **https://github.com/pwrmediacreative-art/new-build-public/archive/refs/heads/main.zip**
   Open **Downloads**. Double-click **new-build-public-main.zip**. A **new-build-public-main** folder appears.
2. In the Claude app, click **Code** at the top of the left sidebar.
3. Under the typing box, click the first button. Pick the top choice under **Local**.
4. Click the folder button next to it. Pick **Open folder…**. Pick the **new-build-public-main** folder. Click **Open**.
5. Copy this whole message, paste it in the typing box, and press Enter:

   > Install the skills in this folder for me. Copy every folder inside `skills` into `~/.claude/skills/` (make that folder if it's missing). Don't change anything else. Then tell me in one line to quit and reopen the app.

6. If a box asks to **Allow**, click **Allow**. (It's just copying files into Claude's skills folder.)
7. Press **Cmd + Q** to quit Claude. Open it again.

## Step 4 (optional). The planner for your phone
This lets you plan ideas in normal Claude chat, even on your phone, before building.
1. On **claude.ai**, open **Settings**, then **Capabilities**. Turn on **Code execution and file creation**.
2. Go to **Customize**, then **Skills**. Click **+**, then **Create skill**, then **Upload a skill**.
3. Pick **plan-new-build.zip** from the new-build-public-main folder.
4. Now in any chat, say "plan a new build: <your idea>".

## Step 5. Build your first thing
1. In the Claude app, click **Code**. Open any folder (the new-build-public-main folder is fine).
2. Type `/new-build` and your idea. Example:

   `/new-build a page where my friends vote on movie night`

3. The first time, it asks a few setup questions. When it asks **"Have you used Claude Code before?"**, pick **Never**. Then it walks you through everything one tiny step at a time. Say yes when it offers to teach you as you go: you'll learn how this stuff works while you build. It also offers a free **starter pack** of add-ons that make your builds better. Pick the one it recommends. If one won't install by itself, it shows you exactly where to click.
4. Answer the questions. It explains every **Allow** box before you click.
5. When it shows you the plan and you say OK, it asks you to switch to **Auto**. Say yes. (Under the typing box, click the button that says **Manual**, pick **Auto**.) That lets it work without asking you every two seconds. It still asks before spending money, deleting, or putting anything online.
6. Leave your Mac **open and plugged in**, and walk away. If it needs you, a pop-up shows on your screen.

**Your first build: start tiny.** Something you can finish tonight beats a giant idea. Good first ones: a page that picks a random restaurant for you and your friends, a tracker for your workouts, a countdown page for a trip.

## Things you can say to Claude
Normal sentences work. These are handy:
- **undo that**: takes back the last change (it saves after every step, so you can't break anything)
- **explain that simply**: no tech words
- **show me** / **open my app**: see what it built
- **what did you just do?**
- **make it look nicer**
- **I'm stuck**
- **save my spot, I'm done for today**

To stop it mid-step: press **Esc** or click the stop button, then type what you want instead.

## Getting updates later
Do Step 3 again with a fresh download. Your settings are saved somewhere else, so nothing is lost.

## Saving your usage
On the $20 plan you get a limit that resets every 5 hours. The builder notices and saves usage by itself: it uses cheaper helpers for easy steps and keeps messages short. If it tells you to type `/compact`, do it. That shrinks the chat so the next step costs less.

## If you get stuck
Type **"I'm stuck"**. It'll slow down and walk you through it.
If it says **usage limit**: nothing broke. Come back when it resets, open the project folder in **Code**, and type `/new-build`. It picks up right where it stopped.

## Keys (passwords for robots)
Some ideas need an account somewhere else, like a payment site or an AI service. Claude walks you through getting each key, one click at a time, and tells you first if anything costs money. You paste keys into a small file it opens for you. Never paste them into the chat.
