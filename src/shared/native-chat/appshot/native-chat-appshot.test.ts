import { describe, expect, it } from 'vitest'
import {
  NATIVE_CHAT_APPSHOT_DEFAULT_SHORTCUT,
  normalizeNativeChatAppshotShortcut
} from './native-chat-appshot'

describe('normalizeNativeChatAppshotShortcut', () => {
  it('keeps a modifier chord', () => {
    expect(normalizeNativeChatAppshotShortcut(' Command + Shift + 2 ')).toBe('Command+Shift+2')
  })

  it('falls back for bare keys, modifier-only and malformed input', () => {
    for (const value of ['A', 'Command+Shift', 'Command+A+B', '', 42, undefined]) {
      expect(normalizeNativeChatAppshotShortcut(value)).toBe(NATIVE_CHAT_APPSHOT_DEFAULT_SHORTCUT)
    }
  })
})
