const sections={schoolChannel:{title:"القناة المدرسية",kicker:"قناة المدرسة الموحدة",description:"التوجيهات المدرسية وإعلانات المدرسين والتبليغات الرسمية في مكان واحد.",schoolChannel:true},teachersFeed:{title:"إعلانات المدرسين",kicker:"إعلانات الكادر",description:"الإعلانات التي تعتمدها الإدارة للطلبة.",collection:"teachers"},announcements:{title:"التبليغات والإعلانات",kicker:"مركز الإعلانات",description:"الإعلانات والتنبيهات المعتمدة من إدارة المدرسة.",collection:"announcements"},correspondence:{title:"مراسلات الإدارة",kicker:"تواصل بسرية",description:"أرسل مراسلة للإدارة واحتفظ بكود المتابعة.",correspondence:true},requestPortal:{title:"طلبات الإدارة",kicker:"تقديم ومتابعة الطلبات",description:"أرسل طلبك وتابع حالته باستخدام الكود المرجعي.",requests:true},archive:{title:"أرشيف المدرسة",kicker:"المحتوى المؤرشف المنشور",description:"مواد مدرسية اختارت الإدارة إتاحتها في الأرشيف.",collection:"archive"},branding:{title:"هوية المدرسة",kicker:"الهوية الرسمية",description:"الشعار وصورة العرض المعتمدان من الإدارة.",branding:true},library:{title:"المكتبة الدراسية",kicker:"المصادر والمواد",description:"المكتبة مرتبة حسب المرحلة والصف والمادة.",collection:"resources"},schedule:{title:"جدول الدروس",kicker:"الوقت والتنظيم",description:"جدول الحصص المنشور حسب الصف والشعبة.",schedule:true},notices:{title:"التوجيهات المدرسية",kicker:"القناة الأولى · توجيهات الإدارة",description:"القناة الرسمية لتوجيهات وتعليمات إدارة المدرسة.",channel:"school"},broadcast:{title:"البث المباشر",kicker:"رسائل إدارة المدرسة",description:"مساحة مخصصة للرسائل العاجلة التي تبثها إدارة المدرسة للطلبة.",broadcast:true},memories:{title:"الصور التذكارية",kicker:"ذاكرة المدرسة",description:"معرض صور المناسبات والأنشطة واللحظات المدرسية المعتمدة.",memories:true},guidance:{title:"المرشد التربوي (أ. أحمد زبون الساعدي)",kicker:"القناة الثانية · الإرشاد التربوي",description:"مساحة مستقلة للإرشادات والتوجيهات التربوية المنشورة للطلبة.",channel:"guidance"},staff:{title:"الكادر التدريسي",kicker:"إدارة ومدرسون",description:"الأسماء والمواد حسب المرحلة، مع اعتماد البيانات قبل نشرها.",staff:true},calendar:{title:"التقويم والفعاليات",kicker:"مواعيد المدرسة",description:"مواعيد الامتحانات والأنشطة والإعلانات الزمنية.",calendar:true},assistant:{id:"schoolAI",title:"المساعد الذكي المدرسي",kicker:"اسأل وتعلّم",description:"مساعد عربي للأسئلة العامة والتقنية والتعلم، مع مراعاة خصوصية الطلبة.",message:""},notificationCenter:{title:"مركز الإشعارات",kicker:"كل جديد من المدرسة",description:"التوجيهات والتنبيهات وإعلانات المدرسين ورسائل الإدارة في مكان واحد.",notificationCenter:true},studentSuggestions:{title:"إرسال مقترحات الطلاب",kicker:"صوتك يصنع فرقاً",description:"أرسل مقترحك إلى إدارة المدرسة بسرية، واحتفظ برقم المتابعة والرمز السري.",studentSuggestions:true},admin:{title:"بوابة الإدارة",kicker:"إدارة المدرسة",description:"لوحة إدارة المدرسة.",admin:true},account:{title:"هويتك المدرسية",kicker:"مساحتك الشخصية",description:"أنشئ بطاقة تعريف جميلة داخل التطبيق أو تابع كزائر.",message:""},schoolAbout:{title:"عن المدرسة",kicker:"تأسست عام ١٩٦٦",description:"حكاية مدرسة، وذاكرة أجيال، وطريق متجدد للعلم.",schoolAbout:true,message:"في رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، وتكبر الأحلام بالمعرفة والعمل.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، وتصبح الخطوات الواثقة بداية إنجاز.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، وتبقى الأخلاق زينة العلم وجماله.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، ويكون الاحترام أساس التعامل الراقي.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، ويمنح التعاون للجهد معنى أجمل.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، ويفتح الاجتهاد أبواباً جديدة.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، وتصير القراءة رفيقاً لا يغيب.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، ويمنح السؤال العقل فرصة للاكتشاف.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي رحاب إعدادية صلاح الدين للبنين، يبدأ العلم بخطوة صغيرة، ويظل الأمل حاضراً مهما طال الطريق.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، وتكبر الأحلام بالمعرفة والعمل.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، وتصبح الخطوات الواثقة بداية إنجاز.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، وتبقى الأخلاق زينة العلم وجماله.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، ويكون الاحترام أساس التعامل الراقي.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، ويمنح التعاون للجهد معنى أجمل.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، ويفتح الاجتهاد أبواباً جديدة.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، وتصير القراءة رفيقاً لا يغيب.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، ويمنح السؤال العقل فرصة للاكتشاف.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي مدرستنا، يجد السؤال الصادق طريقه إلى المعرفة، ويظل الأمل حاضراً مهما طال الطريق.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، وتكبر الأحلام بالمعرفة والعمل.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، وتصبح الخطوات الواثقة بداية إنجاز.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، وتبقى الأخلاق زينة العلم وجماله.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، ويكون الاحترام أساس التعامل الراقي.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، ويمنح التعاون للجهد معنى أجمل.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، ويفتح الاجتهاد أبواباً جديدة.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، وتصير القراءة رفيقاً لا يغيب.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، ويمنح السؤال العقل فرصة للاكتشاف.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، وتبقى الكلمة الطيبة أثراً جميلاً.\nمنذ تأسيس إعدادية صلاح الدين للبنين سنة ١٩٦٦، يحمل اسمها حكاية تعليم، ويظل الأمل حاضراً مهما طال الطريق.\nفي كل صباح دراسي، تتجدد فرصة التعلم، وتكبر الأحلام بالمعرفة والعمل.\nفي كل صباح دراسي، تتجدد فرصة التعلم، وتصبح الخطوات الواثقة بداية إنجاز.\nفي كل صباح دراسي، تتجدد فرصة التعلم، وتبقى الأخلاق زينة العلم وجماله.\nفي كل صباح دراسي، تتجدد فرصة التعلم، ويكون الاحترام أساس التعامل الراقي.\nفي كل صباح دراسي، تتجدد فرصة التعلم، ويمنح التعاون للجهد معنى أجمل.\nفي كل صباح دراسي، تتجدد فرصة التعلم، ويفتح الاجتهاد أبواباً جديدة.\nفي كل صباح دراسي، تتجدد فرصة التعلم، وتصير القراءة رفيقاً لا يغيب.\nفي كل صباح دراسي، تتجدد فرصة التعلم، ويمنح السؤال العقل فرصة للاكتشاف.\nفي كل صباح دراسي، تتجدد فرصة التعلم، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي كل صباح دراسي، تتجدد فرصة التعلم، ويظل الأمل حاضراً مهما طال الطريق.\nبين صفحات الكتاب، تتسع آفاق الفكر، وتكبر الأحلام بالمعرفة والعمل.\nبين صفحات الكتاب، تتسع آفاق الفكر، وتصبح الخطوات الواثقة بداية إنجاز.\nبين صفحات الكتاب، تتسع آفاق الفكر، وتبقى الأخلاق زينة العلم وجماله.\nبين صفحات الكتاب، تتسع آفاق الفكر، ويكون الاحترام أساس التعامل الراقي.\nبين صفحات الكتاب، تتسع آفاق الفكر، ويمنح التعاون للجهد معنى أجمل.\nبين صفحات الكتاب، تتسع آفاق الفكر، ويفتح الاجتهاد أبواباً جديدة.\nبين صفحات الكتاب، تتسع آفاق الفكر، وتصير القراءة رفيقاً لا يغيب.\nبين صفحات الكتاب، تتسع آفاق الفكر، ويمنح السؤال العقل فرصة للاكتشاف.\nبين صفحات الكتاب، تتسع آفاق الفكر، وتبقى الكلمة الطيبة أثراً جميلاً.\nبين صفحات الكتاب، تتسع آفاق الفكر، ويظل الأمل حاضراً مهما طال الطريق.\nمع كل درس، تنمو قدرة الطالب على الفهم، وتكبر الأحلام بالمعرفة والعمل.\nمع كل درس، تنمو قدرة الطالب على الفهم، وتصبح الخطوات الواثقة بداية إنجاز.\nمع كل درس، تنمو قدرة الطالب على الفهم، وتبقى الأخلاق زينة العلم وجماله.\nمع كل درس، تنمو قدرة الطالب على الفهم، ويكون الاحترام أساس التعامل الراقي.\nمع كل درس، تنمو قدرة الطالب على الفهم، ويمنح التعاون للجهد معنى أجمل.\nمع كل درس، تنمو قدرة الطالب على الفهم، ويفتح الاجتهاد أبواباً جديدة.\nمع كل درس، تنمو قدرة الطالب على الفهم، وتصير القراءة رفيقاً لا يغيب.\nمع كل درس، تنمو قدرة الطالب على الفهم، ويمنح السؤال العقل فرصة للاكتشاف.\nمع كل درس، تنمو قدرة الطالب على الفهم، وتبقى الكلمة الطيبة أثراً جميلاً.\nمع كل درس، تنمو قدرة الطالب على الفهم، ويظل الأمل حاضراً مهما طال الطريق.\nفي طريق الدراسة، تصنع المثابرة فرقاً، وتكبر الأحلام بالمعرفة والعمل.\nفي طريق الدراسة، تصنع المثابرة فرقاً، وتصبح الخطوات الواثقة بداية إنجاز.\nفي طريق الدراسة، تصنع المثابرة فرقاً، وتبقى الأخلاق زينة العلم وجماله.\nفي طريق الدراسة، تصنع المثابرة فرقاً، ويكون الاحترام أساس التعامل الراقي.\nفي طريق الدراسة، تصنع المثابرة فرقاً، ويمنح التعاون للجهد معنى أجمل.\nفي طريق الدراسة، تصنع المثابرة فرقاً، ويفتح الاجتهاد أبواباً جديدة.\nفي طريق الدراسة، تصنع المثابرة فرقاً، وتصير القراءة رفيقاً لا يغيب.\nفي طريق الدراسة، تصنع المثابرة فرقاً، ويمنح السؤال العقل فرصة للاكتشاف.\nفي طريق الدراسة، تصنع المثابرة فرقاً، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي طريق الدراسة، تصنع المثابرة فرقاً، ويظل الأمل حاضراً مهما طال الطريق.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، وتكبر الأحلام بالمعرفة والعمل.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، وتصبح الخطوات الواثقة بداية إنجاز.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، وتبقى الأخلاق زينة العلم وجماله.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، ويكون الاحترام أساس التعامل الراقي.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، ويمنح التعاون للجهد معنى أجمل.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، ويفتح الاجتهاد أبواباً جديدة.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، وتصير القراءة رفيقاً لا يغيب.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، ويمنح السؤال العقل فرصة للاكتشاف.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي قاعة الدرس، تلتقي الفكرة بالاجتهاد، ويظل الأمل حاضراً مهما طال الطريق.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، وتكبر الأحلام بالمعرفة والعمل.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، وتصبح الخطوات الواثقة بداية إنجاز.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، وتبقى الأخلاق زينة العلم وجماله.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، ويكون الاحترام أساس التعامل الراقي.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، ويمنح التعاون للجهد معنى أجمل.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، ويفتح الاجتهاد أبواباً جديدة.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، وتصير القراءة رفيقاً لا يغيب.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، ويمنح السؤال العقل فرصة للاكتشاف.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، وتبقى الكلمة الطيبة أثراً جميلاً.\nفي ذاكرة المدرسة، لكل جيل فصل يضيفه، ويظل الأمل حاضراً مهما طال الطريق.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، وتكبر الأحلام بالمعرفة والعمل.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، وتصبح الخطوات الواثقة بداية إنجاز.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، وتبقى الأخلاق زينة العلم وجماله.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، ويكون الاحترام أساس التعامل الراقي.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، ويمنح التعاون للجهد معنى أجمل.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، ويفتح الاجتهاد أبواباً جديدة.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، وتصير القراءة رفيقاً لا يغيب.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، ويمنح السؤال العقل فرصة للاكتشاف.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، وتبقى الكلمة الطيبة أثراً جميلاً.\nومن بغداد، تنطلق أحلام الطلبة نحو مستقبل أوسع، ويظل الأمل حاضراً مهما طال الطريق."},apps:{title:"قائمة التطبيقات",kicker:"مركز التشغيل المدرسي",description:"اختر مساحة مستقلة؛ لا تُعرض الخدمات كلها على الشاشة الرئيسية.",apps:true},contact:{title:"تواصل مع المدرسة",kicker:"قنوات المدرسة",description:"اختر قناة التواصل المناسبة. قنوات التبليغات والمراحل تفتح مباشرة، أما طلبات الإدارة فتُرسل كتابةً عبر واتساب فقط.",contact:true}};
const backdrop=document.querySelector("#backdrop"),title=document.querySelector("#sheet-title"),kicker=document.querySelector("#sheet-kicker"),description=document.querySelector("#sheet-description"),content=document.querySelector("#sheet-content");let lastFocus=null;
let activeSection=null,sectionTrail=[];async function renderSchoolChannel(){
 const shell=adminNode("section","school-channel-shell"),feed=adminNode("div","school-channel-feed"),refresh=adminNode("button","admin-action-secondary","تحديث القناة ↻");
 refresh.type="button";shell.append(adminNode("p","school-channel-intro","التوجيهات وإعلانات المدرسين والتبليغات الرسمية في مكان واحد."),refresh,feed);content.append(shell);
 async function load(){
  refresh.disabled=true;feed.replaceChildren(adminNode("p","channel-state","جارٍ تحميل منشورات القناة…"));
  const jobs=[
   schoolPortalPublicApi("guidance-public",{category:"school"}).then(r=>(r.posts||[]).map(x=>({...x,_kind:"guidance",_label:"توجيهات الإدارة",_date:x.created_at||x.updated_at}))),
   schoolPortalPublicApi("teacher-announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_kind:"teacher",_label:"إعلان مدرس",_date:x.created_at||x.updated_at}))),
   schoolPortalPublicApi("announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_kind:"notice",_label:({urgent:"تنبيه عاجل",event:"فعالية مدرسية",academic:"إعلان دراسي",notice:"تبليغ عام"})[x.announcement_type]||"تبليغ عام",_date:x.created_at||x.updated_at})))
  ];
  const results=await Promise.allSettled(jobs),items=[];let failed=0;
  results.forEach(x=>{if(x.status==="fulfilled")items.push(...x.value);else failed++});
  items.sort((a,b)=>new Date(b._date||0)-new Date(a._date||0));feed.replaceChildren();
  if(!items.length)feed.append(adminNode("p","channel-state",failed===3?"تعذر تحميل القناة حالياً.":"لا توجد منشورات منشورة حالياً."));
  items.forEach(x=>{
   const card=adminNode("article","school-channel-post"),head=adminNode("div","school-channel-post-head");
   head.append(adminNode("span","school-channel-type",x._label));
   if(x._date){const d=new Date(x._date);if(!Number.isNaN(d.getTime()))head.append(adminNode("time","",new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(d)))}
   card.append(head,adminNode("h3","",x.title||"منشور مدرسي"));
   const meta=[x.teacher_name,x.grade,x.subject,x.audience==="all"?"جميع الطلبة":x.audience].filter(Boolean).join(" · ");if(meta)card.append(adminNode("small","school-channel-meta",meta));
   if(x.body)card.append(adminNode("p","school-channel-body",x.body));
   if(x.media_url&&/^https?:\/\//i.test(x.media_url)){const im=adminNode("img","school-channel-image");im.src=x.media_url;im.alt=x.title||"مرفق";im.loading="lazy";im.decoding="async";card.append(im);const link=adminNode("a","school-channel-image-link","فتح الصورة بالحجم الكامل ↗");link.href=x.media_url;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}
   feed.append(card);
  });
  if(failed)feed.append(adminNode("p","channel-state","تعذر تحميل بعض أنواع المنشورات."));
  refresh.disabled=false;
 }
 refresh.addEventListener("click",load);load();
}

async function renderChannelPosts(channelKey){
 const isGuidance=channelKey==="guidance";
 const config=isGuidance?{name:"المرشد التربوي",subtitle:"أ. أحمد زبون الساعدي",description:"الإرشادات التربوية والدعم المدرسي والإعلانات الخاصة بالطلبة.",avatar:"م",kind:"guidance"}:{name:"القناة المدرسية",subtitle:"إعدادية صلاح الدين للبنين · القناة الرسمية",description:"المصدر الرسمي للتوجيهات المدرسية وإعلانات المدرسين والتبليغات المعتمدة.",avatar:"ص",kind:"school"};
 const shell=document.createElement("section");shell.className="channel-shell channel-telegram-shell";shell.dataset.channel=channelKey;
 const cover=document.createElement("div");cover.className="channel-cover";
 const coverLabel=document.createElement("span");coverLabel.className="channel-cover-label";coverLabel.textContent=isGuidance?"مساحة الإرشاد والتوجيه":"القناة الرسمية · إعدادية صلاح الدين للبنين";const coverMark=document.createElement("span");coverMark.className="channel-cover-mark";coverMark.textContent=isGuidance?"✦":"1966";cover.append(coverLabel,coverMark);
 const identity=document.createElement("div");identity.className="channel-identity";
 const avatar=document.createElement("div");avatar.className="channel-avatar";avatar.setAttribute("aria-hidden","true");if(!isGuidance){const logo=document.createElement("img");logo.src="./public/images/identity/school-channel-badge.jpg";logo.alt="شعار القناة المدرسية";logo.loading="eager";avatar.append(logo)}else avatar.textContent=config.avatar;
 const identityText=document.createElement("div");identityText.className="channel-identity-text";
 const name=document.createElement("h3");name.textContent=config.name;
 const subtitle=document.createElement("p");subtitle.textContent=config.subtitle;
 identityText.append(name,subtitle);identity.append(avatar,identityText);
 const about=document.createElement("p");about.className="channel-about";about.textContent=config.description;
 const stats=document.createElement("div");stats.className="channel-stats";
 const count=document.createElement("b");count.textContent="…";
 const countLabel=document.createElement("span");countLabel.textContent="منشور";
 const online=document.createElement("span");online.className="channel-readonly";online.textContent="قناة إعلانات";
 stats.append(count,countLabel,document.createTextNode(" · "),online);
 const tools=document.createElement("div");tools.className="channel-toolbar channel-telegram-toolbar";
 const search=document.createElement("input");search.className="channel-search";search.type="search";search.placeholder="ابحث داخل القناة…";search.setAttribute("aria-label","البحث في منشورات القناة");
 const refresh=document.createElement("button");refresh.type="button";refresh.className="channel-refresh";refresh.textContent="تحديث ↻";refresh.setAttribute("aria-label","تحديث منشورات القناة");
 tools.append(search,refresh);
 const pinned=document.createElement("div");pinned.className="channel-pinned";pinned.hidden=true;
 const pinnedLabel=document.createElement("span");pinnedLabel.className="channel-pinned-label";pinnedLabel.textContent="مثبّت";const pinnedText=document.createElement("b");pinned.append(pinnedLabel,pinnedText);
 const feed=document.createElement("div");feed.className="channel-feed channel-telegram-feed";feed.setAttribute("aria-live","polite");
 shell.append(cover,identity,about,stats,tools,pinned,feed);content.append(shell);
 let allRecords=[];
 const dateOf=x=>x.publishedAt||x.created_at||x.updated_at||x.updatedAt||x.createdAt||null;
 const isPinned=x=>x.pinned===true||x.is_pinned===true||x.isPinned===true||x.pinned_at!=null;
 function renderFeed(){
  const query=search.value.trim().toLocaleLowerCase("ar");
  const visible=allRecords.filter(x=>!query||[x.title,x.body,x.text,x.message,x.teacher_name,x.subject,x.grade,x._label].some(v=>String(v||"").toLocaleLowerCase("ar").includes(query)));
  feed.replaceChildren();count.textContent=String(allRecords.length);
  const pins=allRecords.filter(isPinned);
  pinned.hidden=!pins.length;
  pinnedText.textContent=pins.length?(pins[0].title||pins[0].body||"منشور مهم"):"";
  if(!visible.length){
   const empty=document.createElement("div");empty.className="channel-state channel-empty";
   const heading=document.createElement("b");heading.textContent=query?"لا توجد نتائج مطابقة":"القناة جاهزة لاستقبال المنشورات";
   const message=document.createElement("p");message.textContent=query?"جرّب كلمة بحث أخرى.":isGuidance?"لم تُنشر إرشادات تربوية في هذه القناة بعد. ستظهر هنا فور اعتمادها ونشرها.":"لم تصدر منشورات في القناة المدرسية بعد. ستظهر الإعلانات الرسمية هنا عند نشرها.";
   empty.append(heading,message);feed.append(empty);return;
  }
  visible.forEach((post,index)=>{
   const card=document.createElement("article");card.className="channel-post channel-telegram-post";if(isPinned(post))card.classList.add("is-pinned");
   const head=document.createElement("div");head.className="channel-post-head";
   const author=document.createElement("div");author.className="channel-post-author";
   const authorMark=document.createElement("span");authorMark.className="channel-post-author-mark";authorMark.textContent=config.avatar;
   const authorName=document.createElement("b");authorName.textContent=post._author||config.subtitle;
   author.append(authorMark,authorName);head.append(author);
   const dateValue=dateOf(post);
   if(dateValue){const date=document.createElement("time");date.className="channel-post-date";const parsed=typeof dateValue==="number"?new Date(dateValue<1e12?dateValue*1000:dateValue):new Date(dateValue);if(!Number.isNaN(parsed.getTime())){date.dateTime=parsed.toISOString();date.textContent=new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(parsed);head.append(date)}}
   card.append(head);
   if(post._label){const type=document.createElement("span");type.className="channel-post-category";type.textContent=post._label;card.append(type)}
   if(isPinned(post)){const pin=document.createElement("span");pin.className="channel-post-pin";pin.textContent="📌 منشور مثبّت";card.append(pin)}
   if(post.title){const heading=document.createElement("h4");heading.className="channel-post-title";heading.textContent=String(post.title);card.append(heading)}
   const bodyText=post.body||post.text||post.message||post.description||"";
   if(bodyText){const body=document.createElement("p");body.className="channel-post-body";body.textContent=String(bodyText);card.append(body)}
   const meta=[post.teacher_name,post.grade,post.subject,post.audience==="all"?"جميع الطلبة":post.audience].filter(Boolean).join(" · ");
   if(meta){const m=document.createElement("small");m.className="channel-post-meta";m.textContent=meta;card.append(m)}
   const media=post.media_url||post.imageUrl||post.image_url||post.image||post.attachmentUrl||post.file_url||post.url;
   if(typeof media==="string"&&media){
    try{const url=new URL(media,location.href);if(["https:","http:"].includes(url.protocol)){
     const looksImage=/\.(?:png|jpe?g|webp|gif|avif)(?:$|\?)/i.test(url.href)||post.imageUrl||post.image_url||post.image||post.media_type==="image";
     if(looksImage){const img=document.createElement("img");img.className="channel-post-media";img.src=url.href;img.alt=post.title||"مرفق القناة";img.loading="lazy";img.decoding="async";img.addEventListener("error",()=>img.classList.add("media-load-error"),{once:true});card.append(img)}
     else{const link=document.createElement("a");link.className="channel-attachment";link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent="فتح المرفق ↗";card.append(link)}
    }}catch(_){}
   }
   const footer=document.createElement("div");footer.className="channel-post-footer";footer.textContent="إعدادية صلاح الدين للبنين";card.append(footer);
   feed.append(card);
  });
 }
 async function load(){
  refresh.disabled=true;refresh.textContent="جارٍ التحديث…";feed.replaceChildren();
  const loading=document.createElement("div");loading.className="channel-state";loading.textContent="جارٍ جلب آخر المنشورات…";feed.append(loading);
  try{
   const records=[],jobs=isGuidance?[
    schoolPortalPublicApi("guidance-public",{category:"guidance"}).then(r=>(r.posts||[]).map(x=>({...x,_label:"إرشاد تربوي",_author:config.subtitle,publishedAt:x.created_at||x.updated_at})))
   ]:[
    schoolPortalPublicApi("guidance-public",{category:"school"}).then(r=>(r.posts||[]).map(x=>({...x,_label:"توجيهات الإدارة",_author:"إدارة المدرسة",publishedAt:x.created_at||x.updated_at}))),
    schoolPortalPublicApi("teacher-announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_label:"إعلان مدرس",_author:x.teacher_name||"الكادر التدريسي",publishedAt:x.created_at||x.updated_at}))),
    schoolPortalPublicApi("announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_label:({urgent:"تنبيه عاجل",event:"فعالية مدرسية",academic:"إعلان دراسي",notice:"تبليغ عام"})[x.announcement_type]||"تبليغ مدرسي",_author:"إدارة المدرسة",publishedAt:x.created_at||x.updated_at})))
   ];
   const results=await Promise.allSettled(jobs);let failed=0;
   results.forEach(r=>{if(r.status==="fulfilled")records.push(...r.value);else failed++});
   // Keep the existing locally published counselor posts available as a fallback.
   if(isGuidance)adminRead("guidance").filter(x=>x.status==="published").forEach(x=>records.push({...x,id:"local-"+x.id,_label:"إرشاد تربوي",_author:config.subtitle,publishedAt:x.updatedAt||x.createdAt}));
   const unique=new Map();records.forEach(x=>{const key=String(x.id||[x.title,x.body,dateOf(x)].join("|"));if(!unique.has(key))unique.set(key,x)});
   allRecords=[...unique.values()].sort((a,b)=>Number(isPinned(b))-Number(isPinned(a))||new Date(dateOf(b)||0)-new Date(dateOf(a)||0));
   renderFeed();
   if(failed===jobs.length&&!allRecords.length){feed.replaceChildren();const err=document.createElement("div");err.className="channel-state channel-error";err.textContent="تعذر الاتصال بخدمة القناة حالياً. حاول التحديث بعد قليل.";feed.append(err)}
   if(failed>0&&allRecords.length){const note=document.createElement("small");note.className="channel-load-note";note.textContent="تم عرض المنشورات المتاحة؛ تعذر تحميل بعض المصادر.";feed.append(note)}
  }catch(error){feed.replaceChildren();const failed=document.createElement("div");failed.className="channel-state channel-error";failed.textContent="تعذر تحميل منشورات القناة حالياً. حاول التحديث بعد قليل.";feed.append(failed);console.warn("[School channels]",error)}
  finally{refresh.disabled=false;refresh.textContent="تحديث ↻"}
 }
 search.addEventListener("input",renderFeed);refresh.addEventListener("click",load);load();
}

async function renderMemoriesGallery(){
 const panel=adminNode("section","memories-gallery"),intro=adminNode("div","memories-gallery-intro");
 intro.append(adminNode("span","memories-gallery-kicker","أرشيف اللحظات المدرسية"),adminNode("h3","","صور تخلّد فعاليات المدرسة"),adminNode("p","","صور المناسبات والأنشطة المدرسية المعتمدة للنشر."));
 panel.append(intro);
 const grid=adminNode("div","memories-gallery-grid");grid.append(adminNode("p","memories-gallery-empty","جارٍ تحميل الصور…"));
 const items=[];
 try{
  const result=await schoolPortalPublicApi("memories-public");
  (result.memories||[]).forEach(item=>items.push({...item,id:"supabase-"+item.id,imageUrl:item.media_url,publishedAt:item.created_at||item.updated_at}));
 }catch(error){console.warn("[School memories] Supabase gallery unavailable:",error);}
 // Legacy gallery disabled: never import photos from the previous website.
  items.sort((a,b)=>new Date(b.publishedAt||b.updatedAt||b.createdAt||0)-new Date(a.publishedAt||a.updatedAt||a.createdAt||0));
 grid.replaceChildren();
 if(!items.length)grid.append(adminNode("div","memories-gallery-empty","لا توجد صور منشورة حالياً. ستظهر هنا الصور التي تعتمدها إدارة المدرسة."));
 items.forEach(item=>grid.append(createMemoryCard(item)));
 const refresh=adminNode("button","admin-action-secondary memories-refresh","تحديث المعرض ↻");refresh.type="button";refresh.addEventListener("click",()=>{content.replaceChildren();renderMemoriesGallery();});
 panel.append(grid,refresh);content.append(panel);
}
function createMemoryCard(item){
 const card=adminNode("article","memory-card");
 const image=adminNode("img","memory-card-image");image.src=item.imageUrl||item.image;image.alt=String(item.title||"صورة تذكارية للمدرسة");image.loading="lazy";image.decoding="async";card.append(image);
 const body=adminNode("div","memory-card-body");body.append(adminNode("b","",String(item.title||"فعالية مدرسية")));
 if(item.body||item.description)body.append(adminNode("p","",String(item.body||item.description)));
 const time=item.publishedAt||item.createdAt||item.updatedAt;
 if(time){const date=adminNode("small","",new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium"}).format(new Date(typeof time==="number"&&time<1e12?time*1000:time)));body.append(date);}
 card.append(body);return card;
}
async function renderBroadcast(){
 const panel=document.createElement("section");panel.className="broadcast-panel";
 const banner=document.createElement("div");banner.className="broadcast-banner";
 const live=document.createElement("span");live.className="broadcast-live";live.textContent="رسائل الإدارة";
 const symbol=document.createElement("span");symbol.className="broadcast-symbol";symbol.textContent="◉";symbol.setAttribute("aria-hidden","true");
 const heading=document.createElement("h3");heading.textContent="البث المباشر";
 const sub=document.createElement("p");sub.textContent="الرسالة الرسمية التي تنشرها إدارة المدرسة تظهر هنا مباشرة.";
 banner.append(live,symbol,heading,sub);
 const feed=adminNode("div","broadcast-feed");feed.append(adminNode("p","broadcast-waiting","جارٍ تحميل رسالة الإدارة…"));
 const refresh=adminNode("button","admin-action-secondary broadcast-refresh","تحديث ↻");refresh.type="button";
 panel.append(banner,refresh,feed);content.append(panel);
 async function load(){refresh.disabled=true;feed.replaceChildren(adminNode("p","broadcast-waiting","جارٍ تحميل رسالة الإدارة…"));
  try{const result=await schoolLiveApi("broadcast-public"),item=result.broadcast;feed.replaceChildren();
   const message=typeof item?.message==="string"?item.message.trim():"";
   if(!item||!message){feed.append(adminNode("div","broadcast-message broadcast-waiting","لا توجد رسالة مباشرة منشورة حالياً."));return}
   const card=adminNode("article","broadcast-message");
   card.append(adminNode("div","broadcast-message-meta","رسالة مباشرة من إدارة المدرسة"),adminNode("h4","",item.title||"تنبيه الإدارة"),adminNode("p","",message));
   if(item.updated_at){const d=new Date(item.updated_at);if(!Number.isNaN(d.getTime()))card.append(adminNode("time","",new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(d)))}
   feed.append(card);
  }catch(error){feed.replaceChildren(adminNode("p","broadcast-waiting",error.message||"تعذر تحميل رسالة البث حالياً."));}
  finally{refresh.disabled=false}
 }
 refresh.addEventListener("click",load);load();
}
async function renderNotificationCenter(){
 const panel=adminNode("section","notification-center"),toolbar=adminNode("div","notification-toolbar");
 const status=adminNode("p","notification-status","آخر التوجيهات والتنبيهات المنشورة من المدرسة.");
 const refresh=adminNode("button","admin-action-secondary","تحديث الإشعارات ↻");refresh.type="button";
 const feed=adminNode("div","notification-feed");toolbar.append(refresh);panel.append(toolbar,status,feed);content.append(panel);
 async function load(){
  refresh.disabled=true;feed.replaceChildren(adminNode("p","notification-empty","جارٍ تحميل آخر الإشعارات…"));
  const jobs=[
   schoolPortalPublicApi("guidance-public",{category:"school"}).then(r=>(r.posts||[]).map(x=>({...x,_type:"توجيهات الإدارة",_date:x.created_at||x.updated_at}))),
   schoolPortalPublicApi("teacher-announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_type:"إعلان مدرس",_date:x.created_at||x.updated_at}))),
   schoolPortalPublicApi("announcements-public").then(r=>(r.announcements||[]).map(x=>({...x,_type:({urgent:"تنبيه عاجل",event:"فعالية مدرسية",academic:"إعلان دراسي",notice:"تبليغ عام"})[x.announcement_type]||"تبليغ عام",_date:x.created_at||x.updated_at}))),
   schoolLiveApi("broadcast-public").then(r=>{const x=r.broadcast;if(!x||!String(x.message||"").trim())return [];return [{title:x.title||"تنبيه الإدارة",body:x.message,_type:"رسالة مباشرة من الإدارة",_date:x.updated_at||x.created_at}]})
  ];
  const results=await Promise.allSettled(jobs),items=[];let failed=0;
  results.forEach(r=>{if(r.status==="fulfilled")items.push(...r.value);else failed++});
  items.sort((a,b)=>new Date(b._date||0)-new Date(a._date||0));feed.replaceChildren();
  if(!items.length)feed.append(adminNode("div","notification-empty",failed===jobs.length?"تعذر الاتصال بخدمات الإشعارات حالياً. حاول التحديث لاحقاً.":"لا توجد إشعارات منشورة حالياً."));
  items.forEach(item=>{
   const card=adminNode("article","notification-card"),meta=adminNode("div","notification-meta");
   meta.append(adminNode("span","notification-type",item._type));
   if(item._date){const d=new Date(item._date);if(!Number.isNaN(d.getTime()))meta.append(adminNode("time","",new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(d)))}
   card.append(meta,adminNode("h3","",item.title||"إشعار مدرسي"));
   const body=String(item.body||item.description||"").trim();if(body)card.append(adminNode("p","",body));
   const image=item.media_url||item.image_url||item.image;
   if(typeof image==="string"&&/^https:\/\//i.test(image)){const img=adminNode("img","notification-image");img.src=image;img.alt=item.title||"مرفق إشعار";img.loading="lazy";card.append(img)}
   feed.append(card);
  });
  status.textContent=failed?"تم تحميل المتاح من الإشعارات؛ تعذر تحميل بعض المصادر.":"تم تحديث مركز الإشعارات.";
  refresh.disabled=false;
 }
 refresh.addEventListener("click",load);load();
}
let adminSessionToken="";
let adminSessionActive=false;

async function schoolPortalPublicApi(action,fields={}) {
 const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;
 if(!cfg?.url||!cfg?.publishableKey||!cfg?.functions?.publicPortal)throw new Error("إعداد خدمة المدرسة غير متوفر.");
 const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.publicPortal,{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey},body:JSON.stringify({action,...fields})});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.error||"تعذر تنفيذ الطلب.");
 return data;
}

async function schoolLiveApi(action,fields={}){
 const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;
 if(!cfg?.url||!cfg?.publishableKey||!cfg?.functions?.liveService)throw new Error("خدمة البث والجداول غير مهيأة.");
 const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.liveService,{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey},body:JSON.stringify({action,session:adminSessionToken,...fields})});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.error||"تعذر تنفيذ العملية.");
 return data;
}

async function adminGatewayApi(action,fields={}) {
 const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;
 if(!cfg?.url||!cfg?.publishableKey||!cfg?.functions?.adminGateway)throw new Error("إعداد بوابة الإدارة غير متوفر.");
 const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.adminGateway,{method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey},body:JSON.stringify({action,session:adminSessionToken,...fields})});
 const data=await response.json().catch(()=>({}));
 if(!response.ok||!data.ok)throw new Error(data.error||"تعذر إتمام عملية الرفع.");
 return data;
}
async function uploadAdminImage(file,category) {
 if(!file||!/^image\/(jpeg|png|webp)$/.test(file.type))throw new Error("اختر صورة JPG أو PNG أو WebP.");
 if(file.size>12*1024*1024)throw new Error("حجم الصورة يجب ألا يتجاوز 12 ميغابايت.");
 const client=window.schoolBackend?.supabase;
 if(!client)throw new Error("خدمة التخزين غير متصلة.");
 const ticket=await adminGatewayApi("create-upload-url",{grade:"school",category,fileName:file.name,contentType:file.type,size:file.size});
 const {error}=await client.storage.from(ticket.bucket).uploadToSignedUrl(ticket.path,ticket.token,file);
 if(error)throw error;
 const {data}=client.storage.from(ticket.bucket).getPublicUrl(ticket.path);
 if(!data?.publicUrl)throw new Error("تعذر إنشاء رابط عرض الصورة.");
 return {path:ticket.path,url:data.publicUrl};
}

async function adminApi(action,fields={}){
 const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;
 if(!cfg?.url||!cfg?.publishableKey)throw new Error("إعداد الاتصال غير متوفر");
 const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.publicPortal,{
  method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.publishableKey,"Authorization":"Bearer "+cfg.publishableKey},
  body:JSON.stringify({action,session:adminSessionToken,...fields})
 });
 const data=await response.json().catch(()=>({error:"استجابة غير مفهومة"}));
 if(!response.ok)throw new Error(data.error||"تعذر تنفيذ العملية");
 return data;
}
function renderStudentRegistration(){
 const KEY="salahaldin_student_identity_v1";
 const read=()=>{try{return JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){return null}};
 const shell=adminNode("section","student-identity-shell");
 function paintStudentFigure(el){el.innerHTML="<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\"><defs><linearGradient id=\"portraitSkin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e9b995\"/><stop offset=\"1\" stop-color=\"#c98d6d\"/></linearGradient><linearGradient id=\"portraitHair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#26384e\"/><stop offset=\"1\" stop-color=\"#101c2b\"/></linearGradient><linearGradient id=\"portraitShirt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#e9edf1\"/></linearGradient></defs><circle cx=\"50\" cy=\"50\" r=\"49\" fill=\"#f4f0e8\"/><path d=\"M17 96c2-18 14-29 33-29s31 11 33 29\" fill=\"url(#portraitShirt)\" stroke=\"#dce1e6\" stroke-width=\"1.5\"/><path d=\"M35 68l15 13 15-13 8 6-8 22H35l-8-22z\" fill=\"#fff\" stroke=\"#dce1e6\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M45 68l5 7 5-7-2-4h-6z\" fill=\"#8b1725\"/><path d=\"M50 75l-5 6 5 13 5-13z\" fill=\"#8b1725\"/><path d=\"M43 58h14v12l-7 7-7-7z\" fill=\"url(#portraitSkin)\"/><path d=\"M32 36c0-16 8-25 19-25s19 9 19 25v10c0 14-8 23-19 23s-19-9-19-23z\" fill=\"url(#portraitSkin)\"/><path d=\"M29 38c-1-17 7-28 22-28 14 0 22 10 21 26l-5-2-3-8-5 5-9-7-8 7-8 2-1 7z\" fill=\"url(#portraitHair)\"/><path d=\"M30 34c-4 5-5 12-3 19l4 5 2-15zM70 34c4 5 5 12 3 19l-4 5-2-15z\" fill=\"#1a293b\"/><path d=\"M38 42c2-2 5-3 8-2M55 40c3-1 6 0 8 2\" fill=\"none\" stroke=\"#50372f\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M39 47c1.5-1.5 3.5-1.5 5 0M57 47c1.5-1.5 3.5-1.5 5 0\" fill=\"none\" stroke=\"#273342\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M50 47l-1.5 7 3 1\" fill=\"none\" stroke=\"#b77c60\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 59c3 3 9 3 12 0\" fill=\"none\" stroke=\"#8d5147\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M35 34l4-6 5 2 6-6 6 5 6-2 4 6\" fill=\"none\" stroke=\"#526176\" stroke-width=\"1.1\" opacity=\".55\" stroke-linecap=\"round\"/></svg>";el.setAttribute("aria-hidden","true")};;
 function showCard(profile){
  shell.replaceChildren();
  const card=adminNode("article","student-id-card");
  const top=adminNode("div","student-id-top");
  const emblem=adminNode("div","student-id-emblem");paintStudentFigure(emblem);
  const school=adminNode("div","student-id-school");
  school.append(adminNode("b","","إعدادية صلاح الدين للبنين"),adminNode("small","","بطاقة الهوية الطلابية الرقمية"));
  top.append(emblem,school,adminNode("span","student-id-star","✦"));
  const body=adminNode("div","student-id-body");
  const avatar=adminNode("div","student-id-avatar");paintStudentFigure(avatar);
  const details=adminNode("div","student-id-details");
  details.append(adminNode("span","student-id-label","أهلاً بك في مجتمع المدرسة"),adminNode("h3","",profile.name),adminNode("p","","طالب · "+profile.grade+" · الشعبة "+profile.section));
  body.append(avatar,details);
  const foot=adminNode("div","student-id-footer");
  foot.append(adminNode("span","","هويتك داخل التطبيق"),adminNode("span","","عضوية شخصية"));
  card.append(top,body,foot);
  const note=adminNode("p","student-id-note","هذه بطاقة تعريف داخل التطبيق، وليست وثيقة مدرسية رسمية أو إثباتاً معتمداً.");
  const actions=adminNode("div","student-identity-actions");
  const edit=adminNode("button","admin-action-primary","تعديل الهوية");edit.type="button";edit.addEventListener("click",()=>showForm(profile));
  const guest=adminNode("button","admin-action-secondary","متابعة إلى التطبيق");guest.type="button";guest.addEventListener("click",()=>document.querySelector("#close-sheet")?.click());
  actions.append(edit,guest);shell.append(card,note,actions);
 }
 function showForm(existing=null){
  shell.replaceChildren();
  const intro=adminNode("div","student-identity-intro");
  intro.append(adminNode("span","student-identity-kicker","مساحتك المدرسية"),adminNode("h3","","اصنع هويتك داخل المدرسة"),adminNode("p","","بطاقة أنيقة تحمل اسمك وصفك وشعبتك، وترافقك داخل التطبيق."));
  const start=adminNode("button","student-register-cta","سجّل الآن وأنشئ هويتك الطلابية");
  start.type="button";
  const form=adminNode("form","admin-editor-form student-identity-form");

  const nameLabel=adminNode("label","admin-field-label","الاسم الذي يظهر على هويتك");
  const name=document.createElement("input");name.required=true;name.maxLength=100;name.autocomplete="name";name.placeholder="اكتب اسمك";name.value=existing?.name||"";nameLabel.append(name);
  const gradeLabel=adminNode("label","admin-field-label","الصف");
  const grade=document.createElement("select");
  [["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});
  if(existing?.grade)grade.value=existing.grade;gradeLabel.append(grade);
  const sectionLabel=adminNode("label","admin-field-label","الشعبة");
  const section=document.createElement("input");section.required=true;section.maxLength=20;section.placeholder="مثال: أ";section.value=existing?.section||"";sectionLabel.append(section);
  const save=adminNode("button","admin-action-primary","تأكيد التسجيل وإنشاء هويتي");save.type="submit";
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(nameLabel,gradeLabel,sectionLabel,save,feedback);
  start.addEventListener("click",()=>{name.focus();form.scrollIntoView({behavior:"smooth",block:"center"})});

  form.addEventListener("submit",e=>{e.preventDefault();const profile={name:name.value.trim(),grade:grade.value,section:section.value.trim(),createdAt:existing?.createdAt||new Date().toISOString()};if(profile.name.length<2||!profile.section){feedback.textContent="أكمل الاسم والشعبة حتى نصمم هويتك.";return}try{localStorage.setItem(KEY,JSON.stringify(profile));showCard(profile)}catch(_){feedback.textContent="تعذر حفظ الهوية على هذا الجهاز."}});
  const actions=adminNode("div","student-identity-actions");
  const skip=adminNode("button","admin-action-secondary","تخطي ومتابعة كزائر");skip.type="button";skip.addEventListener("click",()=>document.querySelector("#close-sheet")?.click());
  actions.append(skip);
  shell.append(intro,start,form,actions);
 }
 const saved=read();if(saved?.name&&saved?.grade&&saved?.section)showCard(saved);else showForm();
 content.append(shell);
}

async function renderAdminInbox(kind,root){
 const isCorrespondence=kind==="messages",action=isCorrespondence?"admin-list-correspondence":"admin-list-requests";
 const rowsNode=adminNode("div","admin-cloud-list","جارٍ تحميل البيانات الآمنة…");root.append(rowsNode);
 try{
  const data=await adminApi(action),rows=isCorrespondence?(data.correspondence||[]):(data.requests||[]);
  rowsNode.replaceChildren();
  if(!rows.length){rowsNode.append(adminNode("p","admin-empty","لا توجد "+(isCorrespondence?"مراسلات":"طلبات")+" واردة حالياً."));return}
  rows.forEach(item=>{
   const card=adminNode("article","admin-cloud-item");
   card.append(adminNode("h4","",item.sender_name||item.applicant_name||"مراسلة"),adminNode("small","",item.tracking_code+" · "+(item.created_at||"").slice(0,10)));
   card.append(adminNode("p","",item.details||""));
   if(item.contact_phone)card.append(adminNode("p","", "هاتف التواصل: "+item.contact_phone));
   const form=adminNode("form","admin-cloud-update");
   const statusLabel=adminNode("label","admin-field-label","حالة المعاملة");
   const status=document.createElement("select");
   const choices=isCorrespondence?[["pending","قيد الانتظار"],["in_review","قيد المراجعة"],["needs_info","تحتاج معلومات"],["answered","تم الرد"],["closed","مغلقة"]]:[["pending","قيد الانتظار"],["in_review","قيد المراجعة"],["needs_info","تحتاج معلومات"],["approved","مقبولة"],["rejected","مرفوضة"],["completed","مكتملة"]];
   choices.forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;status.append(o)});status.value=item.status||"pending";statusLabel.append(status);
   const publicLabel=adminNode("label","admin-field-label","الرد الظاهر لصاحب المعاملة");
   const publicText=document.createElement("textarea");publicText.rows=3;publicText.maxLength=1000;publicText.value=item.public_message||"";publicLabel.append(publicText);
   const noteLabel=adminNode("label","admin-field-label","ملاحظة داخلية للإدارة (لا تظهر للمستخدم)");
   const note=document.createElement("textarea");note.rows=2;note.maxLength=4000;note.value=item.admin_note||"";noteLabel.append(note);
   const save=adminNode("button","admin-action-primary","حفظ التحديث");save.type="submit";
   const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
   form.append(statusLabel,publicLabel,noteLabel,save,feedback);
   form.addEventListener("submit",async e=>{e.preventDefault();save.disabled=true;feedback.textContent="جارٍ الحفظ…";
    try{const fields={id:item.id,status:status.value,publicMessage:publicText.value,adminNote:note.value};
     if(isCorrespondence)await adminApi("admin-update-correspondence",fields);
     else await adminApi("admin-update-request",{...fields,applicantName:item.applicant_name,contactPhone:item.contact_phone||"",requestType:item.request_type,details:item.details});
     feedback.textContent="تم حفظ التحديث على الخادم.";card.dataset.status=status.value;
    }catch(err){feedback.textContent=err.message||"تعذر الحفظ."}finally{save.disabled=false}
   });
   card.append(form);rowsNode.append(card);
  });
 }catch(err){rowsNode.replaceChildren(adminNode("p","admin-error",err.message||"تعذر تحميل صندوق الوارد. سجل دخول المدير من جديد."))}
}

