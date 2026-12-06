# مجموعة الورد

صفحتا هبوط لمتاجر الورد. ورد تعرض الباقة ومصمم الباقة وبطاقة الإهداء ومواعيد التوصيل ومعاني الورد، وباقة تختصر الطريق إلى التصميم والتوصيل والآراء.

المستودع: https://github.com/Ashaheen892/tw-flowers-landing

سلة تطلب قالبين على الأقل لمجموعة صفحات الهبوط. التاجر يختار القالب من قنوات البيع ثم صفحات الهبوط، ويعدّل النصوص والصور من لوحة التحكم. في صفحة منتج تفتح أزرار الشراء الشراء السريع، وفي صفحة العروض تتبع رابط الزر.

## ورد — `templates/ward.json`

1. رأس الورد (`bloom-bar`)
2. واجهة الباقة (`bloom-hero`)
3. صمّم باقتك (`bouquet-builder`)
4. بطاقة الإهداء (`card-note`)
5. موعد التوصيل (`delivery-slot`)
6. معاني الورد (`meaning-guide`)
7. عمر الباقة (`vase-life`)
8. صور الباقات من العملاء (`bloom-reviews`)
9. قصص الورد (ريلز) (`bloom-reels`)
10. أسئلة الورد (`bloom-faq`)
11. أرقام الورد (إحصائيات) (`petal-figures`)
12. مزارع الورد (ماركات) (`flower-farms`)
13. شركاء الورد (شركاء النجاح) (`bloom-partners`)
14. اتصل بالمنسّقة (تواصل سريع) (`florist-call`)
15. نافذة خصم الورد (`bloom-offer`)
16. فوتر الورد (`bloom-footer`)

## باقة — `templates/baqa.json`

1. رأس الورد (`bloom-bar`)
2. صمّم باقتك (`bouquet-builder`)
3. موعد التوصيل (`delivery-slot`)
4. صور الباقات من العملاء (`bloom-reviews`)
5. بطاقة الإهداء (`card-note`)
6. قصص الورد (ريلز) (`bloom-reels`)
7. أسئلة الورد (`bloom-faq`)
8. أرقام الورد (إحصائيات) (`petal-figures`)
9. مزارع الورد (ماركات) (`flower-farms`)
10. شركاء الورد (شركاء النجاح) (`bloom-partners`)
11. اتصل بالمنسّقة (تواصل سريع) (`florist-call`)
12. نافذة خصم الورد (`bloom-offer`)
13. فوتر الورد (`bloom-footer`)
## التشغيل

```bash
pnpm install
pnpm dev      # معاينة محلية
pnpm build    # يبني dist ويحدّث twilight-bundle.json
pnpm audit:salla
```

الإعدادات الافتراضية والقوالب تُكتب من `scripts/build-manifest.mjs` (والدوال المشتركة في `scripts/kit.mjs`). عدّل النصوص هناك ثم شغّل `pnpm build`.
