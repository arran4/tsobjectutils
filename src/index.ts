// A fallback cannot narrow a successfully converted value to its own literal type.
type NarrowedFallback<T, R> = null extends R ? T | null : T;

/**
 * Read a property as a string.
 * Accepts strings and numbers.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringPropOrDefaultFunction({ value: 'Alice' }, 'value', () => 'Anonymous');
 * ```
 * @category String
 */
export function GetStringPropOrDefaultFunction<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<string, R>;
export function GetStringPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => string | null
): string | null {
  try {
    return GetStringPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

type ArrayInput<T extends readonly unknown[], Item> = T extends unknown[]
  ? Item[]
  : readonly Item[];

/** Describe values accepted as inputs to a converted property type. */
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

/** Describe optional, shallow convertible properties of a model. */
export type PropsFor<T> = Partial<{ [K in keyof T]: PropsFromType<T[K]> }>;
type MatchingKey<T, K extends keyof T, RT> = T[K] extends RT
  ? K
  : NonNullable<T[K]> extends never
    ? never
    : NonNullable<T[K]> extends RT
      ? K
      : never;

/** Select properties whose declared or non-null type matches a target type. */
export type RestrictInterfaceToType<T, RT> = {
  [K in keyof T as MatchingKey<T, K, RT>]: T[K];
};
/** Alias for selecting compatible properties from a model. */
export type TypeInType<T, RT> = RestrictInterfaceToType<T, RT>;

// Opt-in recursive input shape; special objects and callable values stay atomic.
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

/** Describe optional, recursively convertible input shapes without converting values at runtime. */
export type DeepPropsFor<T> = Partial<{ [K in keyof T]: DeepInput<T[K]> }>;

/**
 * Read a property as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntPropOrThrow({ value: '42' }, 'value');
 * ```
 * @category BigInt
 */
export function GetBigIntPropOrThrow<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): bigint | NonNullable<R>;
export function GetBigIntPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): bigint {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (typeof v === 'bigint') {
        return v;
      }
      if (typeof v === 'number' || typeof v === 'string') {
        return BigInt(v);
      }
    }
  }
  throw new Error(message ?? `${prop} not found as BigInt in ${typeof props}`);
}

/**
 * Read a property as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntPropOrDefault({ value: '42' }, 'value', 0n);
 * ```
 * @category BigInt
 */
export function GetBigIntPropOrDefault<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<bigint, R>;
export function GetBigIntPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: bigint | null
): bigint | null {
  try {
    return GetBigIntPropOrThrow(props, prop);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntPropOrDefaultFunction({ value: '42' }, 'value', () => 0n);
 * ```
 * @category BigInt
 */
export function GetBigIntPropOrDefaultFunction<R extends bigint | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<bigint, R>;
export function GetBigIntPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => bigint | null
): bigint | null {
  try {
    return GetBigIntPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as a string.
 * Accepts strings and numbers.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringPropOrDefault({ value: 'Alice' }, 'value', 'Anonymous');
 * ```
 * @category String
 */
export function GetStringPropOrDefault<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<string, R>;
export function GetStringPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: string | null
): string | null {
  return GetStringPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as a string.
 * Accepts strings and numbers.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringPropOrThrow({ value: 'Alice' }, 'value');
 * ```
 * @category String
 */
export function GetStringPropOrThrow<R extends string | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): string | NonNullable<R>;
export function GetStringPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): string {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (typeof v === 'string') {
        return v;
      }
      if (typeof v === 'number') {
        return v.toString();
      }
    }
  }
  throw new Error(message ?? `${prop} not found as string in ${typeof props}`);
}

/**
 * Read a property as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberPropOrDefaultFunction({ value: '42' }, 'value', () => 0);
 * ```
 * @category Number
 */
export function GetNumberPropOrDefaultFunction<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<number, R>;
export function GetNumberPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => number | null
): number | null {
  try {
    return GetNumberPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberPropOrDefault({ value: '42' }, 'value', 0);
 * ```
 * @category Number
 */
export function GetNumberPropOrDefault<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<number, R>;
export function GetNumberPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: number | null
): number | null {
  return GetNumberPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberPropOrThrow({ value: '42' }, 'value');
 * ```
 * @category Number
 */
export function GetNumberPropOrThrow<R extends number | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): number | NonNullable<R>;
export function GetNumberPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): number {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (typeof v === 'number') {
        return v;
      }
      if (typeof v === 'string') {
        return +v;
      }
    }
  }
  throw new Error(message ?? `${prop} not found as number in ${typeof props}`);
}