const adminModules=[
 {id:"schoolChannel",title:"إدارة القناة المدرسية",desc:"إدارة التوجيهات وإعلانات المدرسين والتبليغات بأمر واحد",icon:"◉"},
 {id:"staffDirectory",title:"دليل الكادر التدريسي",desc:"إضافة أسماء الإدارة والمدرسين والمواد واعتمادها",icon:"♙"},
 {id:"identity",title:"هوية المدرسة المعتمدة",desc:"عرض الشعار والهوية الرسمية للمدرسة",icon:"◇"},
 
 
 {id:"guidance",title:"المرشد التربوي",desc:"إرشادات وصور المرشد التربوي",icon:"✧"},
 {id:"requests",title:"طلبات الإدارة",desc:"صندوق الطلبات السحابي وتحديثاتها",icon:"▤"},
 {id:"messages",title:"مراسلات الإدارة",desc:"صندوق المراسلات السري المتصل",icon:"✉"},
 {id:"resources",title:"الموارد الدراسية",desc:"كتب وملازم وأسئلة ومختبرات",icon:"▥"},
 {id:"schedules",title:"جدول الحصص",desc:"إدارة الحصص النصية حسب الصف والشعبة",icon:"▦"},
 {id:"scheduleImages",title:"صور الجداول الصفية",desc:"رفع صورة جدول كل شعب الصف من الهاتف ونشرها",icon:"▧"},
 {id:"liveBroadcast",title:"البث المباشر",desc:"نشر رسالة عاجلة وإيقافها أو حذفها",icon:"◉"},
 {id:"calendar",title:"التقويم والفعاليات",desc:"إضافة مواعيد الامتحانات والعطل والفعاليات",icon:"◷"},
 {id:"archive",title:"الأرشيف",desc:"إدارة عناصر الأرشيف",icon:"▧"},
 {id:"studentVisits",title:"سجل دخول الطلاب",desc:"متابعة زيارات الهويات الطلابية المسجلة",icon:"◷"},

 {id:"reports",title:"التقارير والأدوات",desc:"ملخص نشاط الإدارة",icon:"▤"},
 {id:"memories",title:"الصور التذكارية",desc:"إضافة صور المناسبات واعتمادها للمعرض",icon:"▧"},{id:"system",title:"تغيير رمز الإدارة",desc:"تحديث رمز الدخول من داخل اللوحة",icon:"⚙"}
];
const ADMIN_STORE_PREFIX="salahaldin_admin_";
function adminRead(id){try{return JSON.parse(localStorage.getItem(ADMIN_STORE_PREFIX+id)||"[]")}catch(_){return []}}
function adminWrite(id,items){localStorage.setItem(ADMIN_STORE_PREFIX+id,JSON.stringify(items))}

