/**
 * Offer countdown helpers with correct Arabic pluralization,
 * for sale banners in Arabic storefronts.
 */

import { toArabicDigits } from "./format.js";

/**
 * Time remaining until a target moment, split into units.
 *
 * @param {string | Date} target - Offer end time
 * @param {object} [options]
 * @param {Date} [options.now=new Date()]
 * @returns {{days: number, hours: number, minutes: number, seconds: number, ended: boolean}}
 */
export function timeUntil(target, options = {}) {
  const { now = new Date() } = options;
  const end = target instanceof Date ? target : new Date(target);
  if (Number.isNaN(end.getTime())) {
    throw new TypeError("timeUntil: target must be a valid date");
  }

  const diffMs = end.getTime() - now.getTime();
  if (diffMs <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    ended: false,
  };
}

// Arabic counted-noun forms: [singular, dual, few (3-10), many (11+)]
const UNITS = {
  days: ["يوم", "يومان", "أيام", "يومًا"],
  hours: ["ساعة", "ساعتان", "ساعات", "ساعة"],
  minutes: ["دقيقة", "دقيقتان", "دقائق", "دقيقة"],
  seconds: ["ثانية", "ثانيتان", "ثوانٍ", "ثانية"],
};

function unitLabel(count, forms) {
  if (count === 1) return forms[0];
  if (count === 2) return forms[1];
  if (count >= 3 && count <= 10) return forms[2];
  return forms[3];
}

/**
 * Human Arabic countdown text, e.g. "ينتهي العرض خلال يومان و٥ ساعات".
 * Shows the two largest non-zero units.
 *
 * @param {string | Date} target - Offer end time
 * @param {object} [options]
 * @param {Date} [options.now=new Date()]
 * @param {boolean} [options.arabicDigits=false]
 * @param {string} [options.prefix="ينتهي العرض خلال"]
 * @param {string} [options.endedText="انتهى العرض"]
 * @returns {string}
 */
export function formatCountdownArabic(target, options = {}) {
  const {
    now = new Date(),
    arabicDigits = false,
    prefix = "ينتهي العرض خلال",
    endedText = "انتهى العرض",
  } = options;

  const parts = timeUntil(target, { now });
  if (parts.ended) return endedText;

  const entries = [
    ["days", parts.days],
    ["hours", parts.hours],
    ["minutes", parts.minutes],
    ["seconds", parts.seconds],
  ].filter(([, count]) => count > 0);

  const shown = entries.slice(0, 2).map(([unit, count]) => {
    const label = unitLabel(count, UNITS[unit]);
    // 1 and 2 read naturally without the numeral: "يوم واحد" is covered by
    // the singular/dual form alone in offer banners.
    if (count === 1 || count === 2) return label;
    const numeral = arabicDigits ? toArabicDigits(count) : String(count);
    return `${numeral} ${label}`;
  });

  return `${prefix} ${shown.join(" و")}`;
}
