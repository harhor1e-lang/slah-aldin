/* Independent student identity screen.
   Captures the account action before the legacy section router so the form
   remains available even if an older cached app bundle is still active. */
(function(){
 "use strict";
 const KEY="salahaldin_student_identity_v1";
 const $=s=>document.querySelector(s);
 const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};

 function makeVisitKey(){
  try{return "visit_"+Array.from(crypto.getRandomValues(new Uint8Array(24))).map(x=>x.toString(16).padStart(2,"0")).join("")}
  catch(_){return "visit_"+Date.now().toString(36)+"_"+Math.random().toString(36).slice(2,24)}
 }
 function recordStudentVisit(profile){
  if(!profile?.studentId||!profile?.name||!profile?.grade||!profile?.section)return;
  const cfg=window.SCHOOL_BACKEND_CONFIG?.supabase;
  if(!cfg?.url||!cfg?.publishableKey||!cfg?.functions?.publicPortal)return;
  const marker="salahaldin_visit_sent_"+profile.studentId;
  if(sessionStorage.getItem(marker))return;
  let visitKey=sessionStorage.getItem("salahaldin_visit_key_v1");
  if(!visitKey){visitKey=makeVisitKey();sessionStorage.setItem("salahaldin_visit_key_v1",visitKey)}
  fetch(cfg.url+"/functions/v1/"+cfg.functions.publicPortal,{
   method:"POST",headers:{"Content-Type":"application/json",apikey:cfg.publishableKey,Authorization:"Bearer "+cfg.publishableKey},
   body:JSON.stringify({action:"student-visit",visitKey,studentName:profile.name,grade:profile.grade,section:profile.section})
  }).then(response=>{if(response.ok)sessionStorage.setItem(marker,"1")}).catch(()=>{});
 }
 function initials(name){return String(name||"").trim().split(/\\s+/).slice(0,2).map(x=>x[0]||"").join("")||"ط"}
 function openIdentity(){
  const backdrop=$("#backdrop"),content=$("#sheet-content");
  if(!backdrop||!content)return;
  $("#sheet-kicker").textContent="مساحتك المدرسية";
  $("#sheet-title").textContent="هويتك المدرسية";
  $("#sheet-description").textContent="أنشئ بطاقة تعريف شخصية داخل التطبيق أو تابع كزائر.";
  content.replaceChildren();
  const root=node("section","student-identity-shell");
  let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){}
  function showCard(p){
   root.replaceChildren();
   const card=node("article","student-id-card");
   const top=node("div","student-id-top"),emblem=node("div","student-id-emblem","ص"),school=node("div","student-id-school");
   school.append(node("b","","إعدادية صلاح الدين للبنين"),node("small","","بطاقة الهوية الطلابية الرقمية"));
   top.append(emblem,school,node("span","student-id-star","✦"));
   const body=node("div","student-id-body"),avatar=node("div","student-id-avatar",initials(p.name)),details=node("div","student-id-details");
   details.append(node("span","student-id-label","أهلاً بك في مجتمع المدرسة"),node("h3","",p.name),node("p","","طالب · "+p.grade+" · الشعبة "+p.section));
   body.append(avatar,details);
   const foot=node("div","student-id-footer");foot.append(node("span","","هويتك داخل التطبيق"),node("span","","عضوية شخصية"));
   card.append(top,body,foot);
   const note=node("p","student-id-note","هذه بطاقة تعريف داخل التطبيق، وليست وثيقة مدرسية رسمية.");
   const actions=node("div","student-identity-actions");
   const edit=node("button","admin-action-primary","تعديل الهوية");edit.type="button";edit.addEventListener("click",()=>showForm(p));
   const guest=node("button","admin-action-secondary","متابعة إلى التطبيق");guest.type="button";guest.addEventListener("click",closeIdentity);
   actions.append(edit,guest);root.append(card,note,actions);
  }
  function showForm(existing){
   root.replaceChildren();
   const intro=node("div","student-identity-intro");
   intro.append(node("span","student-identity-kicker","بطاقتك · اسمك · انتماؤك المدرسي"),node("h3","","أنشئ هويتك الطلابية"),node("p","","خطوات بسيطة حتى نصمم لك بطاقة شخصية أنيقة بألوان إعدادية صلاح الدين للبنين."));
   const cta=node("div","student-register-cta","سجّل الآن وأنشئ هويتك الطلابية");
   const form=node("form","admin-editor-form student-identity-form");
   const label=(caption,control)=>{const l=node("label","admin-field-label",caption);l.append(control);return l};
   const name=document.createElement("input");name.type="text";name.required=true;name.maxLength=100;name.autocomplete="name";name.placeholder="اكتب اسمك";name.value=existing?.name||"";
   const grade=document.createElement("select");
   [["الرابع العلمي","الرابع العلمي"],["الخامس العلمي","الخامس العلمي"],["السادس العلمي","السادس العلمي"]].forEach(([v,t])=>{const o=node("option","",t);o.value=v;grade.append(o)});
   if(existing?.grade)grade.value=existing.grade;
   const section=document.createElement("input");section.type="text";section.required=true;section.maxLength=20;section.placeholder="مثال: أ";section.value=existing?.section||"";
   const feedback=node("p","admin-feedback");feedback.setAttribute("aria-live","polite");
   const save=node("button","admin-action-primary","تأكيد التسجيل وإنشاء هويتي");save.type="submit";
   form.append(label("الاسم الذي يظهر على هويتك",name),label("الصف الدراسي",grade),label("الشعبة",section),save,feedback);
   form.addEventListener("submit",e=>{
    e.preventDefault();
    const p={name:name.value.trim(),grade:grade.value,section:section.value.trim(),studentId:existing?.studentId||makeVisitKey(),createdAt:existing?.createdAt||new Date().toISOString()};
    if(p.name.length<2||!p.section){feedback.textContent="أكمل الاسم والشعبة حتى نصمم هويتك.";return}
    try{localStorage.setItem(KEY,JSON.stringify(p));recordStudentVisit(p);showCard(p);refreshHomeIdentityCard()}catch(_){feedback.textContent="تعذر حفظ الهوية على هذا الجهاز."}
   });
   const actions=node("div","student-identity-actions"),skip=node("button","admin-action-secondary","تخطي ومتابعة كزائر");
   skip.type="button";skip.addEventListener("click",closeIdentity);actions.append(skip);
   root.append(intro,cta,form,actions);
  }
  if(saved?.name&&saved?.grade&&saved?.section){recordStudentVisit(saved);showCard(saved)}else showForm(null);
  content.append(root);
  backdrop.hidden=false;
  $("#app").inert=true;
  document.body.style.overflow="hidden";
  history.pushState({schoolSheet:"account"},"","#section-account");
  setTimeout(()=>root.querySelector("input")?.focus(),80);
 }
 function closeIdentity(){
  const backdrop=$("#backdrop");if(!backdrop)return;
  backdrop.hidden=true;$("#app").inert=false;document.body.style.overflow="";
  if(location.hash==="#section-account")history.back();
 }

 function refreshHomeIdentityCard(){
  const host=document.querySelector("#student-home-identity");if(!host)return;
  let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){}
  host.replaceChildren();
  const copy=node("div","student-home-copy");
  copy.append(node("span","student-identity-kicker","مساحتك الخاصة داخل التطبيق"));
  const actions=node("div","student-home-actions");
  if(saved?.name&&saved?.grade&&saved?.section){
   const mini=node("div","student-home-profile");
   mini.append(node("span","student-home-avatar",initials(saved.name)),node("span","student-home-profile-text"));
   mini.querySelector(".student-home-profile-text").append(node("b","",saved.name),node("small","",saved.grade+" · الشعبة "+saved.section));
   copy.append(node("h2","","هويتك الطلابية جاهزة"),node("p","","بطاقتك الشخصية محفوظة على هذا الجهاز."));
   const open=node("button","student-home-open","عرض هويتي");open.type="button";open.addEventListener("click",openIdentity);
   actions.append(open);host.append(mini,copy,actions);
  }else{
   copy.append(node("h2","","ابدأ بهويتك الطلابية"),node("p","","اكتب اسمك وصفك وشعبتك، ونصمم لك بطاقة ترحيبية خاصة تظهر في بداية التطبيق."));
   const create=node("button","student-home-open","إنشاء هويتي الآن ←");create.type="button";create.addEventListener("click",openIdentity);
   actions.append(create);host.append(copy,actions);
  }
 }
 function mountHomeIdentityCard(){
  const main=document.querySelector("#app");if(!main||document.querySelector("#student-home-identity"))return;
  const section=node("section","student-home-identity");section.id="student-home-identity";
  const launcher=main.querySelector(".app-launch");if(launcher)main.insertBefore(section,launcher);else main.append(section);
  refreshHomeIdentityCard();
  let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){}
  if(saved?.name)recordStudentVisit(saved);
 }
 window.openStudentIdentity=openIdentity;
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mountHomeIdentityCard,{once:true});
 else mountHomeIdentityCard();

 document.addEventListener("click",function(e){
  const trigger=e.target.closest&&e.target.closest('[data-open="account"]');
  if(!trigger)return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  openIdentity();
 },true);
 window.addEventListener("popstate",function(){
  const backdrop=$("#backdrop");
  if(backdrop&&!backdrop.hidden&&location.hash!=="#section-account"){
   backdrop.hidden=true;$("#app").inert=false;document.body.style.overflow="";
  }
 });
})();