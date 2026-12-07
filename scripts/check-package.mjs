import assert from 'node:assert/strict';
import { GetStringPropOrThrow } from '../dist/index.js';

assert.equal(GetStringPropOrThrow({ value: 'ready' }, 'value'), 'ready');
