# Clarity

A Claude plugin for clear, concise writing.

Claude often confuses the reader with vague references and made-up names. Clarity makes it name the thing, give the number, and say the point first.

| Before | After |
|---|---|
| When the three are done, the objective rolls clean. | When the tests, the docs, and the migration are done, we can release. |
| The sync gate has no fallback. | If the check before an upload fails, the file is lost. |
| This is a serious performance problem. | The page takes 9 seconds to load. |

## Skills

| Skill | When | Does |
|---|---|---|
| `/clarity:think-big-picture` | Before large work | Agrees on the goal and a design before building. |
| `/clarity:speak-plainly` | In all writing | Writes in plain, exact language. |
| `/clarity:report-briefly` | During long work | Says first whether you have to do anything. |
| `/clarity:summarize-visually` | After the work | Shows the result on one page of screenshots. |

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
