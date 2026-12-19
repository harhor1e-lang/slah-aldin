# ترحيل إعدادات الاتصال من SDP — المرحلة 59

المصدر: المستودع `harhor1e-lang/SDP`، ملف `index.html` في الفرع `main`.

## الخدمات التي جرى نقل إعداداتها العامة
- Firebase Realtime Database: مشروع `aldin-de21f`.
- Firebase Storage: حاوية المشروع نفسها.
- Supabase: مشروع `hwkiujezomlvcbfhjdze`.
- Supabase Storage bucket: `school-student-files`.
- Supabase Edge Functions الموجودة في كود SDP: `school-admin-gateway` و`school-public-portal` و`bright-api`.

## مكان الإعدادات في الموقع الجديد
- `backend-config.js`: إعداد Firebase Web client وإعداد Supabase publishable client.
- `index.html`: تحميل SDKs وملف الإعداد.
- `window.schoolBackend`: مراجع SDK المهيأة للاستخدام من كود التطبيق.

## ما الذي يحدث الآن؟
يتم تحميل SDK وتهيئة العميل فقط. لم نفعّل قراءات أو كتابات أو رفع ملفات أو حذفاً، ولم ننقل أي سجلات أو ملفات من SDP. لذلك لم تتغير بيانات المدرسة القديمة ولم تبدأ المنصة الجديدة باستخدام مسارات بياناتها.

## حماية مهمة
- Firebase Web API key وSupabase publishable key معرفات عميل عامة وليست مفاتيح إدارة.
- لم ننقل أي service-role key أو مفاتيح خاصة أو رمز PIN أو جلسة مدير أو bootstrap token.
- لا تستخدم نفس مسارات بيانات SDP مباشرة قبل مراجعة قواعد Firebase وRLS وسياسات Supabase Storage ووظائف Edge؛ ملفات قواعد Firebase وملفات تنفيذ Edge Functions غير موجودة في شجرة SDP التي تمت مراجعتها.
- بعض البيانات في SDP تستخدم Firebase Realtime Database للفهرسة، وSupabase Storage للملفات؛ يجب الحفاظ على هذا الربط عند تنفيذ طبقة البيانات.
- بوابة الإدارة تتطلب جلسة خادمية صادرة من `school-admin-gateway`. لا يمكن إنشاء جلسة آمنة من الواجهة وحدها.

## المطلوب قبل تفعيل البيانات
1. مراجعة قواعد Firebase الفعلية من لوحة المشروع.
2. مراجعة RLS وسياسات bucket `school-student-files` ووظائف Edge.
3. إنشاء مسارات منفصلة للتطبيق الجديد أو اعتماد مشاركة صريحة للبيانات.
4. اختبار القراءة العامة والرفع والحذف بحسابات اختبار، دون بيانات طلاب حقيقية.
5. بعد نجاح الاختبارات فقط، توصيل المكتبة والجداول والتوجيهات بقاعدة البيانات.

**الحالة:** إعدادات الاتصال العامة نُقلت وتهيئة SDK أضيفت. التكامل الوظيفي والصلاحيات لم يُفعّلا بعد.
