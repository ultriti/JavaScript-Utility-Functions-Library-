/**
 * Utility functions for processing numbers.
 */

/**
 * Formats a number with thousands separators.
 *
 * @param {number} number - Input number.
 * @returns {string} Number formatted with separators.
 * @throws {TypeError} When input is invalid.
 */
export function formatNumber(number) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  return new Intl.NumberFormat('en-US').format(number);
}

/**
 * Rounds a number to a specified number of decimal places.
 *
 * @param {number} number - Number to round.
 * @param {number} decimals - Decimal places.
 * @returns {number} Rounded number.
 * @throws {TypeError} When input is invalid.
 */
export function roundNumber(number, decimals = 0) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  if (typeof decimals !== 'number' || Number.isNaN(decimals) || !Number.isFinite(decimals)) {
    throw new TypeError('Decimals must be a finite number.');
  }

  const factor = 10 ** decimals;
  return Math.round((number + Number.EPSILON) * factor) / factor;
}

/**
 * Restricts a number to a min and max range.
 *
 * @param {number} number - Number to constrain.
 * @param {number} min - Minimum bound.
 * @param {number} max - Maximum bound.
 * @returns {number} Clamped number.
 */
export function clamp(number, min, max) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  return Math.min(Math.max(number, min), max);
}

/**
 * Checks whether a number is even.
 *
 * @param {number} number - Input number.
 * @returns {boolean} True if even.
 */
export function isEven(number) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  return number % 2 === 0;
}

/**
 * Checks whether a number is odd.
 *
 * @param {number} number - Input number.
 * @returns {boolean} True if odd.
 */
export function isOdd(number) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  return number % 2 !== 0;
}

/**
 * Checks whether a number is prime.
 *
 * @param {number} number - Input number.
 * @returns {boolean} True if prime, otherwise false.
 */
export function isPrime(number) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  if (number < 2) return false;
  if (number === 2) return true;
  if (number % 2 === 0) return false;

  for (let i = 3; i <= Math.sqrt(number); i += 2) {
    if (number % i === 0) return false;
  }

  return true;
}

/**
 * Calculates the percentage of a value against a total.
 *
 * @param {number} value - Value to evaluate.
 * @param {number} total - Total reference value.
 * @returns {number} Percentage result.
 */
export function percentage(value, total) {
  if (typeof value !== 'number' || Number.isNaN(value) || !Number.isFinite(value)) {
    throw new TypeError('Value must be a finite number.');
  }
  if (typeof total !== 'number' || Number.isNaN(total) || !Number.isFinite(total) || total === 0) {
    throw new RangeError('Total must be a non-zero finite number.');
  }
  return (value / total) * 100;
}

/**
 * Generates a random number between min and max, inclusive of max.
 *
 * @param {number} min - Minimum bound.
 * @param {number} max - Maximum bound.
 * @returns {number} Random number within the range.
 */
export function randomNumber(min, max) {
  if (typeof min !== 'number' || typeof max !== 'number' || !Number.isFinite(min) || !Number.isFinite(max)) {
    throw new TypeError('Min and max must be finite numbers.');
  }
  if (min > max) {
    throw new RangeError('Min must be less than or equal to max.');
  }
  return Math.random() * (max - min) + min;
}

/**
 * Formats a number with a specified number of decimal places.
 *
 * @param {number} number - Input number.
 * @param {number} decimals - Number of decimal places.
 * @returns {string} Fixed-point string.
 */
export function convertToFixed(number, decimals = 2) {
  if (typeof number !== 'number' || Number.isNaN(number) || !Number.isFinite(number)) {
    throw new TypeError('Expected a finite number.');
  }
  if (typeof decimals !== 'number' || Number.isNaN(decimals) || !Number.isFinite(decimals)) {
    throw new TypeError('Decimals must be a finite number.');
  }

  return Number(number).toFixed(decimals);
}
