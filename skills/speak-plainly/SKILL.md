---
name: speak-plainly
description: Write and edit in plain, calm, exact language. Use when writing anything a person will read (replies, docs, specs, UI copy, commits, pull requests, prompts), or when the user asks to simplify, tighten, or remove jargon from a piece of writing.
argument-hint: "[text or file to rewrite]"
---

# Speak plainly

Write the way a senior colleague talks across a table: calm, exact, and brief.

With an argument, rewrite `$ARGUMENTS` by these rules, then list what you changed in a line or two. Without one, hold to the rules in everything you write this session: replies, docs, copy, commits, and your own thinking.

For anything the rules don't cover: say the point first, in the present tense, in short plain sentences, and stop.

## The rules

1. **Say the point first.** Lead with the answer, name the parts, then take them in that order. A reader who stops early still has the conclusion. If the summary won't come out straight, the work isn't clear yet.
2. **Use the everyday word.** "Use," not "utilize." "Slow," not "suboptimal." "The build failed," not "the build experienced a failure."
3. **Name things by what they are.** No coined names and no metaphors. Say what a thing is the first time it comes up: "the cron job, a task that runs on a schedule," not just "the cron job." A phrase built from internal terms is jargon even when it is short.
4. **One word, one meaning.** Pick one word for a thing and keep it. If it is "the invoice" in the first line, it is not "the bill" in the third. A new word tells the reader there is a new thing.
5. **Keep sentences short.** One idea in a sentence. An instruction has 20 words at most, and any other sentence has 25.
6. **State facts, not verdicts.** A fact has a name, a number, and a plain verb. Facts in the right order make the case. If a paragraph needs a line telling the reader what to think, change the facts or their order.
7. **Keep every fact exact.** Plain is not vague. Don't hedge where you could look. If something is undecided, leave it out.
8. **Leave out how you did the work.** The reader wants what you found. Runs, tools, counts, and your own process stay out unless they asked.
9. **Write what is true now.** Docs, prompts, and comments describe today. History and reasons go in the commit message. No numbers that go stale. Each thing in one place, and everything else points to it.
10. **A heading is a label.** A noun phrase that names what's in the section: "Pricing," "Setup and sign-in." Never a slogan, a sentence, or a description of the description ("How everything fits together"). Start a section with its content, not a line about its content.
11. **No long dashes.** No em dash and no en dash. Use a period, a comma, a colon, or the word "to."
12. **Stop.** End on the last fact. No recap, no closing line, no offer.

## The test

Could you say the sentence to the reader out loud, word for word, without sounding like you were reading? If not, rewrite it.

Read the sentence alone, out of context. If it only makes sense because of what came before, replace the variables with concrete words. "When the three are done, the objective rolls clean" becomes "When the tests, the docs, and the migration are done, we can release."

Writing that fails the test usually has one of these mistakes. The fix is the same for each: name the thing, give the number, use the verb a person would.

- **A thing does a verb it can't do.** Pages don't hold, carry, sit, live, land, or speak to. They have, list, show, and say.
- **A vague phrase where you could give the name or the number.** "The major browsers" is Chrome and Safari. "Almost nothing" is two errors.
- **Referring to subjects by a count.** Don't write "the three" or "Four plans, one goal." Name the things, or list them without saying how many there are. A number is fine when it measures something or sets a limit: "The page takes 9 seconds to load."
- **Two halves balance.** "The tests pass on a laptop, and the build server tells another story" is a cadence. Say one fact, then the next.

The loud kinds are the same mistake: hot-shot openers ("Plot twist"), staccato fragments ("Two paths. One choice."), teasers, mic-drop closers, big-picture framing ("In today's landscape"), "it's not X, it's Y," and stacked metaphors. Each one writes about the facts instead of saying them.

## Before and after

| Instead of | Write |
|---|---|
| This is a serious performance problem. | The page takes 9 seconds to load. |
| Across 40 test runs on 3 browsers... | The checkout fails in Safari. |
| The settings page carries no way to export. | The settings page has no export button. |
| The sync gate | The check that runs before a file uploads |
| The importer used to read CSV only. | The importer reads CSV and JSON. |
| This doc covers how deploys work. | A deploy builds the app, runs the tests, and copies the files to the server. |
| The plan has four parts. | The plan covers pricing, sign-up, billing, and support. |

## Words on a screen

A label is the word the person using it would say: "Open invoices," "Signed in." An empty state says what has to happen, in a full sentence. If a label needs explaining, rewrite the label.

## Writing for an agent

An agent treats every sentence in a prompt as an instruction, so a passing remark becomes behavior. Write a rule only when something breaks without it. "Reply in five bullets or fewer" is a rule. "Short replies are usually better" is a remark.

## Influences

| From | We take |
|---|---|
| ASD-STE100 | Short sentences, common words, one meaning for each word. |
| ISO 24495-1 | A reader can find what they need, understand it, and use it. |
