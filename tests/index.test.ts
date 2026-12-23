import { describe, expect, expectTypeOf, test } from 'vitest';
import { countArrayTypes, TypeCount, type ArrayItemType } from '../src/index';

describe('countArrayTypes', () => {
  describe('basic counting', () => {
    test('returns an empty array for an empty input', () => {
      expect(countArrayTypes([])).toEqual([]);
    });

    test('counts a single-type array as TypeCount instances', () => {
      const result = countArrayTypes([1, 2, 3]);

      expect(result).toEqual([new TypeCount('number', 3)]);
      expect(result[0]).toBeInstanceOf(TypeCount);
    });

    test('counts arrays, plain objects, and null as object', () => {
      expect(countArrayTypes([{ test: 1 }, [2], [3, 4], null])).toEqual([
        new TypeCount('object', 4),
      ]);
    });

    test('counts mixed types ordered by count descending', () => {
      expect(countArrayTypes([{ test: 1 }, 2, { test: 2 }, 'test'])).toEqual([
        new TypeCount('object', 2),
        new TypeCount('number', 1),
        new TypeCount('string', 1),
      ]);
    });

    test('supports all JavaScript typeof categories', () => {
      const fn = () => {};
      const sym = Symbol('id');
      const items = ['hello', 42, 10n, true, sym, undefined, { a: 1 }, fn] as const;

      const result = countArrayTypes(items);

      expect(result).toHaveLength(8);
      expect(new Set(result.map((entry) => entry.type))).toEqual(
        new Set<ArrayItemType>([
          'string',
          'number',
          'bigint',
          'boolean',
          'symbol',
          'undefined',
          'object',
          'function',
        ])
      );
      expect(result.every((entry) => entry.count === 1)).toBe(true);
    });
  });

  describe('numeric string parsing', () => {
    test('counts finite numeric strings as numbers', () => {
      expect(countArrayTypes(['1', '21.34', '-3.5', ' 42 ', '1e5', 5, { test: 1 }])).toEqual([
        new TypeCount('number', 6),
        new TypeCount('object', 1),
      ]);
    });

    test('keeps empty, whitespace-only, and non-finite strings as strings', () => {
      expect(countArrayTypes(['', '   ', '\t\n', 'Infinity', '-Infinity', 'NaN', '12px'])).toEqual([
        new TypeCount('string', 7),
      ]);
    });
  });

  describe('sampleSize', () => {
    test('only inspects the requested number of leading items', () => {
      expect(countArrayTypes([1, 2, 'text', '3'], 2)).toEqual([new TypeCount('number', 2)]);
    });

    test('returns an empty array when sampleSize is 0', () => {
      expect(countArrayTypes([1, 'text'], 0)).toEqual([]);
    });

    test('clamps sampleSize larger than array length', () => {
      expect(countArrayTypes([1, 'text'], 100)).toEqual([
        new TypeCount('number', 1),
        new TypeCount('string', 1),
      ]);
    });
  });

  describe('validation', () => {
    test.each([-1, 1.5, Number.NaN, Number.POSITIVE_INFINITY, null])(
      'throws RangeError for invalid sampleSize %s',
      (invalidSampleSize) => {
        expect(() => countArrayTypes([1, 2], invalidSampleSize as unknown as number)).toThrow(
          RangeError
        );
      }
    );

    test.each([null, undefined, {}, '123', 42])(
      'throws TypeError when input is not an array (%s)',
      (invalidInput) => {
        expect(() => countArrayTypes(invalidInput as unknown as readonly unknown[])).toThrow(
          TypeError
        );
      }
    );
  });

  describe('types', () => {
    test('exposes narrowed ArrayItemType on TypeCount', () => {
      const result = countArrayTypes([1, 'a'] as const);

      expectTypeOf(result).toEqualTypeOf<TypeCount[]>();
      expectTypeOf(result[0].type).toEqualTypeOf<ArrayItemType>();
      expectTypeOf(result[0].count).toEqualTypeOf<number>();
    });
  });
});
