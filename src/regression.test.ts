import {
  GetDatePropOrDefault,
  GetDatePropOrDefaultFunction,
  GetDatePropOrThrow,
  GetNumberPropOrDefaultFunction,
  GetNumberPropOrThrow,
  GetObjectFunctionPropOrDefault,
  GetRegExpPropOrDefault,
  GetStringPropOrDefaultFunction,
} from './index';

describe('conversion regressions', () => {
  test.each([null, {}, [], /x/, Object.create(null)])(
    'rejects non-Date object values',
    (value) => {
      expect(() => GetDatePropOrThrow({ value }, 'value')).toThrow();
      const fallback = new Date(0);
      expect(GetDatePropOrDefault({ value }, 'value', fallback)).toBe(fallback);
      expect(
        GetDatePropOrDefaultFunction({ value }, 'value', () => fallback)
      ).toBe(fallback);
    }
  );

  test('retains Date identity and epoch seconds', () => {
    const value = new Date(0);
    expect(GetDatePropOrThrow({ value }, 'value')).toBe(value);
    expect(GetDatePropOrThrow({ value: -1 }, 'value')).toEqual(
      new Date(-1000)
    );
  });

  test('lazy defaults run only when conversion fails', () => {
    const fallback = jest.fn(() => 'fallback');
    expect(GetStringPropOrDefaultFunction({ value: '' }, 'value', fallback)).toBe(
      ''
    );
    expect(fallback).not.toHaveBeenCalled();
    expect(GetStringPropOrDefaultFunction(null, 'value', fallback)).toBe(
      'fallback'
    );
    expect(fallback).toHaveBeenCalledTimes(1);

    const numberFallback = jest.fn(() => 42);
    expect(
      GetNumberPropOrDefaultFunction({ value: 0 }, 'value', numberFallback)
    ).toBe(0);
    expect(numberFallback).not.toHaveBeenCalled();
    expect(GetNumberPropOrThrow({ value: 'invalid' }, 'value')).toBeNaN();
  });

  test('failed custom construction and regexp parsing use the fallback', () => {
    const fallback = { ok: false };
    expect(
      GetObjectFunctionPropOrDefault(
        { value: {} },
        'value',
        () => {
          throw new Error('invalid object');
        },
        fallback
      )
    ).toBe(fallback);
    const pattern = /fallback/;
    expect(GetRegExpPropOrDefault({ value: '[' }, 'value', pattern)).toBe(
      pattern
    );
  });
});
