'use strict';
const $ = (s, root=document) => root.querySelector(s), $$ = (s, root=document) => [...root.querySelectorAll(s)];
const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const theme=$('#theme');
const symbol=theme.querySelector('.theme-symbol');
const sun='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>';
const moon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg>';
function updateTheme(){const light=root.dataset.theme==='light';symbol.innerHTML=light?moon:sun;theme.setAttribute('aria-label',light?'Switch to dark mode':'Switch to light mode');theme.title=theme.getAttribute('aria-label');}
updateTheme();let themeBusy=false;
theme.addEventListener('click',()=>{if(themeBusy)return;const light=root.dataset.theme==='light',dir=light?-1:1;root.dataset.theme=light?'dark':'light';try{localStorage.setItem('ap-theme',root.dataset.theme)}catch{}if(matchMedia('(prefers-reduced-motion: reduce)').matches||!symbol.animate){updateTheme();return}themeBusy=true;const anim=symbol.animate([{transform:'rotate(0deg) scale(1)',opacity:1},{transform:`rotate(${dir*180}deg) scale(.45)`,opacity:0},{transform:`rotate(${dir*360}deg) scale(1)`,opacity:1}],{duration:600,easing:'ease-in-out'});setTimeout(updateTheme,300);anim.finished.catch(()=>{}).finally(()=>{updateTheme();themeBusy=false});});
const menu=$('#menu'),nav=$('#navlinks');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');menu.textContent='☰'}
menu.addEventListener('click',()=>{if(nav.classList.contains('open'))closeMenu();else{nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Close navigation');menu.textContent='✕'}});
nav.addEventListener('click',e=>{if(e.target.matches('a'))closeMenu()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
function scrollProgress(){const max=root.scrollHeight-innerHeight;$('#progress').style.width=(max>0?scrollY/max*100:0)+'%'}
addEventListener('scroll',scrollProgress,{passive:true});scrollProgress();
const sections=$$('main section[id]');if('IntersectionObserver'in window){const navObs=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){$$('.navlinks a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id))}}},{rootMargin:'-12% 0px -60% 0px'});sections.forEach(s=>navObs.observe(s));}
const roles=['Software development','QA automation','Data engineering','Full-stack development'];let ri=0;if(!reduced)setInterval(()=>{$('#role').textContent=roles[++ri%roles.length]},2800);
const portrait=$('#portrait');if(!reduced&&matchMedia('(pointer:fine)').matches){portrait.addEventListener('pointermove',e=>{const r=portrait.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.style.transform='perspective(900px) rotateX('+(-y*6)+'deg) rotateY('+(x*6)+'deg)'});portrait.addEventListener('pointerleave',()=>portrait.style.transform='');}
function setupFilters(buttons,cards,key,group){buttons.forEach(b=>b.addEventListener('click',()=>{const value=b.dataset[key];buttons.forEach(t=>{t.classList.toggle('active',t===b);t.setAttribute('aria-pressed',String(t===b))});cards.forEach(c=>c.hidden=value!=='all'&&!c.dataset[group].split(' ').includes(value));}))}
setupFilters($$('[data-filter]'),$$('.project'),'filter','categories');setupFilters($$('[data-skill]'),$$('.skill'),'skill','skillgroup');
if(!reduced&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,final=Number(el.dataset.count),start=performance.now(),suffix=el.dataset.suffix||'';const draw=t=>{const k=Math.min(1,(t-start)/950);const n=Math.floor(final*(1-Math.pow(1-k,3)));el.textContent=n>=100000?Math.round(n/1000)+'K':n.toLocaleString('en-IN')+suffix;if(k<1)requestAnimationFrame(draw)};requestAnimationFrame(draw);io.unobserve(el)})},{threshold:.4});$$('[data-count]').forEach(el=>io.observe(el))}
const dialog=$('#lightbox'),dialogImg=$('#lightbox-image'),dialogCaption=$('#lightbox-caption');
$$('.image-open').forEach(b=>b.addEventListener('click',()=>{dialogImg.src=b.dataset.image;dialogImg.alt=b.querySelector('img').alt;dialogCaption.textContent=b.dataset.caption;dialog.showModal()}));
$('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
const output=$('#terminal-output'),input=$('#command'),history=[];let historyIndex=0;
const commandNames=['help','about','skills','projects','experience','education','github','linkedin','resume','contact','clear','whoami'];
const texts={help:'Commands: '+commandNames.join(', '),about:'Final-year E&TC engineering student at I²IT Pune. I build full-stack applications, automated test suites and data pipelines.',skills:'Python · SQL · JavaScript · React · Node.js · Pytest · Selenium · Postman · JMeter · PostgreSQL · pandas',projects:'QA Command Center | SafeTrack | SafeTrack Analytics | HireSync — see the Work section.',experience:'AICTE–EduSkills Java Full Stack Virtual Internship, Jan–Mar 2026.',education:'International Institute of Information Technology, Pune · E&TC Engineering · 2023–2027',github:'https://github.com/adarshpj09',linkedin:'https://www.linkedin.com/in/adarshpj/',resume:'Two resumes are available in the Resumes section: QA Automation and Data Engineering.',contact:'2004apadarshparjane@gmail.com',whoami:'Adarsh Parjane'};
function addLine(text,accent=false){const p=document.createElement('p');p.textContent=text;if(accent)p.className='terminal-accent';output.append(p);output.scrollTop=output.scrollHeight}
function run(raw){const cmd=raw.trim().toLowerCase();if(!cmd)return;history.push(raw);historyIndex=history.length;if(cmd==='clear'){output.replaceChildren();return}addLine('❯ '+raw,true);addLine(texts[cmd]||'Command not found. Type help for available commands.')}
$('#terminal-form').addEventListener('submit',e=>{e.preventDefault();run(input.value);input.value='';input.focus()});$$('[data-command]').forEach(b=>b.addEventListener('click',()=>{run(b.dataset.command);input.focus()}));$('#terminal-clear').addEventListener('click',()=>output.replaceChildren());input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();historyIndex=Math.max(0,historyIndex-1);input.value=history[historyIndex]||''}else if(e.key==='ArrowDown'){e.preventDefault();historyIndex=Math.min(history.length,historyIndex+1);input.value=history[historyIndex]||''}else if(e.key==='Tab'&&input.value){const match=commandNames.filter(c=>c.startsWith(input.value.toLowerCase()));if(match.length===1){e.preventDefault();input.value=match[0]}}});
const copy=$('#copy-email');copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText('2004apadarshparjane@gmail.com');$('#copy-status').textContent='Email copied.'}catch{$('#copy-status').textContent='Select the email address above to copy it.'}});
const gh=$('#github-data'),refresh=$('#github-refresh');
function renderRepos(repos){gh.replaceChildren();if(!repos.length){gh.textContent='No public repositories returned. Visit the GitHub profile.';return}repos.slice(0,4).forEach(repo=>{const a=document.createElement('a');a.href=repo.html_url;a.target='_blank';a.rel='noopener';a.textContent=repo.name+' ↗'+(repo.language?' · '+repo.language:'');gh.append(a)});}
async function loadRepos(){refresh.disabled=true;refresh.textContent='Loading…';try{let cache;try{cache=JSON.parse(sessionStorage.getItem('ap-repos')||'null')}catch{}if(cache&&Date.now()-cache.time<300000){renderRepos(cache.repos);return}const result=await fetch('https://api.github.com/users/adarshpj09/repos?sort=updated&per_page=6',{signal:AbortSignal.timeout(8000)});if(!result.ok)throw Error('GitHub unavailable');const repos=await result.json();if(!Array.isArray(repos))throw Error('Invalid response');try{sessionStorage.setItem('ap-repos',JSON.stringify({time:Date.now(),repos}))}catch{}renderRepos(repos)}catch{gh.textContent='Live GitHub data is currently unavailable. Use the profile link above.'}finally{refresh.disabled=false;refresh.textContent='Refresh repositories'}}
refresh.addEventListener('click',loadRepos);
// Contact works on static hosting. An optional Formspree endpoint enables direct delivery.
const contact=$('form[name=contact]'), contactSubmit=$('#contact-submit'), contactNote=$('#contact-note'), contactStatus=$('#contact-status');
const contactEndpoint=(contact.dataset.formEndpoint||'').trim();
const directDelivery=/^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/.test(contactEndpoint);
if(directDelivery){
  contactSubmit.textContent='Send message ↗';
  contactNote.textContent='Your message will be submitted through Formspree.';
}
function emailDraft(form){
  const name=String(form.get('name')||'').trim(), email=String(form.get('email')||'').trim(), message=String(form.get('message')||'').trim();
  return 'mailto:2004apadarshparjane@gmail.com?subject='+encodeURIComponent('Portfolio enquiry from '+name)+'&body='+encodeURIComponent(message+'\n\nReply to: '+email);
}
contact.addEventListener('submit',async e=>{
  e.preventDefault();
  if(!contact.reportValidity())return;
  const data=new FormData(contact);
  if(!directDelivery){
    contactStatus.textContent='Your email draft is ready. Please send it from your email app; nothing has been sent yet.';
    location.href=emailDraft(data);
    return;
  }
  contactSubmit.disabled=true;
  contactSubmit.textContent='Sending…';
  contactStatus.textContent='';
  try{
    const response=await fetch(contactEndpoint,{method:'POST',body:data,headers:{Accept:'application/json'},signal:AbortSignal.timeout(15000)});
    if(!response.ok)throw Error('Submission failed');
    contactStatus.textContent='Message submitted successfully. Thank you!';
    contact.reset();
  }catch{
    contactStatus.textContent='Unable to confirm delivery. Please try again or use the email link. Your message has been kept.';
  }finally{
    contactSubmit.disabled=false;
    contactSubmit.textContent='Send message ↗';
  }
});
