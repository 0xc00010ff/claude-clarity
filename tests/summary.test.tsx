import { expect, test } from 'claude-code/testing'
import type { TestBody } from 'claude-code/testing'

const ORIGIN = { kind: 'composer' } as const

const BAND = {
  plugin: 'clarity',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 10,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 10 },
    view: {},
  },
} as const

// The engine beneath the mod: the chat's id, which a test may change to move the
// process to another chat, and the store, holding `entries` at the start.
const chatOf = (on: Parameters<TestBody>[1], entries: Readonly<Record<string, unknown>> = {}) => {
  const chat = { id: 's1', store: new Map<string, unknown>(Object.entries(entries)) }
  on('session.id', () => ({ value: chat.id }))
  on('store.get', (_, e) => ({ value: chat.store.get(e.key) }))
  on('store.set', (_, e) => {
    chat.store.set(e.key, JSON.parse(JSON.stringify(e.value)))
    return { value: undefined }
  })
  on('store.delete', (_, e) => {
    chat.store.delete(e.key)
    return { value: undefined }
  })
  on('store.keys', () => ({ value: [...chat.store.keys()] }))
  return chat
}

const answering = (
  on: Parameters<TestBody>[1],
  text: string | (() => string),
  asked: string[],
  entries?: Readonly<Record<string, unknown>>,
) => {
  on('command.register', () => ({ value: { command: 'summary' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('model.complete', (_, e) => {
    asked.push(JSON.stringify(e))
    return { value: { isAnswered: true, text: typeof text === 'string' ? text : text(), usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 } } }
  })
  return chatOf(on, entries)
}

const reply = async ($: Parameters<TestBody>[0], prompt: string, turnId: string) => {
  await $.prompt.submit({ text: prompt, wait: false, origin: ORIGIN })
  await $.turn.complete({ answer: 'Done.', reason: 'answer', isAborted: false, durationMs: 1, turnId })
  for (let i = 0; i < 500; i++) await Promise.resolve()
}

const field = async (ui: { find: (q: { type: 'Text' }) => Promise<unknown> }) => await ui.find({ type: 'Text' })

test('the field holds the summary written after a reply', async ($, on) => {
  const asked: string[] = []
  answering(on, 'Fixing the login bug; the patch is ready for review.', asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const empty = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await empty.find({ type: 'Svg' })).toBeTruthy()
  expect(JSON.stringify(await field(empty))).toContain('A summary appears after the first reply.')
  await empty.unmount()

  await reply($, 'Please fix the login bug', 't1')
  expect(asked[0]).toContain('Please fix the login bug')

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    expect(JSON.stringify(await field(ui))).toContain('Fixing the login bug; the patch is ready for review.')
    await ui.unmount()
  }
})

test('a summary the person sets stays until they clear it', async ($, on) => {
  const asked: string[] = []
  answering(on, 'An automatic summary.', asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'edit' })
  await ui.input({ key: 'summary', text: 'My own words' })
  await reply($, 'Anything', 't1')
  expect(asked.length).toBe(0)
  expect(JSON.stringify(await field(ui))).toContain('My own words')

  await ui.press({ key: 'edit' })
  await ui.input({ key: 'summary', text: '' })
  await reply($, 'Anything else', 't2')
  expect(asked.length).toBe(1)
  expect(JSON.stringify(await field(ui))).toContain('An automatic summary.')
  await ui.unmount()
})

test('the refresh button replaces a summary the person set', async ($, on) => {
  const asked: string[] = []
  answering(on, 'A fresh summary.', asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await reply($, 'First question', 't1')
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'edit' })
  await ui.input({ key: 'summary', text: 'My own words' })
  expect(JSON.stringify(await field(ui))).toContain('My own words')

  await ui.press({ key: 'refresh' })
  for (let i = 0; i < 500; i++) await Promise.resolve()
  expect(asked.length).toBe(2)
  expect(asked[1]).not.toContain('My own words')
  expect(JSON.stringify(await field(ui))).toContain('A fresh summary.')

  await reply($, 'Second question', 't2')
  expect(asked.length).toBe(3)
  await ui.unmount()
})

