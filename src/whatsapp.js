/**
 * WhatsApp deep-link helpers, the most common support/order channel
 * for Saudi online stores.
 */

import { toWesternDigits } from "./format.js";

/**
 * Normalize a Saudi mobile number to international digits for wa.me links.
 * Accepts local (05xxxxxxxx), international (+9665xxxxxxxx / 9665xxxxxxxx),
 * and numbers typed with Arabic-Indic digits or spaces/dashes.
 *
 * @param {string} phone
 * @returns {string} Digits only, e.g. "9665xxxxxxxx"
 */
export function normalizeSaudiPhone(phone) {
  let digits = toWesternDigits(String(phone)).replace(/\D/g, "");

  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = `966${digits.slice(1)}`;
  if (!digits.startsWith("966") && digits.length === 9) digits = `966${digits}`;

  return digits;
}

/**
 * Build a wa.me link with an optional prefilled Arabic message.
 *
 * @param {string} phone - Store WhatsApp number in any common Saudi format
 * @param {string} [message] - Prefilled message, e.g. "مرحبًا، أستفسر عن منتج"
 * @returns {string} e.g. "https://wa.me/9665xxxxxxxx?text=..."
 */
export function buildWhatsAppLink(phone, message = "") {
  const digits = normalizeSaudiPhone(phone);
  if (digits.length < 10) {
    throw new TypeError("buildWhatsAppLink: phone number looks incomplete");
  }
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Prefilled order enquiry message for a product, ready for buildWhatsAppLink.
 *
 * @param {object} product
 * @param {string} product.name
 * @param {string} [product.url]
 * @param {string} [product.priceLabel] - Already formatted, e.g. from formatSAR
 * @returns {string}
 */
export function productEnquiryMessage(product) {
  const lines = [`مرحبًا، أستفسر عن منتج: ${product.name}`];
  if (product.priceLabel) lines.push(`السعر: ${product.priceLabel}`);
  if (product.url) lines.push(product.url);
  return lines.join("\n");
}
