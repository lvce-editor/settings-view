import { ViewletCommand } from '@lvce-editor/constants'
import type { SettingsState } from '../SettingsState/SettingsState.ts'
import { getCss } from '../GetCss/GetCss.ts'

export const renderCss = (oldState: SettingsState, newState: SettingsState): readonly [string, number, string] => {
  const { filteredItems, id, itemHeight, scrollBarThumbHeight, scrollBarThumbTop, scrollOffset, sideBarWidth } = newState
  const css = getCss(sideBarWidth, scrollBarThumbHeight, scrollBarThumbTop, itemHeight, filteredItems.length, scrollOffset)
  return [ViewletCommand.SetCss, id, css]
}