/**
 * Read a property as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberArrayPropOrDefaultFunction({ value: ['42'] }, 'value', () => []);
 * ```
 * @category Number
 */
export function GetNumberArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): number[] | R {
  try {
    return GetNumberArrayPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberArrayPropOrDefault({ value: ['42'] }, 'value', []);
 * ```
 * @category Number
 */
export function GetNumberArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): number[] | R {
  return GetNumberArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetNumberArrayPropOrThrow({ value: ['42'] }, 'value');
 * ```
 * @category Number
 */
export function GetNumberArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): number[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => {
          if (typeof v === 'number') {
            return v;
          }
          if (typeof v === 'string') {
            return +v;
          }
          throw new Error(`Unknown type for number ${v} ${typeof v}`);
        });
      }
    }
  }
  throw new Error(
    message ?? `${prop} not found as number[] in ${typeof props}`
  );
}

/**
 * Read a property as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetDatePropOrDefaultFunction({ value: 0 }, 'value', () => new Date(0));
 * ```
 * @category Date
 */
export function GetDatePropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): R | Date {
  try {
    return GetDatePropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetDatePropOrDefault({ value: 0 }, 'value', new Date(0));
 * ```
 * @category Date
 */
export function GetDatePropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): R | Date {
  return GetDatePropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetDatePropOrThrow({ value: 0 }, 'value');
 * ```
 * @category Date
 */
export function GetDatePropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Date {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (v instanceof Date) {
        return v;
      } else if (typeof v === 'string') {
        return new Date(v as string);
      } else if (typeof v === 'number') {
        return new Date((v as number) * 1000);
      }
    }
  }
  throw new Error(`${prop} not found as date in ${typeof props}`);
}

/**
 * Read a property as String array.
 * Accepts values converted using each item's toString method.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringArrayPropOrDefaultFunction({ value: ['Alice'] }, 'value', () => []);
 * ```
 * @category String
 */
export function GetStringArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): string[] | R {
  try {
    return GetStringArrayPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as String array.
 * Accepts values converted using each item's toString method.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringArrayPropOrDefault({ value: ['Alice'] }, 'value', []);
 * ```
 * @category String
 */
export function GetStringArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): string[] | R {
  return GetStringArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as String array.
 * Accepts values converted using each item's toString method.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetStringArrayPropOrThrow({ value: ['Alice'] }, 'value');
 * ```
 * @category String
 */
export function GetStringArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): string[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => v.toString());
      }
    }
  }
  throw new Error(
    message ?? `${prop} not found as string[] in ${typeof props}`
  );
}

/**
 * Read a property as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Uses a fallback for missing/non-array values; some element errors propagate.
 *
 * @example
 * ```typescript
 * GetDateArrayPropOrDefaultFunction({ value: [0] }, 'value', () => []);
 * ```
 * @category Date
 */
export function GetDateArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): Date[] | R {
  try {
    return GetDateArrayPropOrThrow(props, prop);
  } catch (e) {
    if (!((e as Error)?.toString() ?? '').includes('not found as date[]')) {
      throw e;
    }
  }
  return defaultFunction();
}

/**
 * Read a property as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Uses a fallback for missing/non-array values; some element errors propagate.
 *
 * @example
 * ```typescript
 * GetDateArrayPropOrDefault({ value: [0] }, 'value', []);
 * ```
 * @category Date
 */
