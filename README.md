# مجموعة الورد

صفحتا هبوط لمتاجر الورد. ورد تعرض الباقة ومصمم الباقة وبطاقة الإهداء ومواعيد التوصيل ومعاني الورد، وباقة تختصر الطريق إلى التصميم والتوصيل والآراء.

المستودع: https://github.com/Ashaheen892/tw-flowers-landing

سلة تطلب قالبين على الأقل لمجموعة صفحات الهبوط. التاجر يختار القالب من قنوات البيع ثم صفحات الهبوط، ويعدّل النصوص والصور من لوحة التحكم. في صفحة منتج تفتح أزرار الشراء الشراء السريع، وفي صفحة العروض تتبع رابط الزر.

## ورد — `templates/ward.json`

1. واجهة الباقة (`bloom-hero`)
2. صمّم باقتك (`bouquet-builder`)
3. بطاقة الإهداء (`card-note`)
4. موعد التوصيل (`delivery-slot`)
5. معاني الورد (`meaning-guide`)
6. عمر الباقة (`vase-life`)
7. صور الباقات من العملاء (`bloom-reviews`)
8. قصص الورد (ريلز) (`bloom-reels`)
9. أسئلة الورد (`bloom-faq`)
10. أرقام الورد (إحصائيات) (`petal-figures`)
11. مزارع الورد (ماركات) (`flower-farms`)
12. شركاء الورد (شركاء النجاح) (`bloom-partners`)
13. اتصل بالمنسّقة (تواصل سريع) (`florist-call`)
14. نافذة خصم الورد (`bloom-offer`)

## باقة — `templates/baqa.json`

1. صمّم باقتك (`bouquet-builder`)
2. موعد التوصيل (`delivery-slot`)
3. صور الباقات من العملاء (`bloom-reviews`)
4. بطاقة الإهداء (`card-note`)
5. قصص الورد (ريلز) (`bloom-reels`)
6. أسئلة الورد (`bloom-faq`)
7. أرقام الورد (إحصائيات) (`petal-figures`)
8. مزارع الورد (ماركات) (`flower-farms`)
9. شركاء الورد (شركاء النجاح) (`bloom-partners`)
10. اتصل بالمنسّقة (تواصل سريع) (`florist-call`)
11. نافذة خصم الورد (`bloom-offer`)
## التشغيل

```bash
pnpm install
pnpm dev      # معاينة محلية
pnpm build    # يبني dist ويحدّث twilight-bundle.json
pnpm audit:salla
```

الإعدادات الافتراضية والقوالب تُكتب من `scripts/build-manifest.mjs` (والدوال المشتركة في `scripts/kit.mjs`). عدّل النصوص هناك ثم شغّل `pnpm build`.
