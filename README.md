# array-types-counter

Counts the item types of an array, treating finite numeric strings as `number` and ordering results by count descending.

## Installation

```bash
npm i array-types-counter
```

Supports both ESM and CommonJS. Requires Node.js `>=22`.

## Usage

### ESM

```ts
import { countArrayTypes } from 'array-types-counter';

const counts = countArrayTypes([1, 2, 'three', [1, 2, 3]]);
// [TypeCount { type: 'number', count: 2 }, TypeCount { type: 'string', count: 1 }, TypeCount { type: 'object', count: 1 }]
```

### CommonJS

```js
const { countArrayTypes } = require('array-types-counter');

const counts = countArrayTypes([1, 2, '3', [1, 2, 3]]);
// [TypeCount { type: 'number', count: 3 }, TypeCount { type: 'object', count: 1 }]
```

## API

### Types

- `ArrayItemType`: `'string' | 'number' | 'bigint' | 'boolean' | 'symbol' | 'undefined' | 'object' | 'function'`
- `TypeCount`:
  ```ts
  class TypeCount {
    type: ArrayItemType;
    count: number;
    constructor(type: ArrayItemType, count: number);
  }
  ```

### Functions

- `countArrayTypes(array, sampleSize?)`: Inspects `array` (up to `sampleSize` leading items, defaulting to `array.length`) and returns `TypeCount[]` sorted by `count` descending.
  - Finite numeric strings (such as `'1'`, `'21.34'`, `' 42 '`, `'1e5'`) count as `'number'`.
  - Empty strings, whitespace-only strings, `'NaN'`, `'Infinity'`, and `'-Infinity'` count as `'string'`.
  - Arrays, plain objects, and `null` count as `'object'` (matching JavaScript `typeof`).
  - Throws `TypeError` if `array` is not an array.
  - Throws `RangeError` if `sampleSize` is not a non-negative integer.

## Development

```bash
bun install
bun run check
bun run coverage
bun run build
bun run check:pkg
```

## License

MIT
