import { test, expect } from '@jest/globals'
import { getSavedScrollOffset } from '../src/parts/RestoreState/GetSavedScrollOffset.ts'

test.each([
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is null', savedState: null },
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is undefined', savedState: undefined },
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is empty object', savedState: {} },
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is not an object', savedState: 'not an object' },
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is a number', savedState: 123 },
  { expected: 0, name: 'getSavedScrollOffset returns 0 when savedState is a boolean', savedState: true },
  {
    expected: 100,
    name: 'getSavedScrollOffset extracts scrollOffset correctly',
    savedState: {
      scrollOffset: 100,
    },
  },
  {
    expected: 0,
    name: 'getSavedScrollOffset returns 0 when scrollOffset is not a number',
    savedState: {
      scrollOffset: 'not a number',
    },
  },
  {
    expected: -50,
    name: 'getSavedScrollOffset handles negative values',
    savedState: {
      scrollOffset: -50,
    },
  },
  {
    expected: 0,
    name: 'getSavedScrollOffset handles zero value',
    savedState: {
      scrollOffset: 0,
    },
  },
  {
    expected: 999_999,
    name: 'getSavedScrollOffset handles large values',
    savedState: {
      scrollOffset: 999_999,
    },
  },
  {
    expected: 200,
    name: 'getSavedScrollOffset handles extra properties in savedState',
    savedState: {
      anotherProperty: 123,
      extraProperty: 'should be ignored',
      scrollOffset: 200,
    },
  },
  {
    expected: 0,
    name: 'getSavedScrollOffset returns 0 when scrollOffset is null',
    savedState: {
      scrollOffset: null,
    },
  },
  {
    expected: 0,
    name: 'getSavedScrollOffset returns 0 when scrollOffset is undefined',
    savedState: {
      scrollOffset: undefined,
    },
  },
] as const)('$name', ({ expected, savedState }) => {
  expect(getSavedScrollOffset(savedState)).toBe(expected)
})
