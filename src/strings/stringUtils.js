/**
 * Utility functions for processing strings.
 */

/**
 * Capitalizes the first character of a string.
 *
 * @param {string} str - Input string.
 * @returns {string} String with first character capitalized.
 * @throws {TypeError} When input is not a string.
 */
export function capitalize(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }
  if (str.length === 0) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Capitalizes the first character of every word in a string.
 *
 * @param {string} str - Input string.
 * @returns {string} Capitalized words.
 * @throws {TypeError} When input is not a string.
 */
export function capitalizeWords(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

/**
 * Converts a string into title case.
 *
 * @param {string} str - Input string.
 * @returns {string} Title-cased string.
 * @throws {TypeError} When input is not a string.
 */
export function toTitleCase(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Reverses a string.
 *
 * @param {string} str - Input string.
 * @returns {string} Reversed string.
 * @throws {TypeError} When input is not a string.
 */
export function reverseString(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return [...str].reverse().join('');
}

/**
 * Truncates a string to a maximum length and appends an ellipsis when needed.
 *
 * @param {string} str - Input string.
 * @param {number} length - Maximum allowed length.
 * @returns {string} Truncated text.
 * @throws {TypeError} When input is invalid.
 * @throws {RangeError} When length is less than 1.
 */
export function truncateString(str, length) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }
  if (typeof length !== 'number' || Number.isNaN(length) || !Number.isFinite(length)) {
    throw new TypeError('Length must be a finite number.');
  }
  if (length < 1) {
    throw new RangeError('Length must be at least 1.');
  }

  if (str.length <= length) return str;
  return `${str.slice(0, length - 1)}…`;
}

/**
 * Removes unnecessary whitespace from a string.
 *
 * @param {string} str - Input string.
 * @returns {string} String with normalized whitespace.
 * @throws {TypeError} When input is not a string.
 */
export function removeWhitespace(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str.replace(/\s+/g, ' ').trim();
}

/**
 * Converts a string to a URL-friendly slug.
 *
 * @param {string} str - Input string.
 * @returns {string} Slugified text.
 * @throws {TypeError} When input is not a string.
 */
export function slugify(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Checks if a string is a palindrome.
 *
 * @param {string} str - Input string.
 * @returns {boolean} True if palindrome, otherwise false.
 * @throws {TypeError} When input is not a string.
 */
export function isPalindrome(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  const normalized = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return normalized === [...normalized].reverse().join('');
}

/**
 * Counts words in a string.
 *
 * @param {string} str - Input string.
 * @returns {number} Number of words.
 * @throws {TypeError} When input is not a string.
 */
export function countWords(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str.trim() === '' ? 0 : str.trim().split(/\s+/).length;
}

/**
 * Counts the total number of characters in a string.
 *
 * @param {string} str - Input string.
 * @returns {number} Character count.
 * @throws {TypeError} When input is not a string.
 */
export function countCharacters(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return [...str].length;
}

/**
 * Converts camelCase to kebab-case.
 *
 * @param {string} str - Input string.
 * @returns {string} kebab-case string.
 * @throws {TypeError} When input is not a string.
 */
export function camelToKebab(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

/**
 * Converts kebab-case to camelCase.
 *
 * @param {string} str - Input string.
 * @returns {string} camelCase string.
 * @throws {TypeError} When input is not a string.
 */
export function kebabToCamel(str) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }

  return str
    .split('-')
    .filter(Boolean)
    .map((segment, index) => index === 0
      ? segment.toLowerCase()
      : segment.charAt(0).toUpperCase() + segment.slice(1).toLowerCase())
    .join('');
}

/**
 * Masks a string, revealing only a limited number of characters from the beginning and end.
 *
 * @param {string} str - Input string.
 * @param {number} visibleChars - Number of visible characters on each side.
 * @returns {string} Masked string.
 * @throws {TypeError} When input is invalid.
 */
export function maskString(str, visibleChars = 2) {
  if (typeof str !== 'string') {
    throw new TypeError('Expected a string as input.');
  }
  if (typeof visibleChars !== 'number' || Number.isNaN(visibleChars) || !Number.isFinite(visibleChars)) {
    throw new TypeError('Visible character count must be a finite number.');
  }

  if (str.length <= visibleChars * 2) {
    return '*'.repeat(str.length);
  }

  const start = str.slice(0, visibleChars);
  const end = str.slice(-visibleChars);
  return `${start}${'*'.repeat(Math.max(str.length - visibleChars * 2, 4))}${end}`;
}
