import assert from 'node:assert/strict';
import {
  removeDuplicates,
  chunkArray,
  flattenArray,
  getUniqueValues,
  findMax,
  findMin,
  sumArray,
  averageArray,
  groupBy,
  sortBy,
  capitalize,
  capitalizeWords,
  toTitleCase,
  reverseString,
  truncateString,
  removeWhitespace,
  slugify,
  isPalindrome,
  countWords,
  countCharacters,
  camelToKebab,
  kebabToCamel,
  maskString,
  formatDate,
  getCurrentDate,
  getCurrentTimestamp,
  isValidDate,
  addDays,
  addMonths,
  getDaysDifference,
  isToday,
  isFutureDate,
  isPastDate,
  getDayName,
  getMonthName,
  formatNumber,
  roundNumber,
  clamp,
  isEven,
  isOdd,
  isPrime,
  percentage,
  randomNumber,
  convertToFixed,
  formatCurrency,
  formatUSD,
  formatINR,
  formatEUR,
  formatGBP,
} from '../src/index.js';

const tests = [];

function addTest(name, fn) {
  tests.push({ name, fn });
}

addTest('removeDuplicates removes duplicate values', () => {
  assert.deepEqual(removeDuplicates([1, 2, 2, 3, 4, 4]), [1, 2, 3, 4]);
});

addTest('chunkArray splits into sections', () => {
  assert.deepEqual(chunkArray([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
});

addTest('flattenArray works with nested arrays', () => {
  assert.deepEqual(flattenArray([1, [2, [3, 4]], 5]), [1, 2, 3, 4, 5]);
});

addTest('getUniqueValues returns unique entries', () => {
  assert.deepEqual(getUniqueValues([3, 3, 1, 2, 1]), [3, 1, 2]);
});

addTest('findMax and findMin are correct', () => {
  assert.equal(findMax([4, 9, 1, 7]), 9);
  assert.equal(findMin([4, 9, 1, 7]), 1);
});

addTest('sumArray and averageArray work', () => {
  assert.equal(sumArray([1, 2, 3, 4]), 10);
  assert.equal(averageArray([1, 2, 3, 4]), 2.5);
});

addTest('groupBy groups values by key', () => {
  const grouped = groupBy([
    { type: 'fruit', name: 'Apple' },
    { type: 'veg', name: 'Carrot' },
    { type: 'fruit', name: 'Banana' },
  ], 'type');

  assert.deepEqual(grouped.fruit.map((item) => item.name), ['Apple', 'Banana']);
  assert.deepEqual(grouped.veg.map((item) => item.name), ['Carrot']);
});

addTest('sortBy sorts ascending and descending', () => {
  const sortedAsc = sortBy([{ score: 10 }, { score: 5 }, { score: 8 }], 'score', 'asc');
  const sortedDesc = sortBy([{ score: 10 }, { score: 5 }, { score: 8 }], 'score', 'desc');
  assert.deepEqual(sortedAsc.map((item) => item.score), [5, 8, 10]);
  assert.deepEqual(sortedDesc.map((item) => item.score), [10, 8, 5]);
});

addTest('capitalize and capitalizeWords work', () => {
  assert.equal(capitalize('hello'), 'Hello');
  assert.equal(capitalizeWords('hello world'), 'Hello World');
});

addTest('toTitleCase and reverseString work', () => {
  assert.equal(toTitleCase('the quick brown fox'), 'The Quick Brown Fox');
  assert.equal(reverseString('hello'), 'olleh');
});

addTest('truncateString normalizes output', () => {
  assert.equal(truncateString('abcdefghij', 5), 'abcd…');
});

addTest('removeWhitespace, slugify, and palindrome checks', () => {
  assert.equal(removeWhitespace('  hello   world  '), 'hello world');
  assert.equal(slugify('Hello, World!'), 'hello-world');
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
});

addTest('countWords and countCharacters work', () => {
  assert.equal(countWords('one two three'), 3);
  assert.equal(countCharacters('abc'), 3);
});

addTest('camel and kebab conversions work', () => {
  assert.equal(camelToKebab('myVariableName'), 'my-variable-name');
  assert.equal(kebabToCamel('my-variable-name'), 'myVariableName');
});

addTest('maskString masks content', () => {
  assert.equal(maskString('abcdefghi', 2).length, 9);
  assert.ok(maskString('abcdefghi', 2).startsWith('ab'));
});

addTest('formatDate and date helpers work', () => {
  const date = new Date(2024, 0, 15, 12, 30, 45);
  assert.equal(formatDate(date, 'YYYY-MM-DD'), '2024-01-15');
  assert.equal(getDayName(date), 'Monday');
  assert.equal(getMonthName(date), 'January');
});

addTest('date comparison helpers behave correctly', () => {
  const now = new Date();
  const future = new Date(now.getTime() + 86400000);
  const past = new Date(now.getTime() - 86400000);

  assert.equal(isFutureDate(future), true);
  assert.equal(isPastDate(past), true);
  assert.equal(isToday(new Date()), true);
  assert.equal(getDaysDifference(new Date(2024, 0, 20), new Date(2024, 0, 10)), 10);
});

addTest('invalid dates and month additions are handled', () => {
  assert.equal(isValidDate(new Date('2024-02-29')), true);
  assert.equal(isValidDate('bad-date'), false);
  assert.equal(addMonths(new Date(2024, 0, 15), 1).getMonth(), 1);
  assert.equal(addDays(new Date(2024, 0, 15), 5).getDate(), 20);
});

addTest('number formatting and rounding work', () => {
  assert.equal(formatNumber(1234567), '1,234,567');
  assert.equal(roundNumber(12.34567, 2), 12.35);
  assert.equal(clamp(15, 1, 10), 10);
  assert.equal(isEven(8), true);
  assert.equal(isOdd(9), true);
  assert.equal(isPrime(7), true);
  assert.equal(percentage(25, 200), 12.5);
  assert.equal(convertToFixed(3.14159, 2), '3.14');
});

addTest('randomNumber and invalid numbers throw', () => {
  const random = randomNumber(1, 3);
  assert.ok(random >= 1 && random <= 3);
  assert.throws(() => clamp(Number.NaN, 0, 10), /Expected a finite number/);
});

addTest('currency formatting is consistent', () => {
  assert.equal(formatCurrency(125000, 'INR', 'en-IN'), '₹1,25,000.00');
  assert.equal(formatUSD(100), '$100.00');
  assert.equal(formatINR(50000), '₹50,000.00');
  assert.equal(formatEUR(100), '€100.00');
  assert.equal(formatGBP(100), '£100.00');
});

addTest('empty and invalid inputs do not crash unexpectedly', () => {
  assert.deepEqual(removeDuplicates([]), []);
  assert.deepEqual(chunkArray([], 2), []);
  assert.equal(capitalize(''), '');
  assert.equal(countWords('   '), 0);
  assert.throws(() => groupBy('invalid', 'key'), /Expected an array as input/);
  assert.throws(() => formatDate('invalid-date', 'YYYY'), /Invalid date provided/);
});

for (const test of tests) {
  try {
    test.fn();
    console.log(`PASS: ${test.name}`);
  } catch (error) {
    console.error(`FAIL: ${test.name}`);
    console.error(error);
    process.exitCode = 1;
  }
}

if (process.exitCode) {
  console.log('\nSome tests failed.');
} else {
  console.log(`\nAll ${tests.length} tests passed.`);
}
