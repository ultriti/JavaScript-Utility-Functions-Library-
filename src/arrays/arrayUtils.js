/**
 * Utility functions for working with arrays.
 */

/**
 * Removes duplicate values from an array while preserving the original order.
 *
 * @param {Array} array - Input array to deduplicate.
 * @returns {Array} A new array containing unique values.
 * @throws {TypeError} When input is not an array.
 *
 * @example
 * removeDuplicates([1, 2, 2, 3, 4, 4]);
 * // Returns [1, 2, 3, 4]
 */
export function removeDuplicates(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  return [...new Set(array)];
}

/**
 * Returns an array of unique values without duplicate entries.
 *
 * @param {Array} array - Array to process.
 * @returns {Array} Unique values in order of first occurrence.
 * @throws {TypeError} When input is not an array.
 */
export function getUniqueValues(array) {
  return removeDuplicates(array);
}

/**
 * Splits an array into smaller arrays of a specified size.
 *
 * @param {Array} array - Input array.
 * @param {number} size - Size of each chunk.
 * @returns {Array<Array>} Array of chunked sub-arrays.
 * @throws {TypeError} When array is not an array or size is not a number.
 * @throws {RangeError} When chunk size is less than 1.
 */
export function chunkArray(array, size) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }
  if (typeof size !== 'number' || Number.isNaN(size) || !Number.isFinite(size)) {
    throw new TypeError('Chunk size must be a finite number.');
  }
  if (size < 1) {
    throw new RangeError('Chunk size must be at least 1.');
  }

  const chunks = [];
  for (let i = 0; i < array.length; i += size) {
    chunks.push(array.slice(i, i + size));
  }
  return chunks;
}

/**
 * Flattens a nested array by one level or fully, depending on structure.
 *
 * @param {Array} array - Nested array to flatten.
 * @returns {Array} Flattened array.
 * @throws {TypeError} When input is not an array.
 */
export function flattenArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  return array.flat(Infinity);
}

/**
 * Randomly shuffles the elements of an array in place or returns a new array.
 *
 * @param {Array} array - Array to shuffle.
 * @returns {Array} Shuffled array copy.
 * @throws {TypeError} When input is not an array.
 */
export function shuffleArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Finds the maximum numeric value in an array.
 *
 * @param {Array<number>} array - Array of numbers.
 * @returns {number} Maximum numeric value.
 * @throws {TypeError} When input is not an array.
 * @throws {RangeError} When no numeric values are present.
 */
export function findMax(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  const numbers = array.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (numbers.length === 0) {
    throw new RangeError('Array must contain at least one finite numeric value.');
  }

  return Math.max(...numbers);
}

/**
 * Finds the minimum numeric value in an array.
 *
 * @param {Array<number>} array - Array of numbers.
 * @returns {number} Minimum numeric value.
 * @throws {TypeError} When input is not an array.
 * @throws {RangeError} When no numeric values are present.
 */
export function findMin(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  const numbers = array.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (numbers.length === 0) {
    throw new RangeError('Array must contain at least one finite numeric value.');
  }

  return Math.min(...numbers);
}

/**
 * Returns the sum of all numeric values in an array.
 *
 * @param {Array<number>} array - Array of numbers.
 * @returns {number} Sum of all numeric values.
 * @throws {TypeError} When input is not an array.
 */
export function sumArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  return array.reduce((total, value) => {
    if (typeof value === 'number' && Number.isFinite(value)) {
      return total + value;
    }
    return total;
  }, 0);
}

/**
 * Calculates the average of numeric values in an array.
 *
 * @param {Array<number>} array - Array of numbers.
 * @returns {number} Average or 0 for empty arrays.
 * @throws {TypeError} When input is not an array.
 */
export function averageArray(array) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }

  if (array.length === 0) {
    return 0;
  }

  const numericValues = array.filter((value) => typeof value === 'number' && Number.isFinite(value));
  if (numericValues.length === 0) {
    return 0;
  }

  return sumArray(numericValues) / numericValues.length;
}

/**
 * Groups objects in an array by a given key.
 *
 * @param {Array<Object>} array - Array of objects.
 * @param {string} key - Property name to group by.
 * @returns {Object} Object whose keys are group names and values are arrays of grouped items.
 * @throws {TypeError} When input is invalid.
 */
export function groupBy(array, key) {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }
  if (typeof key !== 'string' || key.trim() === '') {
    throw new TypeError('Group key must be a non-empty string.');
  }

  return array.reduce((result, item) => {
    if (item && typeof item === 'object') {
      const groupValue = item[key] ?? 'undefined';
      if (!result[groupValue]) {
        result[groupValue] = [];
      }
      result[groupValue].push(item);
    }
    return result;
  }, {});
}

/**
 * Sorts an array of objects by a key in ascending or descending order.
 *
 * @param {Array<Object>} array - Array of objects.
 * @param {string} key - Property name used for sorting.
 * @param {string} order - Sorting direction, either 'asc' or 'desc'.
 * @returns {Array<Object>} Sorted array.
 * @throws {TypeError} When input is invalid.
 */
export function sortBy(array, key, order = 'asc') {
  if (!Array.isArray(array)) {
    throw new TypeError('Expected an array as input.');
  }
  if (typeof key !== 'string' || key.trim() === '') {
    throw new TypeError('Sort key must be a non-empty string.');
  }
  if (order !== 'asc' && order !== 'desc') {
    throw new TypeError("Order must be either 'asc' or 'desc'.");
  }

  return [...array].sort((a, b) => {
    const valueA = a?.[key] ?? 0;
    const valueB = b?.[key] ?? 0;
    if (valueA < valueB) return order === 'asc' ? -1 : 1;
    if (valueA > valueB) return order === 'asc' ? 1 : -1;
    return 0;
  });
}
