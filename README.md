# Clarity

A Claude plugin that makes Claude write for a reader who has not read what Claude has read. It adds skills for engineering and research work, and a summary bar.

## The problem

A language model chooses each word to fit the text it has already read. In a long task that text includes files, logs, and names the model made up as it worked. The reader has read almost none of it.

The model's writing then refers to things the reader never saw. It also uses phrases that are common in polished writing and have no facts in them.

| Without Clarity | The reader asks | With Clarity |
|---|---|---|
| When the three are done, the objective rolls clean. | Which three? What objective? | When the tests, the docs, and the migration are done, we can release. |
| The sync gate has no fallback. | What is the sync gate? | If the check before an upload fails, the file is lost. |
| This is a serious performance problem. | How slow is it? | The page takes 9 seconds to load. |
| Four plans, one goal. | Which plans? What goal? | The plan covers pricing, sign-up, billing, and support. |

Each sentence on the left makes the reader stop and guess. The fix is to name the thing, give the number, and say the point first.

## Skills

The skills follow the order of a task.

| Skill | When | Does |
|---|---|---|
| `/clarity:think-big-picture` | Before large work | Agrees with you on a small tree of the goal, then on a design. It does not build. |
| `/clarity:speak-plainly` | In everything Claude writes | Writes and edits in plain, calm, exact language. |
| `/clarity:report-briefly` | During and after long work | Starts each report with one line that says whether you have to do anything. |
| `/clarity:summarize-visually` | When the work is done | Makes a one-page summary from real screenshots. Needs nothing installed. |

The rules come from plain-language standards and writing methods, such as ASD-STE100, ISO 24495-1, BLUF, and the Minto Pyramid Principle. Each skill lists its own.

## Summary bar
<img width="824" height="161" alt="Screenshot 2026-11-30 at 2 26 06 PM" src="https://github.com/user-attachments/assets/c166fcd4-bdf0-46c6-9e16-c67f5e248622" />  

A bar above the prompt that summarizes the current chat's big picture and current step.

| Control | Does |
|---|---|
| ✎ | Edit the summary. Your words stay until you clear the field or refresh. |
| ↻ | Write a fresh summary. |
| – | Hide the bar. |
| `/summary` | Show or hide the bar. Also `/summary show` and `/summary hide`. |

## Install

At the prompt of a terminal session:

```
/plugin install clarity --marketplace 0xc00010ff/claude-clarity
```

From a shell:

```
claude plugin install clarity --marketplace 0xc00010ff/claude-clarity
```

In the desktop app: click + next to the prompt box, then Plugins, then Add marketplace with `0xc00010ff/claude-clarity`, then Add plugin.
