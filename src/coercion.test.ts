import { test } from 'node:test';
import { expect } from 'expect';
import {
  GetBooleanArrayPropOrDefaultCoerce,
  GetBooleanArrayPropOrThrowCoerce,
  GetBooleanPropOrDefaultCoerce,
  GetBooleanPropOrDefaultFunctionCoerce,
  GetBooleanPropOrThrow,
  GetBooleanPropOrThrowCoerce,
  GetUnknownPropOrDefault,
  GetUnknownPropOrDefaultFunction,
  GetUnknownPropOrThrow,
} from './index.js';

test('explicit coercion is separate from strict boolean conversion', () => {
  expect(() => GetBooleanPropOrThrow({ a: 'false' }, 'a')).toThrow();
  expect(GetBooleanPropOrThrowCoerce({ a: ' FALSE ' }, 'a')).toBe(false);
  expect(GetBooleanPropOrThrowCoerce({ a: 'TrUe' }, 'a')).toBe(true);
  expect(GetBooleanPropOrThrowCoerce({ a: 0 }, 'a')).toBe(false);
  expect(GetBooleanPropOrThrowCoerce({ a: 1 }, 'a')).toBe(true);
  for (const a of ['', 'yes', 2, NaN, null, undefined, {}]) {
    expect(() => GetBooleanPropOrThrowCoerce({ a }, 'a')).toThrow();
    expect(GetBooleanPropOrDefaultCoerce({ a }, 'a', true)).toBe(true);
  }
  expect(GetBooleanPropOrDefaultFunctionCoerce({}, 'a', () => false)).toBe(
    false
  );
});

test('coercing arrays validates every item', () => {
  expect(
    GetBooleanArrayPropOrThrowCoerce({ a: [true, 0, '1', 'false'] }, 'a')
  ).toEqual([true, false, true, false]);
  expect(GetBooleanArrayPropOrDefaultCoerce({ a: [2] }, 'a', null)).toBeNull();
  expect(() =>
    GetBooleanArrayPropOrThrowCoerce({ a: Array(1) }, 'a')
  ).toThrow();
});

test('raw extraction preserves present values and fallback laziness', () => {
  const payload = { nested: true };
  expect(GetUnknownPropOrThrow({ payload }, 'payload')).toBe(payload);
  expect(GetUnknownPropOrDefault({ a: null }, 'a', 42)).toBeNull();
  expect(GetUnknownPropOrDefault({ a: undefined }, 'a', 42)).toBeUndefined();
  expect(GetUnknownPropOrDefault({}, 'a', 42)).toBe(42);
  expect(
    GetUnknownPropOrDefaultFunction({ a: 1 }, 'a', () => {
      throw new Error('must not be called');
    })
  ).toBe(1);
  expect(() => GetUnknownPropOrThrow({}, 'a')).toThrow();
});