test('the text shimmers while a summary is being written', async ($, on) => {
  let finish = () => {}
  const held = new Promise<void>(done => (finish = done))
  chatOf(on)
  on('command.register', () => ({ value: { command: 'summary' } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('prompt.submit', (_, e) => ({ text: e.text }))
  on('turn.complete', (_, e) => ({ text: e.answer }))
  on('model.complete', async () => {
    await held
    return { value: { isAnswered: true, text: 'Done now.', usage: { input_tokens: 1, output_tokens: 1, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 } } }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await reply($, 'Hello', 't1')
  const busy = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await busy.find({ type: 'Client' })).toBeTruthy()
  await busy.unmount()

  finish()
  for (let i = 0; i < 500; i++) await Promise.resolve()
  const calm = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(await calm.find({ type: 'Client' })).toBeFalsy()
  expect(JSON.stringify(await calm.find({ type: 'Text', text: /Done now/ }))).toContain('Done now.')
  await calm.unmount()
})

test('the row hides and comes back with /summary', async ($, on) => {
  const asked: string[] = []
  answering(on, 'A summary.', asked)
  on('ui.toast', () => ({ value: undefined }))
  // The engine draws nothing in the band when the mod steps aside.
  on('ui.render', ($, e) => {
    const { Box } = $.ui.resolve(e)
    return <Box />
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await reply($, 'Hello', 't1')

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'hide' })
  expect(await ui.find({ type: 'Text', text: /A summary/ })).toBeFalsy()

  await reply($, 'While hidden', 't2')
  expect(asked.length).toBe(1)

  const shown = await $.command.run({ command: 'summary', args: '' } as never)
  for (let i = 0; i < 500; i++) await Promise.resolve()
  expect(JSON.stringify(shown)).toContain('Summary shown.')
  expect(asked.length).toBe(2)
  expect(await ui.find({ type: 'Text', text: /A summary/ })).toBeTruthy()

  const hidden = await $.command.run({ command: 'summary', args: 'hide' } as never)
  expect(JSON.stringify(hidden)).toContain('Summary hidden.')
  await ui.unmount()
})

test('a summary reads earlier exchanges, not just the latest', async ($, on) => {
  const asked: string[] = []
  answering(on, 'A summary.', asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await reply($, 'Build a fox mod', 't1')
  await reply($, 'Make it gray', 't2')
  await reply($, 'testing', 't3')

  expect(asked.length).toBe(3)
  expect(asked[2]).toContain('Build a fox mod')
  expect(asked[2]).toContain('Make it gray')
  expect(asked[2]).toContain('testing')
})

test('a chat opened again shows the summary kept for it', async ($, on) => {
  const asked: string[] = []
  answering(on, 'A new summary.', asked, {
    'summary:s1': { text: 'Fixing the login bug. Waiting on review.', updatedAt: 1 },
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(JSON.stringify(await field(ui))).toContain('Fixing the login bug. Waiting on review.')
  expect(asked.length).toBe(0)

  await reply($, 'It was approved', 't1')
  expect(asked[0]).toContain('Previous summary: Fixing the login bug. Waiting on review.')
  expect(JSON.stringify(await field(ui))).toContain('A new summary.')
  await ui.unmount()
})

test('the summary is kept for the chat after a reply and after an edit', async ($, on) => {
  const asked: string[] = []
  const chat = answering(on, 'Fixing the login bug. Writing the patch.', asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await reply($, 'Please fix the login bug', 't1')
  expect(JSON.stringify(chat.store.get('summary:s1'))).toContain('Fixing the login bug. Writing the patch.')

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'edit' })
  await ui.input({ key: 'summary', text: 'My own words' })
  for (let i = 0; i < 500; i++) await Promise.resolve()
  const mine = JSON.stringify(chat.store.get('summary:s1'))
  expect(mine).toContain('My own words')
  expect(mine).toContain('"isPinned":true')
  await ui.unmount()
})

test('a summary the person set is still theirs when the chat is opened again', async ($, on) => {
  const asked: string[] = []
  answering(on, 'An automatic summary.', asked, {
    'summary:s1': { text: 'My own words', updatedAt: 1, isPinned: true },
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })

  await reply($, 'Anything', 't1')
  expect(asked.length).toBe(0)
  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(JSON.stringify(await field(ui))).toContain('My own words')
  await ui.unmount()
})

test('a process that moves to another chat shows that chat, not the last one', async ($, on) => {
  const asked: string[] = []
  const chat = answering(on, () => `Summary of ${chat.id}.`, asked)
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await reply($, 'Build a fox mod', 't1')

  // A /clear or a /resume: the same process, another chat, and no session.start.
  chat.id = 's2'
  const fresh = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(JSON.stringify(await field(fresh))).toContain('A summary appears after the first reply.')
  await fresh.unmount()

  await reply($, 'Plan the launch email', 't2')
  expect(asked[1]).not.toContain('Build a fox mod')
  expect(asked[1]).toContain('Previous summary: (none yet)')
  const second = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(JSON.stringify(await field(second))).toContain('Summary of s2.')
  await second.unmount()

  chat.id = 's1'
  const back = await $.ui.mount({ ...BAND, surface: 'desktop' })
  expect(JSON.stringify(await field(back))).toContain('Summary of s1.')
  await back.unmount()
})
