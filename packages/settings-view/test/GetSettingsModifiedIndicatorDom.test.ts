import { test, expect } from '@jest/globals'
import { VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getSettingsModifiedIndicatorDom } from '../src/parts/GetSettingsModifiedIndicatorDom/GetSettingsModifiedIndicatorDom.ts'

test('getSettingsModifiedIndicatorDom returns empty array when isModified is false', () => {
  const result = getSettingsModifiedIndicatorDom(false)
  expect(result).toStrictEqual([])
})

test('getSettingsModifiedIndicatorDom returns modified indicator when isModified is true', () => {
  const result = getSettingsModifiedIndicatorDom(true)
  expect(result).toStrictEqual([
    {
      childCount: 0,
      className: ClassNames.ModifiedIndicator,
      type: VirtualDomElements.Div,
    },
  ])
})
