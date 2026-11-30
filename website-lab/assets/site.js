
'use strict';
const cfg=window.PORTAL_CONFIG;
const defect=id=>cfg.defects[id]===true;
const log=(event,data={})=>{try{const a=JSON.parse(sessionStorage.getItem('policy-events')||'[]');a.push({time:new Date().toISOString(),event,...data});sessionStorage.setItem('policy-events',JSON.stringify(a.slice(-200)));}catch{}};
if(defect('WEB-06'))document.body.classList.add('no-nav-focus');
const hero=document.getElementById('hero-image');if(hero){if(false)hero.removeAttribute('alt');else hero.alt='Illustration of a policy and resources portal displayed on a laptop.';}
const cta=document.getElementById('primary-cta');if(cta&&defect('WEB-02'))cta.classList.add('broken-cta');
document.querySelectorAll('[data-app-link]').forEach(el=>{if(cfg.applicationUrl)el.href=cfg.applicationUrl;});
const ph=document.getElementById('policy-subheading');if(ph){const node=document.createElement(defect('WEB-04')?'h4':'h2');node.id=ph.id;node.className='visual-heading';node.textContent=ph.textContent;ph.replaceWith(node);}
document.querySelectorAll('[data-resource-link]').forEach(el=>{el.textContent=defect('WEB-05')?'Click here':el.dataset.resourceLink;});
const trainingButtons=[...document.querySelectorAll('[data-course]')];if(defect('WEB-07'))trainingButtons.forEach((el,i)=>el.tabIndex=[3,1,2][i]);
trainingButtons.forEach(el=>el.addEventListener('click',()=>{const selected=el.getAttribute('aria-pressed')==='true';el.setAttribute('aria-pressed',String(!selected));el.textContent=selected?'Mark complete':'Completed';try{localStorage.setItem('policy-course-'+el.dataset.course,String(!selected));}catch{}log('course-toggle',{course:el.dataset.course,complete:!selected});}));
trainingButtons.forEach(el=>{try{if(localStorage.getItem('policy-course-'+el.dataset.course)==='true'){el.setAttribute('aria-pressed','true');el.textContent='Completed';}}catch{}});
const form=document.getElementById('contact-form');if(form){const name=document.getElementById('contact-name');const lab=document.querySelector('[data-name-label]');if(defect('WEB-03')){lab.removeAttribute('for');}else lab.htmlFor=name.id;
form.addEventListener('submit',e=>{e.preventDefault();const message=document.getElementById('contact-status');const data=new FormData(form);if(!String(data.get('name')||'').trim()||!String(data.get('message')||'').trim()){message.textContent='Enter your name and a message to send your request.';return;}message.textContent='Your help request has been recorded in this browser. Reference HELP-'+Date.now().toString().slice(-6)+'.';log('help-submit');form.reset();});}
window.PortalLab={reset(){for(let i=localStorage.length-1;i>=0;i--){const key=localStorage.key(i);if(key.startsWith('policy-course-'))localStorage.removeItem(key);}sessionStorage.removeItem('policy-events');location.reload();},events(){return JSON.parse(sessionStorage.getItem('policy-events')||'[]');}};
