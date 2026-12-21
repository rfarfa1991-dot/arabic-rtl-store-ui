/**
 * Arabic number and price formatting helpers for Saudi e-commerce stores.
 */

const ARABIC_DIGITS = "٠١٢٣٤٥٦٧٨٩";

/**
 * Convert Western digits (0-9) in a string or number to Arabic-Indic digits (٠-٩).
 * @param {string | number} value
 * @returns {string}
 */
export function toArabicDigits(value) {
  return String(value).replace(/[0-9]/g, (digit) => ARABIC_DIGITS[Number(digit)]);
}

/**
 * Convert Arabic-Indic digits (٠-٩) to Western digits (0-9).
 * Useful when reading prices or phone numbers typed with an Arabic keyboard.
 * @param {string | number} value
 * @returns {string}
 */
export function toWesternDigits(value) {
  return String(value).replace(/[٠-٩]/g, (digit) =>
    String(ARABIC_DIGITS.indexOf(digit)),
  );
}

/**
 * Format a price in Saudi riyals for an Arabic RTL storefront.
 *
 * @param {number} amount - Price amount, e.g. 599
 * @param {object} [options]
 * @param {boolean} [options.arabicDigits=false] - Render digits as ٥٩٩ instead of 599
 * @param {boolean} [options.showCurrency=true] - Append the currency label
 * @param {string} [options.currencyLabel="ر.س"] - Currency label to append
 * @param {number} [options.decimals=0] - Fraction digits to show
 * @returns {string} e.g. "599 ر.س" or "٥٩٩ ر.س"
 */
export function formatSAR(amount, options = {}) {
  const {
    arabicDigits = false,
    showCurrency = true,
    currencyLabel = "ر.س",
    decimals = 0,
  } = options;

  if (!Number.isFinite(amount)) {
    throw new TypeError("formatSAR: amount must be a finite number");
  }

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);

  const digits = arabicDigits ? toArabicDigits(formatted) : formatted;
  return showCurrency ? `${digits} ${currencyLabel}` : digits;
}

/**
 * Discount percentage between an original price and a sale price.
 * Returns 0 when there is no valid discount.
 *
 * @param {number} originalPrice
 * @param {number} salePrice
 * @returns {number} Rounded percentage, e.g. 25 for 200 -> 150
 */
export function discountPercent(originalPrice, salePrice) {
  if (
    !Number.isFinite(originalPrice) ||
    !Number.isFinite(salePrice) ||
    originalPrice <= 0 ||
    salePrice < 0 ||
    salePrice >= originalPrice
  ) {
    return 0;
  }
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}
