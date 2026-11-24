import type { ClientModule } from 'claude-code'

// A soft highlight that sweeps across gray text while the summary is being
// written. Runs on the surface's own frame clock, so the hooks module redraws nothing.
const GLOW: readonly ('inactive' | 'text')[] = [
  'inactive', 'inactive', 'inactive', 'text', 'text', 'text', 'text', 'text', 'inactive', 'inactive', 'inactive',
]
const STEP_MS = 30

const Shimmer: ClientModule<{ text: string }, number> = ({ text }, surface) => {
  const { Text } = surface.elements
  if (surface.state === undefined) {
    surface.every(STEP_MS, () => {
      const at = surface.state ?? -GLOW.length
      surface.setState(at > text.length + GLOW.length ? -GLOW.length : at + 1)
    })
  }
  const at = surface.state ?? -GLOW.length
  const start = Math.max(0, Math.min(text.length, at))
  const end = Math.max(0, Math.min(text.length, at + GLOW.length))
  const lit = [...text.slice(start, end)].map((c, i) => (
    <Text color={GLOW[start - at + i] ?? 'inactive'}>{c}</Text>
  ))

  return (
    <Text wrap="wrap">
      <Text dimColor>{text.slice(0, start)}</Text>
      {lit}
      <Text dimColor>{text.slice(end)}</Text>
    </Text>
  )
}

export default Shimmer
