import { test, expect } from '@jest/globals'
import { AriaRoles, text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { DisplaySettingItem } from '../src/parts/DisplaySettingItem/DisplaySettingItem.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import * as DomEventListenerFunctions from '../src/parts/DomEventListenerFunctions/DomEventListenerFunctions.ts'
import { getInputId } from '../src/parts/GetInputId/GetInputId.ts'
import { getItemUrlVirtualDom } from '../src/parts/GetItemUrlDom/GetItemUrlDom.ts'
import * as SettingItemType from '../src/parts/SettingItemType/SettingItemType.ts'
import * as SettingStrings from '../src/parts/SettingStrings/SettingStrings.ts'

test.each([
  { id: 'test', isModified: false },
  { id: 'test', isModified: true },
  { id: 'test.setting.url', isModified: false },
  { category: 'editor', description: 'Homepage URL', heading: 'Homepage', id: 'homepage', isModified: true },
] as const)('renders the URL control for $id', (overrides) => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Setting',
    type: SettingItemType.Url,
    value: 'https://example.com',
    ...overrides,
  }
  const domId = getInputId(item.id)

  expect(getItemUrlVirtualDom(item)).toStrictEqual([
    {
      childCount: 3,
      className: ClassNames.SettingsItem,
      'data-modified': item.isModified,
      name: item.id,
      role: AriaRoles.Group,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.SettingsItemHeading,
      type: VirtualDomElements.H3,
    },
    text(item.heading),
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text(item.description),
    {
      childCount: 0,
      className: ClassNames.InputBox,
      id: domId,
      inputType: 'url',
      name: item.id,
      onInput: DomEventListenerFunctions.HandleSettingInput,
      placeholder: SettingStrings.urlValue(),
      type: VirtualDomElements.Input,
    },
  ])
})

test('getItemUrlVirtualDom returns virtual DOM with error when validation fails', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test description',
    errorMessage: 'Invalid URL provided',
    hasError: true,
    heading: 'Test Setting',
    id: 'test',
    isModified: false,
    type: SettingItemType.Url,
    value: 'invalid url',
  }
  const result = getItemUrlVirtualDom(item)
  const domId = getInputId(item.id)

  expect(result).toStrictEqual([
    {
      childCount: 4,
      className: ClassNames.SettingsItem,
      'data-modified': false,
      name: item.id,
      role: AriaRoles.Group,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.SettingsItemHeading,
      type: VirtualDomElements.H3,
    },
    text('Test Setting'),
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test description'),
    {
      childCount: 0,
      className: `${ClassNames.InputBox} ${ClassNames.InputBoxError}`,
      id: domId,
      inputType: 'url',
      name: 'test',
      onInput: DomEventListenerFunctions.HandleSettingInput,
      placeholder: SettingStrings.urlValue(),
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.ErrorMessage,
      type: VirtualDomElements.Div,
    },
    text('Invalid URL provided'),
  ])
})
