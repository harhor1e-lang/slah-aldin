/* Independent student identity screen.
   Captures the account action before the legacy section router so the form
   remains available even if an older cached app bundle is still active. */
(function(){
 "use strict";
 const KEY="salahaldin_student_identity_v1";
 const $=s=>document.querySelector(s);
 const node=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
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
    const p={name:name.value.trim(),grade:grade.value,section:section.value.trim(),createdAt:existing?.createdAt||new Date().toISOString()};
    if(p.name.length<2||!p.section){feedback.textContent="أكمل الاسم والشعبة حتى نصمم هويتك.";return}
    try{localStorage.setItem(KEY,JSON.stringify(p));showCard(p)}catch(_){feedback.textContent="تعذر حفظ الهوية على هذا الجهاز."}
   });
   const actions=node("div","student-identity-actions"),skip=node("button","admin-action-secondary","تخطي ومتابعة كزائر");
   skip.type="button";skip.addEventListener("click",closeIdentity);actions.append(skip);
   root.append(intro,cta,form,actions);
  }
  if(saved?.name&&saved?.grade&&saved?.section)showCard(saved);else showForm(null);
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