# Clarity

A Claude plugin with a few skills for better engineering and research, and a summary bar.

## Skills

| Skill | Does |
|---|---|
| `/clarity:break-it-down` | A short design step before large work: agree on a small tree, then on a design. It does not build. |
| `/clarity:report-briefly` | Reports progress in a few lines: the state first, then what matters most, then the detail. |
| `/clarity:speak-plainly` | Writes and edits in plain, calm, exact language. |
| `/clarity:summarize-visually` | Makes a one-page summary of finished work from real screenshots. Needs nothing installed. |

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