export function GetDateArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): Date[] | R {
  return GetDateArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetDateArrayPropOrThrow({ value: [0] }, 'value');
 * ```
 * @category Date
 */
export function GetDateArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Date[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => {
          if (
            typeof v === 'string' ||
            (typeof v === 'object' && v?.constructor.name === 'Date')
          ) {
            return new Date(v as string | Date);
          } else if (typeof v === 'number') {
            return new Date(v * 1000);
          }
          throw new Error(`Unknown type for date ${v} ${typeof v}`);
        });
      }
    }
  }
  throw new Error(`${prop} not found as date[] in ${typeof props}`);
}

/** Callback constructing a result from an object. */
export type ConstructorFunc<Y> = (params: object) => Y;

/**
 * Read a property as an object.
 * Accepts non-null objects.
 * Throws on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectPropOrThrow<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y {
  return GetObjectFunctionPropOrThrow<Y>(props, prop, (e) => e as Y);
}

/**
 * Read a property as an object.
 * Accepts non-null objects.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectFunctionPropOrThrow<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  message?: string
): Y {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (typeof v === 'object' && v !== null) {
        return constructorFunc(v);
      }
    }
  }
  throw new Error(message ?? `${prop} not found as object in ${typeof props}`);
}

/**
 * Read a property as an object.
 * Accepts non-null objects.
 * Returns the supplied fallback on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectPropOrDefault<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: Y
): Y {
  try {
    return GetObjectPropOrThrow(props, prop);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as an object.
 * Accepts non-null objects.
 * Returns the supplied fallback on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectFunctionPropOrDefault<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: Y
): Y {
  try {
    return GetObjectFunctionPropOrThrow(props, prop, constructorFunc);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as an object.
 * Accepts non-null objects.
 * Evaluates the fallback callback only on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectPropOrDefaultFunction<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: () => Y
): Y {
  try {
    return GetObjectFunctionPropOrThrow(props, prop, constructorFunc);
  } catch {}
  return defaultValue();
}

/**
 * Read a property as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Throws on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectArrayPropOrThrow<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): X {
  return GetObjectArrayFunctionPropOrThrow<Y, X>(props, prop, (e) => e as Y);
}

/**
 * Read a property as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectArrayFunctionPropOrThrow<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  message?: string
): X {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map(constructorFunc) as X;
      }
    }
  }
  throw new Error(message ?? `${prop} not found as object in ${typeof props}`);
}

/**
 * Read a property as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Returns the supplied fallback on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectArrayPropOrDefault<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: X
): X {
  try {
    return GetObjectArrayPropOrThrow<Y, X>(props, prop);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Returns the supplied fallback on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectArrayFunctionPropOrDefault<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: X
): X {
  try {
    return GetObjectArrayFunctionPropOrThrow<Y, X>(
      props,
      prop,
      constructorFunc
    );
  } catch {}
  return defaultValue;
}

/**
 * Read a property as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Evaluates the fallback callback only on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectArrayPropOrDefaultFunction<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFunc<Y>,
  defaultValue: () => X
): X {
  try {
    return GetObjectArrayFunctionPropOrThrow<Y, X>(
      props,
      prop,
      constructorFunc
    );
  } catch {}
  return defaultValue();
}

/**
 * Read a property as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Boolean
 */
export function GetBooleanPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc?: (v: unknown) => boolean
): boolean {
  if (props && prop in props) {
    const v = props[prop];
    if (constructorFunc) {
      return constructorFunc(v);
    } else if (typeof v === 'boolean') {
      return v;
    }
  }
  throw new Error(`${prop} not found as boolean in ${typeof props}`);
}

/**
 * Read a property as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanPropOrDefaultFunction({ value: true }, 'value', () => false);
 * ```
 * @category Boolean
 */
export function GetBooleanPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: () => boolean
): boolean {
  try {
    return GetBooleanPropOrThrow(props, prop);
  } catch {}
  return defaultValue();
}

/**
 * Read a property as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanPropOrDefault({ value: true }, 'value', false);
 * ```
 * @category Boolean
 */
export function GetBooleanPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean {
  return GetBooleanPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Evaluates the fallback callback only on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Boolean
 */
export function GetBooleanFunctionPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: (v: unknown) => boolean,
  defaultValue: () => boolean
): boolean {
  try {
    return GetBooleanPropOrThrow(props, prop, constructorFunc);
  } catch {}
  return defaultValue();
}

/**
 * Read a property as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Returns the supplied fallback on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Boolean
 */
export function GetBooleanFunctionPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: (v: unknown) => boolean,
  defaultValue: boolean
): boolean {
  return GetBooleanFunctionPropOrDefaultFunction(
    props,
    prop,
    constructorFunc,
    () => defaultValue
  );
}

/**
 * Read a property as Boolean array.
 * Accepts boolean elements only.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrDefaultFunction({ value: [true] }, 'value', () => []);
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): boolean[] | R {
  try {
    return GetBooleanArrayPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as Boolean array.
 * Accepts boolean elements only.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrDefault({ value: [true] }, 'value', []);
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): boolean[] | R {
  return GetBooleanArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as Boolean array.
 * Accepts boolean elements only.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrThrow({ value: [true] }, 'value');
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): boolean[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => {
          if (typeof v === 'boolean') {
            return v;
          }
          throw new Error(`Unknown type for boolean ${v} ${typeof v}`);
        });
      }
    }
  }
  throw new Error(
    message ?? `${prop} not found as boolean[] in ${typeof props}`
  );
}

/**
 * Read a property as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntArrayPropOrDefaultFunction({ value: ['42'] }, 'value', () => []);
 * ```
 * @category BigInt
 */
