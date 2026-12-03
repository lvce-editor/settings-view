import { test, expect } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import * as DiffCss from '../src/parts/DiffCss/DiffCss.ts'

test.each([
  { expected: true, name: 'isEqual returns true when sideBarWidth is equal', next: { sideBarWidth: 200 }, previous: { sideBarWidth: 200 } },
  {
    expected: true,
    name: 'isEqual returns true when all CSS properties are equal',
    next: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
  },
  { expected: false, name: 'isEqual returns false when sideBarWidth is different', next: { sideBarWidth: 300 }, previous: { sideBarWidth: 200 } },
  {
    expected: false,
    name: 'isEqual returns false when scrollBarThumbHeight is different',
    next: { scrollBarThumbHeight: 150, scrollBarThumbTop: 50, sideBarWidth: 200 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
  },
  {
    expected: false,
    name: 'isEqual returns false when scrollBarThumbTop is different',
    next: { scrollBarThumbHeight: 100, scrollBarThumbTop: 75, sideBarWidth: 200 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
  },
  {
    expected: true,
    name: 'isEqual returns true when CSS properties are equal but other properties differ',
    next: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200, width: 1000 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200, width: 800 },
  },
  {
    expected: true,
    name: 'isEqual returns true when all CSS properties are zero in both states',
    next: { scrollBarThumbHeight: 0, scrollBarThumbTop: 0, sideBarWidth: 0 },
    previous: { scrollBarThumbHeight: 0, scrollBarThumbTop: 0, sideBarWidth: 0 },
  },
  { expected: false, name: 'isEqual returns false when sideBarWidth differs by one', next: { sideBarWidth: 201 }, previous: { sideBarWidth: 200 } },
  {
    expected: false,
    name: 'isEqual returns false when scrollBarThumbHeight differs by one',
    next: { scrollBarThumbHeight: 101, scrollBarThumbTop: 50, sideBarWidth: 200 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
  },
  {
    expected: false,
    name: 'isEqual returns false when scrollBarThumbTop differs by one',
    next: { scrollBarThumbHeight: 100, scrollBarThumbTop: 51, sideBarWidth: 200 },
    previous: { scrollBarThumbHeight: 100, scrollBarThumbTop: 50, sideBarWidth: 200 },
  },
] as const)('$name', ({ expected, next, previous }) => {
  const oldState = { ...createDefaultState(), ...previous }
  const newState = { ...createDefaultState(), ...next }
  expect(DiffCss.isEqual(oldState, newState)).toBe(expected)
})
