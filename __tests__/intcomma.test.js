import { suite } from 'uvu';
import assert from 'uvu/assert';

import intcomma from '../src/intcomma';

const it = suite('intcomma');

it('should successfully add commas to numbers', () => {
  const testList = [
    100,
    1000,
    10123,
    10311,
    1000000,
    1234567.25,
    '100',
    '1000',
    '10123',
    '10311',
    '1000000',
    '1234567.1234567',
    -100,
    -1000,
    -10123,
    -10311,
    -1000000,
    -1234567.25,
    '-100',
    '-1000',
    '-10123',
    '-10311',
    '-1000000',
    '-1234567.1234567',
  ];
  const resultList = [
    '100',
    '1,000',
    '10,123',
    '10,311',
    '1,000,000',
    '1,234,567.25',
    '100',
    '1,000',
    '10,123',
    '10,311',
    '1,000,000',
    '1,234,567.1234567',
    '-100',
    '-1,000',
    '-10,123',
    '-10,311',
    '-1,000,000',
    '-1,234,567.25',
    '-100',
    '-1,000',
    '-10,123',
    '-10,311',
    '-1,000,000',
    '-1,234,567.1234567',
  ];

  testList.forEach((n, idx) => {
    assert.is(intcomma(n), resultList[idx]);
  });
});

it('should preserve fractional digits supplied as a decimal string', () => {
  assert.is(intcomma((1000).toFixed(1)), '1,000.0');
  assert.is(intcomma('-1234.500'), '-1,234.500');
  assert.is(intcomma('0.00000010'), '0.00000010');
  assert.is(intcomma(1000.0), '1,000');
  assert.is(intcomma('001234.5'), '1,234.5');
  assert.is(intcomma('1.5e3'), '1,500');
});

it('should return empty string when input is `undefined`', () => {
  assert.is(intcomma(undefined), '');
});

it('should return empty string when input is `null`', () => {
  assert.is(intcomma(null), '');
});

it('should return original input when input is not a number', () => {
  assert.is(intcomma('corgi'), 'corgi');
});

it.run();
