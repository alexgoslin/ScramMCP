# Talking to Scram's AI in its chat

Only ever write to Scram's AI in a **project editor's** chat box (the address starts
`https://editor.buildwithscram.com/`). If you're on the dashboard or anywhere else, don't send
anything: open the project first.

## Before you send

1. Be on the page view with the chat visible (SKILL.md, "Getting back to the page view").
2. If a question form is showing (option cards, "Write my own answer", Cancel), the main chat box
   may be hidden or ignore you: answer the form, or press Cancel if you want to write your own
   instructions instead.
3. Read your own message once more: it must never ask Scram's AI to open, switch to or "try again
   to open" Run mode, in any wording. It can't. Switch Run on yourself and say "Run mode is on now
   (I switched it on for you: you can't, and don't need to)."

## Sending a short message

1. Click the chat box.
2. Put the whole text in. Use Shift+Enter for line breaks, or paste/insert the text in one go.
   Many typing tools press Enter for each line break, and Enter sends: the first line would go on
   its own and the rest would be lost.
3. Check the box holds the whole text. If it holds only part of it, clear the box and either
   attach the text as a file (below) or send it as one line (line breaks replaced by " / ").
   Never send part of a message.
4. Press Enter, or click the send arrow ("Send"). If the box still holds the text a moment later,
   click the send arrow; then try Enter again with the box focused.
5. Check the box emptied and your message appeared in the chat.

## Sending a long message as a file

Long messages (over about 1,500 characters: a step's work order, a fix list, a brief) work best as
an attached Markdown file. Typing thousands of characters is slow and fragile, and Scram's AI
reads attached `.md` files well.

1. Save the text as a `.md` file with a clear name, e.g. `step-03-timeline.md`.
2. Click the paperclip ("Attach files") and give the file to the file chooser, or drop the file
   onto the chat box, if your browser tool can hand files to a page. Check a chip with the file
   name appears in the box. If no chip appears, don't send: paste the full text instead.
3. Type a one-line pointer and send it with the file. For a build step:
   > Attached: step-03-timeline.md, the complete work order for step 3 of 9 ("Timeline"). Read
   > the whole file before doing anything, and follow it exactly.

   For any other long message:
   > Attached: my full message to you. Read all of it and follow it.
4. If you can't attach files at all, paste the full text (step 2 of "Sending a short message").

## While it works

- Signs it's working: the box says "Add to queue…", progress lines appear ("85s · 9 steps …"),
  and the send arrow has turned into a square stop button (it may have no label).
- A message sent now is queued, and Scram's AI reads it at its next step, part-way through the
  task. So normally **wait until it has finished building** before you send anything. Send while
  it works only when it's urgent and it must see it now: it's clearly heading the wrong way (one
  short correction, then let it carry on), or the user asks for something immediately.
- **To stop it** (it's going the wrong way, or the user asks): click that square stop button.
- Keep the chat scrolled to its newest message: Scram stops following new output once the chat is
  scrolled up, and a page reload redraws it from the top.
- Keep Scram's tab visible, and keep Run mode on (see [run-mode-and-preview.md](run-mode-and-preview.md)): Scram can drop back
  to Edit while its AI works.

## Reading a long reply

Scroll through the chat and zoom in to read it on screen. Copying the chat's text out with a
script can be blocked when the reply contains a link with an access key in it; reading it on screen
always works.

## Knowing it has finished

It has finished its turn when either:
- a **plan card** ("Approve plan") or a **question form** is waiting for you (act once the chat
  has settled for a few seconds); or
- the stop button has turned back into the send arrow and the chat has stayed the same for about
  25 seconds (if you never saw it working, wait for the whole chat to stay the same for 25 seconds).

If nothing at all has appeared two minutes after you sent something, it has gone quiet: nudge it
with "Please continue where you left off." A single turn can take many minutes: as long as the
stop button is showing, it's still working.

## Reading its reply

- Read only what's new since your last message.
- Skip its collapsed "Thought for …" blocks and its lists of tool steps: those are its private
  working. Its reply is the visible text.
- Plan cards and long replies are often collapsed: press **"Read more"** to read all of it.
- If an error shows (a red cross, a failed build, an error banner), and there's a control like
  "Let the AI fix it" or "Fix this", that's usually the best next click.

## Plans

Scram's AI usually shows a plan first (a card: "Review plan", the plan, "To request changes,
describe them in the message box below", and **"Approve plan"**). It builds nothing until the plan
is approved.
- Read the whole plan ("Read more").
- If it covers the request and adds nothing out of scope, click **"Approve plan"**.
- If it misses part of the request or adds something you didn't ask for, write precise corrections
  in the chat box instead; it revises the plan, and you approve the revised one.
- A plan in plain text with no button: reply "Approved: go ahead."

## Question forms

Scram's AI asks questions as a form in place of the chat box:
- **Option cards**: a bold title over a line of description. They aren't ordinary buttons: click
  the card itself. With several questions, answer each one.
- **"Write my own answer"**: a box for your own words. Type, then press Enter.
- **"Submit answers"** (when there are several questions) sends them.
- **Cancel** removes the form and brings the chat box back.

Answer from what the user wants, decisively. Pick the option that lets it get on with the work
("Just start building", a recommended option) over one that starts a conversation or stops. Never
pick an option that has Scram's AI open Run itself ("Open Run and test it for me"): switch Run on
yourself, then pick "I'll open Run myself · go ahead when it's up" if there is one, or type in
"Write my own answer": "Run mode is on now. I switched it on for you. Please carry on."

## A new chat

Start a new chat only when the current one has stopped being useful (it reset, keeps stopping
mid-reply, keeps repeating the same attempt, or no longer has the work in mind):
1. Press Escape. In the chat's title row (the chat's name in quotes, then small icons), click the
   **+**.
2. If a small menu opens, choose "New chat". If a list of past chats or a search box opens
   instead, press Escape and click the + itself. **Never open an old chat from the history.**
3. You're in a new chat when its box is empty and showing, and the chat's name changed or the
   old messages are gone.
4. Send the work again in full, with a line on what the old chat already built, so it checks the
   project and doesn't rebuild or duplicate anything.

## The model setting

If the chat has a model or thinking-level selector, Scram's own advice for building is a Claude
Sonnet model with a low thinking level (other settings cost far more credits). Set that, unless
the user has chosen otherwise.

## Its memory

In a long chat, Scram's AI's memory gets compressed, and afterwards it **can't re-open files
attached earlier**. If it asks which items are left, or starts guessing, paste the exact remaining
items into the chat (not a reference to the file). If it loses track again, start a new chat and
send the work again in full.
