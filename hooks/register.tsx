import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import type { Exchange, Summary } from '../types'
import { SUMMARY_ICON } from './icon'

const summary = atom({ plugin: 'clarity', key: 'summary' } as const, { text: '', isUpdating: false } as Summary, {
  shape: 'summary-1',
})
const lastPrompt = atom({ plugin: 'clarity', key: 'lastPrompt' } as const, '', { shape: 'prompt-1' })
const lastAnswer = atom({ plugin: 'clarity', key: 'lastAnswer' } as const, '', { shape: 'answer-1' })
const firstPrompt = atom({ plugin: 'clarity', key: 'firstPrompt' } as const, '', { shape: 'first-1' })
const history = atom({ plugin: 'clarity', key: 'history' } as const, [] as Exchange[], { shape: 'history-1' })

// How much of the chat the summary reads: the newest exchanges, back to this
// many characters, each message clipped first; plus the chat's opening message.
const HISTORY_CHARS = 16000
const PROMPT_CHARS = 2000
const ANSWER_CHARS = 4000
const KEPT_EXCHANGES = 40
const isEditing = atom({ plugin: 'clarity', key: 'isEditing' } as const, false, { shape: 'editing-1' })
const isHidden = atom({ plugin: 'clarity', key: 'isHidden' } as const, false, { shape: 'hidden-1' })
// The id of the chat the values above belong to. The values last only as long
// as the process, and one process can move between chats (/clear, /resume).
const owner = atom({ plugin: 'clarity', key: 'owner' } as const, '', { shape: 'owner-1' })

// Each chat's summary is also kept in the store under its id, so it is there
// when the chat is opened again. The oldest go once there are this many.
const KEPT_SUMMARIES = 1000
const BLANK: Summary = { text: '', isUpdating: false }
const storeKey = (id: string) => `summary:${id}`

// The summary last kept for a chat, if any.
const kept = async ($: EngineInterface, id: string): Promise<Summary | undefined> => {
  const value = await $.store.get(storeKey(id)).catch(() => undefined)
  if (!value || typeof value !== 'object') return undefined
  const { text, updatedAt, isPinned } = value as Partial<Summary>
  if (typeof text !== 'string' || !text) return undefined
  return {
    text,
    isUpdating: false,
    ...(typeof updatedAt === 'number' ? { updatedAt } : {}),
    ...(isPinned === true ? { isPinned: true } : {}),
  }
}

const keep = async ($: EngineInterface, id: string, s: Summary) => {
  if (!s.text) return
  await $.store.set(storeKey(id), { text: s.text, updatedAt: s.updatedAt, isPinned: s.isPinned }).catch(() => {})
}

const prune = async ($: EngineInterface) => {
  const keys = (await $.store.keys()).filter(key => key.startsWith('summary:'))
  for (const key of keys.slice(0, -KEPT_SUMMARIES)) await $.store.delete(key)
}

// Makes the values this chat's own and answers its id. On a chat opened again
// it brings back the summary kept for it. When the process has moved to
// another chat, nothing of the last one carries over.
const adopt = async ($: EngineInterface) => {
  const id = await $.session.id()
  const was = await read($, owner)
  if (was === id) return id

  const before = await kept($, id)
  if (was) {
    await update($, history, () => [])
    await update($, lastPrompt, () => '')
    await update($, lastAnswer, () => '')
    await update($, firstPrompt, () => '')
    await update($, isEditing, () => false)
    await update($, summary, () => before ?? BLANK)
  } else if (before) {
    await update($, summary, () => before)
  }
  await update($, owner, () => id)
  return id
}

