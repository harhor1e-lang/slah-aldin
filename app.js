const sections={teachersFeed:{title:"إعلانات المدرسين",kicker:"إعلانات الكادر",description:"الإعلانات التي تعتمدها الإدارة للطلبة.",collection:"teachers"},announcements:{title:"التبليغات والإعلانات",kicker:"مركز الإعلانات",description:"الإعلانات والتنبيهات المعتمدة من إدارة المدرسة.",collection:"announcements"},correspondence:{title:"مراسلات الإدارة",kicker:"تواصل بسرية",description:"أرسل مراسلة للإدارة واحتفظ بكود المتابعة.",correspondence:true},requestPortal:{title:"طلبات الإدارة",kicker:"تقديم ومتابعة الطلبات",description:"أرسل طلبك وتابع حالته باستخدام الكود المرجعي.",requests:true},archive:{title:"أرشيف المدرسة",kicker:"المحتوى المؤرشف المنشور",description:"مواد مدرسية اختارت الإدارة إتاحتها في الأرشيف.",collection:"archive"},branding:{title:"هوية المدرسة",kicker:"الهوية الرسمية",description:"الشعار وصورة العرض المعتمدان من الإدارة.",branding:true},library:{title:"المكتبة الدراسية",kicker:"المصادر والمواد",description:"المكتبة مرتبة حسب المرحلة والصف والمادة. ستظهر الملفات المنشورة بعد ربط قاعدة المحتوى المدرسية.",message:"لا توجد مواد مرتبطة حالياً. عند ربط مكتبة المدرسة ستظهر الكتب والملازم والملخصات.",collection:"resources"},schedule:{title:"جدول الدروس",kicker:"الوقت والتنظيم",description:"جدول أسبوعي واضح حسب الصف والشعبة.",message:"الجدول الرسمي لم يُربط بعد. لن نعرض مواعيد تجريبية على أنها جدول المدرسة.",collection:"schedules"},notices:{title:"التوجيهات المدرسية",kicker:"القناة الأولى · توجيهات الإدارة",description:"القناة الرسمية لتوجيهات وتعليمات إدارة المدرسة.",channel:"school"},broadcast:{title:"البث المباشر",kicker:"رسائل إدارة المدرسة",description:"مساحة مخصصة للرسائل العاجلة التي تبثها إدارة المدرسة للطلبة.",broadcast:true},memories:{title:"الصور التذكارية",kicker:"ذاكرة المدرسة",description:"معرض صور المناسبات والأنشطة واللحظات المدرسية المعتمدة.",memories:true},guidance:{title:"المرشد التربوي (أ. أحمد زبون الساعدي)",kicker:"القناة الثانية · الإرشاد التربوي",description:"مساحة مستقلة للإرشادات والتوجيهات التربوية المنشورة للطلبة.",channel:"guidance"},staff:{title:"الكادر التدريسي",kicker:"إدارة ومدرسون",description:"الأسماء والمواد حسب المرحلة، مع اعتماد البيانات قبل نشرها.",staff:true},calendar:{title:"التقويم والفعاليات",kicker:"مواعيد المدرسة",description:"مواعيد الامتحانات والأنشطة والإعلانات الزمنية.",message:"التقويم بانتظار ربط المواعيد المعتمدة من إدارة المدرسة."},assistant:{id:"schoolAI",title:"المساعد الذكي المدرسي",kicker:"اسأل وتعلّم",description:"مساعد عربي للأسئلة العامة والتقنية والتعلم، مع مراعاة خصوصية الطلبة.",message:""},admin:{title:"بوابة الإدارة التجريبية",kicker:"وضع المعاينة · PIN تجريبي",description:"لوحة إدارة تجريبية لا تحفظ أو تنشر أي بيانات حقيقية.",admin:true},account:{title:"حساب الطالب",kicker:"هوية مدرسية",description:"الدخول إلى الخدمات الداخلية يتطلب حساباً مدرسياً موثّقاً.",message:"تسجيل الحساب وربطه بالتحقق المدرسي قيد بناء طبقة المصادقة. لا تدخل بيانات شخصية في واجهة غير متصلة بخدمة آمنة."},about:{title:"عن التطبيق",kicker:"إعدادية صلاح الدين للبنين",description:"معلومات عن التطبيق المدرسي.",message:"تطبيق إعدادية صلاح الدين للبنين."},apps:{title:"قائمة التطبيقات",kicker:"مركز التشغيل المدرسي",description:"اختر مساحة مستقلة؛ لا تُعرض الخدمات كلها على الشاشة الرئيسية.",apps:true},contact:{title:"تواصل مع المدرسة",kicker:"قنوات المدرسة",description:"اختر قناة التواصل المناسبة. قنوات التبليغات والمراحل تفتح مباشرة، أما طلبات الإدارة فتُرسل كتابةً عبر واتساب فقط.",contact:true}};
const backdrop=document.querySelector("#backdrop"),title=document.querySelector("#sheet-title"),kicker=document.querySelector("#sheet-kicker"),description=document.querySelector("#sheet-description"),content=document.querySelector("#sheet-content");let lastFocus=null;
let activeSection=null,sectionTrail=[];async function renderChannelPosts(channelKey){
 const config=channelKey==="guidance"?{name:"المرشد التربوي",subtitle:"أ. أحمد زبون الساعدي",description:"الإرشادات التربوية والدعم المدرسي والإعلانات الخاصة بالطلبة.",avatar:"م",kind:"guidance"}:{name:"التوجيهات المدرسية",subtitle:"إدارة إعدادية صلاح الدين للبنين",description:"الإعلانات والتعليمات والتوجيهات الرسمية المعتمدة من إدارة المدرسة.",avatar:"ص",kind:"school"};
 const shell=document.createElement("section");shell.className="channel-shell";shell.dataset.channel=channelKey;
 const cover=document.createElement("div");cover.className="channel-cover";
 const identity=document.createElement("div");identity.className="channel-identity";
 const avatar=document.createElement("div");avatar.className="channel-avatar";avatar.textContent=config.avatar;avatar.setAttribute("aria-hidden","true");
 const identityText=document.createElement("div");identityText.className="channel-identity-text";
 const name=document.createElement("h3");name.textContent=config.name;
 const subtitle=document.createElement("p");subtitle.textContent=config.subtitle;
 identityText.append(name,subtitle);identity.append(avatar,identityText);
 const about=document.createElement("p");about.className="channel-about";about.textContent=config.description;
 const tools=document.createElement("div");tools.className="channel-toolbar";
 const feedLabel=document.createElement("div");feedLabel.className="channel-feed-label";
 const feedTitle=document.createElement("b");feedTitle.textContent="منشورات القناة";
 const feedHint=document.createElement("small");feedHint.textContent="الأحدث أولاً · قناة إعلانات للقراءة";
 feedLabel.append(feedTitle,feedHint);
 const refresh=document.createElement("button");refresh.type="button";refresh.className="channel-refresh";refresh.textContent="تحديث ↻";refresh.setAttribute("aria-label","تحديث منشورات القناة");
 tools.append(feedLabel,refresh);
 const feed=document.createElement("div");feed.className="channel-feed";feed.setAttribute("aria-live","polite");
 shell.append(cover,identity,about,tools,feed);content.append(shell);
 async function load(){
  feed.replaceChildren();
  const loading=document.createElement("div");loading.className="channel-state";loading.textContent="جارٍ جلب آخر المنشورات...";feed.append(loading);
  refresh.disabled=true;refresh.textContent="جارٍ التحديث…";
  try{
   const db=window.schoolBackend&&window.schoolBackend.database;
   if(!db)throw new Error("خدمة قاعدة البيانات غير مهيأة.");
   const snapshot=await db.ref("public/notices").orderByChild("status").equalTo("published").limitToFirst(100).once("value");
   const records=adminRead("guidance").filter(item=>item.status==="published").map(item=>({...item,channel:"guidance",publishedAt:item.updatedAt}));
   snapshot.forEach(child=>{
    const item=child.val()||{};
    const key=String(item.channel||item.channelKey||item.category||"").toLowerCase();
    const isSchool=["school","admin","notices","التوجيهات المدرسية"].includes(key);
    const isGuidance=["guidance","counselor","الإرشاد","الارشاد"].includes(key);
    if(item.visibility==="public"&&((channelKey==="school"&&isSchool)||(channelKey==="guidance"&&isGuidance)))records.push({id:child.key,...item});
   });
   records.sort((x,y)=>Number(y.publishedAt||y.updatedAt||y.createdAt||0)-Number(x.publishedAt||x.updatedAt||x.createdAt||0));
   feed.replaceChildren();
   if(!records.length){
    const empty=document.createElement("div");empty.className="channel-state channel-empty";
    const mark=document.createElement("span");mark.className="channel-empty-mark";mark.textContent="▤";
    const heading=document.createElement("b");heading.textContent="القناة جاهزة لاستقبال المنشورات";
    const message=document.createElement("p");message.textContent=channelKey==="guidance"?"لم تُنشر إرشادات تربوية في هذه القناة بعد. ستظهر هنا فور اعتمادها ونشرها.":"لم تصدر توجيهات منشورة في هذه القناة بعد. ستظهر الإعلانات الرسمية هنا عند نشرها.";
    empty.append(mark,heading,message);feed.append(empty);return;
   }
   records.forEach(post=>{
    const card=document.createElement("article");card.className="channel-post";
    const head=document.createElement("div");head.className="channel-post-head";
    const author=document.createElement("div");author.className="channel-post-author";
    const authorMark=document.createElement("span");authorMark.className="channel-post-author-mark";authorMark.textContent=config.avatar;
    const authorName=document.createElement("b");authorName.textContent=config.subtitle;
    author.append(authorMark,authorName);head.append(author);
    const dateValue=post.publishedAt||post.updatedAt||post.createdAt;
    if(dateValue){
     const date=document.createElement("time");date.className="channel-post-date";
     const parsed=typeof dateValue==="number"?new Date(dateValue<1e12?dateValue*1000:dateValue):new Date(dateValue);
     if(!Number.isNaN(parsed.getTime())){date.dateTime=parsed.toISOString();date.textContent=new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium",timeStyle:"short"}).format(parsed);head.append(date);}
    }
    card.append(head);
    if(post.title){const heading=document.createElement("h4");heading.className="channel-post-title";heading.textContent=String(post.title);card.append(heading);}
    const bodyText=post.body||post.text||post.message||"";
    if(bodyText){const body=document.createElement("p");body.className="channel-post-body";body.textContent=String(bodyText);card.append(body);}
    const imageUrl=post.imageUrl||post.image||post.attachmentUrl;
    if(typeof imageUrl==="string"&&imageUrl){
     try{const url=new URL(imageUrl,location.href);if(["https:","http:"].includes(url.protocol)){
      if(/\.(?:png|jpe?g|webp|gif)(?:$|\?)/i.test(url.href)||post.imageUrl||post.image){
       const img=document.createElement("img");img.src=url.href;img.alt=post.title||"مرفق القناة";img.loading="lazy";img.decoding="async";card.append(img);
      }else{const link=document.createElement("a");link.className="channel-attachment";link.href=url.href;link.target="_blank";link.rel="noopener noreferrer";link.textContent="فتح المرفق ↗";card.append(link);}
     }}catch(_){}
    }
    feed.append(card);
   });
  }catch(error){
   feed.replaceChildren();const failed=document.createElement("div");failed.className="channel-state channel-error";failed.textContent="تعذر تحميل منشورات القناة حالياً. قد تكون خدمة القراءة أو صلاحيات قاعدة البيانات غير مهيأة بعد.";feed.append(failed);console.warn("[School channels]",error);
  }finally{refresh.disabled=false;refresh.textContent="تحديث ↻";}
 }
 refresh.addEventListener("click",load);
 load();
}
async function renderMemoriesGallery(){
 const panel=adminNode("section","memories-gallery");
 const intro=adminNode("div","memories-gallery-intro");
 intro.append(adminNode("span","memories-gallery-kicker","أرشيف اللحظات المدرسية"),adminNode("h3","","صور تخلّد فعاليات المدرسة"),adminNode("p","","صور المناسبات والأنشطة المدرسية المعتمدة للنشر."));
 panel.append(intro);
 const localNotice=adminNode("p","memories-demo-note","صور المعاينة التي تضيفها الإدارة تظهر على هذا الجهاز فقط إلى حين تفعيل الرفع السحابي.");
 panel.append(localNotice);
 const grid=adminNode("div","memories-gallery-grid");
 let localItems=[];try{localItems=JSON.parse(localStorage.getItem("salahaldin_memories_demo_v1")||"[]");}catch(_){}
 localItems.forEach(item=>grid.append(createMemoryCard(item,true)));
 let remoteCount=0;
 try{
  const db=window.schoolBackend&&window.schoolBackend.database;
  if(db){
   const snap=await db.ref("public/memories").orderByChild("status").equalTo("published").limitToFirst(50).once("value");
   const remote=[];snap.forEach(child=>{const item=child.val()||{};if(item.visibility==="public"&&(item.imageUrl||item.image))remote.push({id:child.key,...item});});
   remote.sort((a,b)=>Number(b.publishedAt||b.updatedAt||0)-Number(a.publishedAt||a.updatedAt||0));
   remote.forEach(item=>{grid.append(createMemoryCard(item,false));remoteCount++;});
  }
 }catch(error){console.warn("[School memories] Public gallery read unavailable:",error);}
 if(!grid.children.length)grid.append(adminNode("div","memories-gallery-empty","لا توجد صور منشورة حالياً. ستظهر هنا الصور التي تعتمدها إدارة المدرسة."));
 else if(!remoteCount&&localItems.length)grid.prepend(adminNode("div","memories-demo-note memories-demo-note-wide","المعروض الآن محتوى تجريبي محفوظ على هذا الجهاز."));
 panel.append(grid);
 const refresh=adminNode("button","admin-action-secondary memories-refresh","تحديث المعرض ↻");refresh.type="button";refresh.addEventListener("click",()=>{content.replaceChildren();renderMemoriesGallery();});
 panel.append(refresh);content.append(panel);
}
function createMemoryCard(item,isDemo){
 const card=adminNode("article","memory-card");
 const image=adminNode("img","memory-card-image");image.src=item.imageUrl||item.image;image.alt=String(item.title||"صورة تذكارية للمدرسة");image.loading="lazy";image.decoding="async";card.append(image);
 const body=adminNode("div","memory-card-body");body.append(adminNode("b","",String(item.title||"فعالية مدرسية")));
 if(item.body||item.description)body.append(adminNode("p","",String(item.body||item.description)));
 const time=item.publishedAt||item.createdAt||item.updatedAt;
 if(time){const date=adminNode("small","",new Intl.DateTimeFormat("ar-IQ",{dateStyle:"medium"}).format(new Date(typeof time==="number"&&time<1e12?time*1000:time)));body.append(date);}
 if(isDemo)body.append(adminNode("small","memory-demo-label","معاينة محلية"));
 card.append(body);return card;
}
async function renderBroadcast(){
 const panel=document.createElement("section");panel.className="broadcast-panel";
 const banner=document.createElement("div");banner.className="broadcast-banner";
 const live=document.createElement("span");live.className="broadcast-live";live.textContent="رسائل الإدارة";
 const symbol=document.createElement("span");symbol.className="broadcast-symbol";symbol.textContent="◉";symbol.setAttribute("aria-hidden","true");
 const heading=document.createElement("h3");heading.textContent="البث المباشر";
 const sub=document.createElement("p");sub.textContent="الرسالة الرسمية التي تبثها إدارة المدرسة لجميع الزوار تظهر هنا.";
 banner.append(live,symbol,heading,sub);
 const feed=adminNode("div","broadcast-feed");feed.append(adminNode("p","broadcast-waiting","جارٍ تحميل رسالة الإدارة…"));
 panel.append(banner,feed);content.append(panel);
 try{
  const db=window.schoolBackend&&window.schoolBackend.database;if(!db)throw new Error("Firebase غير مهيأ");
  const snap=await db.ref("liveBroadcast").once("value"),item=snap.val()||{};
  feed.replaceChildren();
  const message=typeof item.message==="string"?item.message.trim().slice(0,500):"";
  if(item.active!==true||!message){feed.append(adminNode("div","broadcast-message broadcast-waiting","لا توجد رسالة مباشرة منشورة حالياً."));return;}
  const card=adminNode("article","broadcast-message");
  card.append(adminNode("div","broadcast-message-meta","رسالة مباشرة من إدارة المدرسة"),adminNode("h4","","تنبيه الإدارة"),adminNode("p","",message));
  if(item.updatedAt){const time=Number(item.updatedAt);if(Number.isFinite(time)&&time>0)card.append(adminNode("time","",new Date(time).toLocaleString("ar-IQ")));}
  feed.append(card);
 }catch(error){
  feed.replaceChildren(adminNode("p","broadcast-waiting","تعذر تحميل رسالة البث حالياً. تحقق من اتصال القراءة وصلاحيات Firebase."));
  console.warn("[School broadcast]",error);
 }
}
let adminSessionToken="";
let adminDemoUnlocked=false;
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
 {id:"teachers",title:"إعلانات المدرسين",desc:"إضافة إعلان تجريبي ومرفق صوري",icon:"▣"},
 {id:"identity",title:"شعار المدرسة وصورة العرض",desc:"معاينة تحديثات الهوية",icon:"◇"},
 {id:"announcements",title:"التبليغات والإعلانات",desc:"إدارة نماذج التنبيهات",icon:"◉"},
 {id:"guidance",title:"قسم المرشد التربوي",desc:"إرشادات وصور تجريبية",icon:"✧"},
 {id:"requests",title:"طلبات الإدارة",desc:"صندوق الطلبات السحابي وتحديثاتها",icon:"▤"},
 {id:"messages",title:"مراسلات الإدارة",desc:"صندوق المراسلات السري المتصل",icon:"✉"},
 {id:"resources",title:"الموارد الدراسية",desc:"كتب وملازم وأسئلة ومختبرات",icon:"▥"},
 {id:"schedules",title:"الجداول والموارد الصفية",desc:"نماذج جداول تجريبية",icon:"▦"},
 {id:"archive",title:"الأرشيف",desc:"حفظ عناصر داخل جلسة المعاينة",icon:"▧"},
 {id:"reports",title:"التقارير والأدوات",desc:"ملخص نشاط المعاينة",icon:"▤"},
 {id:"memories",title:"الصور التذكارية",desc:"إضافة صور المناسبات واعتمادها للمعرض",icon:"▧"},{id:"system",title:"تغيير رمز الإدارة",desc:"تحديث رمز الدخول من داخل اللوحة",icon:"⚙"}
];
const ADMIN_STORE_PREFIX="salahaldin_admin_";
function adminRead(id){try{return JSON.parse(localStorage.getItem(ADMIN_STORE_PREFIX+id)||"[]")}catch(_){return []}}
function adminWrite(id,items){localStorage.setItem(ADMIN_STORE_PREFIX+id,JSON.stringify(items))}
async function renderPublishedCollection(id){
 const cfg={teachers:["إعلانات المدرسين","لا توجد إعلانات منشورة حالياً."],announcements:["التبليغات والإعلانات","لا توجد إعلانات منشورة حالياً."],resources:["الموارد الدراسية","لا توجد موارد منشورة حالياً."],schedules:["الجداول والموارد الصفية","لا توجد جداول منشورة حالياً."],archive:["أرشيف المدرسة","لا توجد مواد مؤرشفة منشورة حالياً."]},c=cfg[id]||["منشورات المدرسة","لا توجد منشورات حالياً."];
 const shell=adminNode("section","published-collection");shell.append(adminNode("h3","",c[0]));
 let items=adminRead(id).filter(x=>x.status==="published").sort((x,y)=>y.updatedAt-x.updatedAt);
 const db=window.schoolBackend&&window.schoolBackend.database;
 if(db&&id==="resources"){try{const snap=await db.ref("digitalLibrary").orderByChild("published").equalTo(true).limitToLast(100).once("value");snap.forEach(child=>{const x=child.val()||{};if(x.published===true)items.push({id:child.key,title:x.title||"مورد دراسي",body:[x.stage,x.subject].filter(Boolean).join(" · "),url:x.url||"",updatedAt:x.createdAt||0});});}catch(error){console.info("[School collections] Legacy digitalLibrary unavailable:",error);}}
 if(db&&id==="teachers"){try{const snap=await db.ref("schoolBranding/teacherAdvertisements").orderByChild("published").equalTo(true).limitToLast(50).once("value");snap.forEach(child=>{const x=child.val()||{};if(x.published===true&&typeof x.url==="string"&&/^https:\/\//i.test(x.url))items.push({id:child.key,title:"إعلان الكادر التدريسي",url:x.url,updatedAt:x.updatedAt||0});});}catch(error){console.info("[School collections] Legacy teacher advertisements unavailable:",error);}}
 if(!items.length)shell.append(adminNode("div","memories-gallery-empty",c[1]));
 items.forEach(x=>{const card=adminNode("article","published-item");card.append(adminNode("b","",x.title||"عنصر منشور"));if(x.body)card.append(adminNode("p","",x.body));if(x.url&&/^https:\/\//i.test(x.url)){if(id==="teachers"){const img=adminNode("img","memory-card-image");img.src=x.url;img.alt=x.title||"إعلان الكادر";img.loading="lazy";card.append(img)}else{const link=adminNode("a","published-resource-link","فتح المورد ↗");link.href=x.url;link.target="_blank";link.rel="noopener noreferrer";card.append(link)}}if(x.file)card.append(adminNode("small","", "المرفق: "+x.file));if(x.updatedAt)card.append(adminNode("time","",new Date(x.updatedAt).toLocaleDateString("ar-IQ")));shell.append(card)});
 content.append(shell);
}
function renderPrivateSubmission(kind){
 const msg=kind==="messages",panel=adminNode("section","private-submission");
 panel.append(adminNode("h3","",msg?"مراسلة الإدارة بسرية":"تقديم طلب للإدارة"));
 const form=adminNode("form","admin-editor-form");
 const typeLabel=adminNode("label","admin-field-label",msg?"نوع المراسلة":"نوع الطلب"),type=document.createElement("select");
 const options=msg?["استفسار","مقترح","شكوى","طلب مساعدة"]:["طلب وثيقة","طلب إداري","استفسار","مقترح","أخرى"];
 options.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;type.append(o)});typeLabel.append(type);
 const nameLabel=adminNode("label","admin-field-label","الاسم الكامل"),name=document.createElement("input");name.maxLength=100;name.required=true;name.autocomplete="name";nameLabel.append(name);
 const phoneLabel=adminNode("label","admin-field-label","رقم للتواصل (اختياري)"),phone=document.createElement("input");phone.maxLength=40;phone.inputMode="tel";phone.autocomplete="tel";phoneLabel.append(phone);
 const detailsLabel=adminNode("label","admin-field-label","اكتب التفاصيل"),details=document.createElement("textarea");details.required=true;details.maxLength=3000;details.minLength=10;details.rows=5;detailsLabel.append(details);
 const hint=adminNode("small","admin-file-info","الإرسال يتم إلى خادم المدرسة. رقم المتابعة ورمزها السري مطلوبان لاسترجاع الحالة.");
 const submit=adminNode("button","admin-action-primary",msg?"إرسال مراسلة":"إرسال الطلب");submit.type="submit";
 form.append(typeLabel,nameLabel,phoneLabel,detailsLabel,submit,hint);
 const track=adminNode("form","tracking-form");track.append(adminNode("h4","","متابعة "+(msg?"المراسلة":"الطلب")));
 const code=document.createElement("input");code.placeholder=msg?"رقم المتابعة SC-…":"رقم المتابعة SD-…";code.required=true;code.autocomplete="off";
 const token=document.createElement("input");token.placeholder="رمز المتابعة السري";token.required=true;token.autocomplete="off";
 const result=adminNode("div","tracking-result");const trackBtn=adminNode("button","admin-action-secondary","عرض الحالة");trackBtn.type="submit";track.append(code,token,trackBtn,result);
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(submit.disabled)return;
  const client=window.schoolBackend&&window.schoolBackend.supabase;
  if(!client){hint.textContent="الخدمة غير مهيأة. لم يتم إرسال البيانات.";return}
  const requestTypeMap={"طلب وثيقة":"document","طلب إداري":"enrollment","استفسار":"inquiry","مقترح":"inquiry","أخرى":"other"};
  const correspondenceTypeMap={"استفسار":"inquiry","مقترح":"suggestion","شكوى":"complaint","طلب مساعدة":"support"};
  const payload=msg?{action:"create-correspondence",senderName:name.value.trim(),contactPhone:phone.value.trim(),correspondenceType:correspondenceTypeMap[type.value]||"inquiry",details:details.value.trim()}:{action:"create-request",applicantName:name.value.trim(),contactPhone:phone.value.trim(),requestType:requestTypeMap[type.value]||"other",details:details.value.trim()};
  submit.disabled=true;submit.textContent="جارٍ الإرسال…";hint.textContent="يتصل بخادم المدرسة…";
  try{
   const {data,error}=await client.functions.invoke("school-public-portal",{body:payload});
   if(error)throw error;
   if(!data||!data.ok||!data.trackingCode||!data.trackingToken)throw new Error(data?.error||"لم يرجع الخادم بيانات متابعة كاملة.");
   form.replaceChildren(adminNode("h3","",msg?"تم استلام المراسلة بسرية":"تم استلام الطلب"),adminNode("p","","رقم المتابعة:"),adminNode("strong","reference-code",data.trackingCode),adminNode("p","","رمز المتابعة السري (يُعرض مرة واحدة):"),adminNode("strong","reference-code",data.trackingToken),adminNode("p","","احتفظ بالرقم والرمز. لا تشارك رمز المتابعة مع الآخرين."));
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
function adminNode(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function renderAdminPortal(view="login"){
 if(view==="login"&&adminSessionToken)view="dashboard";
 if(view==="dashboard"&&!adminSessionToken)view="login";
 content.replaceChildren();
 const root=adminNode("section","admin-demo admin-console");
 if(view==="login"&&!adminSessionToken){
  const card=adminNode("div","admin-login-card");
  card.append(adminNode("h3","","دخول الإدارة الآمن"),adminNode("p","","أدخل رمز المدير المهيأ على الخادم. لا يوجد رمز تجريبي ظاهر داخل الموقع."));
  const form=adminNode("form","admin-pin-form");
  const pin=document.createElement("input");pin.type="password";pin.inputMode="numeric";pin.autocomplete="current-password";pin.maxLength=128;pin.placeholder="رمز المدير";pin.required=true;pin.setAttribute("aria-label","رمز المدير");
  const submit=adminNode("button","admin-action-primary","تسجيل الدخول");submit.type="submit";
  const feedback=adminNode("p","admin-feedback");feedback.setAttribute("aria-live","polite");
  form.append(pin,submit,feedback);
  form.addEventListener("submit",async e=>{e.preventDefault();submit.disabled=true;feedback.textContent="جارٍ التحقق من الجلسة…";
   try{const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;const response=await fetch(cfg.url+"/functions/v1/"+cfg.functions.adminGateway,{method:"POST",headers:{"Content-Type":"application/json","apikey":cfg.publishableKey,"Authorization":"Bearer "+cfg.publishableKey},body:JSON.stringify({action:"login",pin:pin.value})});
    const data=await response.json();if(!response.ok||!data.ok||!data.session)throw new Error(data.error||"فشل تسجيل الدخول");
    adminSessionToken=data.session;adminDemoUnlocked=true;renderAdminPortal("dashboard");
   }catch(err){feedback.textContent=err.message||"تعذر تسجيل الدخول. تأكد من الرمز والاتصال.";pin.value="";pin.focus()}finally{submit.disabled=false}
  });
  card.append(form);root.append(card);
 }else if(view==="dashboard"&&adminSessionToken){
  const top=adminNode("div","admin-dashboard-head");top.append(adminNode("div","","لوحة الإدارة"),adminNode("span","admin-demo-pill","جلسة خادم"));
  root.append(top,adminNode("p","admin-dashboard-intro","صندوق الطلبات والمراسلات متصلان بقاعدة البيانات، وتُحفظ الردود من خلال جلسة المدير."));
  const grid=adminNode("div","admin-module-grid");
  adminModules.forEach(m=>{const b=adminNode("button","admin-module-card");b.type="button";b.append(adminNode("span","admin-module-icon",m.icon),adminNode("b","",m.title),adminNode("small","",m.desc));b.addEventListener("click",()=>renderAdminModule(m.id));grid.append(b)});
  const logout=adminNode("button","admin-action-secondary","إنهاء جلسة الإدارة");logout.type="button";logout.addEventListener("click",()=>{adminSessionToken="";adminDemoUnlocked=false;renderAdminPortal("login")});
  root.append(grid,logout);
 }else if(view==="dashboard"){renderAdminPortal("login");return}
 else{renderAdminModule(view,root)}
 content.append(root);
}
function renderAdminModule(id,host){
 const root=host||content.querySelector(".admin-demo")||adminNode("section","admin-demo");
 if(!host)root.replaceChildren(adminNode("div","admin-demo-ribbon","وضع تجريبي · لا تُنشر البيانات"));
 const module=adminModules.find(m=>m.id===id);if(!module){root.append(adminNode("p","admin-error","القسم المطلوب غير معروف؛ رجعنا إلى لوحة الإدارة بدلاً من فتح قسم آخر."));if(!host)content.append(root);return;}
 const head=adminNode("div","admin-module-head");
 const back=adminNode("button","admin-back","← لوحة الإدارة");back.type="button";back.addEventListener("click",()=>renderAdminPortal("dashboard"));
 head.append(back,adminNode("h3","",module.title),adminNode("p","",module.desc));root.append(head);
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
 if(id==="memories"){
  const form=adminNode("form","admin-editor-form memories-admin-form");
  const titleLabel=adminNode("label","admin-field-label","عنوان الصورة أو المناسبة");
  const titleInput=document.createElement("input");titleInput.type="text";titleInput.maxLength=100;titleInput.placeholder="مثلاً: فعالية اليوم المدرسي";titleInput.required=true;titleLabel.append(titleInput);
  const bodyLabel=adminNode("label","admin-field-label","وصف مختصر (اختياري)");
  const bodyInput=document.createElement("textarea");bodyInput.rows=3;bodyInput.maxLength=500;bodyInput.placeholder="اكتب وصفاً مناسباً للصورة";bodyLabel.append(bodyInput);
  const fileLabel=adminNode("label","admin-field-label","اختيار صورة مصرح بنشرها");
  const fileInput=document.createElement("input");fileInput.type="file";fileInput.accept="image/jpeg,image/png,image/webp";fileInput.required=true;fileLabel.append(fileInput);
  const hint=adminNode("small","admin-file-info","تجربة محلية على هذا الجهاز فقط؛ لا يتم رفع الصور إلى الخادم.");
  const submit=adminNode("button","admin-action-primary","اعتماد ونشر تجريبي");submit.type="submit";
  form.append(titleLabel,bodyLabel,fileLabel,hint,submit);
  form.addEventListener("submit",e=>{
   e.preventDefault();
   const selected=fileInput.files&&fileInput.files[0];
   if(!selected||!/^image\/(jpeg|png|webp)$/.test(selected.type)){hint.textContent="اختر صورة بصيغة JPG أو PNG أو WebP.";return;}
   if(selected.size>1200000){hint.textContent="حجم الصورة أكبر من 1.2 ميغابايت. اختر صورة أصغر للمعاينة.";return;}
   const reader=new FileReader();
   reader.onload=()=>{
    const item={id:"demo-"+Date.now(),title:titleInput.value.trim(),body:bodyInput.value.trim(),image:String(reader.result),createdAt:Date.now(),status:"published",demo:true};
    try{const existing=JSON.parse(localStorage.getItem("salahaldin_memories_demo_v1")||"[]");existing.unshift(item);localStorage.setItem("salahaldin_memories_demo_v1",JSON.stringify(existing));renderAdminModule("memories");}
    catch(_){hint.textContent="تعذر الحفظ المحلي. قد تكون مساحة التخزين ممتلئة.";}
   };
   reader.onerror=()=>{hint.textContent="تعذرت قراءة الصورة. حاول اختيار ملف آخر.";};
   reader.readAsDataURL(selected);
  });
  root.append(form);
  const list=adminNode("div","admin-demo-records");list.append(adminNode("h4","","صور المعاينة"));
  let items=[];try{items=JSON.parse(localStorage.getItem("salahaldin_memories_demo_v1")||"[]");}catch(_){}
  if(!items.length)list.append(adminNode("p","admin-demo-empty","لا توجد صور تجريبية بعد."));
  items.forEach(item=>{
   const card=adminNode("article","admin-demo-record memories-admin-record");
   const img=adminNode("img","memories-admin-thumb");img.src=item.image;img.alt=item.title;img.loading="lazy";card.append(img,adminNode("b","",item.title),adminNode("p","",item.body||"بدون وصف"));
   const del=adminNode("button","admin-delete","حذف من المعاينة");del.type="button";del.addEventListener("click",()=>{const next=items.filter(x=>x.id!==item.id);localStorage.setItem("salahaldin_memories_demo_v1",JSON.stringify(next));renderAdminModule("memories");});card.append(del);list.append(card);
  });
  root.append(list,adminNode("p","admin-demo-note","هذه الصور تظهر في معرض هذا الجهاز فقط. الربط السحابي والنشر لجميع الأجهزة يحتاجان تفعيل خدمة التخزين وصلاحية النشر على الخادم."));
  if(!host)content.append(root);return;
 }
 if(id==="system"){
  const status=adminNode("div","admin-system-status");
  [["Firebase","تهيئة الواجهة فقط"],["Supabase","تهيئة العميل فقط"],["التخزين الحقيقي","غير مستخدم في المعاينة"],["وضع البيانات","محلي مؤقت"]].forEach(([k,v])=>{const row=adminNode("div","admin-system-row");row.append(adminNode("b","",k),adminNode("span","",v));status.append(row)});
  const note=adminNode("p","admin-demo-note","هذه الشاشة للعرض فقط. لا تغيّر إعدادات الاتصال أو قواعد الصلاحيات.");
  root.append(status,note);if(!host)content.append(root);return;
 }
 if(id==="messages"||id==="requests"){
 const store=id==="messages"?"salahaldin_correspondence_v1":"salahaldin_requests_v1",records=JSON.parse(localStorage.getItem(store)||"[]");
 root.append(adminNode("p","admin-demo-note","صندوق وارد محلي تجريبي؛ لا توجد مزامنة سحابية بعد."));
 if(!records.length)root.append(adminNode("p","admin-demo-empty","لا توجد مراسلات أو طلبات واردة."));
 records.forEach((x,n)=>{const card=adminNode("article","admin-demo-record");card.append(adminNode("b","",x.type+" · "+x.code),adminNode("p","",x.body),adminNode("small","",x.name||"بدون اسم"));const status=document.createElement("select");["received","in_review","answered","closed"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=({received:"وارد",in_review:"قيد المعالجة",answered:"تم الرد",closed:"مغلق"})[v];status.append(o)});status.value=x.status;status.addEventListener("change",()=>{records[n].status=status.value;localStorage.setItem(store,JSON.stringify(records))});const reply=document.createElement("textarea");reply.rows=2;reply.placeholder="اكتب الرد";reply.value=x.reply||"";const save=adminNode("button","admin-action-secondary","حفظ الرد");save.type="button";save.addEventListener("click",()=>{records[n].reply=reply.value;records[n].status="answered";localStorage.setItem(store,JSON.stringify(records));status.value="answered";save.textContent="تم الحفظ"});card.append(status,reply,save);root.append(card)});
 if(!host)content.append(root);return;
 }
 if(id==="reports"){const box=adminNode("div","admin-system-status");adminModules.forEach(m=>{const row=adminNode("div","admin-system-row");row.append(adminNode("b","",m.title),adminNode("span","",adminRead(m.id).length+" عنصر"));box.append(row)});root.append(box,adminNode("p","admin-demo-note","إحصاءات محلية تجريبية."));if(!host)content.append(root);return}
 if(id==="identity"){const form=adminNode("form","admin-editor-form"),label=adminNode("label","admin-field-label","رفع شعار المدرسة أو صورة العرض مباشرة من جهازك"),file=document.createElement("input");file.type="file";file.accept="image/jpeg,image/png,image/webp";file.required=true;label.append(file);const preview=adminNode("img","memories-admin-thumb");preview.hidden=true;const hint=adminNode("p","admin-demo-note","اختر الصورة من معرض الهاتف أو الملفات. الحفظ الحالي معاينة محلية على هذا الجهاز.");file.addEventListener("change",()=>{const f=file.files&&file.files[0];if(!f)return;if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size>1800000){file.value="";preview.hidden=true;hint.textContent="اختر JPG أو PNG أو WebP بحجم أقل من 1.8 ميغابايت.";return}const rd=new FileReader();rd.onload=()=>{preview.src=String(rd.result);preview.hidden=false};rd.readAsDataURL(f)});const save=adminNode("button","admin-action-primary","حفظ الصورة للمعاينة");save.type="submit";form.append(label,preview,save,hint);form.addEventListener("submit",e=>{e.preventDefault();const f=file.files&&file.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{localStorage.setItem("salahaldin_branding_demo_v1",JSON.stringify({image:String(rd.result),updatedAt:Date.now()}));hint.textContent="حُفظت الصورة للمعاينة على هذا الجهاز."}catch(_){hint.textContent="تعذر الحفظ؛ الصورة كبيرة على مساحة المتصفح."}};rd.readAsDataURL(f)});root.append(form);if(!host)content.append(root);return}
 const form=adminNode("form","admin-editor-form"),label=adminNode("label","admin-field-label","عنوان العنصر"),input=document.createElement("input");input.maxLength=100;input.required=true;label.append(input);
 const bl=adminNode("label","admin-field-label","التفاصيل"),body=document.createElement("textarea");body.rows=4;body.maxLength=1200;bl.append(body);
 const fl=adminNode("label","admin-field-label","مرفق اختياري (يسجل الاسم فقط)"),file=document.createElement("input");file.type="file";file.accept="image/*,.pdf";fl.append(file);
 const save=adminNode("button","admin-action-primary","حفظ كمسودة");save.type="submit";form.append(label,bl,fl,save);
 form.addEventListener("submit",e=>{e.preventDefault();const selected=file.files&&file.files[0];if(selected&&selected.type.startsWith("image/")&&selected.size>1500000){alert("الصورة كبيرة؛ اختر صورة أقل من 1.5 ميغابايت.");return;}const saveRecord=imageData=>{const items=adminRead(id);items.unshift({id:"local-"+Date.now(),title:input.value.trim(),body:body.value.trim(),file:selected?selected.name:"",image:imageData||"",status:"draft",updatedAt:Date.now()});try{adminWrite(id,items);renderAdminModule(id)}catch(_){alert("تعذر حفظ الملف محلياً. قلّل حجم الصورة.");}};if(selected&&selected.type.startsWith("image/")){const reader=new FileReader();reader.onload=()=>saveRecord(String(reader.result));reader.onerror=()=>alert("تعذرت قراءة الصورة.");reader.readAsDataURL(selected)}else saveRecord("");});root.append(form);
 const records=adminRead(id),list=adminNode("div","admin-demo-records");list.append(adminNode("h4","","العناصر ("+records.length+")"));
 if(!records.length)list.append(adminNode("p","admin-demo-empty","لا توجد عناصر بعد."));
 records.forEach((x,n)=>{const card=adminNode("article","admin-demo-record");if(x.image){const thumb=adminNode("img","memories-admin-thumb");thumb.src=x.image;thumb.alt=x.title||"صورة مرفقة";thumb.loading="lazy";card.append(thumb)}card.append(adminNode("b","",x.title),adminNode("p","",x.body||"بدون تفاصيل"),adminNode("small","",x.file||"بدون مرفق"),adminNode("small","",x.status==="published"?"منشور":"مسودة"));const toggle=adminNode("button","admin-action-secondary",x.status==="published"?"إلغاء النشر":"نشر في التبويب العام");toggle.type="button";toggle.addEventListener("click",()=>{records[n].status=x.status==="published"?"draft":"published";records[n].updatedAt=Date.now();adminWrite(id,records);renderAdminModule(id)});const del=adminNode("button","admin-delete","حذف");del.type="button";del.addEventListener("click",()=>{records.splice(n,1);adminWrite(id,records);renderAdminModule(id)});card.append(toggle,del);list.append(card)});root.append(list);if(!host)content.append(root);
}
function renderSchoolAI(){
 const panel=adminNode("section","school-ai-chat");
 panel.append(adminNode("div","school-ai-intro","المساعد الذكي المدرسي"),adminNode("p","school-ai-privacy","اسأل عن الدراسة أو استخدام التطبيق. لا ترسل أسماء الطلبة أو درجاتهم أو معلومات شخصية/سرية."));
 const transcript=adminNode("div","school-ai-transcript");transcript.setAttribute("aria-live","polite");
 const welcome=adminNode("div","school-ai-bubble school-ai-bubble-assistant","أهلاً! أساعدك بالأسئلة العامة والتقنية والتعلم، وأرشدك إلى أقسام التطبيق.");
 transcript.append(welcome);
 const form=adminNode("form","school-ai-form");
 const input=document.createElement("textarea");input.rows=2;input.maxLength=4000;input.required=true;input.placeholder="اكتب سؤالك هنا…";input.setAttribute("aria-label","رسالة للمساعد الذكي");
 const send=adminNode("button","admin-action-primary school-ai-send","إرسال");send.type="submit";
 const hint=adminNode("small","school-ai-hint","الخدمة قد تتوقف مؤقتاً عند بلوغ حد الاستخدام.");
 form.append(input,send);panel.append(transcript,form,hint);content.append(panel);
 let historyMessages=[],busy=false;
 function bubble(role,text){const node=adminNode("div","school-ai-bubble "+(role==="assistant"?"school-ai-bubble-assistant":"school-ai-bubble-user"));node.textContent=text;transcript.append(node);transcript.scrollTop=transcript.scrollHeight;return node}
 form.addEventListener("submit",async e=>{
  e.preventDefault();if(busy)return;
  const text=input.value.trim();if(!text)return;
  const client=window.schoolBackend&&window.schoolBackend.supabase;
  if(!client){hint.textContent="اتصال المساعد غير مهيأ. تحقق من الإنترنت وحاول لاحقاً.";return}
  historyMessages.push({role:"user",content:text});if(historyMessages.length>12)historyMessages=historyMessages.slice(-12);
  bubble("user",text);input.value="";busy=true;send.disabled=true;send.textContent="جارٍ الرد…";hint.textContent="يكتب المساعد الآن…";
  const pending=bubble("assistant","جارٍ إعداد الإجابة…");
  try{
   const {data,error}=await client.functions.invoke("bright-api",{body:{messages:historyMessages}});
   if(error)throw error;
   if(!data||typeof data.reply!=="string")throw new Error("Invalid assistant response");
   pending.textContent=data.reply;historyMessages.push({role:"assistant",content:data.reply});
   if(historyMessages.length>12)historyMessages=historyMessages.slice(-12);
   hint.textContent="تم الرد · المحادثة مؤقتة في هذه الجلسة.";
  }catch(err){
   pending.textContent="تعذر الاتصال بالمساعد حالياً. حاول بعد قليل.";
   historyMessages.pop();hint.textContent="تحقق من الاتصال أو انتظر قليلاً إذا وصلت إلى حد الاستخدام.";
   console.warn("[School AI] Request failed",err);
  }finally{busy=false;send.disabled=false;send.textContent="إرسال";input.focus();transcript.scrollTop=transcript.scrollHeight}
 });
}
function openSection(id,fromHistory=false){const s=sections[id]||sections.about;if(!fromHistory&&activeSection&&activeSection!==id)sectionTrail.push(activeSection);activeSection=id;lastFocus=document.activeElement;title.textContent=s.title;kicker.textContent=s.kicker;description.textContent=s.description;content.replaceChildren();if(s.apps){const categories=[{name:"الدراسة",items:[["المكتبة الدراسية","library","كتب ومواد ومراجعات"],["جدول الدروس","schedule","الجدول حسب الصف والشعبة"],["الكادر التدريسي","staff","الإدارة والمدرسون"]]},{name:"المدرسة",items:[["التوجيهات المدرسية","notices","قناة توجيهات الإدارة"],["المرشد التربوي (أ. أحمد زبون الساعدي)","guidance","قناة الإرشادات التربوية"],["التقويم والفعاليات","calendar","المواعيد والأنشطة"],["إعلانات المدرسين","teachersFeed","إعلانات الكادر"],["التبليغات والإعلانات","announcements","مركز الإعلانات"],["مراسلات الإدارة","correspondence","إرسال ومتابعة مراسلة بكود"],["طلبات الإدارة","requestPortal","تقديم ومتابعة طلب"],["أرشيف المدرسة","archive","المواد المؤرشفة المنشورة"],["الصور التذكارية","memories","معرض صور المدرسة والفعاليات"],["هوية المدرسة","branding","الشعار وصورة العرض"],["تواصل مع المدرسة","contact","القنوات المدرسية"]]},{name:"المساحات الخاصة",items:[["المساعد المدرسي","assistant","دليل وخدمات التطبيق"],["حساب الطالب","account","هوية وخدمات الطالب"],["عن التطبيق","about","معلومات المنصة"]]}];categories.forEach((group,index)=>{const heading=document.createElement("h3");heading.className="app-category-title";heading.textContent=group.name;content.append(heading);const grid=document.createElement("div");grid.className="app-menu-grid";group.items.forEach(([name,id,detail],n)=>{const button=document.createElement("button");button.className="app-menu-item";button.type="button";button.dataset.open=id;button.style.setProperty("--launch-delay",(index*4+n)*35+"ms");const title=document.createElement("b");title.textContent=name;const desc=document.createElement("small");desc.textContent=detail;if(id!=="admin"){const icon=document.createElement("span");icon.className="app-menu-icon";icon.setAttribute("aria-hidden","true");icon.textContent=["➤","▤","◷","⌘","▧","▦","◎","✳","◉","◇","ⓘ"][index*4+n]||"◈";button.append(icon)}button.append(title,desc);button.addEventListener("click",()=>openSection(id));grid.append(button)});content.append(grid)});}else if(s.contact){const groups=[{heading:"قنوات التبليغات",items:[["قناة التبليغات العامة","https://t.me/SD_Alerts"],["تبليغات السادس العلمي","https://t.me/SD_6th"],["تبليغات الخامس العلمي","https://t.me/SD_5th"],["تبليغات الرابع العلمي","https://t.me/SD_4th"],["قناة التبليغات على واتساب","https://whatsapp.com/channel/0029Vb9JY3I8aKvAQoabMd0j"]]},{heading:"مجموعات المدرسة",items:[["مجموعة متطوعي المدرسة – الصيانة","https://chat.whatsapp.com/CL37DRkH6hy1UBdApFeyus?s=cl&p=a&iam=2"]]}];groups.forEach(group=>{const heading=document.createElement("h3");heading.className="contact-heading";heading.textContent=group.heading;content.append(heading);const list=document.createElement("div");list.className="contact-links";group.items.forEach(([label,url])=>{const a=document.createElement("a");a.className="contact-link";a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent=label;const arrow=document.createElement("span");arrow.textContent="↗";a.append(arrow);list.append(a)});content.append(list)});const admin=document.createElement("section");admin.className="admin-contact";const heading=document.createElement("h3");heading.textContent="رسالة إلى إدارة المدرسة";const intro=document.createElement("p");intro.textContent="للطلب المهم أو الشكوى أو المقترح أو طلب المساعدة: التواصل كتابياً عبر واتساب حصراً، وعدم الاتصال هاتفياً.";const number=document.createElement("p");number.className="admin-number";number.textContent="07763798303";const user=document.createElement("p");user.textContent="اليوزر: @mo_ak89";const steps=document.createElement("p");steps.textContent="يرجى كتابة الاسم الثلاثي، والصف والشعبة، ثم شرح الطلب أو المشكلة بوضوح.";const wa=document.createElement("a");wa.className="contact-primary";wa.href="https://wa.me/9647763798303";wa.target="_blank";wa.rel="noopener noreferrer";wa.textContent="فتح واتساب لإرسال رسالة";admin.append(heading,intro,number,user,steps,wa);content.append(admin);const sign=document.createElement("p");sign.className="contact-signature";sign.textContent="إدارة إعدادية صلاح الدين للبنين · المدير: م.م محمد أكرم الربيعي";content.append(sign)}else if(s.admin){renderAdminPortal("login");}else if(s.id==="schoolAI"){renderSchoolAI();}else if(s.channel){renderChannelPosts(s.channel);}else if(s.broadcast){renderBroadcast();}else if(s.memories){renderMemoriesGallery();}else if(s.collection){renderPublishedCollection(s.collection);}else if(s.correspondence){renderPrivateSubmission("messages");}else if(s.requests){renderPrivateSubmission("requests");}else if(s.branding){const d=JSON.parse(localStorage.getItem("salahaldin_branding_demo_v1")||"null"),box=adminNode("section","published-collection");box.append(adminNode("h3","","هوية المدرسة"));let shown=false;if(d&&(d.image||d.logoUrl)){const im=adminNode("img","memory-card-image");im.src=d.image||d.logoUrl;im.alt="هوية المدرسة";box.append(im);shown=true}const db=window.schoolBackend&&window.schoolBackend.database;if(db){db.ref("schoolBranding/headerImage").once("value").then(snap=>{const record=snap.val(),url=record&&(record.url||record.imageUrl);if(url&&/^https:\/\//i.test(url)){const im=adminNode("img","memory-card-image");im.src=url;im.alt="صورة الهوية المدرسية المعتمدة";box.append(im);shown=true}else if(!shown)box.append(adminNode("p","memories-gallery-empty","لا توجد صورة هوية منشورة حالياً."));}).catch(error=>{console.info("[School branding] Legacy header image unavailable:",error);if(!shown)box.append(adminNode("p","memories-gallery-empty","تعذر تحميل صورة الهوية حالياً."));});}else if(!shown)box.append(adminNode("p","memories-gallery-empty","لا توجد صورة هوية منشورة حالياً."));content.append(box)}else if(s.staff){const rows=[["الإدارة","قيد اعتماد الأسماء"],["الرابع العلمي","المواد والكادر"],["الخامس العلمي","المواد والكادر"],["السادس العلمي","المواد والكادر"]],list=document.createElement("div");list.className="staff-list";rows.forEach(([a,b])=>{const row=document.createElement("div");row.className="staff-row";const strong=document.createElement("b"),small=document.createElement("small");strong.textContent=a;small.textContent=b;row.append(strong,small);list.append(row)});content.append(list);const note=document.createElement("p");note.className="empty-state";note.textContent="سيتم تحميل الأسماء المعتمدة من مصدر الإدارة، وعدم عرض بيانات غير مؤكدة.";content.append(note)}else{const box=document.createElement("div");box.className="empty-state";box.textContent=s.message;content.append(box)}backdrop.hidden=false;document.querySelector("#app").inert=true;document.body.style.overflow="hidden";if(!fromHistory)history.pushState({schoolSheet:id},"","#section-"+id);document.querySelector("#close-sheet").focus()}
function closeSection(fromPop=false){if(backdrop.hidden)return;backdrop.hidden=true;activeSection=null;sectionTrail=[];document.querySelector("#app").inert=false;document.body.style.overflow="";if(!fromPop&&history.state&&history.state.schoolSheet)history.back();if(lastFocus&&lastFocus.focus)lastFocus.focus()}
document.querySelectorAll("[data-open]").forEach(btn=>btn.addEventListener("click",()=>openSection(btn.dataset.open)));document.querySelector("#close-sheet").addEventListener("click",closeSection);document.querySelector("#return-home").addEventListener("click",()=>{if(sectionTrail.length&&history.state&&history.state.schoolSheet)history.back();else closeSection()});backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeSection()});document.addEventListener("keydown",e=>{if(backdrop.hidden)return;if(e.key==="Escape"){closeSection();return}if(e.key!=="Tab")return;const dialog=backdrop.querySelector("[role=dialog]"),focusable=[...dialog.querySelectorAll("button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex=\"-1\"])")].filter(el=>!el.hidden&&el.getAttribute("aria-hidden")!=="true");if(!focusable.length){e.preventDefault();dialog.focus();return}const first=focusable[0],last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});window.addEventListener("popstate",event=>{if(backdrop.hidden)return;const target=event.state&&event.state.schoolSheet;if(target){sectionTrail.pop();openSection(target,true)}else closeSection(true)});document.querySelector("#year").textContent=new Date().getFullYear();
if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll(".reveal").forEach(el=>observer.observe(el))}else document.querySelectorAll(".reveal").forEach(el=>el.classList.add("visible"));
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));