export function GetBigIntArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): bigint[] | R {
  try {
    return GetBigIntArrayPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntArrayPropOrDefault({ value: ['42'] }, 'value', []);
 * ```
 * @category BigInt
 */
export function GetBigIntArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): bigint[] | R {
  return GetBigIntArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetBigIntArrayPropOrThrow({ value: ['42'] }, 'value');
 * ```
 * @category BigInt
 */
export function GetBigIntArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): bigint[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => {
          if (typeof v === 'bigint') {
            return v;
          }
          if (typeof v === 'number' || typeof v === 'string') {
            return BigInt(v);
          }
          throw new Error(`Unknown type for BigInt ${v} ${typeof v}`);
        });
      }
    }
  }
  throw new Error(
    message ?? `${prop} not found as bigint[] in ${typeof props}`
  );
}

/**
 * Read a property as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpPropOrDefaultFunction({ value: '^a' }, 'value', () => /a/);
 * ```
 * @category RegExp
 */
export function GetRegExpPropOrDefaultFunction<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): NarrowedFallback<RegExp, R>;
export function GetRegExpPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => RegExp | null
): RegExp | null {
  try {
    return GetRegExpPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpPropOrDefault({ value: '^a' }, 'value', /a/);
 * ```
 * @category RegExp
 */
export function GetRegExpPropOrDefault<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): NarrowedFallback<RegExp, R>;
export function GetRegExpPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: RegExp | null
): RegExp | null {
  return GetRegExpPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpPropOrThrow({ value: '^a' }, 'value');
 * ```
 * @category RegExp
 */
export function GetRegExpPropOrThrow<R extends RegExp | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): RegExp | NonNullable<R>;
export function GetRegExpPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): RegExp {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (v instanceof RegExp) {
        return v;
      }
      if (typeof v === 'string') {
        return new RegExp(v);
      }
    }
  }
  throw new Error(message ?? `${prop} not foundegExp in ${typeof props}`);
}

/**
 * Read a property as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpArrayPropOrDefaultFunction({ value: ['^a'] }, 'value', () => []);
 * ```
 * @category RegExp
 */
