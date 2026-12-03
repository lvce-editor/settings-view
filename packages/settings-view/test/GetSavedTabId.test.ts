import { test, expect } from '@jest/globals'
import { getSavedTabId } from '../src/parts/RestoreState/GetSavedTabId.ts'

test.each([
  { expected: '', name: 'getSavedTabId returns empty string when savedState is null', savedState: null },
  { expected: '', name: 'getSavedTabId returns empty string when savedState is undefined', savedState: undefined },
  { expected: '', name: 'getSavedTabId returns empty string when savedState is empty object', savedState: {} },
  { expected: '', name: 'getSavedTabId returns empty string when savedState is not an object', savedState: 'not an object' },
  { expected: '', name: 'getSavedTabId returns empty string when savedState is a number', savedState: 123 },
  { expected: '', name: 'getSavedTabId returns empty string when savedState is a boolean', savedState: true },
  {
    expected: 'editor',
    name: 'getSavedTabId extracts selectedTab correctly',
    savedState: {
      selectedTab: 'editor',
    },
  },
  {
    expected: '',
    name: 'getSavedTabId returns empty string when selectedTab is not a string',
    savedState: {
      selectedTab: 123,
    },
  },
  {
    expected: '',
    name: 'getSavedTabId handles empty string',
    savedState: {
      selectedTab: '',
    },
  },
  {
    expected: 'workbench',
    name: 'getSavedTabId handles different tab IDs',
    savedState: {
      selectedTab: 'workbench',
    },
  },
  {
    expected: 'window',
    name: 'getSavedTabId handles extra properties in savedState',
    savedState: {
      anotherProperty: 123,
      extraProperty: 'should be ignored',
      selectedTab: 'window',
    },
  },
  {
    expected: '',
    name: 'getSavedTabId returns empty string when selectedTab is null',
    savedState: {
      selectedTab: null,
    },
  },
  {
    expected: '',
    name: 'getSavedTabId returns empty string when selectedTab is undefined',
    savedState: {
      selectedTab: undefined,
    },
  },
] as const)('$name', ({ expected, savedState }) => {
  expect(getSavedTabId(savedState)).toBe(expected)
})
