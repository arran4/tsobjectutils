---
title: Getting started
---

# Getting started

## Install

Find versions and package metadata on [npm](https://www.npmjs.com/package/@arran4/tsobjectutils).

```bash
npm install @arran4/tsobjectutils
```

Import the named exports in a TypeScript or JavaScript ESM project.
The current build targets ES2022 and has no runtime dependencies.

## Read a property

```typescript
import {
  GetNumberPropOrThrow,
  GetStringPropOrDefault,
} from '@arran4/tsobjectutils';

const raw = { name: 'Alice', retries: '3' };
const name = GetStringPropOrDefault(raw, 'name', 'Anonymous');
const retries = GetNumberPropOrThrow(raw, 'retries');
// name === 'Alice', retries === 3
```

Choose an `OrThrow` getter for required values, `OrDefault` for a
fallback, or `OrDefaultFunction` to calculate a fallback only on failure.

## Construct nested classes

```typescript
import {
  GetNumberPropOrDefault,
  GetObjectFunctionPropOrDefault,
  GetStringPropOrThrow,
} from '@arran4/tsobjectutils';

class Settings {
  constructor(
    props: Partial<Record<keyof Settings, unknown>> = {},
    public retries = GetNumberPropOrDefault(props, 'retries', 3)
  ) {}
}

class User {
  constructor(
    props: Partial<Record<keyof User, unknown>>,
    public name = GetStringPropOrThrow(props, 'name'),
    public settings = GetObjectFunctionPropOrDefault(
      props,
      'settings',
      (value) => new Settings(value),
      new Settings()
    )
  ) {}
}

const user = new User({ name: 'Alice', settings: { retries: '5' } });
// user.name === 'Alice', user.settings.retries === 5
```

A constructor callback is responsible for validating the application's own
requirements. Use a throwing getter when you want a constructor error to
reach the caller; default helpers generally catch those exceptions.

Next: [conversion rules](./conversions.md) and [typed input shapes](./typed-inputs.md).
