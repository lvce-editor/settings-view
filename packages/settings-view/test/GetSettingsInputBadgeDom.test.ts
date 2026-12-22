import { test, expect } from '@jest/globals'
import { text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as GetSettingsInputBadgeDom from '../src/parts/GetSettingsInputBadgeDom/GetSettingsInputBadgeDom.ts'
import * as SettingStrings from '../src/parts/SettingStrings/SettingStrings.ts'

test.each([5, 0, 1000])('renders a count of %i while filtering', (filteredSettingsCount) => {
  const result = GetSettingsInputBadgeDom.getSettingsInputBadgeDom(filteredSettingsCount, true)

  expect(result).toStrictEqual([
    {
      childCount: 1,
      className: ClassNames.InputBadge,
      type: VirtualDomElements.Div,
    },
    text(SettingStrings.matchingSettings(filteredSettingsCount)),
  ])
})

test('omits the count when there is no search value', () => {
  expect(GetSettingsInputBadgeDom.getSettingsInputBadgeDom(5, false)).toHaveLength(0)
})
