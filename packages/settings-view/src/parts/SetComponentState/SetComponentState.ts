import type { SettingsState } from '../SettingsState/SettingsState.ts'
import * as SettingsStates from '../SettingsStates/SettingsStates.ts'

// The new state arrives over RPC, so it is validated at runtime.
const applyComponentState = (currentState: SettingsState, state: unknown): SettingsState => {
  if (!state || typeof state !== 'object' || Array.isArray(state)) {
    throw new TypeError('Settings state must be an object')
  }
  const newState = state as SettingsState
  const { id } = newState
  const { id: currentId } = currentState
  if (id !== currentId) {
    throw new Error(`Settings state id must remain ${currentId}`)
  }
  return newState
}

export const setComponentState = SettingsStates.wrapCommand(applyComponentState)
