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
 function paintStudentFigure(el){el.innerHTML="<svg viewBox=\"0 0 100 100\" xmlns=\"http://www.w3.org/2000/svg\" focusable=\"false\"><defs><linearGradient id=\"portraitSkin\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#e9b995\"/><stop offset=\"1\" stop-color=\"#c98d6d\"/></linearGradient><linearGradient id=\"portraitHair\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop stop-color=\"#26384e\"/><stop offset=\"1\" stop-color=\"#101c2b\"/></linearGradient><linearGradient id=\"portraitShirt\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop stop-color=\"#fff\"/><stop offset=\"1\" stop-color=\"#e9edf1\"/></linearGradient></defs><circle cx=\"50\" cy=\"50\" r=\"49\" fill=\"#f4f0e8\"/><path d=\"M17 96c2-18 14-29 33-29s31 11 33 29\" fill=\"url(#portraitShirt)\" stroke=\"#dce1e6\" stroke-width=\"1.5\"/><path d=\"M35 68l15 13 15-13 8 6-8 22H35l-8-22z\" fill=\"#fff\" stroke=\"#dce1e6\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M45 68l5 7 5-7-2-4h-6z\" fill=\"#8b1725\"/><path d=\"M50 75l-5 6 5 13 5-13z\" fill=\"#8b1725\"/><path d=\"M43 58h14v12l-7 7-7-7z\" fill=\"url(#portraitSkin)\"/><path d=\"M32 36c0-16 8-25 19-25s19 9 19 25v10c0 14-8 23-19 23s-19-9-19-23z\" fill=\"url(#portraitSkin)\"/><path d=\"M29 38c-1-17 7-28 22-28 14 0 22 10 21 26l-5-2-3-8-5 5-9-7-8 7-8 2-1 7z\" fill=\"url(#portraitHair)\"/><path d=\"M30 34c-4 5-5 12-3 19l4 5 2-15zM70 34c4 5 5 12 3 19l-4 5-2-15z\" fill=\"#1a293b\"/><path d=\"M38 42c2-2 5-3 8-2M55 40c3-1 6 0 8 2\" fill=\"none\" stroke=\"#50372f\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M39 47c1.5-1.5 3.5-1.5 5 0M57 47c1.5-1.5 3.5-1.5 5 0\" fill=\"none\" stroke=\"#273342\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M50 47l-1.5 7 3 1\" fill=\"none\" stroke=\"#b77c60\" stroke-width=\"1.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M44 59c3 3 9 3 12 0\" fill=\"none\" stroke=\"#8d5147\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M35 34l4-6 5 2 6-6 6 5 6-2 4 6\" fill=\"none\" stroke=\"#526176\" stroke-width=\"1.1\" opacity=\".55\" stroke-linecap=\"round\"/></svg>";el.setAttribute("aria-hidden","true")}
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
  const copy=node("span","student-home-copy");
  const eyebrow=node("small","student-home-eyebrow",saved?.name?"هويتك المدرسية":"مساحتك الشخصية");
  const name=node("span","student-home-name",saved?.name||"أنشئ هويتك الطلابية");
  const hint=node("small","student-home-hint",saved?.name?"بطاقتك التعريفية · الصف والشعبة":"أنشئ بطاقة تعريف أنيقة داخل التطبيق");
  copy.append(eyebrow,name,hint);
  const action=node("span","student-home-action");action.append(node("b","","عرض الهوية"),node("span","student-home-arrow","←"));
  button.append(emblem,copy,action);button.addEventListener("click",openIdentity);host.append(button);
 }
 function mountHomeIdentityCard(){
  const main=document.querySelector("#app");if(!main||document.querySelector("#student-home-identity"))return;
  const section=node("section","student-home-identity");section.id="student-home-identity";
  const hero=main.querySelector("#home");if(hero)main.insertBefore(section,hero);else main.prepend(section);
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