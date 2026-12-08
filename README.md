# Clarity

A plugin to help Claude say more with less words. 

Claude has a way of being verbose and obscure when writing. These are the most minimal skills I've found to help Claude communicate at the level I expect it to. 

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