export function GetRegExpArrayPropOrDefaultFunction<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): RegExp[] | R {
  try {
    return GetRegExpArrayPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/**
 * Read a property as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpArrayPropOrDefault({ value: ['^a'] }, 'value', []);
 * ```
 * @category RegExp
 */
export function GetRegExpArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): RegExp[] | R {
  return GetRegExpArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetRegExpArrayPropOrThrow({ value: ['^a'] }, 'value');
 * ```
 * @category RegExp
 */
export function GetRegExpArrayPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): RegExp[] {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (Array.isArray(v)) {
        return v.map((v) => {
          if (v instanceof RegExp) {
            return v;
          }
          if (typeof v === 'string') {
            return new RegExp(v);
          }
          throw new Error(`Unknown type for RegExp ${v} ${typeof v}`);
        });
      }
    }
  }
  throw new Error(
    message ?? `${prop} not found as RegExp[] in ${typeof props}`
  );
}

// Typed helpers using PropsFor/TypeInType to mirror the abandoned typed branch.
/**
 * Read a compatible typed key as a string.
 * Accepts strings and numbers.
 * Throws on extraction failure.
 * @category String
 */
export function GetTypedStringPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  message?: string
): string {
  return GetStringPropOrThrow<string>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    message
  );
}

/**
 * Read a compatible typed key as a string.
 * Accepts strings and numbers.
 * Returns the supplied fallback on extraction failure.
 * @category String
 */
export function GetTypedStringPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  defaultValue: string | null
): string | null {
  return GetStringPropOrDefault<string | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Throws on extraction failure.
 * @category Number
 */
export function GetTypedNumberPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  message?: string
): number {
  return GetNumberPropOrThrow<number>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    message
  );
}

/**
 * Read a compatible typed key as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Returns the supplied fallback on extraction failure.
 * @category Number
 */
export function GetTypedNumberPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  defaultValue: number | null
): number | null {
  return GetNumberPropOrDefault<number | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Throws on extraction failure.
 * @category Number
 */
export function GetTypedNumberArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>
): number[] {
  return GetNumberArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Returns the supplied fallback on extraction failure.
 * @category Number
 */
export function GetTypedNumberArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>,
  defaultValue: number[] | null
): number[] | null {
  return GetNumberArrayPropOrDefault<number[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Throws on extraction failure.
 * @category Date
 */
export function GetTypedDatePropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>
): Date {
  return GetDatePropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Returns the supplied fallback on extraction failure.
 * @category Date
 */
export function GetTypedDatePropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>,
  defaultValue: Date | null
): Date | null {
  return GetDatePropOrDefault<Date | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as String array.
 * Accepts values converted using each item's toString method.
 * Throws on extraction failure.
 * @category String
 */
export function GetTypedStringArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>
): string[] {
  return GetStringArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as String array.
 * Accepts values converted using each item's toString method.
 * Returns the supplied fallback on extraction failure.
 * @category String
 */
export function GetTypedStringArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>,
  defaultValue: string[] | null
): string[] | null {
  return GetStringArrayPropOrDefault<string[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Throws on extraction failure.
 * @category Date
 */
export function GetTypedDateArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>
): Date[] {
  return GetDateArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Uses a fallback for missing/non-array values; some element errors propagate.
 * @category Date
 */
export function GetTypedDateArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>,
  defaultValue: Date[] | null
): Date[] | null {
  return GetDateArrayPropOrDefault<Date[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Boolean
 */
export function GetTypedBooleanPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  constructorFunc?: (v: unknown) => boolean
): boolean {
  return GetBooleanPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    constructorFunc
  ) as boolean;
}

/**
 * Read a compatible typed key as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Returns the supplied fallback on extraction failure.
 * @category Boolean
 */
export function GetTypedBooleanPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  defaultValue: boolean
): boolean {
  return GetBooleanPropOrDefault(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as Boolean array.
 * Accepts boolean elements only.
 * Throws on extraction failure.
 * @category Boolean
 */
export function GetTypedBooleanArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>
): boolean[] {
  return GetBooleanArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as Boolean array.
 * Accepts boolean elements only.
 * Returns the supplied fallback on extraction failure.
 * @category Boolean
 */
export function GetTypedBooleanArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>,
  defaultValue: boolean[] | null
): boolean[] | null {
  return GetBooleanArrayPropOrDefault<boolean[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Throws on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>
): bigint[] {
  return GetBigIntArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Returns the supplied fallback on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>,
  defaultValue: bigint[] | null
): bigint[] | null {
  return GetBigIntArrayPropOrDefault<bigint[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Throws on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  message?: string
): RegExp {
  return GetRegExpPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    message
  );
}

/**
 * Read a compatible typed key as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Returns the supplied fallback on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  defaultValue: RegExp | null
): RegExp | null {
  return GetRegExpPropOrDefault<RegExp | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Throws on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>
): RegExp[] {
  return GetRegExpArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Returns the supplied fallback on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>,
  defaultValue: RegExp[] | null
): RegExp[] | null {
  return GetRegExpArrayPropOrDefault<RegExp[] | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a property as a map.
 * Accepts Map instances or enumerable object entries.
 * Throws on extraction failure.
 * Generic key and value types are not runtime-validated.
 * @category Map
 */
export function GetMapPropOrThrow<K, V>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): Map<K, V> {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (v instanceof Map) {
        return v as Map<K, V>;
      }
      if (typeof v === 'object' && v !== null) {
        return new Map(Object.entries(v)) as Map<K, V>;
      }
    }
  }
  throw new Error(message ?? `${prop} not found as Map in ${typeof props}`);
}

/**
 * Read a property as a map.
 * Accepts Map instances or enumerable object entries.
 * Returns the supplied fallback on extraction failure.
 * Generic key and value types are not runtime-validated.
 * @category Map
 */
export function GetMapPropOrDefault<K, V, R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): Map<K, V> | R {
  try {
    return GetMapPropOrThrow(props, prop);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as a map.
 * Accepts Map instances or enumerable object entries.
 * Evaluates the fallback callback only on extraction failure.
 * Generic key and value types are not runtime-validated.
 * @category Map
 */
export function GetMapPropOrDefaultFunction<K, V, R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): Map<K, V> | R {
  try {
    return GetMapPropOrThrow(props, prop);
  } catch {}
  return defaultFunction();
}

/** Callback constructing a result from an object or null. */
export type ConstructorFuncAllowNull<Y> = (params: object | null) => Y;

/**
 * Read a property as an object.
 * Accepts objects or null.
 * Throws on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectPropOrThrowAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y {
  return GetObjectFunctionPropOrThrowAllowNull<Y>(props, prop, (e) => e as Y);
}

/**
 * Read a property as an object.
 * Accepts objects or null.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectFunctionPropOrThrowAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  message?: string
): Y {
  if (props) {
    if (prop in props) {
      const v = props[prop];
      if (typeof v === 'object') {
        return constructorFunc(v);
      }
    }
  }
  throw new Error(message ?? `${prop} not found as object in ${typeof props}`);
}

/**
 * Read a property as an object.
 * Accepts objects or null.
 * Returns the supplied fallback on extraction failure.
 * Generic result types do not validate an application's object shape.
 * @category Object
 */
export function GetObjectPropOrDefaultAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: Y
): Y {
  try {
    return GetObjectPropOrThrowAllowNull(props, prop);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as an object.
 * Accepts objects or null.
 * Returns the supplied fallback on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectFunctionPropOrDefaultAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  defaultValue: Y
): Y {
  try {
    return GetObjectFunctionPropOrThrowAllowNull(props, prop, constructorFunc);
  } catch {}
  return defaultValue;
}

/**
 * Read a property as an object.
 * Accepts objects or null.
 * Evaluates the fallback callback only on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetObjectPropOrDefaultFunctionAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  constructorFunc: ConstructorFuncAllowNull<Y>,
  defaultValue: () => Y
): Y {
  try {
    return GetObjectFunctionPropOrThrowAllowNull(props, prop, constructorFunc);
  } catch {}
  return defaultValue();
}

// The fallback is deliberately evaluated outside the catch block.
function withDefault<T, R>(read: () => T, fallback: () => R): T | R {
  try {
    return read();
  } catch {}
  return fallback();
}

/**
 * Read a property as an unknown value.
 * Accepts present values without conversion, including null and undefined.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetUnknownPropOrThrow({ value: { a: 1 } }, 'value');
 * ```
 * @category Raw values
 */
export function GetUnknownPropOrThrow(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  message?: string
): unknown {
  if (props && prop in props) {
    return props[prop];
  }
  throw new Error(message ?? `${prop} not found in ${typeof props}`);
}

/**
 * Read a property as an unknown value.
 * Accepts present values without conversion, including null and undefined.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetUnknownPropOrDefault({ value: { a: 1 } }, 'value', null);
 * ```
 * @category Raw values
 */
export function GetUnknownPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: unknown
): unknown {
  return GetUnknownPropOrDefaultFunction(props, prop, () => defaultValue);
}

/**
 * Read a property as an unknown value.
 * Accepts present values without conversion, including null and undefined.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetUnknownPropOrDefaultFunction({ value: { a: 1 } }, 'value', () => null);
 * ```
 * @category Raw values
 */
export function GetUnknownPropOrDefaultFunction(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => unknown
): unknown {
  return withDefault(() => GetUnknownPropOrThrow(props, prop), defaultFunction);
}

function coerceBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'number') {
    if (value === 0) return false;
    if (value === 1) return true;
  }
  if (typeof value === 'string') {
    switch (value.trim().toLowerCase()) {
      case 'true':
      case '1':
        return true;
      case 'false':
      case '0':
        return false;
    }
  }
  throw new Error('Value is not a recognized boolean representation');
}

