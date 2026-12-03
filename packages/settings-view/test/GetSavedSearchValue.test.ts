import { test, expect } from '@jest/globals'
import { getSavedSearchValue } from '../src/parts/RestoreState/GetSavedSearchValue.ts'

test.each([
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is null', savedState: null },
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is undefined', savedState: undefined },
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is empty object', savedState: {} },
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is not an object', savedState: 'not an object' },
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is a number', savedState: 123 },
  { expected: '', name: 'getSavedSearchValue returns empty string when savedState is a boolean', savedState: true },
  {
    expected: 'test search',
    name: 'getSavedSearchValue extracts searchValue correctly',
    savedState: {
      searchValue: 'test search',
    },
  },
  {
    expected: '',
    name: 'getSavedSearchValue returns empty string when searchValue is not a string',
    savedState: {
      searchValue: 123,
    },
  },
  {
    expected: '',
    name: 'getSavedSearchValue handles empty string',
    savedState: {
      searchValue: '',
    },
  },
  {
    expected: 'a'.repeat(1000),
    name: 'getSavedSearchValue handles long strings',
    savedState: {
      searchValue: 'a'.repeat(1000),
    },
  },
  {
    expected: 'my search',
    name: 'getSavedSearchValue handles extra properties in savedState',
    savedState: {
      anotherProperty: 123,
      extraProperty: 'should be ignored',
      searchValue: 'my search',
    },
  },
  {
    expected: '',
    name: 'getSavedSearchValue returns empty string when searchValue is null',
    savedState: {
      searchValue: null,
    },
  },
  {
    expected: '',
    name: 'getSavedSearchValue returns empty string when searchValue is undefined',
    savedState: {
      searchValue: undefined,
    },
  },
  {
    expected: 'test@#$%^&*()',
    name: 'getSavedSearchValue handles special characters',
    savedState: {
      searchValue: 'test@#$%^&*()',
    },
  },
] as const)('$name', ({ expected, savedState }) => {
  expect(getSavedSearchValue(savedState)).toBe(expected)
})
