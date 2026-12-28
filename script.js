'use strict';
function initMenu(){
  const toggle=document.getElementById('menuToggle');
  const links=document.getElementById('navLinks');
  if(!toggle||!links)return;
  function setOpen(open){links.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'關閉選單':'開啟選單');toggle.textContent=open?'✕':'☰';}
  toggle.addEventListener('click',()=>setOpen(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){setOpen(false);toggle.focus();}});
  window.matchMedia('(min-width:768px)').addEventListener('change',()=>setOpen(false));
}
function initBackToTop(){
  const button=document.getElementById('backToTop');if(!button)return;
  function update(){button.hidden=window.scrollY<=300;}
  window.addEventListener('scroll',update,{passive:true});update();
  button.addEventListener('click',()=>window.scrollTo({top:0,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
}
function initFilters(){
  const buttons=document.querySelectorAll('[data-filter]');const cards=document.querySelectorAll('[data-category]');if(!buttons.length||!cards.length)return;
  buttons.forEach(button=>button.addEventListener('click',()=>{
    const selected=button.dataset.filter;
    buttons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
    cards.forEach(card=>card.hidden=selected!=='all'&&card.dataset.category!==selected);
  }));
}
function initFAQ(){
  document.querySelectorAll('.faq-toggle').forEach(button=>{
    const answer=document.getElementById(button.getAttribute('aria-controls'));if(!answer)return;
    button.addEventListener('click',()=>{const expanded=button.getAttribute('aria-expanded')==='true';button.setAttribute('aria-expanded',String(!expanded));answer.hidden=expanded;const symbol=button.querySelector('span');if(symbol)symbol.textContent=expanded?'+':'−';});
  });
}
function initFeedbackForm(){
  const form=document.getElementById('feedbackForm');const result=document.getElementById('formResult');if(!form||!result)return;
  const fields=['nickname','email','category','message'];
  function error(id,msg){const field=document.getElementById(id);document.getElementById(id+'Error').textContent=msg;field.setAttribute('aria-invalid',String(Boolean(msg)));}
  form.addEventListener('submit',event=>{
    event.preventDefault();result.textContent='';
    const nickname=form.elements.nickname.value.trim();const email=form.elements.email.value.trim();const category=form.elements.category.value;const message=form.elements.message.value.trim();
    const errors={nickname:!nickname?'請輸入暱稱。':nickname.length>50?'暱稱最多 50 字。':'',email:!email?'請輸入電子郵件。':!/^\S+@[^\s@]+\.[^\s@]+$/.test(email)||form.elements.email.validity.typeMismatch?'請輸入有效的電子郵件格式。':'',category:!category?'請選擇回饋分類。':'',message:message.length<10||message.length>500?'請輸入 10–500 字的意見。':''};
    fields.forEach(id=>error(id,errors[id]));const first=fields.find(id=>errors[id]);if(first){document.getElementById(first).focus();return;}
    result.textContent='前端驗證完成，本表單僅供課程展示，不會傳送資料';form.reset();
  });
  fields.forEach(id=>document.getElementById(id).addEventListener('input',()=>{error(id,'');result.textContent='';}));
}
initMenu();initBackToTop();initFilters();initFAQ();initFeedbackForm();