const SYSTEM = `You write a status line for one chat between a person and an AI assistant. The person runs dozens of these chats at once and clicks between them; this line reminds them in one glance what the chat is for and where it is.

Write exactly two short sentences:
1. The goal: what the chat as a whole is building or doing, in 3 to 7 words.
2. Where it is now: the current step, in 2 to 6 words.

Start each with a verb in -ing form or a noun; plain words, no names of people, no "the chat", "the user" or "the assistant".
Keep the goal sentence the same as the previous one unless the chat has clearly moved on to a different goal. Change the second sentence to match the latest step.

Examples:
Creating a Claude Mod for summaries. Editing the prompt.
Fixing the checkout bug. Waiting on PR review.
Planning the Q3 launch email. Drafting the subject lines.

Reply with the two sentences only: no quotes, no markdown.`

const EMPTY = 'Nothing to summarize yet. A summary appears after the first reply.'

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max)}…` : text)

// The newest exchanges that fit in HISTORY_CHARS, oldest first, led by the
// chat's opening message when it is no longer among them.
const recent =(exchanges: readonly Exchange[], opening: string) => {
  const kept: string[] = []
  let used = 0
  for (const { prompt, answer } of [...exchanges].reverse()) {
    const one = `Person: ${prompt}\nAssistant: ${answer}`
    if (kept.length && used + one.length > HISTORY_CHARS) break
    kept.unshift(one)
    used += one.length
  }
  const isOpeningKept = kept.length === exchanges.length
  return [
    ...(opening && !isOpeningKept ? [`The chat's first message: ${opening}`, '(earlier exchanges left out)'] : []),
    'Recent exchanges, oldest first:',
    kept.join('\n\n'),
  ].join('\n\n')
}

