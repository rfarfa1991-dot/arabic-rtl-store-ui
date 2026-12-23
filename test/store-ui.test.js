import { test } from "node:test";
import assert from "node:assert/strict";

import {
  toArabicDigits,
  toWesternDigits,
  formatSAR,
  discountPercent,
  normalizeSaudiPhone,
  buildWhatsAppLink,
  productEnquiryMessage,
  stockLabel,
  isNewProduct,
  truncateTitle,
} from "../src/index.js";

test("digits convert both ways", () => {
  assert.equal(toArabicDigits(599), "٥٩٩");
  assert.equal(toArabicDigits("خصم 25%"), "خصم ٢٥%");
  assert.equal(toWesternDigits("٠٥٥٥"), "0555");
});

test("formatSAR formats riyal prices", () => {
  assert.equal(formatSAR(599), "599 ر.س");
  assert.equal(formatSAR(1099), "1,099 ر.س");
  assert.equal(formatSAR(599, { arabicDigits: true }), "٥٩٩ ر.س");
  assert.equal(formatSAR(49.5, { decimals: 2 }), "49.50 ر.س");
  assert.equal(formatSAR(599, { showCurrency: false }), "599");
  assert.throws(() => formatSAR(Number.NaN), TypeError);
});

test("discountPercent handles valid and invalid discounts", () => {
  assert.equal(discountPercent(200, 150), 25);
  assert.equal(discountPercent(100, 100), 0);
  assert.equal(discountPercent(100, 120), 0);
  assert.equal(discountPercent(0, 0), 0);
});

test("normalizeSaudiPhone accepts common Saudi formats", () => {
  assert.equal(normalizeSaudiPhone("0551234567"), "966551234567");
  assert.equal(normalizeSaudiPhone("+966 55 123 4567"), "966551234567");
  assert.equal(normalizeSaudiPhone("٠٥٥١٢٣٤٥٦٧"), "966551234567");
  assert.equal(normalizeSaudiPhone("551234567"), "966551234567");
});

test("buildWhatsAppLink builds wa.me links with encoded messages", () => {
  assert.equal(buildWhatsAppLink("0551234567"), "https://wa.me/966551234567");
  const link = buildWhatsAppLink("0551234567", "مرحبًا");
  assert.ok(link.startsWith("https://wa.me/966551234567?text="));
  assert.ok(!link.includes("مرحبًا"));
  assert.throws(() => buildWhatsAppLink("123"), TypeError);
});

test("productEnquiryMessage composes an Arabic enquiry", () => {
  const message = productEnquiryMessage({
    name: "سماعة لاسلكية",
    priceLabel: formatSAR(199),
    url: "https://example.com/p/1",
  });
  assert.match(message, /سماعة لاسلكية/);
  assert.match(message, /199 ر\.س/);
  assert.match(message, /example\.com/);
});

test("stockLabel returns Arabic labels", () => {
  assert.equal(stockLabel(20), "متوفر");
  assert.equal(stockLabel(3), "كمية محدودة");
  assert.equal(stockLabel(0), "نفدت الكمية");
});

test("isNewProduct respects the window", () => {
  const now = new Date("2026-12-21T00:00:00Z");
  assert.equal(isNewProduct("2026-12-15T00:00:00Z", { now }), true);
  assert.equal(isNewProduct("2026-10-01T00:00:00Z", { now }), false);
  assert.equal(isNewProduct("not-a-date", { now }), false);
});

test("truncateTitle cuts at word boundaries", () => {
  assert.equal(truncateTitle("منتج قصير"), "منتج قصير");
  const long = "سماعة بلوتوث لاسلكية بخاصية إلغاء الضوضاء وبطارية تدوم أربعين ساعة كاملة";
  const truncated = truncateTitle(long, 30);
  assert.ok(truncated.length <= 31);
  assert.ok(truncated.endsWith("…"));
});

import { formatPrice, GULF_CURRENCIES, timeUntil, formatCountdownArabic } from "../src/index.js";

test("formatPrice formats Gulf currencies", () => {
  assert.equal(formatPrice(599, "SAR"), "599 ر.س");
  assert.equal(formatPrice(250, "AED"), "250 د.إ");
  assert.equal(formatPrice(12.5, "KWD"), "12.500 د.ك");
  assert.equal(formatPrice(12.5, "KWD", { arabicDigits: true }), "١٢٫٥٠٠ د.ك");
  assert.equal(formatPrice(99.99, "QAR"), "99.99 ر.ق");
  assert.equal(Object.keys(GULF_CURRENCIES).length, 6);
  assert.throws(() => formatPrice(10, "USD"), TypeError);
  assert.throws(() => formatPrice(Number.NaN, "SAR"), TypeError);
});

test("timeUntil splits remaining time and detects the end", () => {
  const now = new Date("2026-12-23T00:00:00Z");
  const parts = timeUntil("2026-12-25T05:30:15Z", { now });
  assert.deepEqual(parts, { days: 2, hours: 5, minutes: 30, seconds: 15, ended: false });
  assert.equal(timeUntil("2026-12-22T00:00:00Z", { now }).ended, true);
  assert.throws(() => timeUntil("not-a-date", { now }), TypeError);
});

test("formatCountdownArabic uses correct Arabic plurals", () => {
  const now = new Date("2026-12-23T00:00:00Z");
  assert.equal(
    formatCountdownArabic("2026-12-25T05:00:00Z", { now }),
    "ينتهي العرض خلال يومان و5 ساعات",
  );
  assert.equal(
    formatCountdownArabic("2026-12-23T03:00:00Z", { now, arabicDigits: true }),
    "ينتهي العرض خلال ٣ ساعات",
  );
  assert.equal(
    formatCountdownArabic("2026-12-23T00:45:00Z", { now }),
    "ينتهي العرض خلال 45 دقيقة",
  );
  assert.equal(formatCountdownArabic("2026-12-22T00:00:00Z", { now }), "انتهى العرض");
});
