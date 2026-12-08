import { test } from 'node:test';
import { expect } from 'expect';
import {
  GetTypedBigIntPropOrDefault,
  GetTypedBigIntPropOrThrow,
  GetTypedMapPropOrThrow,
  GetTypedNumberArrayPropOrDefaultFunction,
  GetTypedObjectArrayFunctionPropOrThrow,
  GetTypedObjectFunctionPropOrThrow,
  GetTypedObjectPropOrThrowAllowNull,
  GetTypedStringPropOrDefaultFunction,
  type PropsFor,
} from './index.js';

test('typed additions preserve honest results and selected keys', () => {
  interface Model {
    id: bigint;
    name: string;
    numbers: number[];
    map: Map<string, number>;
    settings: { theme: string } | null;
    items: { id: number }[];
  }
  const props: PropsFor<Model> = {
    id: '12',
    map: new Map([['x', 1]]),
    settings: { theme: 'dark' },
    items: [{ id: 7 }],
  };
  expect(GetTypedBigIntPropOrThrow<Model>(props, 'id')).toBe(12n);
  expect(GetTypedBigIntPropOrDefault<Model>({}, 'id', null)).toBeNull();
  expect(
    GetTypedStringPropOrDefaultFunction<Model>(props, 'name', () => 'x')
  ).toBe('x');
  expect(
    GetTypedNumberArrayPropOrDefaultFunction<Model>(
      props,
      'numbers',
      () => [1]
    )
  ).toEqual([1]);
  expect(GetTypedMapPropOrThrow<Model>(props, 'map').get('x')).toBe(1);
  expect(
    GetTypedObjectPropOrThrowAllowNull<Model>({ settings: null }, 'settings')
  ).toBeNull();
  expect(
    GetTypedObjectFunctionPropOrThrow<Model, string>(
      props,
      'settings',
      (value) => String(Reflect.get(value, 'theme'))
    )
  ).toBe('dark');
  expect(
    GetTypedObjectArrayFunctionPropOrThrow<Model, number>(
      props,
      'items',
      (value) => {
        if (typeof value !== 'object' || value === null) throw Error('object');
        return Number(Reflect.get(value, 'id'));
      }
    )
  ).toEqual([7]);

  const checkInvalid = () => {
    // @ts-expect-error The selected key must be a bigint property.
    GetTypedBigIntPropOrThrow<Model>(props, 'name');
    // @ts-expect-error A raw map cannot promise a value type.
    const n: number = GetTypedMapPropOrThrow<Model>(props, 'map').get('x');
    return n;
  };
  void checkInvalid;
});
