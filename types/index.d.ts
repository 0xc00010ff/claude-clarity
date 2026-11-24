export type Summary = { text: string; isUpdating: boolean; updatedAt?: number; isPinned?: boolean }
export type Exchange = { prompt: string; answer: string }

declare module 'claude-code' {
  interface PluginState {
    clarity: {
      summary: Shaped<Summary>
      lastPrompt: Shaped<string>
      lastAnswer: Shaped<string>
      firstPrompt: Shaped<string>
      history: Shaped<Exchange[]>
      isEditing: Shaped<boolean>
      isHidden: Shaped<boolean>
      owner: Shaped<string>
    }
  }
}
