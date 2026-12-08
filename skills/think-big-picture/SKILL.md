---
name: think-big-picture
description: A short design step to run before large planning or creative work. It turns a request into a small tree to read at one look, correct, and agree on, then sketches a few ways to carry it out and refines one. Use before a big feature, plan, document, or design, or when the user asks to break a problem down. It ends when the user says "build it" and it does not build.
argument-hint: "[the request to break down]"
---

# Think big picture

Break down `$ARGUMENTS`, or the request at hand.

Writing before the direction is clear makes the result long and buries the important parts. This step comes first. It gets the direction right, then gets the design right, and it ends when the user says "build it".

## 1. Get the direction right

1. **State the intent in one sentence.** Say the purpose, not the task: what is true when this is done, and for whom. If you can't write the sentence, ask the one question that would let you.
2. **Open up.** Break the intent into its parts, and explore what each part leads to. Read the code and the docs instead of guessing. This is your own work and the user doesn't see it.
3. **Narrow down.** Keep the parts that matter, as a short tree of plain sentences with each guess marked. Show the tree and edit it with the user until they agree.

### The tree

```
A new teammate ships a small change on their first day.
├─ Setup takes one command.
│  ├─ The script installs Node and the database. (guess)
│  └─ A failure names the fix.
├─ Their first task is picked for them.
│  └─ We keep five starter tasks tagged. (guess)
└─ Someone reviews the change the same day.
```

- The intent is the top line. Each level supports the one above it.
- Three to five parts, and at most three lines under a part. The whole tree fits on one screen.
- Every line is a full, plain sentence that is true when the work is done.
- The parts don't overlap, and together they cover the intent.
- Mark each guess with `(guess)`. Settle a guess by looking when you can. Ask the user only what only they know.
- Nothing stays that doesn't earn its place. If the user wouldn't miss a line, cut it.
- One word has one meaning for the whole tree.

Show the tree with one line under it asking what is wrong or missing. After each correction, show the whole tree again, not the change.

## 2. Get the design right

1. **Open up.** From the agreed tree, sketch two or three different ways to carry it out. Each has a name, a small picture, and what it costs. The picture is a mockup for a screen, a diagram for a flow or a structure, and an example for writing. The ways are different in kind. Ways that differ only in trim count as the same way. If there is only one real way, say so in a line.
2. **Narrow down.** Recommend one and choose with the user. Refine it until it is ready to build: the tree, the chosen design, and a few lines that say what done looks like.

## 3. Stop

This skill does not build. Don't write the code, the document, or the plan here.

End with the agreed tree, the chosen design, and what done looks like, in one short message. Then wait. The work starts when the user says "build it".

## Throughout

- The conclusion comes first, in every message.
- Short sentences, common words.
- Each message fits on one screen. If it doesn't, the direction isn't clear yet.

## Influences

| From | We take |
|---|---|
| Double Diamond | Open up and narrow down twice: first on the problem, then on the solution. |
| Minto Pyramid Principle | One idea at the top, and each level supports the one above. |
| BLUF | The conclusion comes first. |
| ASD-STE100 | Short sentences, common words, one meaning for each word. |
| ISO 24495-1 | A reader can find what they need, understand it, and use it. |
| Issue trees | A question is broken into the parts needed to answer it. |
| Commander's intent | A clear purpose keeps the direction when details change. |
| Occam's razor | Nothing stays that does not earn its place. |
