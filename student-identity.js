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
 function paintStudentFigure(el){el.innerHTML="<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\"><circle cx=\"50\" cy=\"50\" r=\"49\" fill=\"#f5f1e8\"/><path d=\"M22 91c2-17 12-27 28-27s26 10 28 27\" fill=\"#fff\" stroke=\"#d7dce2\" stroke-width=\"2\"/><path d=\"M39 62l11 11 11-11 8 5-10 24H41L31 67z\" fill=\"#fff\" stroke=\"#d7dce2\" stroke-width=\"1.7\" stroke-linejoin=\"round\"/><path d=\"M45 65l5 8 5-8-2-5h-6z\" fill=\"#8c1825\"/><path d=\"M50 72l-5 6 5 13 5-13z\" fill=\"#8c1825\"/><path d=\"M40 24c0-11 7-17 16-16 10 1 15 9 14 20l-2 13c-2 11-9 17-18 15-8-2-13-10-12-20z\" fill=\"#bd805b\"/><path d=\"M38 28c-1-14 7-23 19-22 10 1 16 9 15 20-5-2-9-6-12-11-4 7-12 11-22 13z\" fill=\"#26364a\"/><path d=\"M43 45c4 4 10 5 15 1\" fill=\"none\" stroke=\"#75472f\" stroke-width=\"1.7\" stroke-linecap=\"round\"/></svg>";el.setAttribute("aria-hidden","true")}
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
   const top=node("div","student-id-top"),emblem=node("div","student-id-emblem"),school=node("div","student-id-school");paintStudentFigure(emblem);
   school.append(node("b","","إعدادية صلاح الدين للبنين"),node("small","","بطاقة الهوية الطلابية الرقمية"));
   top.append(emblem,school,node("span","student-id-star","✦"));
   const body=node("div","student-id-body"),avatar=node("div","student-id-avatar"),details=node("div","student-id-details");paintStudentFigure(avatar);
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
  const host=document.querySelector("#student-home-identity");
  let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY)||"null")}catch(_){}
  const account=document.querySelector('.topbar [data-open="account"]');
  if(account){
   const icon=account.querySelector(".profile-icon");
   const label=account.querySelector("span:last-child");
   if(icon){if(saved?.name)paintStudentFigure(icon);else icon.textContent="◇";icon.classList.toggle("has-student-initials",!!saved?.name)}
   if(label)label.textContent=saved?.name||"هويتي";
   account.setAttribute("aria-label",saved?.name?("هوية الطالب "+saved.name):"إنشاء الهوية الطلابية");
  }
  if(!host)return;
  host.replaceChildren();
  const button=node("button","student-home-identity-button");
  button.type="button";button.setAttribute("aria-label",saved?.name?("فتح هوية "+saved.name):"إنشاء الهوية الطلابية");
  const emblem=node("span","student-home-avatar",saved?.name?"":"◇");if(saved?.name)paintStudentFigure(emblem);
  const name=node("span","student-home-name",saved?.name||"إنشاء هويتي");
  const arrow=node("span","student-home-arrow","↙");
  button.append(emblem,name,arrow);button.addEventListener("click",openIdentity);host.append(button);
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