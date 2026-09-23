/**
 * A single array item type and how many times it appears.
 */
export class TypeCount {
  public type: string;
  public count: number;

  public constructor(type: string, count: number) {
    this.type = type;
    this.count = count;
  }
}

/**
 * Counts the item types of an array.
 *
 * Strings that can be parsed as numbers count as `number`; arrays and objects
 * both count as `object`. Results are ordered by count, descending.
 *
 * @param array - The array to inspect.
 * @param sampleSize - The maximum number of items to inspect, starting at the beginning of the array.
 * @returns The item types ordered by count, descending.
 */
export function countArrayTypes(
  array: unknown[],
  sampleSize = array.length,
): TypeCount[] {
  if (!Number.isInteger(sampleSize) || sampleSize < 0) {
    throw new RangeError('sampleSize must be a non-negative integer');
  }

  const counts = new Map<string, number>();

  const end = Math.min(sampleSize, array.length);
  for (let index = 0; index < end; index++) {
    const item = array[index];
    let type = typeof item;

    if (typeof item === 'string' && !Number.isNaN(Number(item))) {
      type = 'number';
    }

    counts.set(type, (counts.get(type) ?? 0) + 1);
  }

  return Array.from(counts)
    .map(([type, count]) => new TypeCount(type, count))
    .sort((a, b) => b.count - a.count);
}
