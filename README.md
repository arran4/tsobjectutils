# tsobjectutils

[Documentation](https://arran4.github.io/tsobjectutils/) · [npm package](https://www.npmjs.com/package/@arran4/tsobjectutils)

**tsobjectutils** provides helper functions to read values from untyped JavaScript objects and marshal them into TypeScript classes. These utilities help avoid runtime errors when parsing JSON or other data sources by validating and converting properties on the fly.

## Why it exists

When working with TypeScript, it's common to receive data from external sources like APIs or local storage. This data is often untyped, meaning that the shape of the object is not guaranteed. Accessing fields directly can lead to runtime errors, such as `TypeError: Cannot read property '...' of undefined`.

This library provides a set of helper functions that allow you to safely extract and convert values from untyped objects. This makes it easy to construct a class from loose JSON without sprinkling checks throughout your code.

## How it helps

By using the helper functions provided by this library, you gain the following benefits:

- **Type safety:** The helpers convert supported inputs and provide typed results; they do not replace application-specific schema validation.
- **Null safety:** The helper functions handle null and undefined values gracefully, preventing runtime errors.
- **Code clarity:** The helper functions make your code more readable and easier to understand.
- **Reduced boilerplate:** The helper functions reduce the amount of boilerplate code you need to write.

## Documentation

[Online documentation and API reference](https://arran4.github.io/tsobjectutils/)
includes a getting-started guide, conversion examples and searchable function
reference. To build the site locally, run `npm ci` and `npm run docs:site`.

## Installation

Available on npm as [@arran4/tsobjectutils](https://www.npmjs.com/package/@arran4/tsobjectutils).

```bash
npm install @arran4/tsobjectutils
```

## Usage

Below is a simplified `User` model showing the intended pattern.

```typescript
import {
  GetStringPropOrDefault,
  GetDatePropOrDefault,
  GetBooleanPropOrDefault,
  GetObjectFunctionPropOrThrow,
  GetStringArrayPropOrDefault,
} from '@arran4/tsobjectutils';

class UserSettings {
  constructor(
    props: Partial<Record<keyof UserSettings, unknown>> | null = null,
    public Theme: string = GetStringPropOrDefault(props, 'Theme', 'light')
  ) {}
}

export class User {
  constructor(
    props: Partial<Record<keyof User, unknown>> | null = null,
    public UserUID: string = GetStringPropOrDefault(props, 'UserUID', ''),
    public Email: string = GetStringPropOrDefault(props, 'Email', ''),
    public Name: string = GetStringPropOrDefault(props, 'Name', ''),
    public Settings: UserSettings = GetObjectFunctionPropOrThrow(
      props,
      'Settings',
      (v) => new UserSettings(v)
    ),
    public Tags: string[] = GetStringArrayPropOrDefault(props, 'Tags', []),
    public Created: Date | null = GetDatePropOrDefault(props, 'Created', null),
    public Active: boolean = GetBooleanPropOrDefault(props, 'Active', false)
  ) {}
}
```

Common helpers can also be used independently:

```typescript
const lastLogin = GetDatePropOrDefault(rawUser, 'LastLogin', new Date());
const settings = GetObjectFunctionPropOrThrow(
  rawUser,
  'Settings',
  (v) => new UserSettings(v)
);
const roles = GetStringArrayPropOrDefault(rawUser, 'Roles', []);
const isAdmin = GetBooleanPropOrDefault(rawUser, 'IsAdmin', false);
```

By relying on these helpers you gain:

- a single constructor argument for easy copying of an object
- safer unmarshalling of deserialized JSON objects

## API summary

- `GetStringPropOrDefault`, `GetStringPropOrDefaultFunction`, `GetStringPropOrThrow` – retrieve string properties
- `GetNumberPropOrDefault`, `GetNumberPropOrDefaultFunction`, `GetNumberPropOrThrow` – retrieve numeric properties
- `GetBigIntPropOrDefault`, `GetBigIntPropOrDefaultFunction`, `GetBigIntPropOrThrow` – retrieve bigint properties
- `GetDatePropOrDefault`, `GetDatePropOrDefaultFunction`, `GetDatePropOrThrow` – parse dates and timestamps
- `GetMapPropOrDefault`, `GetMapPropOrDefaultFunction`, `GetMapPropOrThrow` – retrieve map properties
- `GetStringArrayPropOrDefault`, `GetStringArrayPropOrDefaultFunction`, `GetStringArrayPropOrThrow` – read arrays of strings
- `GetDateArrayPropOrDefault`, `GetDateArrayPropOrDefaultFunction`, `GetDateArrayPropOrThrow` – read arrays of dates
- `GetObjectPropOrDefault`, `GetObjectPropOrDefaultFunction`, `GetObjectPropOrThrow` – get nested objects
- `GetObjectFunctionPropOrDefault`, `GetObjectFunctionPropOrThrow` – construct nested objects via a custom constructor
- `GetObjectPropOrDefaultAllowNull`, `GetObjectPropOrDefaultFunctionAllowNull`, `GetObjectPropOrThrowAllowNull` – get nested objects, allowing null values
- `GetObjectFunctionPropOrDefaultAllowNull`, `GetObjectFunctionPropOrThrowAllowNull` – construct nested objects via a custom constructor, allowing null values
- `GetObjectArrayPropOrDefault`, `GetObjectArrayPropOrDefaultFunction`, `GetObjectArrayPropOrThrow`, `GetObjectArrayFunctionPropOrDefault`, `GetObjectArrayFunctionPropOrThrow` – work with arrays of objects
- `GetBooleanPropOrDefault`, `GetBooleanPropOrDefaultFunction`, `GetBooleanFunctionPropOrDefault`, `GetBooleanPropOrThrow` – handle booleans
- `ConstructorFunc<T>` – type for custom constructors
- `ConstructorFuncAllowNull<T>` – type for custom constructors that allow null values

## Running tests

Use `npm test` to compile and run the test suite with Node.js 24 or later.

## Links

- [npm package](https://www.npmjs.com/package/@arran4/tsobjectutils)
- [repository](https://github.com/arran4/tsobjectutils)

## Related Projects

- [dartobjectutils](https://github.com/arran4/dartobjectutils)
- [go-objectutils](https://github.com/arran4/go-objectutils)

## Conversion contracts

The helpers read a property, optionally convert it, and return the result.
`OrThrow` throws when extraction fails; `OrDefault` and
`OrDefaultFunction` catch extraction errors, including exceptions from
getters and custom constructors. Lazy defaults run only on failure, and
exceptions raised by the default itself propagate. The library does not
automatically distinguish a programming error from invalid input.

| Input family     | Current behaviour                                                                                                              |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| String           | Strings and numbers; legacy string arrays call each item's toString.                                                           |
| Number           | Numbers and numeric strings; JavaScript coercion can produce NaN, infinity or zero.                                            |
| BigInt           | BigInts, numbers and strings accepted by BigInt; number precision may already be lost.                                         |
| Boolean          | Strict helpers accept booleans; explicit Coerce helpers also accept 0, 1, and trimmed case-insensitive true/false/0/1 strings. |
| Date             | Date instances, date strings and numeric Unix timestamps in **seconds**; invalid dates can still be returned.                  |
| Objects and maps | Shape extraction, not full schema validation; use a constructor or validator for application-specific constraints.             |

Legacy date-array fallback functions differ: some element conversion errors
are rethrown instead of using the default. Existing lookup accepts inherited
properties. These behaviours are retained for compatibility.

For example:

```typescript
const enabled = GetBooleanPropOrThrowCoerce({ enabled: 'false' }, 'enabled');
// false, not JavaScript Boolean('false') === true

const payload = GetUnknownPropOrThrow({ payload: [1, 2] }, 'payload');
// unknown: narrow or validate before using the value.
```

## Type narrowing and typed keys

A non-null fallback returns the converted scalar type. A nullable fallback
requires a null check; a literal fallback does not guarantee that a
successful conversion returns that literal.

```typescript
const name = GetStringPropOrDefault(rawUser, 'Name', null);
if (name !== null) {
  console.log(name.toUpperCase());
}
```

`PropsFor<T>` describes shallow convertible inputs; `DeepPropsFor<T>` is
an opt-in recursive input description, not a recursive runtime converter.
Typed helpers select compatible keys, including optional and nullable ones.
Raw map values and object-array elements are returned as unknown rather than
asserting an arbitrary application type.

```typescript
interface Settings {
  retries: number;
}
interface Model {
  name?: string;
  settings: Settings;
}
const raw: DeepPropsFor<Model> = {
  name: 'Alice',
  settings: { retries: '3' },
};
```

## Definitions

Generated from TypeScript source; run `npm run docs:update` to refresh.

<!-- prettier-ignore -->
```typescript
type NarrowedFallback<T, R> = null extends R ? T | null : T;

export function GetStringPropOrDefaultFunction<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<string, R>;

type ArrayInput<T extends readonly unknown[], Item> = T extends unknown[]
  ? Item[]
  : readonly Item[];

export type PropsFromType<Type> = Type extends string
  ? string | number
  : Type extends number
    ? number | string
    : Type extends Date
      ? Date | number | string
      : Type extends RegExp
        ? RegExp | string
        : Type extends readonly string[]
          ? ArrayInput<Type, string | number>
          : Type extends readonly number[]
            ? ArrayInput<Type, number | string>
            : Type extends readonly boolean[]
              ? ArrayInput<Type, boolean | string | number>
              : Type extends readonly bigint[]
                ? ArrayInput<Type, bigint | string | number>
                : Type extends readonly Date[]
                  ? ArrayInput<Type, Date | number | string>
                  : Type extends readonly RegExp[]
                    ? ArrayInput<Type, RegExp | string>
                    : Type extends boolean
                      ? boolean | string | number
                      : Type extends bigint
                        ? bigint | string | number
                        : Type;

export type PropsFor<T> = Partial<{ [K in keyof T]: PropsFromType<T[K]> }>;

type MatchingKey<T, K extends keyof T, RT> = T[K] extends RT
  ? K
  : NonNullable<T[K]> extends never
    ? never
    : NonNullable<T[K]> extends RT
      ? K
      : never;

export type RestrictInterfaceToType<T, RT> = {
  [K in keyof T as MatchingKey<T, K, RT>]: T[K];
};

export type TypeInType<T, RT> = RestrictInterfaceToType<T, RT>;

type DeepInput<T> = T extends Date | RegExp
  ? PropsFromType<T>
  : T extends (...args: never[]) => unknown
    ? T
    : T extends ReadonlyMap<infer K, infer V>
      ? ReadonlyMap<K, V>
      : T extends ReadonlySet<infer V>
        ? ReadonlySet<V>
        : T extends readonly (infer Item)[]
          ? ReadonlyArray<DeepInput<Item>>
          : T extends object
            ? DeepPropsFor<T>
            : PropsFromType<T>;

export type DeepPropsFor<T> = Partial<{ [K in keyof T]: DeepInput<T[K]> }>;

export function GetBigIntPropOrThrow<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): bigint | NonNullable<R>;

export function GetBigIntPropOrDefault<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<bigint, R>;

export function GetBigIntPropOrDefaultFunction<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<bigint, R>;

export function GetStringPropOrDefault<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<string, R>;

export function GetStringPropOrThrow<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): string | NonNullable<R>;

export function GetNumberPropOrDefaultFunction<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<number, R>;

export function GetNumberPropOrDefault<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<number, R>;

export function GetNumberPropOrThrow<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): number | NonNullable<R>;

export function GetNumberArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): number[] | R;

export function GetNumberArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): number[] | R;

export function GetNumberArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): number[];

export function GetDatePropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): R | Date;

export function GetDatePropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): R | Date;

export function GetDatePropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Date;

export function GetStringArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): string[] | R;

export function GetStringArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): string[] | R;

export function GetStringArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): string[];

export function GetDateArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): Date[] | R;

export function GetDateArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): Date[] | R;

export function GetDateArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Date[];

export type ConstructorFunc<Y> = (params: object) => Y;

export function GetObjectPropOrThrow<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y;

export function GetObjectFunctionPropOrThrow<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  message?: string
): Y;

export function GetObjectPropOrDefault<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: Y
): Y;

export function GetObjectFunctionPropOrDefault<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: Y
): Y;

export function GetObjectPropOrDefaultFunction<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: () => Y
): Y;

export function GetObjectArrayPropOrThrow<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): X;

export function GetObjectArrayFunctionPropOrThrow<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  message?: string
): X;

export function GetObjectArrayPropOrDefault<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: X
): X;

export function GetObjectArrayFunctionPropOrDefault<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: X
): X;

export function GetObjectArrayPropOrDefaultFunction<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: () => X
): X;

export function GetBooleanPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc?: (v: unknown) => boolean
): boolean;

export function GetBooleanPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: () => boolean
): boolean;

export function GetBooleanPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean;

export function GetBooleanFunctionPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: (v: unknown) => boolean,
  defaultValue: () => boolean
): boolean;

export function GetBooleanFunctionPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: (v: unknown) => boolean,
  defaultValue: boolean
): boolean;

export function GetBooleanArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): boolean[] | R;

export function GetBooleanArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): boolean[] | R;

export function GetBooleanArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): boolean[];

export function GetBigIntArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): bigint[] | R;

export function GetBigIntArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): bigint[] | R;

export function GetBigIntArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): bigint[];

export function GetRegExpPropOrDefaultFunction<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<RegExp, R>;

export function GetRegExpPropOrDefault<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<RegExp, R>;

export function GetRegExpPropOrThrow<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): RegExp | NonNullable<R>;

export function GetRegExpArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): RegExp[] | R;

export function GetRegExpArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): RegExp[] | R;

export function GetRegExpArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): RegExp[];

export function GetTypedStringPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  message?: string
): string;

export function GetTypedStringPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  defaultValue: string | null
): string | null;

export function GetTypedNumberPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  message?: string
): number;

export function GetTypedNumberPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  defaultValue: number | null
): number | null;

export function GetTypedNumberArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>
): number[];

export function GetTypedNumberArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>,
  defaultValue: number[] | null
): number[] | null;

export function GetTypedDatePropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>
): Date;

export function GetTypedDatePropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>,
  defaultValue: Date | null
): Date | null;

export function GetTypedStringArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>
): string[];

export function GetTypedStringArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>,
  defaultValue: string[] | null
): string[] | null;

export function GetTypedDateArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>
): Date[];

export function GetTypedDateArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>,
  defaultValue: Date[] | null
): Date[] | null;

export function GetTypedBooleanPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  constructorFunc?: (v: unknown) => boolean
): boolean;

export function GetTypedBooleanPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  defaultValue: boolean
): boolean;

export function GetTypedBooleanArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>
): boolean[];

export function GetTypedBooleanArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>,
  defaultValue: boolean[] | null
): boolean[] | null;

export function GetTypedBigIntArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>
): bigint[];

export function GetTypedBigIntArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>,
  defaultValue: bigint[] | null
): bigint[] | null;

export function GetTypedRegExpPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  message?: string
): RegExp;

export function GetTypedRegExpPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  defaultValue: RegExp | null
): RegExp | null;

export function GetTypedRegExpArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>
): RegExp[];

export function GetTypedRegExpArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>,
  defaultValue: RegExp[] | null
): RegExp[] | null;

export function GetMapPropOrThrow<K, V>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): Map<K, V>;

export function GetMapPropOrDefault<K, V, R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): Map<K, V> | R;

export function GetMapPropOrDefaultFunction<K, V, R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): Map<K, V> | R;

export type ConstructorFuncAllowNull<Y> = (params: object | null) => Y;

export function GetObjectPropOrThrowAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y;

export function GetObjectFunctionPropOrThrowAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  message?: string
): Y;

export function GetObjectPropOrDefaultAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: Y
): Y;

export function GetObjectFunctionPropOrDefaultAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  defaultValue: Y
): Y;

export function GetObjectPropOrDefaultFunctionAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  defaultValue: () => Y
): Y;

export function GetUnknownPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): unknown;

export function GetUnknownPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: unknown
): unknown;

export function GetUnknownPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => unknown
): unknown;

export function GetBooleanPropOrThrowCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string
): boolean;

export function GetBooleanPropOrDefaultCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean;

export function GetBooleanPropOrDefaultFunctionCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => boolean
): boolean;

export function GetBooleanArrayPropOrThrowCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string
): boolean[];

export function GetBooleanArrayPropOrDefaultCoerce<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): boolean[] | R;

export function GetBooleanArrayPropOrDefaultFunctionCoerce<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): boolean[] | R;

export function GetTypedStringPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  defaultFunction: () => string | null
): string | null;

export function GetTypedNumberPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  defaultFunction: () => number | null
): number | null;

export function GetTypedBigIntPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  defaultFunction: () => bigint | null
): bigint | null;

export function GetTypedDatePropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>,
  defaultFunction: () => Date | null
): Date | null;

export function GetTypedBooleanPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  defaultFunction: () => boolean
): boolean;

export function GetTypedRegExpPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  defaultFunction: () => RegExp | null
): RegExp | null;

export function GetTypedStringArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>,
  defaultFunction: () => string[] | null
): string[] | null;

export function GetTypedNumberArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>,
  defaultFunction: () => number[] | null
): number[] | null;

export function GetTypedBigIntArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>,
  defaultFunction: () => bigint[] | null
): bigint[] | null;

export function GetTypedDateArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>,
  defaultFunction: () => Date[] | null
): Date[] | null;

export function GetTypedBooleanArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>,
  defaultFunction: () => boolean[] | null
): boolean[] | null;

export function GetTypedRegExpArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>,
  defaultFunction: () => RegExp[] | null
): RegExp[] | null;

export function GetTypedBigIntPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  message?: string
): bigint;

export function GetTypedBigIntPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  defaultValue: bigint | null
): bigint | null;

export function GetTypedMapPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>
): Map<unknown, unknown>;

export function GetTypedMapPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>,
  defaultValue: Map<unknown, unknown> | null
): Map<unknown, unknown> | null;

export function GetTypedMapPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>,
  defaultFunction: () => Map<unknown, unknown> | null
): Map<unknown, unknown> | null;

export function GetTypedObjectPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>
): object;

export function GetTypedObjectPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  defaultValue: object | null
): object | null;

export function GetTypedObjectPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  defaultFunction: () => object | null
): object | null;

export function GetTypedObjectPropOrThrowAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>
): object | null;

export function GetTypedObjectPropOrDefaultAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  defaultValue: object | null
): object | null;

export function GetTypedObjectPropOrDefaultFunctionAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  defaultFunction: () => object | null
): object | null;

export function GetTypedObjectArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>
): unknown[];

export function GetTypedObjectArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  defaultValue: unknown[] | null
): unknown[] | null;

export function GetTypedObjectArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  defaultFunction: () => unknown[] | null
): unknown[] | null;

export function GetTypedObjectFunctionPropOrThrow<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  constructorFunc: ConstructorFunc<Y>
): Y;

export function GetTypedObjectFunctionPropOrThrowAllowNull<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  constructorFunc: ConstructorFuncAllowNull<Y>
): Y;

export function GetTypedObjectArrayFunctionPropOrThrow<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  constructorFunc: (value: unknown) => Y
): Y[];
```