/**
 * Read a property as a boolean.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanPropOrThrowCoerce({ value: 'false' }, 'value');
 * ```
 * @category Boolean
 */
export function GetBooleanPropOrThrowCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string
): boolean {
  return coerceBoolean(GetUnknownPropOrThrow(props, prop));
}

/**
 * Read a property as a boolean.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanPropOrDefaultCoerce({ value: 'false' }, 'value', false);
 * ```
 * @category Boolean
 */
export function GetBooleanPropOrDefaultCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean {
  return GetBooleanPropOrDefaultFunctionCoerce(props, prop, () => defaultValue);
}

/**
 * Read a property as a boolean.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanPropOrDefaultFunctionCoerce({ value: 'false' }, 'value', () => false);
 * ```
 * @category Boolean
 */
export function GetBooleanPropOrDefaultFunctionCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => boolean
): boolean {
  return withDefault(
    () => GetBooleanPropOrThrowCoerce(props, prop),
    defaultFunction
  );
}

/**
 * Read a property as Boolean array.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Throws on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrThrowCoerce({ value: ['false'] }, 'value');
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrThrowCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string
): boolean[] {
  const value = GetUnknownPropOrThrow(props, prop);
  if (!Array.isArray(value)) {
    throw new Error(`${prop} not found as boolean[]`);
  }
  return Array.from(value, coerceBoolean);
}

/**
 * Read a property as Boolean array.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Returns the supplied fallback on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrDefaultCoerce({ value: ['false'] }, 'value', []);
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrDefaultCoerce<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): boolean[] | R {
  return GetBooleanArrayPropOrDefaultFunctionCoerce(
    props,
    prop,
    () => defaultValue
  );
}

/**
 * Read a property as Boolean array.
 * Accepts booleans, 0/1 and their trimmed case-insensitive string forms.
 * Evaluates the fallback callback only on extraction failure.
 *
 * @example
 * ```typescript
 * GetBooleanArrayPropOrDefaultFunctionCoerce({ value: ['false'] }, 'value', () => []);
 * ```
 * @category Boolean
 */
