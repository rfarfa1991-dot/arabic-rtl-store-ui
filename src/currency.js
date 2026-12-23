/**
 * Gulf currency price formatting for Arabic storefronts that sell
 * across Saudi Arabia and the GCC.
 */

import { toArabicDigits } from "./format.js";

/**
 * Supported Gulf currencies with their Arabic labels and the number of
 * fraction digits each currency conventionally uses.
 */
export const GULF_CURRENCIES = {
  SAR: { label: "ر.س", name: "ريال سعودي", decimals: 2 },
  AED: { label: "د.إ", name: "درهم إماراتي", decimals: 2 },
  QAR: { label: "ر.ق", name: "ريال قطري", decimals: 2 },
  KWD: { label: "د.ك", name: "دينار كويتي", decimals: 3 },
  BHD: { label: "د.ب", name: "دينار بحريني", decimals: 3 },
  OMR: { label: "ر.ع", name: "ريال عماني", decimals: 3 },
};

/**
 * Format a price in a Gulf currency for an Arabic RTL storefront.
 *
 * @param {number} amount
 * @param {string} [currency="SAR"] - ISO code: SAR, AED, QAR, KWD, BHD, OMR
 * @param {object} [options]
 * @param {boolean} [options.arabicDigits=false]
 * @param {boolean} [options.showCurrency=true]
 * @param {number} [options.decimals] - Defaults to the currency convention,
 *   except whole amounts show no fraction (599 not 599.00)
 * @returns {string} e.g. "599 ر.س", "١٢٫٥٠٠ د.ك"
 */
export function formatPrice(amount, currency = "SAR", options = {}) {
  const info = GULF_CURRENCIES[currency];
  if (!info) {
    throw new TypeError(
      `formatPrice: unsupported currency "${currency}". Supported: ${Object.keys(GULF_CURRENCIES).join(", ")}`,
    );
  }
  if (!Number.isFinite(amount)) {
    throw new TypeError("formatPrice: amount must be a finite number");
  }

  const { arabicDigits = false, showCurrency = true } = options;
  const decimals =
    options.decimals ?? (Number.isInteger(amount) ? 0 : info.decimals);

  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);

  const digits = arabicDigits
    ? toArabicDigits(formatted).replace(".", "٫")
    : formatted;
  return showCurrency ? `${digits} ${info.label}` : digits;
}
