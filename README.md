# منصة إعدادية صلاح الدين للبنين

واجهة التطبيق الأولى المستقلة عن SDP.

- `index.html`: بنية عربية RTL.
- `styles.css`: تصميم متجاوب وحركات مع دعم تقليل الحركة.
- `app.js`: تنقل الأقسام ونوافذها وحالاتها.
- `manifest.webmanifest` و`sw.js`: أساس PWA والتخزين المؤقت للواجهة.
- الشعار: `public/images/identity/school-logo-optimized.webp`.

**تنبيه:** هذه واجهة تأسيسية وليست إطلاقاً إنتاجياً. تسجيل الدخول، المحتوى الداخلي، رفع الصور، النشر الإداري، وسجلات الطلاب تتطلب ربط خدمات الخلفية وقواعد الصلاحيات واختبارات الأمان قبل استخدامها ببيانات حقيقية.

## Firebase security groundwork

- `firebase.json`: Firebase CLI rules mapping.
- `database.rules.json`: initial Realtime Database rules.
- `storage.rules`: initial Storage rules.
- `docs/FIREBASE_SETUP_STAGE58.md`: setup and validation requirements.

These files do not connect a Firebase project by themselves. Do not publish or use them with real school data until a project is selected, admin custom claims are configured securely, and the rules pass Firebase Emulator tests.
