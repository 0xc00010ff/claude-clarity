# Clarity

A Claude plugin with a few skills for better engineering and research, and a summary bar.

## Skills

| Skill | Does |
|---|---|
| `/clarity:break-it-down` | A short design step before large work: agree on a small tree, then on a design. It does not build. |
| `/clarity:speak-plainly` | Writes and edits in plain, calm, exact language. |
| `/clarity:visual-summary` | Makes a one-page summary of finished work from real screenshots. Needs nothing installed. |

## Summary bar

A row above the prompt that says what the chat is for and where it is, in two short sentences. It updates after each reply. Each chat's summary is saved, so an old chat shows its last summary when you open it again.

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
