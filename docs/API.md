# API Reference

This project exposes a collection of reusable ES module utilities grouped by domain.

## Array Utilities

- `removeDuplicates(array)`
- `chunkArray(array, size)`
- `flattenArray(array)`
- `shuffleArray(array)`
- `getUniqueValues(array)`
- `findMax(array)`
- `findMin(array)`
- `sumArray(array)`
- `averageArray(array)`
- `groupBy(array, key)`
- `sortBy(array, key, order)`

## String Utilities

- `capitalize(str)`
- `capitalizeWords(str)`
- `toTitleCase(str)`
- `reverseString(str)`
- `truncateString(str, length)`
- `removeWhitespace(str)`
- `slugify(str)`
- `isPalindrome(str)`
- `countWords(str)`
- `countCharacters(str)`
- `camelToKebab(str)`
- `kebabToCamel(str)`
- `maskString(str, visibleChars)`

## Date Utilities

- `formatDate(date, format)`
- `getCurrentDate()`
- `getCurrentTimestamp()`
- `isValidDate(date)`
- `addDays(date, days)`
- `addMonths(date, months)`
- `getDaysDifference(date1, date2)`
- `isToday(date)`
- `isFutureDate(date)`
- `isPastDate(date)`
- `getDayName(date)`
- `getMonthName(date)`

## Number Utilities

- `formatNumber(number)`
- `roundNumber(number, decimals)`
- `clamp(number, min, max)`
- `isEven(number)`
- `isOdd(number)`
- `isPrime(number)`
- `percentage(value, total)`
- `randomNumber(min, max)`
- `convertToFixed(number, decimals)`

## Currency Utilities

- `formatCurrency(amount, currency, locale)`
- `formatUSD(amount)`
- `formatINR(amount)`
- `formatEUR(amount)`
- `formatGBP(amount)`

## Example Imports

```js
import {
  removeDuplicates,
  capitalizeWords,
  formatDate,
  roundNumber,
  formatCurrency,
} from '../src/index.js';
```

## Notes

- All functions are exported from the central entry file `src/index.js`.
- Each function includes JSDoc with parameter, return, and example details.
- Invalid or undefined values are rejected with informative errors instead of returning misleading results.
