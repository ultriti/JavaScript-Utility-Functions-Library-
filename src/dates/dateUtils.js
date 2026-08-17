/**
 * Utility functions for working with dates.
 */

/**
 * Formats a date according to a supported pattern.
 *
 * @param {Date|string|number} date - Date value.
 * @param {string} format - Desired format string.
 * @returns {string} Formatted date string.
 * @throws {TypeError} When date is invalid.
 */
export function formatDate(date, format = 'YYYY-MM-DD') {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new TypeError('Invalid date provided.');
  }

  const pad = (number) => String(number).padStart(2, '0');
  const year = value.getFullYear();
  const month = pad(value.getMonth() + 1);
  const day = pad(value.getDate());
  const hours = pad(value.getHours());
  const minutes = pad(value.getMinutes());
  const seconds = pad(value.getSeconds());
  const dayName = value.toLocaleDateString('en-US', { weekday: 'long' });
  const monthName = value.toLocaleDateString('en-US', { month: 'long' });

  const replacements = {
    YYYY: String(year),
    YY: String(year).slice(-2),
    MM: month,
    DD: day,
    HH: hours,
    mm: minutes,
    ss: seconds,
    DAY: dayName,
    MONTH: monthName,
  };

  let result = format;
  Object.entries(replacements).forEach(([token, replacement]) => {
    result = result.split(token).join(replacement);
  });

  return result;
}

/**
 * Returns the current date in ISO format.
 *
 * @returns {string} Current date as YYYY-MM-DD.
 */
export function getCurrentDate() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Returns the current timestamp in milliseconds.
 *
 * @returns {number} Current timestamp.
 */
export function getCurrentTimestamp() {
  return Date.now();
}

/**
 * Checks whether a value is a valid date.
 *
 * @param {*} date - Value to validate.
 * @returns {boolean} True if valid date, otherwise false.
 */
export function isValidDate(date) {
  return date instanceof Date ? !Number.isNaN(date.getTime()) : !Number.isNaN(new Date(date).getTime());
}

/**
 * Adds a given number of days to a date.
 *
 * @param {Date|string|number} date - Input date.
 * @param {number} days - Number of days to add or subtract.
 * @returns {Date} Updated date.
 * @throws {TypeError} When date is invalid.
 */
export function addDays(date, days) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new TypeError('Invalid date provided.');
  }
  value.setDate(value.getDate() + Number(days));
  return value;
}

/**
 * Adds or subtracts months from a given date.
 *
 * @param {Date|string|number} date - Input date.
 * @param {number} months - Number of months to add or subtract.
 * @returns {Date} Updated date.
 * @throws {TypeError} When date is invalid.
 */
export function addMonths(date, months) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new TypeError('Invalid date provided.');
  }
  value.setMonth(value.getMonth() + Number(months));
  return value;
}

/**
 * Calculates the difference in days between two dates.
 *
 * @param {Date|string|number} date1 - First date.
 * @param {Date|string|number} date2 - Second date.
 * @returns {number} Difference in days.
 * @throws {TypeError} When either date is invalid.
 */
export function getDaysDifference(date1, date2) {
  const first = new Date(date1);
  const second = new Date(date2);
  if (Number.isNaN(first.getTime()) || Number.isNaN(second.getTime())) {
    throw new TypeError('Both dates must be valid.');
  }
  const diffMs = first.getTime() - second.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

/**
 * Checks whether a date is today.
 *
 * @param {Date|string|number} date - Date to evaluate.
 * @returns {boolean} True if it matches the current date.
 */
export function isToday(date) {
  const value = new Date(date);
  const today = new Date();
  return value instanceof Date && !Number.isNaN(value.getTime()) && value.toDateString() === today.toDateString();
}

/**
 * Checks whether a date is in the future.
 *
 * @param {Date|string|number} date - Date to evaluate.
 * @returns {boolean} True when the date is after now.
 */
export function isFutureDate(date) {
  const value = new Date(date);
  return !Number.isNaN(value.getTime()) && value.getTime() > Date.now();
}

/**
 * Checks whether a date is in the past.
 *
 * @param {Date|string|number} date - Date to evaluate.
 * @returns {boolean} True when the date is before now.
 */
export function isPastDate(date) {
  const value = new Date(date);
  return !Number.isNaN(value.getTime()) && value.getTime() < Date.now();
}

/**
 * Returns the day name for a date.
 *
 * @param {Date|string|number} date - Input date.
 * @returns {string} Day name.
 * @throws {TypeError} When date is invalid.
 */
export function getDayName(date) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new TypeError('Invalid date provided.');
  }
  return value.toLocaleDateString('en-US', { weekday: 'long' });
}

/**
 * Returns the month name for a date.
 *
 * @param {Date|string|number} date - Input date.
 * @returns {string} Month name.
 * @throws {TypeError} When date is invalid.
 */
export function getMonthName(date) {
  const value = new Date(date);
  if (Number.isNaN(value.getTime())) {
    throw new TypeError('Invalid date provided.');
  }
  return value.toLocaleDateString('en-US', { month: 'long' });
}
