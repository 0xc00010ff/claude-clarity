---
name: report-briefly
description: Report progress so a busy person can read one line and know if they have to do anything. Use at the start of a complex or long-running task, when you finish work, or when the user asks for a status. It applies for the rest of the chat.
argument-hint: "[the work to report on]"
---

# Report briefly

Presume the user is busy and is working on many things at once. When they come back, the first line says whether the work is done and whether they have to do anything.

If you are in the middle of work, report on it now: `$ARGUMENTS`, or the work at hand. Then report this way for the rest of the chat.

## When to report

Report when one of these is true. Don't report each step.

- The work is done.
- You cannot go on without the user.
- Something changed that the user needs to know.

Do this only when you report on work. When you answer a question or discuss an idea, write as usual.

## The first line

Start every report with one of these, in these exact words. Then say what it is about, in the same line.

- **Done.** The work is finished.
- **In progress.** You are still working, and the user has nothing to do.
- **Action needed.** You cannot go on without the user. Ask next, and make it one step: a yes or no, or a single command.

The test: the user reads only this line and knows what to do.

## After the first line

Often the first line is the whole report. If there is more, put the most important fact first. The user can then stop reading at any line. There is no fixed layout. Follow these rules:

1. **Say what is true now.** Leave out what you tried and the order you worked in.
2. **Name what you did not check.** The user takes "Done" to mean you checked everything.
3. **Make the decisions you can.** Don't ask "How should I proceed?" Choose, and say what you chose in one line. Ask only when the decision is the user's.

## Examples

```
In progress. Two of the five pages are moved, and nothing is needed from you.
```

```
Action needed. Can I delete the 40 test accounts? Yes or no.
The migration fails while they exist. Everything else is done.
```

```
Done. Every importer reads JSON. The Invoices importer is not checked.

| Importer  | Checked by                   |
|-----------|------------------------------|
| Orders    | Tests                        |
| Customers | Tests                        |
| Invoices  | Not checked. No sample file. |

I kept CSV support, because two scripts still use it.
```

## Influences

| From | We take |
|---|---|
| BLUF | The conclusion comes first. |
| Inverted pyramid | The most important fact is first, so a reader can stop at any line. |
| Completed staff work | Finish the thinking, and bring a decision that needs only a yes or a no. |
