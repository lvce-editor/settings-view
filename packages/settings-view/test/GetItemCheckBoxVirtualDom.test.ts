import { test, expect } from '@jest/globals'
import { AriaRoles, text, VirtualDomElements } from '@lvce-editor/virtual-dom-worker'
import type { DisplaySettingItem } from '../src/parts/DisplaySettingItem/DisplaySettingItem.ts'
import * as ClassNames from '../src/parts/ClassNames/ClassNames.ts'
import { getInputId } from '../src/parts/GetInputId/GetInputId.ts'
import { getItemCheckBoxVirtualDom } from '../src/parts/GetItemCheckBoxVirtualDom/GetItemCheckBoxVirtualDom.ts'

test('getItemCheckBoxVirtualDom returns correct DOM structure for normal item', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 2,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: ClassNames.Toggle,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom renders a false value as unchecked', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: false,
  }

  const result = getItemCheckBoxVirtualDom(item)

  expect(result.find((node) => node.inputType === 'checkbox')).toMatchObject({ checked: false })
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with error', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: 'Error occurred',
    hasError: true,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 3,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: `${ClassNames.Toggle} ${ClassNames.InputBoxError}`,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
    {
      childCount: 1,
      className: ClassNames.ErrorMessage,
      type: VirtualDomElements.Div,
    },
    text('Error occurred'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for modified item', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: true,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 2,
      className: 'SettingsItem',
      'data-modified': true,
      name: item.id,
      role: AriaRoles.Group,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.SettingsItemHeading,
      type: VirtualDomElements.H3,
    },
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: ClassNames.Toggle,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with error and modified', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: 'Validation error',
    hasError: true,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: true,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 3,
      className: 'SettingsItem',
      'data-modified': true,
      name: item.id,
      role: AriaRoles.Group,
      type: VirtualDomElements.Div,
    },
    {
      childCount: 1,
      className: ClassNames.SettingsItemHeading,
      type: VirtualDomElements.H3,
    },
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: `${ClassNames.Toggle} ${ClassNames.InputBoxError}`,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
    {
      childCount: 1,
      className: ClassNames.ErrorMessage,
      type: VirtualDomElements.Div,
    },
    text('Validation error'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with empty description', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: '',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 2,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: ClassNames.Toggle,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text(''),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with empty heading', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: '',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 2,
      className: 'SettingsItem',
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
    text(''),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: ClassNames.Toggle,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with hasError true but empty errorMessage', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: true,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 3,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: `${ClassNames.Toggle} ${ClassNames.InputBoxError}`,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with different id', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'different.setting.id',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 2,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: ClassNames.Toggle,
      id: domId,
      inputType: 'checkbox',
      name: 'different.setting.id',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom returns correct DOM structure for item with long error message', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: 'This is a very long error message that describes the problem in detail',
    hasError: true,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item)
  const domId = getInputId(item.id)

  const expectedDom = [
    {
      childCount: 3,
      className: 'SettingsItem',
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
    text('Test Heading'),
    {
      childCount: 2,
      className: 'SettingsItemCheckBox',
      type: VirtualDomElements.Div,
    },
    {
      checked: true,
      childCount: 0,
      className: `${ClassNames.Toggle} ${ClassNames.InputBoxError}`,
      id: domId,
      inputType: 'checkbox',
      name: 'testItem',
      onChange: 'handleSettingChecked',
      type: VirtualDomElements.Input,
    },
    {
      childCount: 1,
      className: ClassNames.Label,
      htmlFor: domId,
      type: VirtualDomElements.Label,
    },
    text('Test Description'),
    {
      childCount: 1,
      className: ClassNames.ErrorMessage,
      type: VirtualDomElements.Div,
    },
    text('This is a very long error message that describes the problem in detail'),
  ]

  expect(result).toStrictEqual(expectedDom)
})

test('getItemCheckBoxVirtualDom renders a checkbox when toggles are disabled', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: true,
  }

  const result = getItemCheckBoxVirtualDom(item, { 'settings.useToggles': false })

  expect(result.find((node) => node.inputType === 'checkbox')).toMatchObject({ className: ClassNames.CheckBox })
})

test('getItemCheckBoxVirtualDom uses the preference value for the setting', () => {
  const item: DisplaySettingItem = {
    category: 'test',
    description: 'Test Description',
    errorMessage: '',
    hasError: false,
    heading: 'Test Heading',
    id: 'testItem',
    isModified: false,
    type: 2,
    value: false,
  }

  const result = getItemCheckBoxVirtualDom(item, { testItem: true })

  expect(result.find((node) => node.inputType === 'checkbox')).toMatchObject({ checked: true })
})
