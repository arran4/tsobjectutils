import { test } from 'node:test';
import { expect } from 'expect';
import {
  GetBigIntPropOrDefault,
  GetNumberPropOrDefault,
  GetRegExpPropOrDefault,
  GetStringPropOrDefault,
  GetStringPropOrDefaultFunction,
  GetStringPropOrThrow,
  GetTypedNumberArrayPropOrThrow,
  GetTypedStringPropOrDefault,
  GetTypedStringPropOrThrow,
  type DeepPropsFor,
  type PropsFor,
  type TypeInType,
} from './index.js';

test('scalar fallbacks narrow without claiming the fallback literal', () => {
  const value: string = GetStringPropOrDefault({ a: 'value' }, 'a', '');
  expect(value).toBe('value');
  const nullable = GetStringPropOrDefault({ a: 'value' }, 'a', null);
  if (nullable !== null) {
    expect(nullable.toUpperCase()).toBe('VALUE');
  }
  const fallback: string = GetStringPropOrDefaultFunction({}, 'a', () => '');
  expect(fallback).toBe('');
  const n: number = GetNumberPropOrDefault({ a: '1' }, 'a', 0);
  const b: bigint = GetBigIntPropOrDefault({ a: '2' }, 'a', 0n);
  const re: RegExp = GetRegExpPropOrDefault({ a: 'x' }, 'a', /y/);
  expect([n, b, re]).toEqual([1, 2n, /x/]);
  const legacy: string = GetStringPropOrThrow<string | null>(
    { a: 'value' },
    'a'
  );
  expect(legacy).toBe('value');
  const explicit = GetStringPropOrDefault<string | null>({}, 'a', null);
  expect(explicit).toBeNull();

  const checkInvalid = () => {
    // @ts-expect-error A nullable fallback can return a string.
    const wrong: null = GetStringPropOrDefault({}, 'a', null);
    // @ts-expect-error A successful conversion is not a literal fallback.
    const literal: '' = GetStringPropOrDefault({}, 'a', '');
    // @ts-expect-error A nullable result must be narrowed first.
    const nonNull: string = GetStringPropOrDefault({}, 'a', null);
    return [wrong, literal, nonNull];
  };
  void checkInvalid;
});

test('typed optional, nullable and readonly input properties', () => {
  interface Model {
    name?: string;
    email: string | null;
    values: readonly number[];
    count: number;
    absent: null;
  }
  const props: PropsFor<Model> = {
    name: 'Alice',
    email: null,
    values: ['1', 2] as const,
    count: '3',
  };
  const mutable: PropsFor<{ values: number[] }> = { values: [1, '2'] };
  mutable.values?.push('3');
  expect(mutable.values).toEqual([1, '2', '3']);
  const nullKey: keyof TypeInType<Model, null> = 'absent';
  expect(nullKey).toBe('absent');
  expect(GetTypedStringPropOrThrow<Model>(props, 'name')).toBe('Alice');
  expect(GetTypedStringPropOrDefault<Model>(props, 'email', null)).toBeNull();
  expect(GetTypedNumberArrayPropOrThrow<Model>(props, 'values')).toEqual([
    1, 2,
  ]);

  const checkInvalid = () => {
    // @ts-expect-error Number keys are not string keys.
    GetTypedStringPropOrThrow<Model>(props, 'count');
    // @ts-expect-error Null-only keys are not string keys.
    GetTypedStringPropOrThrow<Model>(props, 'absent');
  };
  void checkInvalid;
});

test('deep input shapes are opt-in', () => {
  interface Nested {
    count: number;
    date: Date;
  }
  interface Model {
    settings: Nested;
    children: readonly Nested[];
  }
  const input: DeepPropsFor<Model> = {
    settings: { count: '3' },
    children: [{ date: '2026-12-01' }],
  };
  expect(input.settings?.count).toBe('3');

  const checkInvalid = () => {
    // @ts-expect-error Boolean is not an accepted numeric input.
    const invalid: DeepPropsFor<Model> = { settings: { count: true } };
    return invalid;
  };
  void checkInvalid;
});
