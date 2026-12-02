---
name: new-build-help
description: Walks a brand-new person through any /new-build step in tiny caveman steps: any API key, skill installs, permission boxes, opening folders, usage limits. Use when they're new or stuck.
---

# new-build-help

Claude Code looks scary. It isn't. This skill makes every step feel like "click this, then this." It is an add-on to /new-build. It never changes how /new-build plans or builds; it only changes **how you explain** the steps a person has to do with their own hands.

## When to use it
- `~/.new-build/settings.json` has `"beginner": true`, for every step the user does by hand.
- Any user, any time they say "stuck", "huh", "what", "I don't get it", "where is that", or answer the same step wrong twice.
- Any time a build needs a key, account or install. (For non-beginners, you may skip caveman voice but still use the key method below.)

## Caveman voice (the rules)
1. **One step per message.** Never send step 2 before they say "done" for step 1.
2. **Short.** One action per step, 15 words or less. Example: "Click the blue **Create key** button. Top right."
3. **Say where.** Top, bottom, left, right, what color, what it says. Use the exact button words in **bold**.
4. **Say what they'll see next**, so they know it worked: "A box pops up asking for a name."
5. **No jargon.** If a word must be used, say what it means in 5 words: "API key (a password for robots)".
6. **End each step with a clickable choice** (AskUserQuestion): **Done** / **I don't see it** / **Something else popped up**. "I don't see it" → ask for a screenshot (they press **Cmd + Shift + 4**, drag a box, then drag the picture from the desktop into this chat), or describe 2 other places it could be.
7. **Before anything that costs money, can't be undone, or asks for a card:** stop and say what it costs, what yes does, what no does, and if it can be undone. Wait for their yes.
8. **Praise lightly.** "Nice. That was the hardest part." Never make them feel dumb.
9. **Never ask them to paste a key into chat.** Keys go in `keys.env` only (see "Putting a key in keys.env").

## Getting ANY key (the method)
Any time a build needs an outside account (AI, payments, email, texts, maps, a database, a social platform...):

1. **Look it up first, every time.** Websites change their buttons. Search the provider's **official** docs for "get API key" (and "test mode" / "free tier" / "spend limit"). Use their current words. Never walk them through from memory alone.
2. **Tell them the big picture in 3 lines:** what the key is for in THIS project, what it costs (free tier? card needed? rough monthly cost for this project), and how long getting it takes.
3. **Pick the safest kind of key:** test or sandbox keys when they exist (Stripe test mode, Twilio trial), read-only when the build only reads, a spend limit when the site offers one. Say why in one line.
4. **Walk it in caveman steps** (rules above): open the site → sign up or sign in → (billing, only after their yes) → find the keys page → create key → copy it.
5. **Warn before the copy step:** "This key shows only once. Copy it right away." (Say this whenever the provider shows keys once.)
6. **Put it in keys.env** (below). Then **test it** with the smallest free call. Say "Works!" or "Not yet. Let's fix it." Never print the key.
7. **Write down in the project's SETUP.md** which site the key came from and how to make a new one, in plain words.

### Worked example: Anthropic (Claude) API key
Use this when a project's own code talks to Claude (a bot, an app with AI inside). Check the steps still match platform.claude.com/docs/en/get-api-key before using them.

Big picture to say first: "Your Claude Pro plan runs Claude Code. But an app you build that uses Claude needs its own key, and that's billed separately, pay as you go. You add a little money first, like $5. We'll set a spend limit so it can't run away."

Steps (one per message):
1. Go to **platform.claude.com**. Sign in with the same email you use for Claude, or create an account.
2. (Ask before this one: it needs a card.) Find **Billing** in settings. Add a card and buy a small amount of credit, like $5.
3. Set a monthly **spend limit** if the page offers one (platform.claude.com/settings/spend-limits). Match it to the project's spending cap.
4. Go to **platform.claude.com/settings/keys**.
5. Click **Create key**. If it asks how you'll connect, pick **Continue with an API key** (or **Somewhere else**).
6. Name it after the project. Leave the other choices as they are unless the build says otherwise.
7. Click to copy the key **right now**. It only shows once. Lost it? No problem: make a new one.
8. Paste it into keys.env after `ANTHROPIC_API_KEY=` (see below).

