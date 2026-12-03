import { test, expect } from '@jest/globals'
import { createDefaultState } from '../src/parts/CreateDefaultState/CreateDefaultState.ts'
import { isEqual } from '../src/parts/DiffValue/DiffValue.ts'
import { User, Script } from '../src/parts/InputSource/InputSource.ts'

test.each([
  {
    expected: true,
    name: 'isEqual returns true when newState inputSource is User',
    next: { inputSource: User, searchValue: 'different' },
    previous: { searchValue: 'old' },
  },
  {
    expected: true,
    name: 'isEqual returns true when searchValues match',
    next: { inputSource: Script, searchValue: 'test' },
    previous: { searchValue: 'test' },
  },
  {
    expected: false,
    name: 'isEqual returns false when searchValues do not match and inputSource is Script',
    next: { inputSource: Script, searchValue: 'new' },
    previous: { searchValue: 'old' },
  },
  {
    expected: true,
    name: 'isEqual returns true when searchValues are both empty strings',
    next: { inputSource: Script, searchValue: '' },
    previous: { searchValue: '' },
  },
  {
    expected: true,
    name: 'isEqual returns true when newState inputSource is User even if searchValues differ',
    next: { inputSource: User, searchValue: 'something else' },
    previous: { searchValue: 'completely different' },
  },
  {
    expected: false,
    name: 'isEqual returns false when searchValues differ and inputSource is not User',
    next: { inputSource: 0, searchValue: 'second' },
    previous: { searchValue: 'first' },
  },
  {
    expected: true,
    name: 'isEqual returns true when searchValues match exactly with special characters',
    next: { inputSource: Script, searchValue: 'test@123!' },
    previous: { searchValue: 'test@123!' },
  },
  {
    expected: false,
    name: 'isEqual returns false when searchValues differ by case',
    next: { inputSource: Script, searchValue: 'test' },
    previous: { searchValue: 'Test' },
  },
] as const)('$name', ({ expected, next, previous }) => {
  const oldState = { ...createDefaultState(), ...previous }
  const newState = { ...createDefaultState(), ...next }
  expect(isEqual(oldState, newState)).toBe(expected)
})
