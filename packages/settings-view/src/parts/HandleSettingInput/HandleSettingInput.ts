import type { SettingsState } from '../SettingsState/SettingsState.ts'
import { User } from '../InputSource/InputSource.ts'
import * as SettingItemType from '../SettingItemType/SettingItemType.ts'
import { updateSetting } from '../UpdateSetting/UpdateSetting.ts'

const parseObjectValue = (value: string): Record<string, unknown> | undefined => {
  try {
    const parsedValue = JSON.parse(value)
    if (typeof parsedValue !== 'object' || parsedValue === null || Array.isArray(parsedValue)) {
      return undefined
    }
    return parsedValue
  } catch {
    return undefined
  }
}

const parseArrayValue = (value: string): readonly unknown[] | undefined => {
  try {
    const parsedValue = JSON.parse(value)
    if (!Array.isArray(parsedValue)) {
      return undefined
    }
    return parsedValue
  } catch {
    return undefined
  }
}

export const handleSettingInput = async (state: SettingsState, name: string, value: string, inputSource = User): Promise<SettingsState> => {
  const { items } = state

  // TODO maybe have separate input functions for number and string inputs
  const settingItem = items.find((item) => item.id === name)

  if (settingItem && settingItem.type === SettingItemType.Array) {
    const arrayValue = parseArrayValue(value)
    if (!arrayValue) {
      return state
    }
    return updateSetting(state, name, arrayValue, inputSource)
  }

  if (settingItem && settingItem.type === SettingItemType.Object) {
    const objectValue = parseObjectValue(value)
    if (!objectValue) {
      return state
    }
    return updateSetting(state, name, objectValue, inputSource)
  }

  if (settingItem && settingItem.type === SettingItemType.Number) {
    const numberValue = value === '' ? '' : Number(value)
    return updateSetting(state, name, numberValue, inputSource)
  }

  return updateSetting(state, name, value, inputSource)
}
