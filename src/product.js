/**
 * Small product-display helpers shared by Arabic storefronts.
 */

/**
 * Arabic stock label for a product quantity.
 *
 * @param {number} quantity
 * @param {object} [options]
 * @param {number} [options.lowStockThreshold=5]
 * @returns {string} "متوفر" | "كمية محدودة" | "نفدت الكمية"
 */
export function stockLabel(quantity, options = {}) {
  const { lowStockThreshold = 5 } = options;
  if (!Number.isFinite(quantity) || quantity <= 0) return "نفدت الكمية";
  if (quantity <= lowStockThreshold) return "كمية محدودة";
  return "متوفر";
}

/**
 * Whether a product should show a "جديد" (new) badge.
 *
 * @param {string | Date} createdAt
 * @param {object} [options]
 * @param {number} [options.withinDays=30]
 * @param {Date} [options.now=new Date()]
 * @returns {boolean}
 */
export function isNewProduct(createdAt, options = {}) {
  const { withinDays = 30, now = new Date() } = options;
  const created = createdAt instanceof Date ? createdAt : new Date(createdAt);
  if (Number.isNaN(created.getTime())) return false;
  const ageMs = now.getTime() - created.getTime();
  return ageMs >= 0 && ageMs <= withinDays * 24 * 60 * 60 * 1000;
}

/**
 * Truncate an Arabic product title for cards without cutting mid-word
 * when a space is available near the limit.
 *
 * @param {string} title
 * @param {number} [maxLength=60]
 * @returns {string}
 */
export function truncateTitle(title, maxLength = 60) {
  const text = String(title).trim();
  if (text.length <= maxLength) return text;
  const slice = text.slice(0, maxLength);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > maxLength * 0.6 ? slice.slice(0, lastSpace) : slice;
  return `${cut.trimEnd()}…`;
}
