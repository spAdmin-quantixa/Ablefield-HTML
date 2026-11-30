"use strict";
(() => {
 const cfg=window.PORTAL_CONFIG;
 const sc=document.body.dataset.case;
 const bad=document.body.dataset.defect==='true';
 const by=id=>document.getElementById(id);
 const on=(id,event,fn)=>by(id)?.addEventListener(event,fn);
 window.PortalLab=window.PortalLab||{};
 window.PortalLab.criteria=()=>({buildVersion:cfg.buildVersion,state:cfg.state,activeSeeds:Object.entries(cfg.defects).filter(([,v])=>v).map(([k])=>k.slice(3)),scenario:sc||null});
 const contextDisabled=()=>{try{return localStorage.getItem('northstar-disable-context-changes')==='true';}catch{return false;}};
 if(by('disable-context-changes')){
  by('disable-context-changes').checked=contextDisabled();
  on('context-preferences-form','submit',e=>{e.preventDefault();try{localStorage.setItem('northstar-disable-context-changes',String(by('disable-context-changes').checked));by('context-preferences-status').textContent='Navigation preferences saved in this browser.';}catch{by('context-preferences-status').textContent='Browser storage is unavailable. Preferences could not be saved.';}});
 }
 if(by('workspace-search')){
  on('workspace-search','input',()=>{const term=by('workspace-search').value.trim().toLowerCase();let count=0;document.querySelectorAll('[data-search-result]').forEach(card=>{const show=card.textContent.toLowerCase().includes(term);card.hidden=!show;if(show)count++;});by('workspace-search-status').textContent=count+' matching pages.';});
 }
 if(!sc)return;
 if(sc==='1.4.13'){
  const show=()=>{by('policy-tip').hidden=false;};
  on('tip-trigger','pointerenter',show);on('tip-trigger','focus',show);
  if(bad){on('tip-trigger','pointerleave',()=>{by('policy-tip').hidden=true;});on('tip-trigger','blur',()=>{by('policy-tip').hidden=true;});}
  else {on('tip-wrap','pointerleave',()=>{if(!by('tip-wrap').contains(document.activeElement))by('policy-tip').hidden=true;});on('tip-trigger','blur',()=>{if(!by('tip-wrap').matches(':hover'))by('policy-tip').hidden=true;});}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')by('policy-tip').hidden=true;});
 }
 if(sc==='2.1.1'){
  on('guidance-action','keydown',e=>{if(bad&&['Enter',' '].includes(e.key))e.preventDefault();});
  on('guidance-action','click',e=>{if(bad&&e.detail===0)return;by('guidance-text').hidden=!by('guidance-text').hidden;by('guidance-action').setAttribute('aria-expanded',String(!by('guidance-text').hidden));});
 }
 if(sc==='2.1.2'){
  const buttons=[by('reference-a'),by('reference-b')];
  buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(o=>o.setAttribute('aria-pressed',String(o===b)));by('reference-status').textContent=b.textContent+' selected.';}));
  on('reference-group','keydown',e=>{if(!bad)return;if(e.key==='Tab'){e.preventDefault();const i=buttons.indexOf(document.activeElement);buttons[(i+(e.shiftKey?-1:1)+2)%2].focus();}if(e.key==='Escape')e.preventDefault();});
 }
 if(sc==='2.2.1'){
  const timer=setTimeout(()=>{by('timed-reference').hidden=true;by('timer-status').textContent='This reference has expired. Reload to begin again.';},30000);
  on('timer-off','click',()=>{clearTimeout(timer);by('timer-status').textContent='Time limit is turned off.';by('timer-off').disabled=true;});
 }
 if(sc==='2.2.2')on('notices-pause','click',()=>{const p=by('notice-track');const pause=p.style.animationPlayState!=='paused';p.style.animationPlayState=pause?'paused':'running';by('notices-pause').textContent=pause?'Resume notices':'Pause notices';});
 if(sc==='2.3.3')on('transition-action','click',()=>{const card=by('transition-card');card.classList.remove('animate');const disabled=!bad&&(by('animation-off').checked||matchMedia('(prefers-reduced-motion: reduce)').matches);if(!disabled){void card.offsetWidth;card.classList.add('animate');}});
 if(sc==='2.4.3'){
  let previous=null;let inertBefore=[];const layer=by('review-layer');const buttons=[by('review-close'),by('review-return')];
  const close=()=>{layer.hidden=true;inertBefore.forEach(([el,value])=>el.inert=value);inertBefore=[];if(!bad)previous?.focus();};
  on('review-open','click',()=>{previous=document.activeElement;layer.hidden=false;if(bad)document.querySelector('header a').focus();else{inertBefore=[...document.body.children].filter(el=>el!==layer&&!el.contains(layer)).map(el=>[el,el.inert]);const shell=document.querySelector('.fixture-shell');[...shell.children].filter(el=>!el.contains(layer)).forEach(el=>inertBefore.push([el,el.inert]));inertBefore.forEach(([el])=>el.inert=true);buttons[0].focus();}});
  buttons.forEach(b=>b.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(layer.hidden)return;if(e.key==='Escape'){e.preventDefault();close();}if(e.key==='Tab'&&!bad){if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons[1].focus();}else if(!e.shiftKey&&document.activeElement===buttons[1]){e.preventDefault();buttons[0].focus();}}});
 }
 if(sc==='2.4.11'||sc==='2.4.12'){
  on('coverage-action','click',()=>{by('coverage-panel').hidden=false;by('coverage-close').hidden=false;by('covered-input').focus();});
  on('coverage-close','click',()=>{by('coverage-panel').hidden=true;by('coverage-close').hidden=true;by('coverage-action').focus();});
 }
 if(sc==='2.5.2'){
  const dispatch=()=>{by('dispatch-status').textContent='Sample request dispatched.';};
  on('dispatch-action',bad?'pointerdown':'click',dispatch);
  if(bad)on('dispatch-action','keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();dispatch();}});
 }
 on('preferences-action','click',()=>by('preferences-status').textContent='Preferences saved.');
 document.querySelectorAll('.target-row button').forEach(b=>b.addEventListener('click',()=>by('target-status').textContent=b.getAttribute('aria-label')+' selected.'));
 if(sc==='3.2.1')on('focus-navigation','focus',()=>{if(bad&&!contextDisabled())location.assign(by('focus-navigation').href);});
 if(sc==='3.2.2'){
  const go=()=>{const v=by('destination-choice').value;if(v)location.assign(v);};
  on('destination-choice','change',()=>{if(bad&&!contextDisabled())go();});on('destination-open','click',go);
 }
 if(sc==='3.3.1')on('validation-form','submit',e=>{e.preventDefault();const field=by('validation-reference'),valid=/^\d{6}$/.test(field.value);field.classList.toggle('invalid-reference',!valid);field.setAttribute('aria-invalid',String(!valid));if(valid){by('validation-error').textContent='Reference accepted.';return;}by('validation-error').textContent=bad?'Entry not accepted. Suggested replacement: 000123.':'Reference code is invalid. Enter six digits, for example 000123.';if(!bad)field.setAttribute('aria-describedby','validation-hint validation-error');});
 on('delivery-form','submit',e=>{e.preventDefault();by('delivery-status').textContent='Delivery details saved in this sample.';});
 on('notification-action','click',()=>by('notification-status').textContent='Notification preferences opened.');
 on('save-action','click',()=>by('save-status').textContent='Workspace preferences saved.');
})();