async function renderSchoolCalendar(){
 const shell=adminNode("section","published-collection");shell.append(adminNode("h3","","التقويم والفعاليات"));
 const list=adminNode("div","admin-records");list.append(adminNode("p","admin-empty-state","جارٍ تحميل المواعيد…"));shell.append(list);content.append(shell);
 try{const result=await schoolPortalPublicApi("calendar-public"),events=result.events||[];list.replaceChildren();
  if(!events.length){list.append(adminNode("p","memories-gallery-empty","لا توجد مواعيد منشورة حالياً."));return}
  const labels={exam:"امتحان",holiday:"عطلة",event:"فعالية",meeting:"اجتماع",other:"موعد"};
  events.forEach(item=>{const card=adminNode("article","published-item");card.append(adminNode("b","",item.title),adminNode("small","",labels[item.event_type]||"موعد"));
   if(item.description)card.append(adminNode("p","",item.description));
   const d=new Date(item.starts_at);if(!Number.isNaN(d.getTime()))card.append(adminNode("time","",new Intl.DateTimeFormat("ar-IQ",item.all_day?{dateStyle:"full"}:{dateStyle:"full",timeStyle:"short"}).format(d)));
   list.append(card)});
 }catch(err){list.replaceChildren(adminNode("p","admin-error",err.message||"تعذر تحميل التقويم."))}
}
async function renderSchoolSchedule(){
 const shell=adminNode("section","published-collection");shell.append(adminNode("h3","","جدول الدروس"));
 const controls=adminNode("div","admin-record-actions"),grade=document.createElement("select"),section=document.createElement("select");
 [["","كل الصفوف"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});
 [["","كل الشعب"],["أ","أ"],["ب","ب"],["ج","ج"],["د","د"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;section.append(o)});
 controls.append(grade,section);
 const refresh=adminNode("button","channel-refresh","تحديث الجداول ↻");refresh.type="button";controls.append(refresh);
 const list=adminNode("div","admin-records");list.append(adminNode("p","admin-empty-state","جارٍ تحميل الجداول المنشورة…"));shell.append(controls,list);content.append(shell);
 let rows=[],scheduleImages=[];
 async function loadData(){
  refresh.disabled=true;refresh.textContent="جارٍ التحديث…";
  try{const result=await schoolPortalPublicApi("class-schedule-public");rows=result.schedules||[]}catch(err){console.warn("[Text schedule]",err);rows=[]}
  try{const media=await schoolLiveApi("schedule-images-public");scheduleImages=media.images||[]}catch(err){console.warn("[Schedule images]",err);scheduleImages=[]}
  refresh.disabled=false;refresh.textContent="تحديث الجداول ↻";draw();
 }
 function draw(){
  list.replaceChildren();
  const filtered=rows.filter(x=>(!grade.value||x.grade===grade.value)&&(!section.value||x.section===section.value));
  if(filtered.length){
   const days=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"],grouped=new Map();
   filtered.forEach(x=>{const k=x.grade+"|"+x.section+"|"+x.weekday;if(!grouped.has(k))grouped.set(k,[]);grouped.get(k).push(x)});
   grouped.forEach((items,k)=>{const [g,sec,day]=k.split("|"),card=adminNode("article","published-item");card.append(adminNode("b","",g+" · الشعبة "+sec+" · "+(days[Number(day)]||"")));
    items.forEach(x=>{const row=adminNode("p","",x.period_no+". "+x.subject+(x.teacher?" · "+x.teacher:"")+(x.room?" · "+x.room:""));if(x.starts_at)row.textContent+=" · "+String(x.starts_at).slice(0,5);card.append(row)});list.append(card)});
  }
  const imageItems=scheduleImages.filter(x=>!grade.value||x.grade===grade.value);
  if(imageItems.length){
   list.append(adminNode("h3","schedule-images-heading","صور الجداول الصفية المنشورة"));
   imageItems.forEach(item=>{
    const card=adminNode("article","schedule-image-public-card");
    card.append(adminNode("b","",item.grade+" · "+(item.title||"جدول الحصص")+" · جميع الشعب"));
    const img=adminNode("img","schedule-image-public");img.alt=item.grade+" · "+(item.title||"جدول الحصص")+" لجميع الشعب";img.loading="eager";img.decoding="async";
    img.addEventListener("error",()=>{img.hidden=true;card.append(adminNode("p","admin-error","تعذر تحميل ملف الصورة. أعد تحديث الجداول أو تواصل مع الإدارة."))},{once:true});
    img.addEventListener("load",()=>{img.hidden=false},{once:true});
    img.src=item.media_url;
    const open=adminNode("a","contact-link","فتح صورة الجدول بالحجم الكامل ↗");open.href=item.media_url;open.target="_blank";open.rel="noopener noreferrer";
    card.append(img,open);list.append(card);
   });
  }
  if(!filtered.length&&!imageItems.length)list.append(adminNode("p","memories-gallery-empty","لا توجد جداول منشورة لهذا الاختيار حالياً."));
  else if(!filtered.length&&imageItems.length)list.append(adminNode("p","memories-gallery-empty","تظهر صور الجداول أعلاه، وهي تشمل جميع شعب الصف."));
 }
 grade.addEventListener("change",draw);section.addEventListener("change",draw);
 refresh.addEventListener("click",loadData);
 loadData();
}
async function renderCloudAdminCollection(id,root){
 const cfg={
  resources:{title:"الموارد الدراسية",list:"library-admin-list",save:"library-save",del:"library-delete",array:"items"},
  archive:{title:"أرشيف المدرسة",list:"archive-admin-list",save:"archive-save",del:"archive-delete",array:"documents"},
  schedules:{title:"جدول الحصص",list:"class-schedule-admin-list",save:"class-schedule-save",del:"class-schedule-delete",array:"schedules"},
  calendar:{title:"التقويم والفعاليات",list:"calendar-admin-list",save:"calendar-save",del:"calendar-delete",array:"events"}
 }[id];
 if(!cfg)return false;
 let editing=null;const form=adminNode("form","admin-editor-form"),fields={};
 function field(key,label,type="text",required=false){const wrap=adminNode("label","admin-field-label",label),el=document.createElement(type==="textarea"?"textarea":"input");if(type!=="textarea")el.type=type;el.required=required;if(type==="textarea")el.rows=3;wrap.append(el);form.append(wrap);fields[key]=el;return el}
 function select(key,label,options){const wrap=adminNode("label","admin-field-label",label),el=document.createElement("select");options.forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;el.append(o)});wrap.append(el);form.append(wrap);fields[key]=el;return el}
 const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
 const publish=select("isPublished","حالة النشر",[["false","مسودة"],["true","منشور للطلاب"]]);
 if(id==="resources"){field("title","عنوان المورد","text",true);field("stage","المرحلة / الصف");field("subject","المادة");field("description","وصف مختصر","textarea");field("externalUrl","رابط الملف (اختياري، يبدأ بـ https)","url")}
 if(id==="archive"){field("title","عنوان الوثيقة","text",true);select("documentType","نوع الوثيقة",[["other","أخرى"],["circular","تعميم"],["decision","قرار"],["record","سجل"],["report","تقرير"],["form","استمارة"]]);field("referenceNumber","رقم الوثيقة");field("documentDate","تاريخ الوثيقة","date");field("notes","ملاحظات","textarea")}
 if(id==="calendar"){field("title","عنوان الموعد","text",true);field("description","التفاصيل","textarea");select("eventType","نوع الموعد",[["exam","امتحان"],["holiday","عطلة"],["event","فعالية"],["meeting","اجتماع"],["other","موعد آخر"]]);field("startsAt","تاريخ ووقت البداية","datetime-local",true);field("endsAt","تاريخ ووقت النهاية","datetime-local");select("allDay","طبيعة الموعد",[["false","وقت محدد"],["true","طوال اليوم"]]);}
 if(id==="schedules"){select("grade","الصف",[["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]]);select("section","الشعبة",[["أ","أ"],["ب","ب"],["ج","ج"],["د","د"]]);select("weekday","اليوم",[["0","الأحد"],["1","الاثنين"],["2","الثلاثاء"],["3","الأربعاء"],["4","الخميس"],["5","الجمعة"]]);select("periodNo","رقم الحصة",Array.from({length:10},(_,i)=>[String(i+1),String(i+1)]));field("subject","المادة","text",true);field("teacher","المدرس");field("room","القاعة");field("startsAt","وقت البداية","time");field("endsAt","وقت النهاية","time")}
 const save=adminNode("button","admin-action-primary","حفظ");save.type="submit";const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;form.append(save,cancel,feedback);
 const list=adminNode("div","admin-records");
 function reset(){editing=null;form.reset();save.textContent="حفظ";cancel.hidden=true;feedback.textContent=""}
 cancel.addEventListener("click",reset);
 function populate(item){editing=item.id;Object.keys(fields).forEach(k=>{const map={isPublished:"is_published",documentType:"document_type",referenceNumber:"reference_number",documentDate:"document_date",externalUrl:"external_url",periodNo:"period_no",startsAt:"starts_at",endsAt:"ends_at"};let v=item[map[k]||k];if(k==="startsAt"||k==="endsAt")v=v?(id==="calendar"?new Date(new Date(v).getTime()-new Date(v).getTimezoneOffset()*60000).toISOString().slice(0,16):String(v).slice(0,5)):"";if(k==="allDay")v=String(!!item.all_day);fields[k].value=v==null?"":String(v)});save.textContent="حفظ التعديلات";cancel.hidden=false;form.scrollIntoView({behavior:"smooth",block:"start"})}
 async function refresh(){list.replaceChildren(adminNode("p","admin-empty-state","جارٍ تحميل السجلات…"));try{const result=await adminApi(cfg.list);const items=result[cfg.array]||[];list.replaceChildren(adminNode("h4","","السجلات ("+items.length+")"));if(!items.length)list.append(adminNode("p","admin-empty-state","لا توجد سجلات بعد."));
  items.forEach(item=>{const card=adminNode("article","admin-record");card.append(adminNode("b","",item.title||item.subject||"حصة"),adminNode("small","",item.is_published?"منشور":"مسودة"));
   if(id==="resources")card.append(adminNode("p","",([item.stage,item.subject,item.description].filter(Boolean).join(" · "))));
   if(id==="archive")card.append(adminNode("p","",[item.document_type,item.reference_number,item.document_date].filter(Boolean).join(" · ")));
   if(id==="schedules")card.append(adminNode("p","",[item.grade,"الشعبة "+item.section,["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة"][item.weekday], "الحصة "+item.period_no,item.teacher].filter(Boolean).join(" · ")));
   if(id==="calendar"){card.append(adminNode("p","",[({exam:"امتحان",holiday:"عطلة",event:"فعالية",meeting:"اجتماع",other:"موعد"})[item.event_type]||"موعد",item.starts_at?new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(new Date(item.starts_at)):""].filter(Boolean).join(" · ")));if(item.description)card.append(adminNode("p","",item.description));}
   const actions=adminNode("div","admin-record-actions"),edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>populate(item));
   const toggle=adminNode("button","admin-action-secondary",item.is_published?"إلغاء النشر":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi(cfg.save,{...payload(item),id:item.id,isPublished:!item.is_published});await refresh()}catch(e){feedback.textContent=e.message||"تعذر تغيير النشر."}finally{toggle.disabled=false}});
   const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف هذا السجل؟"))return;del.disabled=true;try{await adminApi(cfg.del,{id:item.id});if(editing===item.id)reset();await refresh()}catch(e){feedback.textContent=e.message||"تعذر الحذف."}finally{del.disabled=false}});
   actions.append(edit,toggle,del);card.append(actions);list.append(card)});
 }catch(e){list.replaceChildren(adminNode("p","admin-error",e.message||"تعذر تحميل السجلات."))}}
 function payload(item){if(id==="resources")return{title:item.title,stage:item.stage,subject:item.subject,description:item.description,externalUrl:item.external_url,isPublished:item.is_published};
  if(id==="archive")return{title:item.title,documentType:item.document_type,referenceNumber:item.reference_number,documentDate:item.document_date,notes:item.notes,isPublished:item.is_published};
  if(id==="schedules")return{grade:item.grade,section:item.section,weekday:item.weekday,periodNo:item.period_no,startsAt:item.starts_at,endsAt:item.ends_at,subject:item.subject,teacher:item.teacher,room:item.room,isPublished:item.is_published};
  return{title:item.title,description:item.description,eventType:item.event_type,startsAt:item.starts_at,endsAt:item.ends_at,allDay:item.all_day,isPublished:item.is_published}}
 form.addEventListener("submit",async e=>{e.preventDefault();save.disabled=true;feedback.textContent="جارٍ الحفظ…";const v=k=>fields[k]?.value?.trim()||"";
  const data={id:editing||undefined,isPublished:publish.value==="true"};
  if(id==="resources")Object.assign(data,{title:v("title"),stage:v("stage")||"عام",subject:v("subject")||"عام",description:v("description"),externalUrl:v("externalUrl")});
  if(id==="archive")Object.assign(data,{title:v("title"),documentType:v("documentType"),referenceNumber:v("referenceNumber"),documentDate:v("documentDate"),notes:v("notes")});
  if(id==="schedules")Object.assign(data,{grade:v("grade"),section:v("section"),weekday:Number(v("weekday")),periodNo:Number(v("periodNo")),subject:v("subject"),teacher:v("teacher"),room:v("room"),startsAt:v("startsAt"),endsAt:v("endsAt")});
  if(id==="calendar")Object.assign(data,{title:v("title"),description:v("description"),eventType:v("eventType"),startsAt:v("startsAt")?new Date(v("startsAt")).toISOString():"",endsAt:v("endsAt")?new Date(v("endsAt")).toISOString():"",allDay:v("allDay")==="true"});
  try{await adminApi(cfg.save,data);reset();feedback.textContent="تم حفظ السجل في قاعدة البيانات.";await refresh()}catch(err){feedback.textContent=err.message||"تعذر الحفظ."}finally{save.disabled=false}
 });
 root.append(form,list);refresh();return true;
}

