export type ArrayItemType =
  | 'string'
  | 'number'
  | 'bigint'
  | 'boolean'
  | 'symbol'
  | 'undefined'
  | 'object'
  | 'function';

/**
 * A single array item type and how many times it appears.
 */
export class TypeCount {
  public type: ArrayItemType;
  public count: number;

  public constructor(type: ArrayItemType, count: number) {
    this.type = type;
    this.count = count;
  }
}

function isNumericString(value: string): boolean {
  return value.trim() !== '' && Number.isFinite(Number(value));
}

/**
 * Counts the item types of an array.
 *
 * Finite numeric strings count as `number`; arrays, objects, and `null` count
 * as `object`. Results are ordered by count, descending.
 *
 * @param array - The array to inspect.
 * @param sampleSize - Maximum number of items to inspect from the start of the array.
 * @returns The item types ordered by count, descending.
 */
export function countArrayTypes(array: readonly unknown[], sampleSize?: number): TypeCount[] {
  if (!Array.isArray(array)) {
    throw new TypeError('array must be an array');
  }

  const limit = sampleSize === undefined ? array.length : sampleSize;
  if (!Number.isInteger(limit) || limit < 0) {
    throw new RangeError('sampleSize must be a non-negative integer');
  }

  const counts = new Map<ArrayItemType, number>();
  const end = Math.min(limit, array.length);

  for (let index = 0; index < end; index++) {
    const item = array[index];
    const type: ArrayItemType =
      typeof item === 'string' && isNumericString(item) ? 'number' : typeof item;

    counts.set(type, (counts.get(type) ?? 0) + 1);
  }

  return Array.from(counts, ([type, count]) => new TypeCount(type, count)).sort(
    (a, b) => b.count - a.count
  );
}
