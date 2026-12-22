import { test, expect } from '@jest/globals'
import { text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetSettingsNoResultsDom from '../src/parts/GetSettingsNoResultsDom/GetSettingsNoResultsDom.ts'
import * as SettingStrings from '../src/parts/SettingStrings/SettingStrings.ts'

test.each(['test search', '', 'test & special < > " characters'])('renders the no results view for %s', (searchValue) => {
  const result = GetSettingsNoResultsDom.getSettingsNoResultsDom(searchValue)

  expect(result).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.SettingsItems,
      onContextMenu: 'handleContextMenu',
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.SettingsNoResults,
      type: VirtualDomElements.P,
    },
    text(SettingStrings.noSettingsMatching(searchValue)),
  ])
})