async function renderPublishedCollection(id){
 const cfg={teachers:["إعلانات المدرسين","لا توجد إعلانات منشورة حالياً."],announcements:["التبليغات والإعلانات","لا توجد إعلانات منشورة حالياً."],resources:["الموارد الدراسية","لا توجد موارد منشورة حالياً."],schedules:["الجداول والموارد الصفية","لا توجد جداول منشورة حالياً."],archive:["أرشيف المدرسة","لا توجد مواد مؤرشفة منشورة حالياً."]},c=cfg[id]||["منشورات المدرسة","لا توجد منشورات حالياً."];
 const shell=adminNode("section","published-collection");shell.append(adminNode("h3","",c[0]));
 let items=adminRead(id).filter(x=>x.status==="published");
 if(id==="teachers"){
  try{
   const result=await schoolPortalPublicApi("teacher-announcements-public");
   items=(result.announcements||[]).map(x=>({...x,updatedAt:x.updated_at||x.created_at,body:x.body}));
  }catch(error){
   console.warn("[Teacher announcements] Cloud feed unavailable:",error);
   shell.append(adminNode("p","admin-error","تعذر تحميل إعلانات المدرسين حالياً."));content.append(shell);return;
  }
 }
 if(id==="announcements"){
  try{const result=await schoolPortalPublicApi("announcements-public");const cloud=(result.announcements||[]).map(x=>({...x,updatedAt:x.updated_at||x.created_at,body:x.body}));items=[...cloud,...items];}
  catch(error){console.warn("[School announcements] Supabase feed unavailable:",error);}
 }
 items.sort((x,y)=>new Date(y.updatedAt||y.updated_at||y.created_at||0)-new Date(x.updatedAt||x.updated_at||x.created_at||0));
 const db=window.schoolBackend&&window.schoolBackend.database;
 if(db&&id==="resources"){try{const snap=await db.ref("digitalLibrary").orderByChild("published").equalTo(true).limitToLast(100).once("value");snap.forEach(child=>{const x=child.val()||{};if(x.published===true)items.push({id:child.key,title:x.title||"مورد دراسي",body:[x.stage,x.subject].filter(Boolean).join(" · "),url:x.url||"",updatedAt:x.createdAt||0});});}catch(error){console.info("[School collections] Legacy digitalLibrary unavailable:",error);}}
 // Legacy teacher advertisements disabled: do not import old-site photos.
  if(id==="resources"||id==="archive"){
  try{const cloud=await schoolPortalPublicApi(id==="resources"?"library-public":"archive-public");items=id==="resources"?(cloud.items||[]):(cloud.documents||[]);}
  catch(error){console.warn("[School collection] Cloud feed unavailable:",error);shell.append(adminNode("p","admin-error","تعذر تحميل المحتوى المنشور حالياً."));content.append(shell);return;}
 }
 if(!items.length)shell.append(adminNode("div","memories-gallery-empty",c[1]));
 items.forEach(x=>{const card=adminNode("article","published-item");card.append(adminNode("b","",x.title||"عنصر منشور"));if(x.body||x.description||x.notes)card.append(adminNode("p","",x.body||x.description||x.notes));
  if(id==="archive"){const meta=[x.document_type,x.reference_number,x.document_date].filter(Boolean).join(" · ");if(meta)card.append(adminNode("small","",meta))}
  if(id==="teachers"){const meta=[x.teacher_name,x.grade,x.subject].filter(Boolean).join(" · ");if(meta)card.append(adminNode("small","",meta))}
  if(id==="resources"){const meta=[x.stage,x.subject].filter(Boolean).join(" · ");if(meta)card.append(adminNode("small","",meta));const href=x.external_url||x.file_url;if(href&&/^https:\/\//i.test(href)){const link=adminNode("a","published-resource-link","فتح المورد ↗");link.href=href;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}}const attachedImage=x.image||x.imageUrl||x.media_url||x.attachmentUrl||((id==="teachers")?x.url:"");if(typeof attachedImage==="string"&&attachedImage){const img=adminNode("img","memory-card-image");img.src=attachedImage;img.alt=x.title||"صورة مرفقة";img.loading="lazy";img.decoding="async";img.addEventListener("error",()=>{img.remove();card.append(adminNode("small","admin-file-info","تعذر تحميل الصورة المرفقة."))},{once:true});card.append(img)}else if(x.url&&/^https?:\/\//i.test(x.url)){const link=adminNode("a","published-resource-link","فتح المرفق ↗");link.href=x.url;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}if(x.file&&!attachedImage)card.append(adminNode("small","admin-file-info","اسم الملف: "+x.file));if(x.updatedAt)card.append(adminNode("time","",new Date(x.updatedAt).toLocaleDateString("ar-IQ")));shell.append(card)});
 content.append(shell);
}
function renderPrivateSubmission(kind){
 const suggestion=kind==="suggestions",msg=kind==="messages"||suggestion,panel=adminNode("section","private-submission");
 panel.append(adminNode("h3","",suggestion?"إرسال مقترح إلى إدارة المدرسة":msg?"مراسلة الإدارة بسرية":"تقديم طلب للإدارة"));
 const form=adminNode("form","admin-editor-form");
 const typeLabel=adminNode("label","admin-field-label",msg?"نوع المراسلة":"نوع الطلب"),type=document.createElement("select");
 const options=suggestion?["مقترح"]:msg?["استفسار","مقترح","شكوى","طلب مساعدة"]:["طلب وثيقة","طلب إداري","استفسار","مقترح","أخرى"];
 options.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;type.append(o)});typeLabel.append(type);
 const nameLabel=adminNode("label","admin-field-label","الاسم الكامل"),name=document.createElement("input");name.maxLength=100;name.required=true;name.autocomplete="name";nameLabel.append(name);
 const phoneLabel=adminNode("label","admin-field-label","رقم للتواصل (اختياري)"),phone=document.createElement("input");phone.maxLength=40;phone.inputMode="tel";phone.autocomplete="tel";phoneLabel.append(phone);
 const anonymousLabel=adminNode("label","admin-field-label",""),anonymous=document.createElement("input");anonymous.type="checkbox";anonymousLabel.append(anonymous,adminNode("span","","إرسال دون ذكر الاسم أو رقم الهاتف"));
 anonymous.addEventListener("change",()=>{nameLabel.hidden=anonymous.checked;phoneLabel.hidden=anonymous.checked;name.disabled=anonymous.checked;phone.disabled=anonymous.checked;name.required=!anonymous.checked;if(anonymous.checked){name.value="";phone.value=""}});
 const detailsLabel=adminNode("label","admin-field-label","اكتب التفاصيل"),details=document.createElement("textarea");details.required=true;details.maxLength=3000;details.minLength=10;details.rows=5;detailsLabel.append(details);
 const hint=adminNode("small","admin-file-info",suggestion?"يمكنك إرسال المقترح باسمك أو دون اسم. سيصل إلى صندوق مراسلات الإدارة، واحتفظ برقم المتابعة والرمز السري.":msg?"يمكنك جعل المراسلة مجهولة؛ ستظهر للإدارة دون اسم أو رقم هاتف. احتفظ برقم المتابعة ورمزها السري.":"الإرسال يتم إلى خادم المدرسة. رقم المتابعة ورمزها السري مطلوبان لاسترجاع الحالة.");
 const submit=adminNode("button","admin-action-primary",suggestion?"إرسال المقترح":msg?"إرسال مراسلة":"إرسال الطلب");submit.type="submit";
 if(msg)form.append(typeLabel,anonymousLabel,nameLabel,phoneLabel,detailsLabel,submit,hint);
 else form.append(typeLabel,nameLabel,phoneLabel,detailsLabel,submit,hint);
 const track=adminNode("form","tracking-form");track.append(adminNode("h4","","متابعة "+(suggestion?"المقترح":msg?"المراسلة":"الطلب")));
 const code=document.createElement("input");code.placeholder=msg?"رقم المتابعة SC-…":"رقم المتابعة SD-…";code.required=true;code.autocomplete="off";
 const token=document.createElement("input");token.placeholder="رمز المتابعة السري";token.required=true;token.autocomplete="off";
 const result=adminNode("div","tracking-result");const trackBtn=adminNode("button","admin-action-secondary","عرض الحالة");trackBtn.type="submit";track.append(code,token,trackBtn,result);
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(submit.disabled)return;
  const client=window.schoolBackend&&window.schoolBackend.supabase;
  if(!client){hint.textContent="الخدمة غير مهيأة. لم يتم إرسال البيانات.";return}
  const requestTypeMap={"طلب وثيقة":"document","طلب إداري":"enrollment","استفسار":"inquiry","مقترح":"inquiry","أخرى":"other"};
  const correspondenceTypeMap={"استفسار":"inquiry","مقترح":"suggestion","شكوى":"complaint","طلب مساعدة":"support"};
  const payload=msg?{action:"create-correspondence",senderName:anonymous.checked?"مجهول":name.value.trim(),contactPhone:anonymous.checked?"":phone.value.trim(),correspondenceType:correspondenceTypeMap[type.value]||"inquiry",details:details.value.trim()}:{action:"create-request",applicantName:name.value.trim(),contactPhone:phone.value.trim(),requestType:requestTypeMap[type.value]||"other",details:details.value.trim()};
  submit.disabled=true;submit.textContent="جارٍ الإرسال…";hint.textContent="يتصل بخادم المدرسة…";
  try{
   const {data,error}=await client.functions.invoke("school-public-portal",{body:payload});
   if(error)throw error;
   if(!data||!data.ok||!data.trackingCode||!data.trackingToken)throw new Error(data?.error||"لم يرجع الخادم بيانات متابعة كاملة.");
   const credentialCard=adminNode("section","request-credential-card");credentialCard.append(adminNode("h3","",msg?"تم استلام المراسلة بسرية":"تم استلام الطلب"),adminNode("p","credential-hint","احفظ هذه البطاقة الآن؛ ستحتاج الرقم والرمز عند متابعة المعاملة."),adminNode("span","credential-label","رقم المتابعة"),adminNode("strong","reference-code",data.trackingCode),adminNode("span","credential-label","رمز المتابعة السري"),adminNode("strong","reference-code secret-reference-code",data.trackingToken),adminNode("p","credential-warning","احتفظ بالرقم والرمز في مكان آمن. لا تشارك رمز المتابعة مع الآخرين."));const actions=adminNode("div","credential-actions"),saveImage=adminNode("button","admin-action-primary","حفظ صورة بيانات الطلب"),printCard=adminNode("button","admin-action-secondary","طباعة البطاقة");saveImage.type=printCard.type="button";actions.append(saveImage,printCard);credentialCard.append(actions);form.replaceChildren(credentialCard);saveImage.addEventListener("click",async()=>{saveImage.disabled=true;saveImage.textContent="جارٍ تجهيز الصورة…";try{await downloadRequestCredentialImage(data.trackingCode,data.trackingToken,msg?"بطاقة متابعة المراسلة":"بطاقة متابعة الطلب")}catch(error){console.warn("[School request card image]",error);saveImage.textContent="تعذر إنشاء الصورة؛ استخدم الطباعة"}finally{saveImage.disabled=false;if(saveImage.textContent==="جارٍ تجهيز الصورة…")saveImage.textContent="حفظ صورة بيانات الطلب"}});printCard.addEventListener("click",()=>printRequestCredential(data.trackingCode,data.trackingToken,msg?"بطاقة متابعة المراسلة":"بطاقة متابعة الطلب"));
   code.value=data.trackingCode;token.value=data.trackingToken;
  }catch(err){hint.textContent="تعذر إرسال البيانات الآن. لم نعرض تأكيداً غير صحيح؛ تحقق من الاتصال وحاول لاحقاً.";console.warn("[School private portal]",err)}
  finally{submit.disabled=false;submit.textContent=msg?"إرسال مراسلة":"إرسال الطلب"}
 });
 track.addEventListener("submit",async e=>{
  e.preventDefault();result.replaceChildren();
  const client=window.schoolBackend&&window.schoolBackend.supabase;
  if(!client){result.textContent="خدمة المتابعة غير مهيأة.";return}
  const btn=trackBtn;btn.disabled=true;btn.textContent="جارٍ التحقق…";
  try{
   const payload=msg?{action:"track-correspondence",trackingCode:code.value.trim().toUpperCase(),trackingToken:token.value.trim()}:{action:"track-request",trackingCode:code.value.trim().toUpperCase(),trackingToken:token.value.trim()};
   const {data,error}=await client.functions.invoke("school-public-portal",{body:payload});
   if(error)throw error;
   const item=msg?data?.correspondence:data?.request;if(!item)throw new Error("No record");
   const labels={pending:"قيد الانتظار",in_review:"قيد المعالجة",needs_info:"يتطلب معلومات إضافية",approved:"تمت الموافقة",rejected:"تم الرفض",completed:"مكتمل",answered:"تم الرد",closed:"مغلقة"};
   result.append(adminNode("b","",labels[item.status]||item.status),adminNode("p","",item.public_message||"لا توجد رسالة من الإدارة حالياً."));
  }catch(err){result.textContent="لم نتمكن من التحقق. تأكد من رقم المتابعة والرمز السري.";console.warn("[School private tracking]",err)}
  finally{btn.disabled=false;btn.textContent="عرض الحالة"}
 });
 panel.append(form,track);content.append(panel);
}
async function downloadRequestCredentialImage(reference,secret,title){const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="820" viewBox="0 0 1200 820"><rect width="1200" height="820" rx="38" fill="#f8f7f2"/><rect x="28" y="28" width="1144" height="764" rx="30" fill="#fff" stroke="#b49343" stroke-width="5"/><rect x="28" y="28" width="1144" height="18" rx="9" fill="#762333"/><text x="600" y="135" text-anchor="middle" font-family="Arial" font-size="48" font-weight="700" fill="#762333" direction="rtl">${esc("إعدادية صلاح الدين للبنين")}</text><text x="600" y="205" text-anchor="middle" font-family="Arial" font-size="34" fill="#536174" direction="rtl">${esc(title)}</text><text x="600" y="300" text-anchor="middle" font-family="Arial" font-size="30" fill="#536174" direction="rtl">${esc("رقم المتابعة")}</text><rect x="100" y="325" width="1000" height="100" rx="18" fill="#faf8f1" stroke="#b49343" stroke-width="3"/><text x="600" y="390" text-anchor="middle" font-family="Arial" font-size="44" font-weight="700" letter-spacing="3" fill="#762333" direction="ltr">${esc(reference)}</text><text x="600" y="495" text-anchor="middle" font-family="Arial" font-size="30" fill="#536174" direction="rtl">${esc("رمز المتابعة السري")}</text><rect x="100" y="520" width="1000" height="125" rx="18" fill="#faf8f1" stroke="#b49343" stroke-width="3"/><text x="600" y="595" text-anchor="middle" font-family="Arial" font-size="27" font-weight="700" fill="#762333" direction="ltr">${esc(secret)}</text><text x="600" y="710" text-anchor="middle" font-family="Arial" font-size="25" fill="#9a3544" direction="rtl">${esc("احتفظ بالبطاقة ولا تشارك الرمز مع الآخرين")}</text></svg>`;const url=URL.createObjectURL(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}));try{const img=new Image();img.src=url;await new Promise((ok,no)=>{img.onload=ok;img.onerror=no});const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=820;const ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,1200,820);ctx.drawImage(img,0,0);const png=await new Promise(ok=>canvas.toBlob(ok,"image/png"));if(!png)throw Error("PNG export failed");const pngUrl=URL.createObjectURL(png),link=document.createElement("a");link.href=pngUrl;link.download="طلب-مدرسي-"+reference+".png";document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(pngUrl),1500)}finally{URL.revokeObjectURL(url)}}
function printRequestCredential(reference,secret,title){const win=window.open("","_blank","width=760,height=700");if(!win)return;const safe=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));win.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${safe(title)}</title><style>body{font-family:Arial,sans-serif;background:#f7f6f1;padding:30px;color:#25354a}.card{max-width:680px;margin:20px auto;background:white;border:3px solid #b49343;border-radius:22px;padding:35px;text-align:center}.brand{color:#762333;font-size:27px;font-weight:800}.label{margin:28px 0 10px;color:#536174}.value{direction:ltr;unicode-bidi:isolate;overflow-wrap:anywhere;display:block;padding:18px;border:2px dashed #b49343;border-radius:12px;color:#762333;font-size:23px;font-weight:700;letter-spacing:1px}.warn{color:#9a3544;line-height:1.8}@media print{body{background:white;padding:0}.card{border:2px solid #b49343;break-inside:avoid}}</style></head><body><main class="card"><div class="brand">إعدادية صلاح الدين للبنين</div><h2>${safe(title)}</h2><div class="label">رقم المتابعة</div><strong class="value">${safe(reference)}</strong><div class="label">رمز المتابعة السري</div><strong class="value">${safe(secret)}</strong><p class="warn">احتفظ بالبطاقة ولا تشارك الرمز مع الآخرين.</p></main><script>window.onload=()=>window.print()<\/script></body></html>`);win.document.close()}
function adminNode(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function renderAdminPortal(view="login"){
 if(view==="login"&&adminSessionToken)view="dashboard";
 if(view==="dashboard"&&!adminSessionToken)view="login";
 content.replaceChildren();
 const root=adminNode("section","admin-console admin-console");
 if(view==="login"&&!adminSessionToken){
  const card=adminNode("div","admin-login-card");
  card.append(adminNode("h3","","دخول الإدارة الآمن"),adminNode("p","","أدخل رمز المدير المعتمد على الخادم."));
  const form=adminNode("form","admin-pin-form");
  const pin=document.createElement("input");pin.type="password";pin.inputMode="numeric";pin.autocomplete="current-password";pin.maxLength=128;pin.placeholder="رمز المدير";pin.required=true;pin.setAttribute("aria-label","رمز المدير");
  const submit=adminNode("button","admin-action-primary","تسجيل الدخول");submit.type="submit";
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(pin,submit,feedback);
  form.addEventListener("submit",async e=>{e.preventDefault();submit.disabled=true;feedback.textContent="جارٍ التحقق من الجلسة…";
   try{const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.adminGateway,{method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.publishableKey,"Authorization":"Bearer "+cfg.publishableKey},body:JSON.stringify({action:"login",pin:pin.value})});
    const data=await response.json();if(!response.ok||!data.ok||!data.session)throw new Error(data.error||"فشل تسجيل الدخول");
    adminSessionToken=data.session;adminSessionActive=true;renderAdminModule("schoolChannel");
   }catch(err){feedback.textContent=err.message||"تعذر تسجيل الدخول. تأكد من الرمز والاتصال.";pin.value="";pin.focus()}finally{submit.disabled=false}
  });
  card.append(form);root.append(card);
 }else if(view==="dashboard"&&adminSessionToken){
  const top=adminNode("div","admin-dashboard-head");top.append(adminNode("div","","لوحة الإدارة"));
  root.append(top,adminNode("p","admin-dashboard-intro","صندوق الطلبات والمراسلات متصلان بقاعدة البيانات، وتُحفظ الردود من خلال جلسة المدير."));
  const grid=adminNode("div","admin-module-grid");
  adminModules.forEach(m=>{const b=adminNode("button","admin-module-card");b.type="button";b.append(adminNode("span","admin-module-icon",m.icon),adminNode("b","",m.title),adminNode("small","",m.desc));b.addEventListener("click",()=>renderAdminModule(m.id));grid.append(b)});
  const logout=adminNode("button","admin-action-secondary","إنهاء جلسة الإدارة");logout.type="button";logout.addEventListener("click",()=>{adminSessionToken="";adminSessionActive=false;renderAdminPortal("login")});
  root.append(grid,logout);
 }else if(view==="dashboard"){renderAdminPortal("login");return}
 else{renderAdminModule(view,root)}
 content.append(root);
}
function renderAdminModule(id,host){
 const root=host||content.querySelector(".admin-console")||adminNode("section","admin-console");
 if(!host)root.replaceChildren();
 const module=adminModules.find(m=>m.id===id);if(!module){root.append(adminNode("p","admin-error","القسم المطلوب غير معروف؛ رجعنا إلى لوحة الإدارة بدلاً من فتح قسم آخر."));if(!host)content.append(root);return;}
 const head=adminNode("div","admin-module-head");
 const back=adminNode("button","admin-back","← لوحة الإدارة");back.type="button";back.addEventListener("click",()=>renderAdminPortal("dashboard"));
 head.append(back,adminNode("h3","",module.title),adminNode("p","",module.desc));root.append(head);


 if(id==="staffDirectory"){
  let editing=null;
  const form=adminNode("form","admin-editor-form"),fields={};
  function field(key,label,type="text",required=false){
   const wrap=adminNode("label","admin-field-label",label),el=document.createElement("input");el.type=type;el.required=required;wrap.append(el);form.append(wrap);fields[key]=el;return el;
  }
  function select(key,label,options){
   const wrap=adminNode("label","admin-field-label",label),el=document.createElement("select");
   options.forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;el.append(o)});
   wrap.append(el);form.append(wrap);fields[key]=el;return el;
  }
  field("fullName","الاسم الكامل","text",true).maxLength=120;
  select("staffRole","الصفة",[
   ["teacher","مدرس"],["principal","مدير المدرسة"],["deputy","معاون الإدارة"],["counselor","مرشد تربوي"]
  ]);
  select("grade","الصف (اختياري)",[["","غير محدد"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]]);
  field("subject","المادة أو الاختصاص").maxLength=100;
  field("displayOrder","ترتيب العرض","number").value="0";
  select("isPublished","حالة العرض",[["false","مسودة — لا تظهر للطلاب"],["true","نشر في دليل الكادر"]]);
  const save=adminNode("button","admin-action-primary","حفظ سجل الكادر");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(save,cancel,feedback);
  const list=adminNode("div","admin-records");
  function reset(){editing=null;form.reset();fields.displayOrder.value="0";save.textContent="حفظ سجل الكادر";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);
  async function refresh(){
   list.replaceChildren(adminNode("p","admin-empty-state","جارٍ تحميل سجلات الكادر…"));
   try{
    const result=await adminApi("staff-directory-admin-list"),items=result.staff||[];
    list.replaceChildren(adminNode("h4","","سجلات الكادر ("+items.length+")"));
    if(!items.length)list.append(adminNode("p","admin-empty-state","لا توجد أسماء محفوظة بعد. أضف الأسماء المؤكدة من الإدارة."));
    items.forEach(item=>{
     const card=adminNode("article","admin-record");
     const roleLabel=({principal:"مدير المدرسة",deputy:"معاون الإدارة",teacher:"مدرس",counselor:"مرشد تربوي"})[item.staff_role]||"كادر";
     card.append(adminNode("b","",item.full_name),adminNode("small","",[roleLabel,item.grade,item.subject].filter(Boolean).join(" · ")));
     card.append(adminNode("small","",item.is_published?"ظاهر للطلاب":"مسودة"));
     const actions=adminNode("div","admin-record-actions");
     const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";
     edit.addEventListener("click",()=>{editing=item.id;fields.fullName.value=item.full_name||"";fields.staffRole.value=item.staff_role||"teacher";fields.grade.value=item.grade||"";fields.subject.value=item.subject||"";fields.displayOrder.value=String(item.display_order??0);fields.isPublished.value=String(!!item.is_published);save.textContent="حفظ التعديلات";cancel.hidden=false;form.scrollIntoView({behavior:"smooth",block:"start"})});
     const toggle=adminNode("button","admin-action-secondary",item.is_published?"إخفاء":"نشر");toggle.type="button";
     toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi("staff-directory-save",{id:item.id,fullName:item.full_name,staffRole:item.staff_role,grade:item.grade||"",subject:item.subject||"",displayOrder:item.display_order||0,isPublished:!item.is_published});await refresh()}catch(err){feedback.textContent=err.message||"تعذر تحديث النشر."}finally{toggle.disabled=false}});
     const del=adminNode("button","admin-delete","حذف");del.type="button";
     del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف سجل هذا الاسم؟"))return;del.disabled=true;try{await adminApi("staff-directory-delete",{id:item.id});if(editing===item.id)reset();await refresh()}catch(err){feedback.textContent=err.message||"تعذر الحذف."}finally{del.disabled=false}});
     actions.append(edit,toggle,del);card.append(actions);list.append(card);
    });
   }catch(err){list.replaceChildren(adminNode("p","admin-error",err.message||"تعذر تحميل سجلات الكادر."))}
  }
  form.addEventListener("submit",async e=>{
   e.preventDefault();if(save.disabled)return;
   const fullName=fields.fullName.value.trim(),displayOrder=Number(fields.displayOrder.value||0);
   if(fullName.length<2||!Number.isInteger(displayOrder)||displayOrder<0||displayOrder>9999){feedback.textContent="تحقق من الاسم وترتيب العرض.";return}
   save.disabled=true;feedback.textContent="جارٍ حفظ سجل الكادر…";
   try{
    await adminApi("staff-directory-save",{id:editing||undefined,fullName,staffRole:fields.staffRole.value,grade:fields.grade.value,subject:fields.subject.value.trim(),displayOrder,isPublished:fields.isPublished.value==="true"});
    reset();feedback.textContent="تم حفظ سجل الكادر في قاعدة البيانات.";await refresh();
   }catch(err){feedback.textContent=err.message||"تعذر حفظ السجل."}
   finally{save.disabled=false}
  });
  root.append(form,list);refresh();if(!host)content.append(root);return;
 }

 if(id==="studentVisits"){
  const intro=adminNode("p","admin-dashboard-intro","سجل الزيارات المسجلة بالهوية الطلابية. الأسماء والصفوف والشعب كما أدخلها الطلاب، وليست تحققاً من الهوية الرسمية.");
  const refresh=adminNode("button","admin-action-secondary","تحديث السجل ↻");refresh.type="button";
  const list=adminNode("div","admin-records");
  async function load(){
   list.replaceChildren(adminNode("p","admin-empty-state","جارٍ تحميل سجل الدخول…"));refresh.disabled=true;
   try{
    const result=await adminApi("student-visits-admin-list");
    const visits=result.visits||[];list.replaceChildren(adminNode("h4","","الزيارات المسجلة ("+visits.length+")"));
    if(!visits.length){list.append(adminNode("p","admin-empty-state","لا توجد زيارات مسجلة بعد."));return;}
    visits.forEach((visit,index)=>{
     const card=adminNode("article","admin-record student-visit-record");
     card.append(adminNode("b","","#"+(index+1)+" · "+visit.student_name));
     card.append(adminNode("p","",visit.grade+" · الشعبة "+visit.section));
     const date=new Date(visit.visited_at);
     card.append(adminNode("small","",Number.isNaN(date.getTime())?"وقت غير متاح":new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(date)));
     list.append(card);
    });
   }catch(error){list.replaceChildren(adminNode("p","admin-error",error.message||"تعذر تحميل سجل الدخول."));}
   finally{refresh.disabled=false;}
  }
  refresh.addEventListener("click",load);root.append(intro,refresh,list);load();if(!host)content.append(root);return;
 }




 if(id==="schoolChannel"){
  let editing=null,sourceNow=null,mediaNow=null;
  const form=adminNode("form","admin-editor-form school-channel-admin-form"),list=adminNode("div","admin-records");
  const field=(label,tag="input")=>{const l=adminNode("label","admin-field-label",label),e=document.createElement(tag);l.append(e);form.append(l);return e};
  const kind=field("نوع المنشور","select");[["guidance","توجيه إدارة"],["teacher","إعلان مدرس"],["announcement","تبليغ عام"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;kind.append(o)});
  const title=field("عنوان المنشور");title.required=true;title.maxLength=160;
  const body=field("نص المنشور","textarea");body.required=true;body.rows=5;body.maxLength=5000;
  const teacher=field("اسم المدرس (اختياري)"),grade=field("الصف المستهدف","select");
  [["","جميع الصفوف"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});
  const subject=field("المادة (اختياري)"),audience=field("الفئة المستهدفة","select");
  [["جميع الطلبة","جميع الطلبة"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"],["staff","الهيئة التدريسية"],["parents","أولياء الأمور"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;audience.append(o)});
  const subtype=field("تصنيف التبليغ","select");[["notice","تبليغ عام"],["urgent","تنبيه عاجل"],["event","فعالية مدرسية"],["academic","إعلان دراسي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;subtype.append(o)});
  const file=field("رفع صورة مباشرة من الهاتف (اختياري)");file.type="file";file.accept="image/jpeg,image/png,image/webp";
  const preview=adminNode("img","memories-admin-thumb");preview.hidden=true;form.append(preview);
  const consent=field("تأكيد صلاحية الصورة","input");consent.type="checkbox";
  const publish=field("حالة المنشور","select");[["true","نشر للطلاب"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});
  const feedback=adminNode("p","admin-feedback"),save=adminNode("button","admin-action-primary","نشر في القناة"),cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");
  save.type="submit";cancel.type="button";cancel.hidden=true;form.append(save,cancel,feedback);
  function sync(){teacher.parentElement.hidden=kind.value!=="teacher";grade.parentElement.hidden=kind.value!=="teacher";subject.parentElement.hidden=kind.value!=="teacher";audience.parentElement.hidden=kind.value==="teacher";subtype.parentElement.hidden=kind.value!=="announcement"}
  kind.addEventListener("change",sync);sync();
  file.addEventListener("change",()=>{const f=file.files?.[0];if(!f){preview.hidden=true;return}if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){file.value="";preview.hidden=true;feedback.textContent="اختر JPG أو PNG أو WebP بحجم أقصاه 12 ميغابايت.";return}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});
  function reset(){editing=null;sourceNow=null;mediaNow=null;kind.disabled=false;form.reset();preview.removeAttribute("src");preview.hidden=true;cancel.hidden=true;save.textContent="نشر في القناة";feedback.textContent="";sync()}
  cancel.addEventListener("click",reset);
  async function saveExisting(x,src,pub){const mp=x.media_path||"";if(src==="guidance")return adminApi("guidance-save",{id:x.id,title:x.title,body:x.body,category:"school",audience:x.audience||"جميع الطلبة",isPublished:pub,mediaPath:mp});if(src==="teacher")return adminApi("teacher-announcements-save",{id:x.id,title:x.title,body:x.body,teacherName:x.teacher_name||"",grade:x.grade||"",subject:x.subject||"",mediaPath:mp,isPublished:pub});return adminApi("announcements-save",{id:x.id,title:x.title,body:x.body,announcementType:x.announcement_type||"notice",audience:x.audience||"all",isActive:true,isPublished:pub,mediaPath:mp})}
  async function refresh(){
   const jobs=[adminApi("guidance-admin-list",{category:"school"}).then(r=>(r.posts||[]).map(x=>({...x,_src:"guidance",_label:"توجيه الإدارة"}))),adminApi("teacher-announcements-admin-list").then(r=>(r.announcements||[]).map(x=>({...x,_src:"teacher",_label:"إعلان مدرس"}))),adminApi("announcements-admin-list").then(r=>(r.announcements||[]).filter(x=>x.audience!=="teacher").map(x=>({...x,_src:"announcement",_label:"تبليغ عام"})))];
   const results=await Promise.allSettled(jobs),items=[];let failed=0;results.forEach(r=>{if(r.status==="fulfilled")items.push(...r.value);else failed++});
   items.sort((a,b)=>new Date(b.created_at||b.updated_at||0)-new Date(a.created_at||a.updated_at||0));list.replaceChildren(adminNode("h4","","منشورات القناة ("+items.length+")"));
   if(!items.length)list.append(adminNode("p","admin-empty-state","لا توجد منشورات محفوظة بعد."));
   items.forEach(x=>{const c=adminNode("article","admin-record");c.append(adminNode("b","",x.title||"منشور"),adminNode("small","",x._label+" · "+(x.is_published?"منشور":"مسودة")));if(x.body)c.append(adminNode("p","",x.body));if(x.media_url){const im=adminNode("img","memories-admin-thumb");im.src=x.media_url;im.alt=x.title||"مرفق";c.append(im)}
    const actions=adminNode("div","admin-record-actions"),edit=adminNode("button","admin-action-secondary","تعديل"),toggle=adminNode("button","admin-action-secondary",x.is_published?"إخفاء":"نشر"),del=adminNode("button","admin-delete","حذف");edit.type=toggle.type=del.type="button";
    edit.addEventListener("click",()=>{editing=x.id;sourceNow=x._src;kind.disabled=true;kind.value=x._src==="guidance"?"guidance":x._src==="teacher"?"teacher":"announcement";title.value=x.title||"";body.value=x.body||"";teacher.value=x.teacher_name||"";grade.value=x.grade||"";subject.value=x.subject||"";audience.value=x.audience==="all"||!x.audience?"جميع الطلبة":x.audience;subtype.value=x.announcement_type||"notice";publish.value=String(!!x.is_published);mediaNow={path:x.media_path||"",url:x.media_url||""};if(x.media_url){preview.src=x.media_url;preview.hidden=false}save.textContent="حفظ التعديلات";cancel.hidden=false;sync();form.scrollIntoView({behavior:"smooth",block:"start"})});
    toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await saveExisting(x,x._src,!x.is_published);await refresh()}catch(e){feedback.textContent=e.message||"تعذر تحديث النشر"}finally{toggle.disabled=false}});
    del.addEventListener("click",async()=>{if(!confirm("حذف هذا المنشور؟"))return;del.disabled=true;try{await adminApi(x._src==="guidance"?"guidance-delete":x._src==="teacher"?"teacher-announcements-delete":"announcements-delete",{id:x.id});if(editing===x.id)reset();await refresh()}catch(e){feedback.textContent=e.message||"تعذر الحذف"}finally{del.disabled=false}});
    actions.append(edit,toggle,del);c.append(actions);list.append(c);
   });if(failed)list.append(adminNode("p","admin-error","تعذر تحميل بعض المنشورات."));
  }
  form.addEventListener("submit",async e=>{e.preventDefault();if(title.value.trim().length<2||!body.value.trim()){feedback.textContent="اكتب العنوان والنص.";return}const f=file.files?.[0];if(f&&publish.value==="true"&&!consent.checked){feedback.textContent="أكد صلاحية نشر الصورة.";return}save.disabled=true;feedback.textContent="جارٍ حفظ المنشور…";try{let media=mediaNow;if(f)media=await uploadAdminImage(f,kind.value==="teacher"?"teacher-announcements":"guidance");const base={id:editing||undefined,title:title.value.trim(),body:body.value.trim(),isPublished:publish.value==="true"};if(kind.value==="guidance")await adminApi("guidance-save",{...base,category:"school",audience:audience.value,mediaPath:media?.path||""});else if(kind.value==="teacher")await adminApi("teacher-announcements-save",{...base,teacherName:teacher.value.trim(),grade:grade.value,subject:subject.value.trim(),mediaPath:media?.path||""});else await adminApi("announcements-save",{...base,announcementType:subtype.value,audience:audience.value==="جميع الطلبة"?"all":audience.value,isActive:true,mediaPath:media?.path||""});reset();feedback.textContent="تم حفظ المنشور في القناة.";await refresh()}catch(err){feedback.textContent=err.message||"تعذر الحفظ."}finally{save.disabled=false}});
  root.append(form,list);refresh();if(!host)content.append(root);return;
 }
 if(id==="schoolGuidance"||id==="guidance"){
  const category=id==="schoolGuidance"?"school":"guidance";let editing=null,existingMedia=null;
  const form=adminNode("form","admin-editor-form");
  const tl=adminNode("label","admin-field-label","عنوان المنشور"),title=document.createElement("input");title.required=true;title.maxLength=160;title.placeholder="اكتب عنوان التوجيه";tl.append(title);
  const bl=adminNode("label","admin-field-label","نص المنشور"),body=document.createElement("textarea");body.required=true;body.maxLength=5000;body.rows=5;body.placeholder="اكتب تفاصيل المنشور";bl.append(body);
  const al=adminNode("label","admin-field-label","الفئة المستهدفة"),audience=document.createElement("select");
  [["جميع الطلبة","جميع الطلبة"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"],["الهيئة التدريسية","الهيئة التدريسية"],["أولياء الأمور","أولياء الأمور"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;audience.append(o)});al.append(audience);
  const fl=adminNode("label","admin-field-label","إرفاق صورة من الهاتف (اختياري)"),file=document.createElement("input");file.type="file";file.accept="image/jpeg,image/png,image/webp";fl.append(file);
  const preview=adminNode("img","memories-admin-thumb");preview.hidden=true;
  const cl=adminNode("label","admin-field-label","تأكيد صلاحية النشر"),consent=document.createElement("input");consent.type="checkbox";cl.append(consent,adminNode("span","","أؤكد أن الصورة مصرح بنشرها وأن الموافقات اللازمة متوفرة."));
  const pl=adminNode("label","admin-field-label","حالة المنشور"),publish=document.createElement("select");[["true","نشر مباشرة"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});pl.append(publish);
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  const save=adminNode("button","admin-action-primary","نشر التوجيه");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  file.addEventListener("change",()=>{const f=file.files?.[0];if(!f){preview.hidden=true;return;}if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){file.value="";preview.hidden=true;feedback.textContent="اختر JPG أو PNG أو WebP بحجم لا يتجاوز 12 ميغابايت.";return;}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});
  function reset(){editing=null;existingMedia=null;form.reset();preview.removeAttribute("src");preview.hidden=true;save.textContent="نشر التوجيه";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);form.append(tl,bl,al,fl,preview,cl,pl,save,cancel,feedback);
  const list=adminNode("div","admin-records");
  async function refreshList(){
   list.replaceChildren(adminNode("h4","","المنشورات"),adminNode("p","admin-empty-state","جارٍ تحميل المنشورات…"));
   try{
    const result=await adminApi("guidance-admin-list",{category});list.replaceChildren(adminNode("h4","","المنشورات"));
    const posts=result.posts||[];if(!posts.length){list.append(adminNode("p","admin-empty-state","لا توجد منشورات في هذا القسم بعد."));return}
    posts.forEach(post=>{
     const card=adminNode("article","admin-record");card.append(adminNode("b","",post.title),adminNode("p","",post.body||""));
     if(post.media_url){const img=adminNode("img","memories-admin-thumb");img.src=post.media_url;img.alt=post.title;img.loading="lazy";card.append(img)}
     card.append(adminNode("small","",post.audience+" · "+(post.is_published?"منشور":"مسودة")));
     const actions=adminNode("div","admin-record-actions");
     const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>{editing=post.id;existingMedia={path:post.media_path,url:post.media_url};title.value=post.title;body.value=post.body;audience.value=post.audience||"جميع الطلبة";publish.value=String(!!post.is_published);if(post.media_url){preview.src=post.media_url;preview.hidden=false}else{preview.removeAttribute("src");preview.hidden=true}save.textContent="حفظ التعديلات";cancel.hidden=false;feedback.textContent="تعديل المنشور المحدد.";form.scrollIntoView({behavior:"smooth",block:"start"})});
     const toggle=adminNode("button","admin-action-secondary",post.is_published?"إلغاء النشر":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi("guidance-save",{id:post.id,title:post.title,body:post.body,category,audience:post.audience||"جميع الطلبة",isPublished:!post.is_published,mediaPath:post.media_path||""});await refreshList()}catch(err){feedback.textContent=err.message||"تعذر تغيير حالة النشر."}finally{toggle.disabled=false}});
     const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف هذا المنشور؟"))return;del.disabled=true;try{await adminApi("guidance-delete",{id:post.id});if(editing===post.id)reset();await refreshList()}catch(err){feedback.textContent=err.message||"تعذر حذف المنشور."}finally{del.disabled=false}});
     actions.append(edit,toggle,del);card.append(actions);list.append(card)
    })
   }catch(err){list.replaceChildren(adminNode("h4","","المنشورات"),adminNode("p","admin-error",err.message||"تعذر تحميل المنشورات."))}
  }
  form.addEventListener("submit",async e=>{
   e.preventDefault();if(save.disabled)return;const selected=file.files?.[0];
   if(title.value.trim().length<2||!body.value.trim()){feedback.textContent="اكتب عنواناً ونصاً للمنشور.";return}
   if(selected&&publish.value==="true"&&!consent.checked){feedback.textContent="أكد صلاحية نشر الصورة أولاً.";return}
   save.disabled=true;feedback.textContent="جارٍ حفظ المنشور…";
   try{let media=existingMedia;if(selected){feedback.textContent="جارٍ رفع الصورة إلى مساحة المدرسة…";media=await uploadAdminImage(selected,"guidance")}
    await adminApi("guidance-save",{id:editing||undefined,title:title.value.trim(),body:body.value.trim(),category,audience:audience.value,isPublished:publish.value==="true",mediaPath:media?.path||""});
    reset();feedback.textContent="تم حفظ المنشور على الخادم.";await refreshList()
   }catch(err){feedback.textContent=err.message||"تعذر حفظ المنشور."}finally{save.disabled=false}
  });
  root.append(form,list);refreshList();if(!host)content.append(root);return
 }


 if(id==="teachers"){
  let editing=null,existingMedia=null;
  const form=adminNode("form","admin-editor-form teacher-announcements-form");
  const titleLabel=adminNode("label","admin-field-label","عنوان إعلان المدرس"),title=document.createElement("input");title.required=true;title.maxLength=160;title.placeholder="اكتب عنوان الإعلان";titleLabel.append(title);
  const bodyLabel=adminNode("label","admin-field-label","نص الإعلان"),body=document.createElement("textarea");body.required=true;body.rows=5;body.maxLength=5000;body.placeholder="اكتب تفاصيل الإعلان";bodyLabel.append(body);
  const teacherLabel=adminNode("label","admin-field-label","اسم المدرس (اختياري)"),teacher=document.createElement("input");teacher.maxLength=120;teacher.placeholder="اسم المدرس";teacherLabel.append(teacher);
  const gradeLabel=adminNode("label","admin-field-label","الصف المستهدف"),grade=document.createElement("select");
  [["","جميع الصفوف"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});gradeLabel.append(grade);
  const subjectLabel=adminNode("label","admin-field-label","المادة (اختياري)"),subject=document.createElement("input");subject.maxLength=80;subject.placeholder="اسم المادة";subjectLabel.append(subject);
  const fileLabel=adminNode("label","admin-field-label","إرفاق صورة من الهاتف (اختياري)"),file=document.createElement("input");file.type="file";file.accept="image/jpeg,image/png,image/webp";fileLabel.append(file);
  const preview=adminNode("img","memories-admin-thumb");preview.hidden=true;
  const consentLabel=adminNode("label","admin-field-label","صلاحية المرفق"),consent=document.createElement("input");consent.type="checkbox";consentLabel.append(consent,adminNode("span","","أؤكد أن المرفق مناسب للنشر ولا يتضمن بيانات شخصية أو صور طلاب دون تصريح."));
  const publishLabel=adminNode("label","admin-field-label","حالة الإعلان"),publish=document.createElement("select");
  [["true","نشر للطلاب"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});publishLabel.append(publish);
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  const save=adminNode("button","admin-action-primary","حفظ إعلان المدرس");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  const list=adminNode("div","admin-records");
  file.addEventListener("change",()=>{const f=file.files?.[0];if(!f){preview.hidden=true;return}if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){file.value="";preview.hidden=true;feedback.textContent="اختر JPG أو PNG أو WebP بحجم لا يتجاوز 12 ميغابايت.";return}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});
  function reset(){editing=null;existingMedia=null;form.reset();preview.removeAttribute("src");preview.hidden=true;save.textContent="حفظ إعلان المدرس";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);
  async function refreshList(){
   list.replaceChildren(adminNode("h4","","إعلانات المدرسين"),adminNode("p","admin-empty-state","جارٍ تحميل الإعلانات…"));
   try{
    const result=await adminApi("teacher-announcements-admin-list"),items=result.announcements||[];
    list.replaceChildren(adminNode("h4","","إعلانات المدرسين"));
    if(!items.length){list.append(adminNode("p","admin-empty-state","لا توجد إعلانات محفوظة بعد."));return}
    items.forEach(item=>{
     const card=adminNode("article","admin-record");
     card.append(adminNode("b","",item.title),adminNode("p","",item.body||""));
     const meta=[item.teacher_name,item.grade,item.subject].filter(Boolean).join(" · ");if(meta)card.append(adminNode("small","",meta));
     if(item.media_url){const img=adminNode("img","memories-admin-thumb");img.src=item.media_url;img.alt=item.title;img.loading="lazy";card.append(img)}
     card.append(adminNode("small","",item.is_published?"منشور للطلاب":"مسودة"));
     const actions=adminNode("div","admin-record-actions");
     const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>{editing=item.id;existingMedia={path:item.media_path||"",url:item.media_url||""};title.value=item.title||"";body.value=item.body||"";teacher.value=item.teacher_name||"";grade.value=item.grade||"";subject.value=item.subject||"";publish.value=String(!!item.is_published);if(item.media_url){preview.src=item.media_url;preview.hidden=false}else{preview.removeAttribute("src");preview.hidden=true}save.textContent="حفظ التعديلات";cancel.hidden=false;feedback.textContent="تعديل الإعلان المحدد.";form.scrollIntoView({behavior:"smooth",block:"start"})});
     const toggle=adminNode("button","admin-action-secondary",item.is_published?"إلغاء النشر":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi("teacher-announcements-save",{id:item.id,title:item.title,body:item.body,teacherName:item.teacher_name||"",grade:item.grade||"",subject:item.subject||"",mediaPath:item.media_path||"",isPublished:!item.is_published});await refreshList()}catch(err){feedback.textContent=err.message||"تعذر تغيير حالة النشر."}finally{toggle.disabled=false}});
     const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف إعلان المدرس نهائياً؟"))return;del.disabled=true;try{await adminApi("teacher-announcements-delete",{id:item.id});if(editing===item.id)reset();await refreshList()}catch(err){feedback.textContent=err.message||"تعذر حذف الإعلان."}finally{del.disabled=false}});
     actions.append(edit,toggle,del);card.append(actions);list.append(card);
    });
   }catch(err){list.replaceChildren(adminNode("h4","","إعلانات المدرسين"),adminNode("p","admin-error",err.message||"تعذر تحميل الإعلانات."))}
  }
  form.addEventListener("submit",async e=>{
   e.preventDefault();if(save.disabled)return;
   if(title.value.trim().length<2||!body.value.trim()){feedback.textContent="اكتب عنوان الإعلان ونصه.";return}
   const selected=file.files?.[0];if(selected&&publish.value==="true"&&!consent.checked){feedback.textContent="أكد صلاحية المرفق قبل النشر.";return}
   save.disabled=true;feedback.textContent="جارٍ حفظ إعلان المدرس…";
   try{
    let media=existingMedia;
    if(selected){feedback.textContent="جارٍ رفع الصورة إلى مساحة المدرسة…";media=await uploadAdminImage(selected,"teacher-announcements")}
    await adminApi("teacher-announcements-save",{id:editing||undefined,title:title.value.trim(),body:body.value.trim(),teacherName:teacher.value.trim(),grade:grade.value,subject:subject.value.trim(),mediaPath:media?.path||"",isPublished:publish.value==="true"});
    reset();feedback.textContent="تم حفظ إعلان المدرس على قاعدة البيانات.";await refreshList();
   }catch(err){feedback.textContent=err.message||"تعذر حفظ الإعلان."}
   finally{save.disabled=false}
  });
  form.append(titleLabel,bodyLabel,teacherLabel,gradeLabel,subjectLabel,fileLabel,preview,consentLabel,publishLabel,save,cancel,feedback);
  root.append(form,list);refreshList();if(!host)content.append(root);return;
 }

 if(id==="announcements"){
  let editing=null;
  const form=adminNode("form","admin-editor-form announcements-admin-form");
  const tl=adminNode("label","admin-field-label","عنوان الإعلان"),title=document.createElement("input");title.required=true;title.maxLength=160;title.placeholder="اكتب عنوان الإعلان";tl.append(title);
  const bl=adminNode("label","admin-field-label","نص الإعلان"),body=document.createElement("textarea");body.required=true;body.rows=5;body.maxLength=5000;body.placeholder="اكتب تفاصيل الإعلان";bl.append(body);
  const typeLabel=adminNode("label","admin-field-label","نوع الإعلان"),type=document.createElement("select");
  [["notice","إعلان عام"],["urgent","تنبيه عاجل"],["event","فعالية"],["academic","إعلان دراسي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;type.append(o)});typeLabel.append(type);
  const audienceLabel=adminNode("label","admin-field-label","الفئة المستهدفة"),audience=document.createElement("select");
  [["all","جميع الطلبة"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"],["staff","الهيئة التدريسية"],["parents","أولياء الأمور"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;audience.append(o)});audienceLabel.append(audience);
  const startsLabel=adminNode("label","admin-field-label","موعد بدء العرض (اختياري)"),starts=document.createElement("input");starts.type="datetime-local";startsLabel.append(starts);
  const endsLabel=adminNode("label","admin-field-label","موعد انتهاء العرض (اختياري)"),ends=document.createElement("input");ends.type="datetime-local";endsLabel.append(ends);
  const activeLabel=adminNode("label","admin-field-label","حالة الإعلان"),active=document.createElement("select");
  [["true","مفعّل"],["false","متوقف"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;active.append(o)});activeLabel.append(active);
  const publishLabel=adminNode("label","admin-field-label","النشر"),publish=document.createElement("select");
  [["true","نشر للطلاب"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});publishLabel.append(publish);
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  const save=adminNode("button","admin-action-primary","حفظ الإعلان");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  const list=adminNode("div","admin-records");
  function dateInput(value){if(!value)return "";const d=new Date(value);if(Number.isNaN(d.getTime()))return "";return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}
  function reset(){editing=null;form.reset();starts.value="";ends.value="";save.textContent="حفظ الإعلان";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);
  async function refreshList(){
   list.replaceChildren(adminNode("h4","","الإعلانات المحفوظة"),adminNode("p","admin-empty-state","جارٍ تحميل الإعلانات…"));
   try{
    const result=await adminApi("announcements-admin-list"),items=result.announcements||[];list.replaceChildren(adminNode("h4","","الإعلانات المحفوظة"));
    if(!items.length){list.append(adminNode("p","admin-empty-state","لا توجد إعلانات محفوظة بعد."));return}
    items.forEach(item=>{
     const card=adminNode("article","admin-record");
     card.append(adminNode("b","",item.title),adminNode("p","",item.body||""),adminNode("small","",(({notice:"إعلان عام",urgent:"تنبيه عاجل",event:"فعالية",academic:"إعلان دراسي"})[item.announcement_type]||"إعلان")+" · "+(item.is_published?"منشور":"مسودة")+" · "+(item.is_active?"مفعّل":"متوقف")));
     if(item.audience)card.append(adminNode("small","", "الفئة: "+item.audience));
     const actions=adminNode("div","admin-record-actions");
     const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>{editing=item.id;title.value=item.title||"";body.value=item.body||"";type.value=item.announcement_type||"notice";audience.value=item.audience||"all";starts.value=dateInput(item.starts_at);ends.value=dateInput(item.ends_at);active.value=String(item.is_active!==false);publish.value=String(!!item.is_published);save.textContent="حفظ التعديلات";cancel.hidden=false;feedback.textContent="تعديل الإعلان المحدد.";form.scrollIntoView({behavior:"smooth",block:"start"})});
     const toggle=adminNode("button","admin-action-secondary",item.is_published?"إلغاء النشر":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi("announcements-save",{id:item.id,title:item.title,body:item.body,announcementType:item.announcement_type,audience:item.audience,isActive:item.is_active,isPublished:!item.is_published,startsAt:item.starts_at,endsAt:item.ends_at});await refreshList()}catch(err){feedback.textContent=err.message||"تعذر تغيير حالة النشر."}finally{toggle.disabled=false}});
     const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف هذا الإعلان نهائياً؟"))return;del.disabled=true;try{await adminApi("announcements-delete",{id:item.id});if(editing===item.id)reset();await refreshList()}catch(err){feedback.textContent=err.message||"تعذر حذف الإعلان."}finally{del.disabled=false}});
     actions.append(edit,toggle,del);card.append(actions);list.append(card);
    });
   }catch(err){list.replaceChildren(adminNode("h4","","الإعلانات المحفوظة"),adminNode("p","admin-error",err.message||"تعذر تحميل الإعلانات."))}
  }
  form.addEventListener("submit",async e=>{e.preventDefault();if(save.disabled)return;if(title.value.trim().length<2||!body.value.trim()){feedback.textContent="اكتب عنوان الإعلان ونصه.";return}
   save.disabled=true;feedback.textContent="جارٍ حفظ الإعلان…";
   try{await adminApi("announcements-save",{id:editing||undefined,title:title.value.trim(),body:body.value.trim(),announcementType:type.value,audience:audience.value,isActive:active.value==="true",isPublished:publish.value==="true",startsAt:starts.value?new Date(starts.value).toISOString():null,endsAt:ends.value?new Date(ends.value).toISOString():null});reset();feedback.textContent="تم حفظ الإعلان على قاعدة البيانات.";await refreshList()}
   catch(err){feedback.textContent=err.message||"تعذر حفظ الإعلان."}finally{save.disabled=false}
  });
  form.append(tl,bl,typeLabel,audienceLabel,startsLabel,endsLabel,activeLabel,publishLabel,save,cancel,feedback);
  root.append(form,list);refreshList();if(!host)content.append(root);return;
 }

 if(id==="system"){
  const form=adminNode("form","admin-editor-form admin-pin-change-form");
  const label=adminNode("label","admin-field-label","رمز الدخول الجديد (6 أرقام)");
  const pin=document.createElement("input");pin.type="password";pin.inputMode="numeric";pin.autocomplete="new-password";pin.pattern="[0-9]{6}";pin.minLength=6;pin.maxLength=6;pin.required=true;pin.placeholder="••••••";pin.setAttribute("aria-label","رمز الدخول الجديد");label.append(pin);
  const confirmLabel=adminNode("label","admin-field-label","تأكيد الرمز الجديد");
  const confirm=document.createElement("input");confirm.type="password";confirm.inputMode="numeric";confirm.autocomplete="new-password";confirm.pattern="[0-9]{6}";confirm.minLength=6;confirm.maxLength=6;confirm.required=true;confirm.placeholder="أعد كتابة الرمز";confirmLabel.append(confirm);
  const save=adminNode("button","admin-action-primary","حفظ رمز الدخول");save.type="submit";
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(label,confirmLabel,save,feedback);
  form.addEventListener("submit",async e=>{e.preventDefault();if(pin.value!==confirm.value){feedback.textContent="الرمزان غير متطابقين.";return}if(!/^[0-9]{6}$/.test(pin.value)){feedback.textContent="اكتب ستة أرقام فقط.";return}
   save.disabled=true;feedback.textContent="جارٍ تحديث الرمز…";
   try{const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.adminGateway,{method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.publishableKey,"Authorization":"Bearer "+cfg.publishableKey},body:JSON.stringify({action:"change-pin",session:adminSessionToken,newPin:pin.value})});const data=await response.json();if(!response.ok||!data.ok)throw new Error(data.error||"تعذر تحديث الرمز");pin.value="";confirm.value="";feedback.textContent="تم تغيير رمز الدخول بنجاح.";
   }catch(err){feedback.textContent=err.message||"تعذر تغيير الرمز. تحقق من جلسة الإدارة."}finally{save.disabled=false}
  });
  root.append(form);return;
 }
 if(id==="messages"||id==="requests"){renderAdminInbox(id,root);return;}
 if(id==="resources"||id==="archive"||id==="schedules"||id==="calendar"){renderCloudAdminCollection(id,root);return;}


 if(id==="liveBroadcast"){
  const form=adminNode("form","admin-editor-form live-broadcast-admin");
  const titleLabel=adminNode("label","admin-field-label","عنوان الرسالة"),title=document.createElement("input");title.maxLength=120;title.value="تنبيه الإدارة";titleLabel.append(title);
  const bodyLabel=adminNode("label","admin-field-label","نص البث المباشر"),message=document.createElement("textarea");message.rows=5;message.maxLength=1000;message.placeholder="اكتب الرسالة التي ستظهر للطلاب…";bodyLabel.append(message);
  const activeLabel=adminNode("label","admin-field-label live-broadcast-toggle","حالة البث"),active=document.createElement("input");active.type="checkbox";activeLabel.append(active,adminNode("span","","تفعيل ظهور الرسالة للطلاب"));
  const save=adminNode("button","admin-action-primary","حفظ ونشر");save.type="submit";
  const clear=adminNode("button","admin-delete","إيقاف البث ومسح الرسالة");clear.type="button";
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(titleLabel,bodyLabel,activeLabel,save,clear,feedback);root.append(form);
  async function load(){try{const result=await schoolLiveApi("broadcast-admin-get");const item=result.broadcast||{};title.value=item.title||"تنبيه الإدارة";message.value=item.message||"";active.checked=!!item.is_active;feedback.textContent=active.checked?"البث مفعّل حالياً.":"البث متوقف حالياً."}catch(e){feedback.textContent=e.message||"تعذر تحميل إعداد البث."}}
  form.addEventListener("submit",async e=>{e.preventDefault();save.disabled=true;feedback.textContent="جارٍ حفظ البث…";try{await schoolLiveApi("broadcast-save",{title:title.value.trim(),message:message.value.trim(),isActive:active.checked});feedback.textContent=active.checked?"تم نشر رسالة البث.":"تم حفظ الرسالة دون إظهارها للطلاب."}catch(e){feedback.textContent=e.message||"تعذر حفظ البث."}finally{save.disabled=false}});
  clear.addEventListener("click",async()=>{if(!confirm("سيتم إيقاف البث ومسح الرسالة الحالية. هل تريد المتابعة؟"))return;clear.disabled=true;try{await schoolLiveApi("broadcast-delete");message.value="";active.checked=false;feedback.textContent="تم إيقاف البث ومسح الرسالة."}catch(e){feedback.textContent=e.message||"تعذر إيقاف البث."}finally{clear.disabled=false}});
  load();if(!host)content.append(root);return;
 }
 if(id==="scheduleImages"){
  const form=adminNode("form","admin-editor-form schedule-image-admin");
  const fields={};
  function field(key,label,type="text"){const wrap=adminNode("label","admin-field-label",label),el=document.createElement(type==="file"?"input":"input");el.type=type;wrap.append(el);form.append(wrap);fields[key]=el;return el}
  const gradeWrap=adminNode("label","admin-field-label","الصف"),grade=document.createElement("select");[["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});gradeWrap.append(grade);form.append(gradeWrap);
  const title=field("title","عنوان الصورة");title.placeholder="جدول الحصص";
  const fileLabel=adminNode("label","admin-field-label","رفع صورة الجدول من الهاتف"),file=document.createElement("input");file.type="file";file.accept="image/jpeg,image/png,image/webp";fileLabel.append(file);form.append(fileLabel);
  const preview=adminNode("img","schedule-image-preview");preview.hidden=true;form.append(preview);
  const publishWrap=adminNode("label","admin-field-label","حالة النشر"),publish=document.createElement("select");[["true","نشر للطلاب"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});publishWrap.append(publish);form.append(publishWrap);
  const save=adminNode("button","admin-action-primary","رفع وحفظ صورة الجدول");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");form.append(save,cancel,feedback);
  let editing=null,existingPath="";
  file.addEventListener("change",()=>{const f=file.files?.[0];if(!f){preview.hidden=true;return}if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){file.value="";preview.hidden=true;feedback.textContent="اختر JPG أو PNG أو WebP بحجم لا يتجاوز 12 ميغابايت.";return}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});
  function reset(){editing=null;existingPath="";form.reset();preview.removeAttribute("src");preview.hidden=true;save.textContent="رفع وحفظ صورة الجدول";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);
  const list=adminNode("div","admin-records");
  async function refresh(){list.replaceChildren(adminNode("p","admin-empty-state","جارٍ تحميل صور الجداول…"));try{const result=await schoolLiveApi("schedule-images-admin-list");const items=result.images||[];list.replaceChildren(adminNode("h4","","صور الجداول المحفوظة ("+items.length+")"));if(!items.length)list.append(adminNode("p","admin-empty-state","لم تُرفع صور جداول بعد."));
   items.forEach(item=>{const card=adminNode("article","admin-record");card.append(adminNode("b","",item.grade+" · جميع الشعب"),adminNode("small","",item.is_published?"منشورة للطلاب":"مسودة"));const img=adminNode("img","schedule-image-admin-thumb");img.src=item.media_url;img.alt=item.title||"جدول الحصص";card.append(img);const actions=adminNode("div","admin-record-actions");
    const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>{editing=item.id;existingPath=item.media_path;grade.value=item.grade;title.value=item.title||"";publish.value=String(!!item.is_published);preview.src=item.media_url;preview.hidden=false;save.textContent="حفظ التعديلات";cancel.hidden=false;form.scrollIntoView({behavior:"smooth",block:"start"})});
    const toggle=adminNode("button","admin-action-secondary",item.is_published?"إخفاء":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await schoolLiveApi("schedule-image-save",{id:item.id,grade:item.grade,title:item.title,mediaPath:item.media_path,isPublished:!item.is_published});await refresh()}catch(e){feedback.textContent=e.message||"تعذر تغيير النشر."}finally{toggle.disabled=false}});
    const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف صورة الجدول نهائياً؟"))return;del.disabled=true;try{await schoolLiveApi("schedule-image-delete",{id:item.id});await refresh()}catch(e){feedback.textContent=e.message||"تعذر الحذف."}finally{del.disabled=false}});
    actions.append(edit,toggle,del);card.append(actions);list.append(card);
   });
  }catch(e){list.replaceChildren(adminNode("p","admin-error",e.message||"تعذر تحميل صور الجداول."))}}
  form.addEventListener("submit",async e=>{e.preventDefault();const f=file.files?.[0];if(!f&&!existingPath){feedback.textContent="اختر صورة الجدول أولاً.";return}save.disabled=true;feedback.textContent="جارٍ رفع الصورة…";try{let mediaPath=existingPath;if(f){const uploaded=await uploadAdminImage(f,"schedule-images");mediaPath=uploaded.path}await schoolLiveApi("schedule-image-save",{id:editing||undefined,grade:grade.value,title:title.value.trim()||"جدول الحصص",mediaPath,isPublished:publish.value==="true"});reset();feedback.textContent="تم حفظ صورة الجدول.";await refresh()}catch(e){feedback.textContent=e.message||"تعذر رفع صورة الجدول."}finally{save.disabled=false}});
  root.append(form,list);refresh();if(!host)content.append(root);return;
 }

 if(id==="memories"){
  let editing=null,existingMedia=null;
  const form=adminNode("form","admin-editor-form memories-admin-form");
  const tl=adminNode("label","admin-field-label","عنوان الصورة أو المناسبة"),title=document.createElement("input");title.required=true;title.maxLength=160;title.placeholder="عنوان المناسبة";tl.append(title);
  const bl=adminNode("label","admin-field-label","وصف مختصر (اختياري)"),body=document.createElement("textarea");body.rows=3;body.maxLength=1200;body.placeholder="اكتب وصفاً للصورة";bl.append(body);
  const fl=adminNode("label","admin-field-label","رفع الصورة مباشرة من الهاتف"),file=document.createElement("input");file.type="file";file.accept="image/jpeg,image/png,image/webp";fl.append(file);
  const preview=adminNode("img","memories-admin-thumb");preview.hidden=true;
  const cl=adminNode("label","admin-field-label","تأكيد صلاحية النشر"),consent=document.createElement("input");consent.type="checkbox";cl.append(consent,adminNode("span","","أؤكد أن الصورة مصرح بنشرها وأن الموافقات اللازمة متوفرة."));
  const pl=adminNode("label","admin-field-label","حالة الصورة"),publish=document.createElement("select");[["true","نشر في المعرض"],["false","حفظ كمسودة"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;publish.append(o)});pl.append(publish);
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  const save=adminNode("button","admin-action-primary","حفظ الصورة");save.type="submit";
  const cancel=adminNode("button","admin-action-secondary","إلغاء التعديل");cancel.type="button";cancel.hidden=true;
  file.addEventListener("change",()=>{const f=file.files?.[0];if(!f){preview.hidden=true;return}if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>12*1024*1024){file.value="";preview.hidden=true;feedback.textContent="اختر JPG أو PNG أو WebP بحجم لا يتجاوز 12 ميغابايت.";return}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});
  function reset(){editing=null;existingMedia=null;form.reset();preview.removeAttribute("src");preview.hidden=true;save.textContent="حفظ الصورة";cancel.hidden=true;feedback.textContent=""}
  cancel.addEventListener("click",reset);form.append(tl,bl,fl,preview,cl,pl,save,cancel,feedback);
  const list=adminNode("div","admin-records");
  async function refreshList(){
   list.replaceChildren(adminNode("h4","","معرض الصور"),adminNode("p","admin-empty-state","جارٍ تحميل الصور…"));
   try{const result=await adminApi("memories-admin-list");list.replaceChildren(adminNode("h4","","معرض الصور"));const items=result.memories||[];
    if(!items.length){list.append(adminNode("p","admin-empty-state","لا توجد صور محفوظة بعد."));return}
    items.forEach(item=>{
     const card=adminNode("article","admin-record");card.append(adminNode("b","",item.title),adminNode("p","",item.body||""));
     if(item.media_url){const img=adminNode("img","memories-admin-thumb");img.src=item.media_url;img.alt=item.title;img.loading="lazy";card.append(img)}
     card.append(adminNode("small","",item.is_published?"منشورة":"مسودة"));const actions=adminNode("div","admin-record-actions");
     const edit=adminNode("button","admin-action-secondary","تعديل");edit.type="button";edit.addEventListener("click",()=>{editing=item.id;existingMedia={path:item.media_path,url:item.media_url};title.value=item.title;body.value=item.body||"";publish.value=String(!!item.is_published);if(item.media_url){preview.src=item.media_url;preview.hidden=false}else{preview.removeAttribute("src");preview.hidden=true}save.textContent="حفظ التعديلات";cancel.hidden=false;feedback.textContent="تعديل الصورة المحددة.";form.scrollIntoView({behavior:"smooth",block:"start"})});
     const toggle=adminNode("button","admin-action-secondary",item.is_published?"إلغاء النشر":"نشر");toggle.type="button";toggle.addEventListener("click",async()=>{toggle.disabled=true;try{await adminApi("memories-save",{id:item.id,title:item.title,body:item.body||"",isPublished:!item.is_published,mediaPath:item.media_path||""});await refreshList()}catch(err){feedback.textContent=err.message||"تعذر تغيير حالة النشر."}finally{toggle.disabled=false}});
     const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",async()=>{if(!confirm("هل تريد حذف هذه الصورة؟"))return;del.disabled=true;try{await adminApi("memories-delete",{id:item.id});if(editing===item.id)reset();await refreshList()}catch(err){feedback.textContent=err.message||"تعذر حذف الصورة."}finally{del.disabled=false}});
     actions.append(edit,toggle,del);card.append(actions);list.append(card)
    })
   }catch(err){list.replaceChildren(adminNode("h4","","معرض الصور"),adminNode("p","admin-error",err.message||"تعذر تحميل الصور."))}
  }
  form.addEventListener("submit",async e=>{
   e.preventDefault();if(save.disabled)return;const selected=file.files?.[0];
   if(title.value.trim().length<2){feedback.textContent="اكتب عنوان الصورة.";return}
   if(!editing&&!selected){feedback.textContent="اختر صورة من الهاتف أولاً.";return}
   if(selected&&publish.value==="true"&&!consent.checked){feedback.textContent="أكد صلاحية نشر الصورة أولاً.";return}
   save.disabled=true;feedback.textContent="جارٍ حفظ الصورة…";
   try{let media=existingMedia;if(selected){feedback.textContent="جارٍ رفع الصورة إلى مساحة المدرسة…";media=await uploadAdminImage(selected,"memories")}
    await adminApi("memories-save",{id:editing||undefined,title:title.value.trim(),body:body.value.trim(),isPublished:publish.value==="true",mediaPath:media?.path||""});
    reset();feedback.textContent="تم حفظ الصورة على الخادم.";await refreshList()
   }catch(err){feedback.textContent=err.message||"تعذر حفظ الصورة."}finally{save.disabled=false}
  });
  root.append(form,list);refreshList();if(!host)content.append(root);return
 }

 if(id==="system"){
  const status=adminNode("div","admin-system-status");
  [["Firebase","تهيئة الواجهة فقط"],["Supabase","تهيئة العميل فقط"],["التخزين الحقيقي","غير متصل"],["مصدر البيانات","محلي"]].forEach(([k,v])=>{const row=adminNode("div","admin-system-row");row.append(adminNode("b","",k),adminNode("span","",v));status.append(row)});
  const note=adminNode("p","admin-note","إعدادات الاتصال والصلاحيات تُدار من الخادم.");
  root.append(status,note);if(!host)content.append(root);return;
 }
 if(id==="messages"||id==="requests"){
 const store=id==="messages"?"salahaldin_correspondence_v1":"salahaldin_requests_v1",records=JSON.parse(localStorage.getItem(store)||"[]");
 root.append(adminNode("p","admin-note","هذا القسم غير متصل حالياً بصندوق الوارد السحابي."));
 if(!records.length)root.append(adminNode("p","admin-empty-state","لا توجد مراسلات أو طلبات واردة."));
 records.forEach((x,n)=>{const card=adminNode("article","admin-record");card.append(adminNode("b","",x.type+" · "+x.code),adminNode("p","",x.body),adminNode("small","",x.name||"بدون اسم"));const status=document.createElement("select");["received","in_review","answered","closed"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=({received:"وارد",in_review:"قيد المعالجة",answered:"تم الرد",closed:"مغلق"})[v];status.append(o)});status.value=x.status;status.addEventListener("change",()=>{records[n].status=status.value;localStorage.setItem(store,JSON.stringify(records))});const reply=document.createElement("textarea");reply.rows=2;reply.placeholder="اكتب الرد";reply.value=x.reply||"";const save=adminNode("button","admin-action-secondary","حفظ الرد");save.type="button";save.addEventListener("click",()=>{records[n].reply=reply.value;records[n].status="answered";localStorage.setItem(store,JSON.stringify(records));status.value="answered";save.textContent="تم الحفظ"});card.append(status,reply,save);root.append(card)});
 if(!host)content.append(root);return;
 }
 if(id==="reports"){
  const box=adminNode("div","admin-system-status");
  const refresh=adminNode("button","admin-action-secondary","تحديث التقارير ↻");refresh.type="button";
  const feedback=adminNode("p","admin-note","هذه الأرقام تُجلب مباشرة من قاعدة بيانات المدرسة.");
  const metrics=[
   {label:"الكادر المدرسي",action:"staff-directory-admin-list",key:"staff"},
   {label:"زيارات الطلاب",action:"student-visits-admin-list",key:"visits"},
   {label:"طلبات الإدارة",action:"admin-list-requests",key:"requests"},
   {label:"المراسلات السرية",action:"admin-list-correspondence",key:"correspondence"},
   {label:"التوجيهات المدرسية",action:"guidance-admin-list",key:"posts",fields:{category:"school"}},
   {label:"منشورات المرشد التربوي",action:"guidance-admin-list",key:"posts",fields:{category:"guidance"}},
   {label:"إعلانات المدرسين",action:"teacher-announcements-admin-list",key:"announcements"},
   {label:"التبليغات",action:"announcements-admin-list",key:"announcements"},
   {label:"الصور التذكارية",action:"memories-admin-list",key:"memories"},
   {label:"التقويم والفعاليات",action:"calendar-admin-list",key:"events"},
   {label:"الموارد الدراسية",action:"library-admin-list",key:"items"},
   {label:"أرشيف المدرسة",action:"archive-admin-list",key:"documents"},
   {label:"جداول الحصص",action:"class-schedule-admin-list",key:"schedules"}
  ];
  async function load(){
   refresh.disabled=true;box.replaceChildren(adminNode("p","admin-empty-state","جارٍ جلب إحصاءات قاعدة البيانات…"));
   const results=await Promise.allSettled(metrics.map(async metric=>{
    const data=await adminApi(metric.action,metric.fields||{});
    return {label:metric.label,count:Array.isArray(data[metric.key])?data[metric.key].length:null};
   }));
   box.replaceChildren();let total=0,available=0;
   results.forEach((result,index)=>{
    const row=adminNode("div","admin-system-row");
    row.append(adminNode("b","",metrics[index].label));
    if(result.status==="fulfilled"&&result.value.count!==null){total+=result.value.count;available++;row.append(adminNode("span","",result.value.count+" سجل"))}
    else row.append(adminNode("span","", "تعذر الجلب"));
    box.append(row);
   });
   const summary=adminNode("div","admin-system-row");
   summary.append(adminNode("b","","إجمالي السجلات الظاهرة في التقرير"),adminNode("span","",available+" / "+metrics.length+" أقسام · "+total+" سجل"));
   box.prepend(summary);
   feedback.textContent=available===metrics.length?"اكتمل تحديث جميع الإحصاءات من قاعدة البيانات.":"بعض الأقسام لم تستجب؛ يمكنك إعادة المحاولة.";
   refresh.disabled=false;
  }
  refresh.addEventListener("click",load);root.append(refresh,feedback,box);load();if(!host)content.append(root);return;
 }
 if(id==="identity"){
  const panel=adminNode("section","school-identity-panel");
  const logo=adminNode("img","memories-admin-thumb");logo.src="./public/images/identity/school-logo-optimized.webp";logo.alt="شعار إعدادية صلاح الدين للبنين";
  panel.append(logo,adminNode("h4","","إعدادية صلاح الدين للبنين"),adminNode("p","admin-note","هذا هو الشعار الرسمي المعتمد لهوية التطبيق. تبقى ألوان الواجهة وعناصر الهوية مرتبطة بهذا الشعار."));
  root.append(panel);if(!host)content.append(root);return;
 }
 const form=adminNode("form","admin-editor-form"),label=adminNode("label","admin-field-label","عنوان العنصر"),input=document.createElement("input");input.maxLength=100;input.required=true;label.append(input);
 const bl=adminNode("label","admin-field-label","التفاصيل"),body=document.createElement("textarea");body.rows=4;body.maxLength=1200;bl.append(body);
 const fl=adminNode("label","admin-field-label","مرفق اختياري (يسجل الاسم فقط)"),file=document.createElement("input");file.type="file";file.accept="image/*,.pdf";fl.append(file);
 const save=adminNode("button","admin-action-primary","حفظ كمسودة");save.type="submit";form.append(label,bl,fl,save);
 form.addEventListener("submit",e=>{e.preventDefault();const selected=file.files&&file.files[0];if(selected&&selected.type.startsWith("image/")&&selected.size>1500000){alert("الصورة كبيرة؛ اختر صورة أقل من 1.5 ميغابايت.");return;}const saveRecord=imageData=>{const items=adminRead(id);items.unshift({id:"local-"+Date.now(),title:input.value.trim(),body:body.value.trim(),file:selected?selected.name:"",image:imageData||"",status:"draft",updatedAt:Date.now()});try{adminWrite(id,items);renderAdminModule(id)}catch(_){alert("تعذر حفظ الملف محلياً. قلّل حجم الصورة.");}};if(selected&&selected.type.startsWith("image/")){const reader=new FileReader();reader.onload=()=>saveRecord(String(reader.result));reader.onerror=()=>alert("تعذرت قراءة الصورة.");reader.readAsDataURL(selected)}else saveRecord("");});root.append(form);
 const records=adminRead(id),list=adminNode("div","admin-records");list.append(adminNode("h4","","العناصر ("+records.length+")"));
 if(!records.length)list.append(adminNode("p","admin-empty-state","لا توجد عناصر بعد."));
 records.forEach((x,n)=>{const card=adminNode("article","admin-record");if(x.image){const thumb=adminNode("img","memories-admin-thumb");thumb.src=x.image;thumb.alt=x.title||"صورة مرفقة";thumb.loading="lazy";card.append(thumb)}card.append(adminNode("b","",x.title),adminNode("p","",x.body||"بدون تفاصيل"),adminNode("small","",x.file||"بدون مرفق"),adminNode("small","",x.status==="published"?"منشور":"مسودة"));const toggle=adminNode("button","admin-action-secondary",x.status==="published"?"إلغاء النشر":"نشر في التبويب العام");toggle.type="button";toggle.addEventListener("click",()=>{records[n].status=x.status==="published"?"draft":"published";records[n].updatedAt=Date.now();adminWrite(id,records);renderAdminModule(id)});const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",()=>{records.splice(n,1);adminWrite(id,records);renderAdminModule(id)});card.append(toggle,del);list.append(card)});root.append(list);if(!host)content.append(root);
}
function renderSchoolAI(){
 const panel=adminNode("section","school-ai-chat");
 panel.append(adminNode("div","school-ai-intro","المساعد الذكي المدرسي"),adminNode("p","school-ai-privacy","اسأل عن الدروس أو المفاهيم أو استخدام التطبيق. لا ترسل أسماء الطلبة أو درجاتهم أو معلومات شخصية أو سرية."));
 const prompts=adminNode("div","school-ai-prompts");prompts.append(adminNode("span","school-ai-prompts-title","ابدأ بسؤال سريع"));
 const transcript=adminNode("div","school-ai-transcript");transcript.setAttribute("aria-live","polite");
 transcript.append(adminNode("div","school-ai-bubble school-ai-bubble-assistant","أهلاً! أنا مساعدك الدراسي. اكتب سؤالك، أو اختر أحد الأسئلة المقترحة للبدء."));
 const actions=adminNode("div","school-ai-chat-actions"),clear=adminNode("button","admin-action-secondary school-ai-clear","محادثة جديدة");clear.type="button";actions.append(clear);
 const form=adminNode("form","school-ai-form"),input=document.createElement("textarea");input.rows=2;input.maxLength=4000;input.required=true;input.placeholder="اكتب سؤالك هنا…";input.setAttribute("aria-label","رسالة للمساعد الذكي");
 const send=adminNode("button","admin-action-primary school-ai-send","إرسال");send.type="submit";form.append(input,send);
 const hint=adminNode("small","school-ai-hint","المحادثة مؤقتة في هذه الجلسة، ويمكنك بدء محادثة جديدة في أي وقت.");
 panel.append(prompts,transcript,actions,form,hint);content.append(panel);
 let historyMessages=[],busy=false;
 function bubble(role,text){const node=adminNode("div","school-ai-bubble "+(role==="assistant"?"school-ai-bubble-assistant":"school-ai-bubble-user"));node.textContent=text;transcript.append(node);transcript.scrollTop=transcript.scrollHeight;return node}
 ["اشرح لي مفهوماً دراسياً بطريقة مبسطة","ساعدني على فهم مسألة خطوة بخطوة","كيف أستخدم خدمات التطبيق؟","لخّص لي موضوعاً دراسياً"].forEach(value=>{const b=adminNode("button","school-ai-prompt",value);b.type="button";b.addEventListener("click",()=>{input.value=value;input.focus();form.requestSubmit()});prompts.append(b)});
 clear.addEventListener("click",()=>{if(busy)return;historyMessages=[];transcript.replaceChildren(adminNode("div","school-ai-bubble school-ai-bubble-assistant","بدأنا محادثة جديدة. شنو تحب تتعلم اليوم؟"));hint.textContent="محادثة جديدة · اكتب سؤالك أو اختر اقتراحاً.";input.value="";input.focus()});
 input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();form.requestSubmit()}});
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(busy)return;const text=input.value.trim();if(!text)return;
  const client=window.schoolBackend&&window.schoolBackend.supabase;if(!client){hint.textContent="اتصال المساعد غير مهيأ. تحقق من الإنترنت وحاول لاحقاً.";return}
  historyMessages.push({role:"user",content:text});if(historyMessages.length>12)historyMessages=historyMessages.slice(-12);
  bubble("user",text);input.value="";busy=true;send.disabled=true;clear.disabled=true;send.textContent="جارٍ الرد…";hint.textContent="يكتب المساعد الآن…";
  const pending=bubble("assistant","جارٍ إعداد الإجابة…");
  try{const {data,error}=await client.functions.invoke("bright-api",{body:{messages:historyMessages}});if(error)throw error;if(!data||typeof data.reply!=="string")throw new Error("Invalid assistant response");
   pending.textContent=data.reply;historyMessages.push({role:"assistant",content:data.reply});if(historyMessages.length>12)historyMessages=historyMessages.slice(-12);hint.textContent="تم الرد · يمكنك متابعة السؤال أو بدء محادثة جديدة.";
  }catch(err){pending.textContent="تعذر الاتصال بالمساعد حالياً. حاول بعد قليل.";historyMessages.pop();hint.textContent="لم يُرسل السؤال بنجاح. تحقق من الاتصال أو حاول بعد قليل.";console.warn("[School AI] Request failed",err)}
  finally{busy=false;send.disabled=false;clear.disabled=false;send.textContent="إرسال";input.focus();transcript.scrollTop=transcript.scrollHeight}
 });
}
async function renderStaffDirectory(){
 const shell=adminNode("section","staff-directory");
 const filters=adminNode("div","staff-directory-filters");
 const grade=document.createElement("select");
 [["","كل الصفوف"],["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;grade.append(o)});
 filters.append(grade);
 const list=adminNode("div","staff-directory-list");
 list.append(adminNode("p","admin-empty-state","جارٍ تحميل دليل الكادر…"));
 shell.append(filters,list);content.append(shell);
 const roleLabels={principal:"مدير المدرسة",deputy:"معاون المدير",teacher:"مدرس",counselor:"المرشد التربوي"};
 let staff=[];
 function draw(){
  list.replaceChildren();
  const visible=staff.filter(x=>x.staff_role!=="teacher"||!grade.value||x.grade===grade.value);
  if(!visible.length){list.append(adminNode("div","memories-gallery-empty","لا توجد أسماء منشورة لهذا الاختيار حالياً."));return;}
  const groups=[
   {roles:["principal","deputy"],title:"الإدارة المدرسية والمعاونون"},
   {roles:["counselor"],title:"الإرشاد التربوي"},
   {roles:["teacher"],title:"الهيئة التدريسية"}
  ];
  groups.forEach(group=>{
   const items=visible.filter(x=>group.roles.includes(x.staff_role));
   if(!items.length)return;
   const section=adminNode("section","staff-directory-group");
   section.append(adminNode("h3","",group.title));
   items.forEach(item=>{
    const card=adminNode("article","staff-directory-card");
    card.append(adminNode("b","",item.full_name));
    const meta=[roleLabels[item.staff_role]||"كادر"];
    if(item.grade)meta.push(item.grade);
    if(item.subject)meta.push(item.subject);
    card.append(adminNode("small","",meta.join(" · ")));
    section.append(card);
   });
   list.append(section);
  });
 }
 grade.addEventListener("change",draw);
 try{
  const result=await schoolPortalPublicApi("staff-directory-public");
  staff=(result.staff||[]);
  draw();
 }catch(error){
  list.replaceChildren(adminNode("p","admin-error","تعذر تحميل دليل الكادر حالياً. حاول تحديث الصفحة لاحقاً."));
 }
}
function openSection(id,fromHistory=false){const s=sections[id]||sections.about;if(!fromHistory&&activeSection&&activeSection!==id)sectionTrail.push(activeSection);activeSection=id;lastFocus=document.activeElement;title.textContent=s.title;kicker.textContent=s.kicker;description.textContent=s.description;content.replaceChildren();if(s.apps){const categories=[{name:"الدراسة",items:[["المكتبة الدراسية","library","كتب ومواد ومراجعات"],["جدول الدروس","schedule","الجدول حسب الصف والشعبة"],["الكادر التدريسي","staff","الإدارة والمدرسون"]]},{name:"المدرسة",items:[["مركز الإشعارات","notificationCenter","كل التنبيهات والمنشورات في مكان واحد"],["إرسال مقترحات الطلاب","studentSuggestions","شارك فكرتك مع إدارة المدرسة"],["التقويم والفعاليات","calendar","المواعيد والأنشطة"],["مراسلات الإدارة","correspondence","إرسال ومتابعة مراسلة بكود"],["طلبات الإدارة","requestPortal","تقديم ومتابعة طلب"],["الصور التذكارية","memories","معرض صور المدرسة والفعاليات"],["هوية المدرسة","branding","الشعار وصورة العرض"],["تواصل مع المدرسة","contact","القنوات المدرسية"],["عن المدرسة","schoolAbout","تأسست عام ١٩٦٦ · حكاية المدرسة"]]},{name:"المساحات الخاصة",items:[["المساعد المدرسي","assistant","دليل وخدمات التطبيق"]] }];categories.forEach((group,index)=>{const heading=document.createElement("h3");heading.className="app-category-title";heading.textContent=group.name;content.append(heading);const grid=document.createElement("div");grid.className="app-menu-grid";group.items.forEach(([name,id,detail],n)=>{const button=document.createElement("button");button.className="app-menu-item";button.type="button";button.dataset.open=id;button.style.setProperty("--launch-delay",(index*4+n)*35+"ms");const title=document.createElement("b");title.textContent=name;const desc=document.createElement("small");desc.textContent=detail;if(id!=="admin"){const icon=document.createElement("span");icon.className="app-menu-icon";icon.setAttribute("aria-hidden","true");icon.textContent=["➤","▤","◷","⌘","▧","▦","◎","✳","◉","◇","ⓘ"][index*4+n]||"◈";button.append(icon)}button.append(title,desc);button.addEventListener("click",()=>openSection(id));grid.append(button)});content.append(grid)});}else if(s.schedule){renderSchoolSchedule();}else if(s.calendar){renderSchoolCalendar();}else if(s.contact){const groups=[{heading:"قنوات التبليغات",items:[["قناة التبليغات العامة","https://t.me/SD_Alerts"],["تبليغات السادس العلمي","https://t.me/SD_6th"],["تبليغات الخامس العلمي","https://t.me/SD_5th"],["تبليغات الرابع العلمي","https://t.me/SD_4th"],["قناة التبليغات على واتساب","https://whatsapp.com/channel/0029Vb9JY3I8aKvAQoabMd0j"]]},{heading:"مجموعات المدرسة",items:[["مجموعة متطوعي المدرسة – الصيانة","https://chat.whatsapp.com/CL37DRkH6hy1UBdApFeyus?s=cl&p=a&iam=2"]]}];groups.forEach(group=>{const heading=document.createElement("h3");heading.className="contact-heading";heading.textContent=group.heading;content.append(heading);const list=document.createElement("div");list.className="contact-links";group.items.forEach(([label,url])=>{const a=document.createElement("a");a.className="contact-link";a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;const arrow=document.createElement("span");arrow.textContent="↗";a.append(arrow);list.append(a)});content.append(list)});const admin=document.createElement("section");admin.className="admin-contact";const heading=document.createElement("h3");heading.textContent="رسالة إلى إدارة المدرسة";const intro=document.createElement("p");intro.textContent="للطلب المهم أو الشكوى أو المقترح أو طلب المساعدة: التواصل كتابياً عبر واتساب حصراً، وعدم الاتصال هاتفياً.";const number=document.createElement("p");number.className="admin-number";number.textContent="07763798303";const user=document.createElement("p");user.textContent="اليوزر: @mo_ak89";const steps=document.createElement("p");steps.textContent="يرجى كتابة الاسم الثلاثي، والصف والشعبة، ثم شرح الطلب أو المشكلة بوضوح.";const wa=document.createElement("a");wa.className="contact-primary";wa.href="https://wa.me/9647763798303";wa.target="_blank";wa.rel="noopener noreferrer";wa.textContent="فتح واتساب لإرسال رسالة";admin.append(heading,intro,number,user,steps,wa);content.append(admin);const sign=document.createElement("p");sign.className="contact-signature";sign.textContent="إدارة إعدادية صلاح الدين للبنين · المدير: م.م محمد أكرم الربيعي";content.append(sign)}else if(s.id==="account"){renderStudentRegistration();}else if(s.admin){renderAdminPortal("login");}else if(s.id==="schoolAI"){renderSchoolAI();}else if(s.schoolChannel){renderChannelPosts("school");}else if(s.notificationCenter){renderNotificationCenter();}else if(s.studentSuggestions){renderPrivateSubmission("suggestions");}else if(s.channel){renderChannelPosts(s.channel);}else if(s.broadcast){renderBroadcast();}else if(s.memories){renderMemoriesGallery();}else if(s.collection){renderPublishedCollection(s.collection);}else if(s.correspondence){renderPrivateSubmission("messages");}else if(s.requests){renderPrivateSubmission("requests");}else if(s.branding){const d=JSON.parse(localStorage.getItem("salahaldin_branding_demo_v1")||"null"),box=adminNode("section","published-collection");box.append(adminNode("h3","","هوية المدرسة"));let shown=false;if(d&&(d.image||d.logoUrl)){const im=adminNode("img","memory-card-image");im.src=d.image||d.logoUrl;im.alt="هوية المدرسة";box.append(im);shown=true}const db=window.schoolBackend&&window.schoolBackend.database;if(db){db.ref("schoolBranding/headerImage").once("value").then(snap=>{const record=snap.val(),url=record&&(record.url||record.imageUrl);if(url&&/^https:\/\//i.test(url)){const im=adminNode("img","memory-card-image");im.src=url;im.alt="صورة الهوية المدرسية المعتمدة";box.append(im);shown=true}else if(!shown)box.append(adminNode("p","memories-gallery-empty","لا توجد صورة هوية منشورة حالياً."));}).catch(error=>{console.info("[School branding] Legacy header image unavailable:",error);if(!shown)box.append(adminNode("p","memories-gallery-empty","تعذر تحميل صورة الهوية حالياً."));});}else if(!shown)box.append(adminNode("p","memories-gallery-empty","لا توجد صورة هوية منشورة حالياً."));content.append(box)}else if(s.staff){renderStaffDirectory()}else if(s.schoolAbout){const card=document.createElement("article");card.className="school-history-card";const ornament=document.createElement("div");ornament.className="school-history-ornament";ornament.textContent="❦";ornament.setAttribute("aria-hidden","true");const copy=document.createElement("div");copy.className="school-history-copy";s.message.split("\n").forEach((line,index)=>{const p=document.createElement("p");p.textContent=(index+1)+". "+line;copy.append(p)});card.append(ornament,copy);content.append(card)}else{const box=document.createElement("div");box.className="empty-state";box.textContent=s.message;content.append(box)}backdrop.hidden=false;document.querySelector("#app").inert=true;document.body.style.overflow="hidden";if(!fromHistory)history.pushState({schoolSheet:id},"","#section-"+id);document.querySelector("#close-sheet").focus()}
function closeSection(fromPop=false){if(backdrop.hidden)return;backdrop.hidden=true;activeSection=null;sectionTrail=[];document.querySelector("#app").inert=false;document.body.style.overflow="";if(!fromPop&&history.state&&history.state.schoolSheet)history.back();if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>openSection(btn.dataset.open)));document.querySelector("#close-sheet").addEventListener("click",closeSection);document.querySelector("#return-home").addEventListener("click",()=>{if(sectionTrail.length){if(history.state&&history.state.schoolSheet){history.back();return}const previous=sectionTrail.pop();openSection(previous,true);history.replaceState({schoolSheet:previous},"","#section-"+previous);return}closeSection()});backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeSection()});document.addEventListener("keydown",e=>{if(backdrop.hidden)return;if(e.key==="Escape"){closeSection();return}if(e.key!=="Tab")return;const dialog=backdrop.querySelector("[role=dialog]"),focusable=[...dialog.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])")].filter(el=>!el.hidden&&el.getAttribute("aria-hidden")!=="true");if(!focusable.length){e.preventDefault();dialog.focus();return}const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});window.addEventListener("popstate",event=>{if(backdrop.hidden)return;const target=event.state&&event.state.schoolSheet;if(target&&target!==activeSection){if(sectionTrail.length)sectionTrail.pop();openSection(target,true);return}if(sectionTrail.length){const previous=sectionTrail.pop();openSection(previous,true);history.replaceState({schoolSheet:previous},"","#section-"+previous);return}closeSection(true)});document.querySelector("#year").textContent=new Date().getFullYear();
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el))}else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));