export function GetBooleanArrayPropOrDefaultFunctionCoerce<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultFunction: () => R
): boolean[] | R {
  return withDefault(
    () => GetBooleanArrayPropOrThrowCoerce(props, prop),
    defaultFunction
  );
}

// Typed-key adapters retain the runtime conversion contract of their delegates.

/**
 * Read a compatible typed key as a string.
 * Accepts strings and numbers.
 * Evaluates the fallback callback only on extraction failure.
 * @category String
 */
export function GetTypedStringPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, string>,
  defaultFunction: () => string | null
): string | null {
  return GetStringPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a number.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Evaluates the fallback callback only on extraction failure.
 * @category Number
 */
export function GetTypedNumberPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, number>,
  defaultFunction: () => number | null
): number | null {
  return GetNumberPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Evaluates the fallback callback only on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  defaultFunction: () => bigint | null
): bigint | null {
  return GetBigIntPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a date.
 * Accepts Date instances, date strings and Unix timestamps in seconds; invalid dates may be returned.
 * Evaluates the fallback callback only on extraction failure.
 * @category Date
 */
export function GetTypedDatePropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>,
  defaultFunction: () => Date | null
): Date | null {
  return GetDatePropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a boolean.
 * Accepts boolean values unless a custom converter is supplied.
 * Evaluates the fallback callback only on extraction failure.
 * @category Boolean
 */
export function GetTypedBooleanPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, boolean>,
  defaultFunction: () => boolean
): boolean {
  return GetBooleanPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a regular expression.
 * Accepts RegExp instances and pattern strings.
 * Evaluates the fallback callback only on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, RegExp>,
  defaultFunction: () => RegExp | null
): RegExp | null {
  return GetRegExpPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as String array.
 * Accepts values converted using each item's toString method.
 * Evaluates the fallback callback only on extraction failure.
 * @category String
 */
export function GetTypedStringArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>,
  defaultFunction: () => string[] | null
): string[] | null {
  return GetStringArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as Number array.
 * Accepts numbers and numeric strings; NaN and infinity may be returned.
 * Evaluates the fallback callback only on extraction failure.
 * @category Number
 */
export function GetTypedNumberArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>,
  defaultFunction: () => number[] | null
): number[] | null {
  return GetNumberArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as BigInt array.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Evaluates the fallback callback only on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>,
  defaultFunction: () => bigint[] | null
): bigint[] | null {
  return GetBigIntArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as Date array.
 * Accepts date strings, Date-like instances and Unix timestamps in seconds.
 * Uses a fallback for missing/non-array values; some element errors propagate.
 * @category Date
 */
export function GetTypedDateArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>,
  defaultFunction: () => Date[] | null
): Date[] | null {
  return GetDateArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as Boolean array.
 * Accepts boolean elements only.
 * Evaluates the fallback callback only on extraction failure.
 * @category Boolean
 */
export function GetTypedBooleanArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>,
  defaultFunction: () => boolean[] | null
): boolean[] | null {
  return GetBooleanArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as RegExp array.
 * Accepts RegExp instances and pattern strings.
 * Evaluates the fallback callback only on extraction failure.
 * @category RegExp
 */
export function GetTypedRegExpArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>,
  defaultFunction: () => RegExp[] | null
): RegExp[] | null {
  return GetRegExpArrayPropOrDefaultFunction(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultFunction
  );
}

/**
 * Read a compatible typed key as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Throws on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  message?: string
): bigint {
  return GetBigIntPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    message
  );
}

/**
 * Read a compatible typed key as a bigint.
 * Accepts bigints, numbers and strings accepted by BigInt.
 * Returns the supplied fallback on extraction failure.
 * @category BigInt
 */
