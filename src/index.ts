// A fallback cannot narrow a successfully converted value to its own literal type.
type NarrowedFallback<T, R> = null extends R ? T | null : T;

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

export type DeepPropsFor<T> = Partial<{ [K in keyof T]: DeepInput<T[K]> }>;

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

export function GetNumberArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): number[] | R {
  return GetNumberArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetDatePropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): R | Date {
  return GetDatePropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetStringArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): string[] | R {
  return GetStringArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetDateArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): Date[] | R {
  return GetDateArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export type ConstructorFunc<Y> = (params: object) => Y;

export function GetObjectPropOrThrow<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y {
  return GetObjectFunctionPropOrThrow<Y>(props, prop, (e) => e as Y);
}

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

export function GetObjectArrayPropOrThrow<Y, X extends Y[] | null>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): X {
  return GetObjectArrayFunctionPropOrThrow<Y, X>(props, prop, (e) => e as Y);
}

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

export function GetBooleanPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean {
  return GetBooleanPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetBooleanArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): boolean[] | R {
  return GetBooleanArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetBigIntArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): bigint[] | R {
  return GetBigIntArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetRegExpArrayPropOrDefault<R>(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: R
): RegExp[] | R {
  return GetRegExpArrayPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetTypedNumberArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly number[]>
): number[] {
  return GetNumberArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedDatePropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, Date>
): Date {
  return GetDatePropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedStringArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly string[]>
): string[] {
  return GetStringArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedDateArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly Date[]>
): Date[] {
  return GetDateArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedBooleanArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly boolean[]>
): boolean[] {
  return GetBooleanArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedBigIntArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly bigint[]>
): bigint[] {
  return GetBigIntArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedRegExpArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly RegExp[]>
): RegExp[] {
  return GetRegExpArrayPropOrThrow(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export type ConstructorFuncAllowNull<Y> = (params: object | null) => Y;

export function GetObjectPropOrThrowAllowNull<Y>(
  props: Record<string, unknown> | undefined | null,
  prop: string
): Y {
  return GetObjectFunctionPropOrThrowAllowNull<Y>(props, prop, (e) => e as Y);
}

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

export function GetUnknownPropOrDefault(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: unknown
): unknown {
  return GetUnknownPropOrDefaultFunction(props, prop, () => defaultValue);
}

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

export function GetBooleanPropOrThrowCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string
): boolean {
  return coerceBoolean(GetUnknownPropOrThrow(props, prop));
}

export function GetBooleanPropOrDefaultCoerce(
  props: Record<string, unknown> | undefined | null,
  prop: string,
  defaultValue: boolean
): boolean {
  return GetBooleanPropOrDefaultFunctionCoerce(props, prop, () => defaultValue);
}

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

export function GetTypedMapPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>
): Map<unknown, unknown> {
  return GetMapPropOrThrow<unknown, unknown>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

export function GetTypedMapPropOrDefault<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, ReadonlyMap<unknown, unknown>>,
  defaultValue: Map<unknown, unknown> | null
): Map<unknown, unknown> | null {
  return GetTypedMapPropOrDefaultFunction<T>(props, prop, () => defaultValue);
}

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

export function GetTypedObjectPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object>
): object {
  return GetObjectPropOrThrow<object>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedObjectPropOrThrowAllowNull<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, object | null>
): object | null {
  return GetObjectPropOrThrowAllowNull<object | null>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedObjectArrayPropOrThrow<T>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>
): unknown[] {
  return GetObjectArrayPropOrThrow<unknown, unknown[]>(
    props as Record<string, unknown> | undefined | null,
    prop as string
  );
}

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

export function GetTypedObjectArrayFunctionPropOrThrow<T, Y>(
  props: PropsFor<T> | undefined | null,
  prop: keyof TypeInType<T, readonly object[]>,
  constructorFunc: (value: unknown) => Y
): Y[] {
  return GetTypedObjectArrayPropOrThrow<T>(props, prop).map(constructorFunc);
}
