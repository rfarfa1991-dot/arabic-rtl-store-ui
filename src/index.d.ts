export declare function toArabicDigits(value: string | number): string;
export declare function toWesternDigits(value: string | number): string;

export interface FormatSAROptions {
  arabicDigits?: boolean;
  showCurrency?: boolean;
  currencyLabel?: string;
  decimals?: number;
}
export declare function formatSAR(amount: number, options?: FormatSAROptions): string;
export declare function discountPercent(originalPrice: number, salePrice: number): number;

export declare function normalizeSaudiPhone(phone: string): string;
export declare function buildWhatsAppLink(phone: string, message?: string): string;
export interface ProductEnquiry {
  name: string;
  url?: string;
  priceLabel?: string;
}
export declare function productEnquiryMessage(product: ProductEnquiry): string;

export interface StockLabelOptions {
  lowStockThreshold?: number;
}
export declare function stockLabel(quantity: number, options?: StockLabelOptions): string;

export interface IsNewProductOptions {
  withinDays?: number;
  now?: Date;
}
export declare function isNewProduct(
  createdAt: string | Date,
  options?: IsNewProductOptions,
): boolean;

export declare function truncateTitle(title: string, maxLength?: number): string;
