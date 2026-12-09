---
title: Conversion guide
---

# Conversion guide

## Pick the failure policy

- `OrThrow`: throw when extraction or conversion fails.
- `OrDefault`: return the supplied fallback on extraction failure.
- `OrDefaultFunction`: calculate the fallback only when extraction fails.

Default getters generally catch any exception from extraction, getters, and
constructor callbacks. Exceptions from the fallback itself propagate.
The legacy date-array default getters may rethrow item conversion failures.

```typescript
import { GetStringPropOrDefaultFunction } from '@arran4/tsobjectutils';

const name = GetStringPropOrDefaultFunction({}, 'name', () => 'Anonymous');
```

## Supported conversions

- String: string or number; string arrays use each item's toString.
- Number: number or numeric string, using JavaScript numeric coercion.
- BigInt: bigint, number or string accepted by BigInt.
- Date: Date, date string or Unix timestamp in seconds.
- RegExp: RegExp or pattern string.
- Boolean: boolean unless a callback or explicit coercion is requested.
- Object: object shape; custom constructors can validate nested values.
- Map: Map or enumerable object entries.
- Unknown: the present value, without conversion.

Legacy string, object and sparse-array handling is permissive in some cases.

## Dates and numeric values

```typescript
import {
  GetDatePropOrThrow,
  GetNumberPropOrThrow,
  GetBigIntPropOrThrow,
  GetRegExpPropOrThrow,
} from '@arran4/tsobjectutils';

const date = GetDatePropOrThrow({ at: 0 }, 'at'); // Unix epoch
const number = GetNumberPropOrThrow({ count: '42' }, 'count'); // 42
const exact = GetBigIntPropOrThrow({ id: '9007199254740993' }, 'id');
const pattern = GetRegExpPropOrThrow({ regex: '^a' }, 'regex');
```

Use seconds, not milliseconds, for numeric dates. An invalid date string can
currently produce Invalid Date. Numeric coercion can return NaN or infinity,
and blank strings can become zero. Use integer strings or bigint for
large exact integers; a number may already have lost precision.

## Explicit coercion and raw extraction

```typescript
import {
  GetBooleanPropOrThrowCoerce,
  GetBooleanArrayPropOrThrowCoerce,
  GetUnknownPropOrThrow,
} from '@arran4/tsobjectutils';

const enabled = GetBooleanPropOrThrowCoerce({ enabled: 'false' }, 'enabled');
const flags = GetBooleanArrayPropOrThrowCoerce({ flags: [1, '0'] }, 'flags');
// enabled === false; flags is [true, false].

const raw = GetUnknownPropOrThrow({ payload: [1, 2] }, 'payload');
if (Array.isArray(raw)) {
  console.log(raw.length);
}
```

Coercing booleans accept true, false, 0, 1 and their trimmed,
case-insensitive string forms. Other values fail. Raw extraction preserves
present null and undefined; it does not assert the shape of the value.

## Trust boundaries

Existing property lookup accepts inherited properties and can execute getters.
Legacy array conversion may preserve holes, and object or map extraction does
not guarantee arbitrary generic value types. Treat untrusted data accordingly.
Validate shapes, finite numbers, date validity and application-specific
constraints where necessary. The API reference describes present behaviour,
not proposed validation changes.
