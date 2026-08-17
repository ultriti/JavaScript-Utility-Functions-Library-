/**
 * Utility functions for formatting currency values.
 */

/**
 * Formats a number using the Intl.NumberFormat API.
 *
 * @param {number} amount - Amount to format.
 * @param {string} currency - ISO currency code such as INR or USD.
 * @param {string} locale - Locale string such as en-IN or en-US.
 * @returns {string} Formatted currency string.
 * @throws {TypeError} When amount or currency are invalid.
 */
export function formatCurrency(amount, currency = 'USD', locale = 'en-US') {
  if (typeof amount !== 'number' || Number.isNaN(amount) || !Number.isFinite(amount)) {
    throw new TypeError('Amount must be a finite number.');
  }
  if (typeof currency !== 'string' || currency.trim() === '') {
    throw new TypeError('Currency must be a non-empty string.');
  }
  if (typeof locale !== 'string' || locale.trim() === '') {
    throw new TypeError('Locale must be a non-empty string.');
  }

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Formats an amount in USD.
 *
 * @param {number} amount - Amount to format.
 * @returns {string} Formatted USD amount.
 */
export function formatUSD(amount) {
  return formatCurrency(amount, 'USD', 'en-US');
}

/**
 * Formats an amount in INR.
 *
 * @param {number} amount - Amount to format.
 * @returns {string} Formatted INR amount.
 */
export function formatINR(amount) {
  return formatCurrency(amount, 'INR', 'en-IN');
}

/**
 * Formats an amount in EUR.
 *
 * @param {number} amount - Amount to format.
 * @returns {string} Formatted EUR amount.
 */
export function formatEUR(amount) {
  return formatCurrency(amount, 'EUR', 'en-IE');
}

/**
 * Formats an amount in GBP.
 *
 * @param {number} amount - Amount to format.
 * @returns {string} Formatted GBP amount.
 */
export function formatGBP(amount) {
  return formatCurrency(amount, 'GBP', 'en-GB');
}
