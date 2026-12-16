/** Main pushes a finished Appshot to the renderer that owns the chat message boxes. */
export const NATIVE_CHAT_APPSHOT_CHANNEL = 'nativeChat:appshot'

export const NATIVE_CHAT_APPSHOT_DEFAULT_SHORTCUT = 'Control+Alt+Command+A'

export type NativeChatAppshotSettings = {
  /** macOS: a global shortcut picks the front window and attaches it to the last used chat. Absent = off. */
  nativeChatAppshotEnabled?: boolean
  /** Electron accelerator; invalid or absent values use the default chord. */
  nativeChatAppshotShortcut?: string
}

export type NativeChatAppshotUnavailableReason = 'platform' | 'helper' | 'permissions' | 'team'

export type NativeChatAppshotPayload =
  | { kind: 'image'; png: Uint8Array; width: number; height: number }
  | { kind: 'unavailable'; reason: NativeChatAppshotUnavailableReason }

const MODIFIERS = new Set([
  'command',
  'cmd',
  'control',
  'ctrl',
  'commandorcontrol',
  'cmdorctrl',
  'alt',
  'option',
  'shift',
  'super',
  'meta'
])

/** A user-entered Electron accelerator, or the default when it has no modifier or no single key.
 *  A bare key would fire in every app, so it is never accepted. */
export function normalizeNativeChatAppshotShortcut(value: unknown): string {
  if (typeof value !== 'string') {
    return NATIVE_CHAT_APPSHOT_DEFAULT_SHORTCUT
  }
  const parts = value
    .split('+')
    .map((part) => part.trim())
    .filter(Boolean)
  const keys = parts.filter((part) => !MODIFIERS.has(part.toLowerCase()))
  if (keys.length !== 1 || parts.length - keys.length < 1 || parts.length > 5) {
    return NATIVE_CHAT_APPSHOT_DEFAULT_SHORTCUT
  }
  return parts.join('+')
}
