import { test, expect } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { isEqual } from '../src/parts/DiffFocus/DiffFocus.ts'

test.each([
  {
    expected: true,
    name: 'isEqual returns true when focus values are the same',
    next: { breakPointsExpanded: true, breakPointsVisible: false, focus: 5, height: 800, id: 2, uri: 'different://uri', width: 1200, x: 100, y: 200 },
    previous: { focus: 5 },
  },
  { expected: false, name: 'isEqual returns false when focus values are different', next: { focus: 5 }, previous: {} },
  { expected: true, name: 'isEqual returns true for same state reference', next: { focus: 5 }, previous: { focus: 5 } },
  { expected: true, name: 'isEqual works with negative focus values', next: { focus: -1 }, previous: { focus: -1 } },
  { expected: true, name: 'isEqual works with zero focus values', next: {}, previous: {} },
  { expected: false, name: 'isEqual returns false when focus values differ by one', next: { focus: 1 }, previous: {} },
  { expected: true, name: 'isEqual works with large focus values', next: { focus: 1000 }, previous: { focus: 1000 } },
  { expected: false, name: 'isEqual returns false when focus values differ significantly', next: { focus: 999 }, previous: {} },
  { expected: true, name: 'isEqual works with decimal focus values', next: { focus: 5.5 }, previous: { focus: 5.5 } },
] as const)('$name', ({ expected, next, previous }) => {
  const oldState = { ...createDefaultState(), ...previous }
  const newState = { ...createDefaultState(), ...next }
  expect(isEqual(oldState, newState)).toBe(expected)
})
