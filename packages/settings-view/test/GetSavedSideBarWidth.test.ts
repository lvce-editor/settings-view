import { test, expect } from '@jest/globals'
import { getSavedSideBarWidth } from '../src/parts/RestoreState/GetSavedSideBarWidth.ts'

test.each([
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is null', savedState: null },
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is undefined', savedState: undefined },
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is empty object', savedState: {} },
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is not an object', savedState: 'not an object' },
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is a number', savedState: 123 },
  { expected: 200, name: 'getSavedSideBarWidth returns 200 when savedState is a boolean', savedState: true },
  {
    expected: 300,
    name: 'getSavedSideBarWidth extracts sideBarWidth correctly',
    savedState: {
      sideBarWidth: 300,
    },
  },
  {
    expected: 200,
    name: 'getSavedSideBarWidth returns 200 when sideBarWidth is not a number',
    savedState: {
      sideBarWidth: 'not a number',
    },
  },
  {
    expected: -50,
    name: 'getSavedSideBarWidth handles negative values',
    savedState: {
      sideBarWidth: -50,
    },
  },
  {
    expected: 0,
    name: 'getSavedSideBarWidth handles zero value',
    savedState: {
      sideBarWidth: 0,
    },
  },
  {
    expected: 999_999,
    name: 'getSavedSideBarWidth handles large values',
    savedState: {
      sideBarWidth: 999_999,
    },
  },
  {
    expected: 250,
    name: 'getSavedSideBarWidth handles extra properties in savedState',
    savedState: {
      anotherProperty: 123,
      extraProperty: 'should be ignored',
      sideBarWidth: 250,
    },
  },
  {
    expected: 200,
    name: 'getSavedSideBarWidth returns 200 when sideBarWidth is null',
    savedState: {
      sideBarWidth: null,
    },
  },
  {
    expected: 200,
    name: 'getSavedSideBarWidth returns 200 when sideBarWidth is undefined',
    savedState: {
      sideBarWidth: undefined,
    },
  },
] as const)('$name', ({ expected, savedState }) => {
  expect(getSavedSideBarWidth(savedState)).toBe(expected)
})