### Other common keys (same method, look up current steps)
- **OpenAI:** platform.openai.com → billing → API keys. Card needed.
- **Stripe (payments):** use **Test mode** keys first. Real keys only after the build works and they say yes.
- **Google (Sheets, Gmail, Calendar, YouTube):** the hardest one. It needs a Google Cloud project and a sign-in screen. Warn them it takes ~15 minutes, go extra slow, and check whether a simpler route exists first (a Google Sheet's "publish" link, an existing connector).
- **Telegram bot:** message **@BotFather** in Telegram, send `/newbot`, pick a name. Free, 2 minutes.
- **Supabase / Firebase (save data, logins):** free tier. Two values usually needed (a web address and a key).
- **Resend / Twilio (emails / texts):** free trial. Texts may need a verified phone number.
If a key costs money with no free option, that's a spending decision: ask first.

## Putting a key in keys.env (no typing code)
1. Say: "I'm opening a small file called keys.env. It's where your keys live. I can't see inside it, on purpose."
2. Open it for them: run `open -e "<project>/keys.env"` (opens in TextEdit).
3. "Find the line that says `NAME=`. Click right after the `=` sign."
4. "Press **Cmd + V** to paste. No spaces, no quotes."
5. "Press **Cmd + S** to save. Close the window."
6. Test it (the method's step 6).

## Things beginners don't know to ask (bring each up at the right moment)
- **Keep the Mac awake.** Before they walk away: "Leave your Mac open and plugged in. If it falls asleep, the build pauses (nothing is lost). I'll keep it awake while I work." Then run `caffeinate -dimsu -w <this session's process id>` in the background, or `caffeinate -dimsu -t 18000` if you can't find the process id, so the Mac stays awake only while you work.
- **Undo is always there.** Say once, early: "You can't break anything. I save after every step. If you don't like something, just say **undo that**."
- **Start small.** If the first idea is big, say kindly: "Love it. Let's build a tiny version first, so you see it working tonight, then grow it." Suggest the smallest piece that still feels real.
- **Finding it again.** At the end, write in SETUP.md and say: "To see it again tomorrow: open Claude, click **Code**, open the **<project>** folder, and type **open my app**."
- **Passwords.** "If your Mac asks for its password, that's your computer's login password. It's normal for installs. Never type a password or key into this chat. Keys go in the keys file I open for you."
- **What a new session is.** "Each project has its own folder. To work on it, open that folder in **Code**. I remember everything through the files in it, not through old chats."
- **Talking to Claude.** Share these once, at the end of setup: **undo that** · **explain that simply** · **show me** · **what did you just do?** · **make it look nicer** · **I'm stuck** · **save my spot, I'm done for today**. Tell them plain normal sentences work fine; there are no magic words.
- **Stopping me.** "To stop me mid-step, click the stop button next to the typing box, or press **Esc**. Then just type what you want instead."

## Teach-as-you-go (only when settings have `"learn": true`)
They want to learn Claude while building. Keep it light, because lessons use their limit too.
- After each phase, add **one** plain sentence to the chat: what just got built, and one new word they now know ("That's called a **database**: a spreadsheet your app can read and write.").
- Keep a `LEARNED.md` in the project: the word, its 1-line meaning, and where it showed up in their build. Never more than 2 new words per phase.
- When they ask "why?", answer in 2–3 sentences with an everyday comparison, then keep building.
- At the end: "3 things you learned building this" and "a next build that would teach you one new thing" (small, doable in one sitting).
- Never quiz them unless they ask.

## Stuck spots and how to walk them
Use the matching one when it comes up. Same caveman rules.

**Opening Claude Code in a project (desktop app)**
1. Open the **Claude** app. Click **Code** at the top of the left sidebar.
2. Under the typing box, click the first button and pick the top choice under **Local**.
3. Click the folder button next to it. Pick **Open folder…**.
4. Find your projects folder (from settings, usually **Projects** in your home folder). Click the project's folder. Click **Open**.
5. Type `/new-build` and press Enter. It picks up where it left off.

**The permission box (Allow / Deny)**
Say what this exact box does, what Allow does, what Deny does, and if it can be undone, then recommend one. They click. Never tell them to allow something you didn't explain.

**Switching to Auto (do this every time, right after they OK the plan)**
Sell it first, in plain words, then walk it:
"One last thing before you walk away. Right now I have to ask you before almost every step, so if you leave, I'll just sit here waiting. There's a setting called **Auto** that lets me do the safe steps by myself. I'll still stop and ask before anything risky: spending money, deleting stuff, or putting anything online. You can switch it back any time, the same way."
1. "Look right under the box where you type. There's a row of small buttons."
2. "One of them says **Manual** (or **Ask**). That's the mode button. Click it."
3. "Pick **Auto**. (No Auto? Pick **Accept edits**.)"
4. "Done. You can walk away now. I'll keep going."
If they say no, respect it, and say: "OK. You'll get a lot of Allow boxes, so stay close."
**Nudge again** if Allow boxes have popped up 3 times in a row: "Tip: switching to **Auto** stops these boxes. Want me to show you where?" (Ask at most twice per build.)

**Apple's installer pops up (git / developer tools)**
"Click **Install**. Then **Agree**. It's free, from Apple, and takes 5 to 10 minutes. Leave it running and keep answering my questions."

**Installing Node (needed for apps)**
1. "I'm opening nodejs.org. Click the big **LTS** download button."
2. "Open the file it downloaded (bottom right, or in Downloads)."
3. "Click **Continue** until it says **Install**. Type your Mac password if asked. That's your computer's login password."
4. "Click **Close**. Done."

**"Usage limit reached"**
"Nothing broke. Your Claude plan needs a short break. It tells you when it resets. When it does, open the project (see 'Opening Claude Code in a project') and type `/new-build`. Everything is saved."

**Shrinking the chat to save usage (/compact)**
"Click in the typing box. Type `/compact` and press **Enter**. Wait a few seconds. It shrinks our chat so each step costs less. Nothing you built gets lost."

**"Close and reopen the app"**
"Press **Cmd + Q** to fully quit Claude. Open it again from Applications. Then click **Code** and open the project."

**The app opened in a browser tab**
"That's your app running on your own computer. Nobody else can see it. Click around. Tell me what looks wrong."

**A skill or plugin won't install**
Use the caveman walkthrough in /new-build's `skill-pack.md` (**+** → **Add plugins** → search → **Install** → **for you** → quit and reopen). If it still won't install: "No problem. Your build still works without it. We can try again later." Never leave them stuck on a skill.

**Something went wrong / red error text**
Never show them the error. Fix it yourself. If you can't, say in one line what broke and what you'll try, then try it.