export function GetTypedBigIntPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, bigint>,
  defaultValue: bigint | null
): bigint | null {
  return GetBigIntPropOrDefault(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    defaultValue
  );
}

/**
 * Read a compatible typed key as a map.
 * Accepts Map instances or enumerable object entries; keys and values remain unknown.
 * Throws on extraction failure.
 * @category Map
 */
export function GetTypedMapPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>
): Map<unknown, unknown> {
  return GetMapPropOrThrow<unknown, unknown>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as a map.
 * Accepts Map instances or enumerable object entries; keys and values remain unknown.
 * Returns the supplied fallback on extraction failure.
 * @category Map
 */
export function GetTypedMapPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>,
  defaultValue: Map<unknown, unknown> | null
): Map<unknown, unknown> | null {
  return GetTypedMapPropOrDefaultFunction<T>(props, prop, () => defaultValue);
}

/**
 * Read a compatible typed key as a map.
 * Accepts Map instances or enumerable object entries; keys and values remain unknown.
 * Evaluates the fallback callback only on extraction failure.
 * @category Map
 */
export function GetTypedMapPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>,
  defaultFunction: () => Map<unknown, unknown> | null
): Map<unknown, unknown> | null {
  return withDefault(
    () => GetTypedMapPropOrThrow<T>(props, prop),
    defaultFunction
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts non-null objects.
 * Throws on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>
): object {
  return GetObjectPropOrThrow<object>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts non-null objects.
 * Returns the supplied fallback on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  defaultValue: object | null
): object | null {
  return GetTypedObjectPropOrDefaultFunction<T>(
    props,
    prop,
    () => defaultValue
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts non-null objects.
 * Evaluates the fallback callback only on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  defaultFunction: () => object | null
): object | null {
  return withDefault(
    () => GetTypedObjectPropOrThrow<T>(props, prop),
    defaultFunction
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts objects or null.
 * Throws on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrThrowAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>
): object | null {
  return GetObjectPropOrThrowAllowNull<object | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts objects or null.
 * Returns the supplied fallback on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrDefaultAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  defaultValue: object | null
): object | null {
  return GetTypedObjectPropOrDefaultFunctionAllowNull<T>(
    props,
    prop,
    () => defaultValue
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts objects or null.
 * Evaluates the fallback callback only on extraction failure.
 * @category Object
 */
export function GetTypedObjectPropOrDefaultFunctionAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  defaultFunction: () => object | null
): object | null {
  return withDefault(
    () => GetTypedObjectPropOrThrowAllowNull<T>(props, prop),
    defaultFunction
  );
}

/**
 * Read a compatible typed key as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Throws on extraction failure.
 * @category Object
 */
export function GetTypedObjectArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>
): unknown[] {
  return GetObjectArrayPropOrThrow<unknown, unknown[]>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

/**
 * Read a compatible typed key as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Returns the supplied fallback on extraction failure.
 * @category Object
 */
export function GetTypedObjectArrayPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  defaultValue: unknown[] | null
): unknown[] | null {
  return GetTypedObjectArrayPropOrDefaultFunction<T>(
    props,
    prop,
    () => defaultValue
  );
}

/**
 * Read a compatible typed key as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Evaluates the fallback callback only on extraction failure.
 * @category Object
 */
export function GetTypedObjectArrayPropOrDefaultFunction<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  defaultFunction: () => unknown[] | null
): unknown[] | null {
  return withDefault(
    () => GetTypedObjectArrayPropOrThrow<T>(props, prop),
    defaultFunction
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts non-null objects.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetTypedObjectFunctionPropOrThrow<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>,
  constructorFunc: ConstructorFunc<Y>
): Y {
  return GetObjectFunctionPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    constructorFunc
  );
}

/**
 * Read a compatible typed key as an object.
 * Accepts objects or null.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetTypedObjectFunctionPropOrThrowAllowNull<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>,
  constructorFunc: ConstructorFuncAllowNull<Y>
): Y {
  return GetObjectFunctionPropOrThrowAllowNull(
    props as Record<string, unknown> | undefined | null,
    prop as string,
    constructorFunc
  );
}

/**
 * Read a compatible typed key as Object array.
 * Accepts array elements; legacy helpers do not validate every element's object shape.
 * Throws on extraction failure.
 * A custom constructor or converter controls the converted result.
 * @category Object
 */
export function GetTypedObjectArrayFunctionPropOrThrow<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  constructorFunc: (value: unknown) => Y
): Y[] {
  return GetTypedObjectArrayPropOrThrow<T>(props, prop).map(constructorFunc);
}