// Writes a fresh summary from the recent exchanges and keeps it for the chat.
// `isRefresh` is the person's refresh button: it replaces a summary they set,
// without building on it.
const summarize = async ($: EngineInterface, isRefresh: boolean) => {
  const id = await adopt($)
  const before = await read($, summary)
  const past = await read($, history)
  const answer = await read($, lastAnswer)
  // Chats from before the history was kept have only their latest exchange.
  const exchanges = past.length ? past : answer ? [{ prompt: await read($, lastPrompt), answer }] : []
  if (!exchanges.length) return
  const opening = await read($, firstPrompt)
  await update($, summary, s => ({ ...s, isUpdating: true, ...(isRefresh ? { isPinned: false } : {}) }))
  let text = ''
  try {
    const r = await $.model.complete({
      model: 'sonnet',
      system: SYSTEM,
      prompt: [
        `Previous summary: ${(!isRefresh && before.text) || '(none yet)'}`,
        recent(exchanges, opening),
        'Write the updated summary.',
      ].join('\n\n'),
      maxTokens: 400,
      effort: 'low',
      timeoutMs: 30000,
    })
    if (r.isAnswered) text = r.text.trim()
  } catch {
    // No summary this time: the last one stays.
  }

  // The process moved to another chat while this one's summary was being
  // written: keep it for this chat, and leave the other's values alone.
  if ((await $.session.id()) !== id) {
    if (text && !(await kept($, id))?.isPinned) await keep($, id, { text, isUpdating: false, updatedAt: Date.now() })
    return
  }

  await update($, summary, s =>
    s.isPinned || !text ? { ...s, isUpdating: false } : { text, isUpdating: false, updatedAt: Date.now() },
  )
  await keep($, id, await read($, summary))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'summary',
      description: 'Show or hide the summary above the prompt',
      argumentHint: '[show|hide]',
    })
    // An old chat opened again starts a new process: bring its summary back.
    await adopt($)
    await prune($).catch(() => {})

    return next(e)
  })

  // `/summary` toggles the row; `/summary show` or `/summary hide` sets it.
  on('command.run', { command: 'summary' }, async ($, e) => {
    const word = e.args.trim().toLowerCase()
    await adopt($)
    const wasHidden = await read($, isHidden)
    const hide = word === 'hide' ? true : word === 'show' ? false : !wasHidden
    await update($, isHidden, () => hide)
    if (hide) return { text: 'Summary hidden. Type /summary to bring it back.' }

    // Summaries pause while hidden, so write a fresh one on the way back.
    if (wasHidden && !(await read($, summary)).isPinned) void summarize($, false)
    return { text: 'Summary shown.' }
  })

  on('prompt.submit', async ($, e, next) => {
    if (!e.command) {
      void adopt($)
        .then(() => update($, lastPrompt, () => e.text))
        .then(() => update($, firstPrompt, first => first || clip(e.text, PROMPT_CHARS)))
        .catch(() => {})
    }

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const result = await next(e)
    if (e.agentId || e.reason !== 'answer' || !e.answer) return result

    await adopt($)
    await update($, lastAnswer, () => e.answer)
    const prompt = await read($, lastPrompt)
    await update($, history, list =>
      [...list, { prompt: clip(prompt, PROMPT_CHARS), answer: clip(e.answer, ANSWER_CHARS) }].slice(-KEPT_EXCHANGES),
    )
    if (!(await read($, summary)).isPinned && !(await read($, isHidden))) void summarize($, false)

    return result
  })

  // A summary icon sits above the prompt beside the summary, which spans the row. ✎ swaps
  // the text for a field: Enter keeps the person's words and pauses the
  // automatic summary (an empty field resumes it); ↻ writes a fresh one.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || (await read($, isHidden))) return next(e)

    // Until the values are this chat's own, show the summary kept for it: a
    // draw never shows another chat's summary, and never writes.
    const id = await $.session.id()
    const isOwn = (await read($, owner)) === id
    const { text, isUpdating } = isOwn ? await read($, summary) : ((await kept($, id)) ?? BLANK)
    const editing = isOwn && (await read($, isEditing))
    const save = (value: string) => {
      const typed = value.trim()
      void adopt($)
        .then(() =>
          update($, summary, s =>
            typed ? { text: typed, isUpdating: false, updatedAt: Date.now(), isPinned: true } : { ...s, isPinned: false },
          ),
        )
        .then(async () => keep($, id, await read($, summary)))
        .then(() => update($, isEditing, () => false))
    }

    // The terminal draws no Svg, and the mobile app no Input: each falls back.
    const table = $.ui.resolve(e)
    const { Box, Text, Button } = table
    const words = text || (isUpdating ? 'Writing a summary…' : EMPTY)
    const canEdit = 'Input' in table
    return (
      <Box flexDirection="row" alignItems="center">
        <Box flexShrink={0}>
          {'Svg' in table ? (
            <table.Svg source={SUMMARY_ICON} alt="Summary" width={16} height={16} />
          ) : (
            <Text dimColor>≡</Text>
          )}
        </Box>
        <Box marginLeft={1} flexGrow={1} flexShrink={1} flexDirection="column" alignItems="stretch">
          {canEdit && editing ? (
            <table.Input
              key="summary"
              value={text}
              placeholder="What this chat is about"
              submitLabel="Save"
              rows={2}
              autoFocus
              onSubmit={save}
            />
          ) : isUpdating && 'Client' in table ? (
            <table.Client key="shimmer" module="./shimmer.tsx" props={{ text: words }} flexGrow={1} />
          ) : (
            <Text dimColor wrap="wrap">
              {words}
            </Text>
          )}
        </Box>
        {canEdit && (
          <Box marginLeft={1} flexShrink={0}>
            <Button
              key="edit"
              plain
              label={editing ? '✕' : '✎'}
              onPress={() => void update($, isEditing, v => !v)}
            />
          </Box>
        )}
        <Box marginLeft={1} flexShrink={0}>
          <Button key="refresh" plain label="↻" onPress={() => void update($, isEditing, () => false).then(() => summarize($, true))} />
        </Box>
        <Box marginLeft={1} flexShrink={0}>
          <Button
            key="hide"
            plain
            label="–"
            onPress={() => {
              void update($, isEditing, () => false).then(() => update($, isHidden, () => true))
              $.ui.toast('Summary hidden. Type /summary to bring it back.')
            }}
          />
        </Box>
      </Box>
    )
  })
}
