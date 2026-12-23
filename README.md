# arabic-rtl-store-ui

أدوات ومكونات عربية RTL للمتاجر الإلكترونية السعودية والخليجية — تنسيق أسعار بالريال وعملات الخليج، عدّاد عروض بالعربية، روابط واتساب، وبطاقة منتج بصورة ثانية عند المرور. تعمل مع متاجر سلة وزد والمتاجر المخصصة، بدون أي إطار عمل.

Arabic RTL utilities and CSS components for Saudi e-commerce stores (Salla, Zid, and custom storefronts): SAR price formatting, WhatsApp deep links, and a product card with second-image-on-hover. Zero dependencies, framework-agnostic.

## لماذا؟

أغلب مكتبات واجهات المتاجر مصممة للاتجاه LTR والعملات الغربية، فيضطر أصحاب المتاجر العربية لإعادة كتابة نفس القطع الصغيرة في كل مشروع: تنسيق السعر بالريال، تحويل الأرقام العربية، رابط واتساب برقم سعودي، شارة الخصم، وحالة المخزون بالعربية. هذه المكتبة تجمعها في مكان واحد مختبر.

## الاستخدام

### أدوات JavaScript

```js
import {
  formatSAR,
  discountPercent,
  buildWhatsAppLink,
  productEnquiryMessage,
  stockLabel,
  formatPrice,
  formatCountdownArabic,
} from "arabic-rtl-store-ui";

formatSAR(1099);                       // "1,099 ر.س"
formatSAR(599, { arabicDigits: true }); // "٥٩٩ ر.س"
formatPrice(250, "AED");                // "250 د.إ"
formatPrice(12.5, "KWD");               // "12.500 د.ك"
formatCountdownArabic("2026-12-31T23:59:59"); // "ينتهي العرض خلال ٨ أيام و..."
discountPercent(299, 199);              // 33
stockLabel(3);                          // "كمية محدودة"

buildWhatsAppLink(
  "0551234567",
  productEnquiryMessage({ name: "سماعة لاسلكية", priceLabel: formatSAR(199) }),
);
// "https://wa.me/966551234567?text=..."
```

### مكونات CSS

```html
<link rel="stylesheet" href="arabic-rtl-store-ui/styles.css" />

<div class="arsu-announcement">شحن مجاني للطلبات فوق 200 ر.س</div>

<article class="arsu-card">
  <div class="arsu-card__media">
    <span class="arsu-card__badge">خصم 33%</span>
    <img src="product-1.jpg" alt="سماعة لاسلكية" />
    <img class="arsu-card__img--hover" src="product-2.jpg" alt="" />
  </div>
  <div class="arsu-card__body">
    <h3 class="arsu-card__title">سماعة لاسلكية</h3>
    <div class="arsu-card__price">
      <span>199 ر.س</span>
      <span class="arsu-card__price--old">299 ر.س</span>
    </div>
    <div class="arsu-card__stock">متوفر</div>
  </div>
</article>

<a class="arsu-whatsapp-float" href="https://wa.me/966551234567">واتساب</a>
```

مثال كامل يعمل مباشرة في [`examples/basic.html`](examples/basic.html).

## ما الذي تتضمنه؟

| الأداة | الوصف |
| --- | --- |
| `formatSAR` | تنسيق سعر بالريال مع خيار الأرقام العربية |
| `formatPrice` | تنسيق سعر بعملات الخليج: ريال، درهم، ريال قطري، دينار كويتي/بحريني، ريال عماني |
| `timeUntil` / `formatCountdownArabic` | عدّاد عروض بصيغ عربية صحيحة: يومان، ٥ ساعات، ٤٥ دقيقة |
| `toArabicDigits` / `toWesternDigits` | تحويل الأرقام بين 123 و١٢٣ |
| `discountPercent` | نسبة الخصم بين السعرين |
| `normalizeSaudiPhone` | تطبيع رقم جوال سعودي لأي صيغة شائعة |
| `buildWhatsAppLink` | رابط wa.me مع رسالة جاهزة |
| `productEnquiryMessage` | رسالة استفسار عن منتج بالعربية |
| `stockLabel` | حالة مخزون بالعربية: متوفر / كمية محدودة / نفدت الكمية |
| `isNewProduct` | شارة "جديد" حسب تاريخ الإضافة |
| `truncateTitle` | قص عنوان المنتج عند حد كلمة |
| CSS | شريط إعلانات، بطاقة منتج بصورة ثانية عند المرور، زر واتساب عائم، عدّاد عروض |

## التطوير والاختبار

```bash
npm test
```

الاختبارات تستخدم `node:test` المدمج، بدون أي اعتماديات.

## خارطة الطريق

- [ ] مكونات React اختيارية فوق نفس الأدوات
- [x] تنسيق أسعار لعملات خليجية أخرى (درهم، دينار، ريال قطري)
- [x] عدّاد تنازلي للعروض بالعربية
- [ ] أمثلة تركيب داخل قوالب سلة وزد

## المساهمة

المساهمات مرحب بها، خصوصًا من أصحاب متاجر سلة وزد. اقرأ [CONTRIBUTING.md](CONTRIBUTING.md) قبل فتح طلب سحب.

## الترخيص

[MIT](LICENSE) — استخدمها في متجرك التجاري بحرية.
