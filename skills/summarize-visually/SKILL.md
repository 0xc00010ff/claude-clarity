---
name: summarize-visually
description: Make a one-page visual summary of a finished piece of work, in real screenshots, to show the team what's new. Use at the end of a feature or a change someone can see, or when the user asks to show what was built. Bug fixes and small changes skip it unless asked.
argument-hint: "[what to summarize]"
---

# Summarize visually

Make a visual summary of `$ARGUMENTS`, or of the work this session just finished.

The goal is to show other people on the team what's new. The page is scannable in a few seconds: the big picture first, then its main details.

## What goes on the page

- **A short title** that locates the area: "Billing page UI", "New user onboarding flow", "Data shape for orders".
- **An intro** of one or two sentences: what exists now and, if it matters, what changed.
- **Three or four details**, the ones that matter most to the team. Six at most. Each has a short title, one sentence, and a picture.

Show what exists now, not the story of how it got there. A picture is a real screenshot of the running app. When there is nothing to see on screen, use a small table or a diagram.

## Steps

1. **Check for the project's own way.** If the repo documents how it makes a visual summary, for example in `scripts/visual-summary/README.md`, follow that and skip the rest of these steps.
2. **Make the folder** `tmp/visual-summary/<date>-<slug>/`. Keep it out of git: if `tmp/` is not ignored, don't stage it.
3. **Take the pictures** with the best tool on hand, in this order:
   1. Playwright, if the project has it. Write a short `walk.mjs` in the folder that opens the app, does what a person would do, and saves a picture at each point worth showing.
   2. A browser tool in this session. Walk the app by hand and save a screenshot at each point.
   3. Neither. Build the page from tables and diagrams, and say so in the last step.

   The app has to be running. If it isn't, start it or say so. Use test data and clear it when done. Never send email or touch production.
4. **Look at every picture.** Retake one that shows a loading state, a cut-off word, or the wrong moment.
5. **Write `index.html`** in the folder, from the page below.
6. **Read the page as someone on the team would.** Cut what they wouldn't miss. If a browser tool can take it, save a picture of the whole page as `summary.jpg`, for places that take a picture and not a file.
7. **Send the user `index.html`**, and `summary.jpg` if there is one. Say in one line where the folder is.

The page stays on this machine. Publish it as a link only when the user asks.

## Good pictures

- Wait for the real content before each picture, so it isn't a loading state.
- Crop to what the sentence is about: one card, one dialog, one section. A whole screen only when the layout is the point.
- Use a 1440 by 900 window at twice the pixels when the tool allows it. Give that picture a `width` of half its pixel width so it shows at true size.
- Hide dev badges and error toasts before the picture.
- Save as `.jpg`, named for what it shows: `list.jpg`, `new-order.jpg`.

## The page

One self-contained `index.html` beside its pictures. Use the project's own colors and type if it has a design system. Otherwise use this:

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Billing page UI</title>
<style>
  :root { color-scheme: light dark; --bg: #fff; --fg: #1a1d21; --muted: #5c6470; --line: #e3e6ea; --card: #f6f7f9; }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #14171c; --fg: #eceef1; --muted: #9aa3af; --line: #2a2f37; --card: #1c2027; }
  }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 16px/1.5 system-ui, sans-serif; }
  main { max-width: 960px; margin: 0 auto; padding: 48px 24px; }
  h1 { font-size: 28px; line-height: 1.2; margin: 0 0 8px; }
  .intro { color: var(--muted); max-width: 60ch; margin: 0 0 32px; }
  .items { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 16px; }
  figure { margin: 0; padding: 16px; background: var(--card); border: 1px solid var(--line); border-radius: 10px; }
  figure.lead { margin-bottom: 16px; }
  h2 { font-size: 16px; margin: 0 0 4px; }
  figcaption p { margin: 0 0 12px; color: var(--muted); font-size: 14px; }
  img { display: block; max-width: 100%; height: auto; border: 1px solid var(--line); border-radius: 6px; }
  table { border-collapse: collapse; width: 100%; font-size: 14px; }
  th, td { text-align: left; padding: 6px 8px; border-bottom: 1px solid var(--line); }
</style>
<main>
  <h1>Billing page UI</h1>
  <p class="intro">One or two sentences for someone new to it.</p>
  <div class="items">
    <figure>
      <figcaption><h2>Invoices in one list</h2><p>One sentence.</p></figcaption>
      <img src="list.jpg" width="720" alt="The invoice list">
    </figure>
    <figure>
      <figcaption><h2>What we store</h2><p>One sentence.</p></figcaption>
      <table><tr><th>Field</th><th>Holds</th></tr><tr><td>plan</td><td>Monthly</td></tr></table>
    </figure>
  </div>
</main>
</html>
```

One picture can lead the page at full width: give it `class="lead"` and put it above the grid.

## Before sending

Check the page against these and fix what fails:

- The title is 60 characters or fewer, the intro 260, each detail's sentence 170.
- Every detail has a picture, a table, or a diagram, and every picture file exists.
- No em dash or en dash anywhere.

## When better tools would help

The page always gets made with what is on hand. When the result was held back, say so in one line at the end, with the fix. Offer it once and don't install anything without a yes.

- **No way to take pictures:** "I used tables in place of screenshots. With Playwright I can take real ones: `npm i -D playwright`, then `npx playwright install chromium`."
- **Pictures by hand, and the user makes these often:** the same install makes them repeatable and sharper.

If the pictures came out well, say nothing.
