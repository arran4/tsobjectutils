---
title: Typed inputs
---

# Typed inputs

## Select compatible properties

```typescript
import {
  GetTypedStringPropOrThrow,
  GetTypedNumberArrayPropOrThrow,
  type PropsFor,
} from '@arran4/tsobjectutils';

interface Model {
  name?: string;
  scores: readonly number[];
}

const input: PropsFor<Model> = {
  name: 'Alice',
  scores: ['1', 2] as const,
};

const name = GetTypedStringPropOrThrow<Model>(input, 'name');
const scores = GetTypedNumberArrayPropOrThrow<Model>(input, 'scores');
// name === 'Alice'; scores is [1, 2].
// A typed string getter cannot select the scores key.
```

Typed helpers restrict keys based on the declared model type, including
compatible optional and nullable keys. They do not validate an entire model
or prove that values are present.

## Narrow nullable results

```typescript
import { GetStringPropOrDefault } from '@arran4/tsobjectutils';

const name = GetStringPropOrDefault({ name: 'Alice' }, 'name', null);
if (name !== null) {
  console.log(name.toUpperCase());
}
```

A non-null fallback gives the scalar type; a nullable fallback requires
narrowing. A fallback literal is not a promise that a successful conversion
returns that literal.

## Describe nested input

```typescript
import type { DeepPropsFor } from '@arran4/tsobjectutils';

interface Settings {
  retries: number;
}
interface User {
  name?: string;
  settings: Settings;
}

const input: DeepPropsFor<User> = {
  settings: { retries: '3' },
};
```

`PropsFor<T>` describes shallow convertible properties. `DeepPropsFor<T>`
is an opt-in recursive input type, not a runtime converter. Pass a nested
object to a constructor callback to actually construct a class. The existing
typed getters take PropsFor, so use the appropriate shallow shape at each
level.

## Collections and custom constructors

Typed map getters return Map<unknown, unknown> and raw typed object-array
getters return unknown[] rather than claiming that elements have been
validated. Constructor-driven variants allow application code to check
values and return its own type.
