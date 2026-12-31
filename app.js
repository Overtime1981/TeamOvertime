const $=s=>document.querySelector(s), nav=$('nav'), modal=$('dialog'), panel=$('#panel');
const profiles=[['Antione Johnson','Program Director & Coach','antione-johnson.jpg'],['Rahsean Melvin','Coach','rahsean-melvin.jpg'],['Marquis Standard','NYC Lead & Coach','marquis-standard.png'],['Spencer Smith','Westchester Lead & Coach','spencer-smith.jpg']];
$('#people').innerHTML=profiles.map(([name,role,photo])=>'<div><img alt="'+name+'" src="'+photo+'"><h3>'+name+'</h3>'+role+'</div>').join('');
function menu(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.onkeydown=e=>{if(e.key==='Escape')menu(false)};
function highlight(){let link=$('nav a');for(let a of nav.querySelectorAll('a[href^="#"]'))if($(a.hash).getBoundingClientRect().top<=130)link=a;nav.querySelectorAll('a').forEach(a=>a.classList.toggle('active',link===a))}
window.addEventListener('scroll',highlight);highlight();
const slides=[['hero-player',$('#eyebrow').textContent,$('h1').innerHTML,$('#intro').textContent,'Explore programs'],['aau-huddle','Spring circuits','On the<br><em>circuit.</em>','Proud participants in the Uncle Drew and New Balance E32 circuits.','Join the Bandits','join'],['huddle','AAU basketball','Play your<br><em>game.</em>','Join teammates in Westchester for competitive tournaments and a season of growth.','Become a Bandit','join'],['ball','Overtime Training Co.','Own your<br><em>game.</em>','Build your handle, sharpen your reads and play with confidence. Train year-round at any skill level.','Train me','training']];
let current=0;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// Cross-fade: leave a copy of the old photo on top and fade it out.
function fade(){const photo=$('.photo');if(calm||!photo.style.backgroundImage)return;const old=photo.cloneNode();photo.after(old);old.animate({opacity:[1,0]},800).onfinish=()=>old.remove()}
// Reserve room for the longest intro so the page doesn't jump between slides.
function reserve(){const p=$('#intro'),now=p.textContent;p.style.minHeight='';p.style.minHeight=Math.max(...slides.map(s=>{p.textContent=s[3];return p.offsetHeight}))+'px';p.textContent=now}
window.addEventListener('resize',reserve);document.fonts.ready.then(reserve);
function slide(i){current=(i+slides.length)%slides.length;let [img,tag,title,desc,label,opens]=slides[current];fade();$('#action').textContent=label;if(opens)$('#action').dataset.open=opens;else delete $('#action').dataset.open;$('.photo').style.backgroundImage='url('+img+'.webp?v=20261230c)';$('.photo').classList.toggle('drive',current===0);$('#home').classList.toggle('duo',current===1);$('#eyebrow').textContent=tag;$('h1').innerHTML=title;$('#intro').textContent=desc;[...$('#bars').children].forEach((el,j)=>{el.classList.toggle('active',j===current);el.setAttribute('aria-pressed',j===current)})}
slides.forEach((s,i)=>{let b=document.createElement('button');b.setAttribute('aria-label',s[1]);b.onclick=()=>{slide(i);restart()};$('#bars').append(b)});reserve();slide(0);$('#action').onclick=()=>{if(!$('#action').dataset.open)$('#program').scrollIntoView()};$('#next').onclick=()=>{slide(current+1);restart()};$('#prev').onclick=()=>{slide(current-1);restart()};
// Auto-play. Waits while a banner button is in use, a pop-up is open or the tab is hidden.
const SLIDE_SECONDS=6;
let playing=!calm, timer;
function restart(){clearInterval(timer);if(playing)timer=setInterval(()=>{if(!document.hidden&&!modal.open&&!document.querySelector('#home button:hover,#home button:focus-visible'))slide(current+1)},SLIDE_SECONDS*1000)}
function setPlaying(on){playing=on;$('#play').setAttribute('aria-label',on?'Pause slideshow':'Play slideshow');$('#play').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(on?'M9 5v14M15 5v14':'M8 5v14l11-7z')+'"/></svg>';$('.content').setAttribute('aria-live',on?'off':'polite');restart()}
$('#play').onclick=()=>setPlaying(!playing);setPlaying(playing);
slides.forEach(s=>{new Image().src=s[0]+'.webp?v=20261230c'});
const btn=(key,label)=>'<button data-open="'+key+'">'+label+'</button>';
const topics={join:'Join the Bandits',events:'Events',contact:'Contact us',training:'Skills training',player:'Player sponsorship',partner:'Team partnership',updates:'Tryout updates',west:'Bandits (Westchester)'};
const areas='<p>We currently run teams in Westchester, New York.</p><div class="area"><strong>Westchester</strong>'+btn('west','Ask about Westchester')+'</div><div class="area soon"><strong>New York City</strong><b>Coming soon</b></div><div class="area soon"><strong>Detroit</strong><b>Coming soon</b></div>';
const sources=['Friend or family','Bandits player or parent','Coach or staff member','Social media','Google or web search','Game or tournament','Community event','Current sponsor or partner','Other'];
// Web3Forms keys (safe to be public). Each key delivers to one inbox. An inbox without a key opens an email draft instead.
const formKeys={
'Info@TeamOvertime.org':'b2568a4b-2529-441c-aaa6-38e75bf879a0',
'Info@TrainOvertime.com':'9c1369a6-1229-467b-af9d-3fac883c1bf3'
};
async function send(form,topic){
const button=form.querySelector('button'), status=form.querySelector('.status'), email=form.dataset.email, f=new FormData(form);
const names={name:form.querySelector('[name=player]')?'Parent or Guardian':'Name',email:'email',player:'Player',grade:'Grade',company:'Company',source:'Heard About Us',message:'Message',botcheck:'botcheck'};
const data={access_key:formKeys[email],subject:topic+' - Team Overtime website',from_name:'Team Overtime website'};
for(const [k,v] of f)data[names[k]]=v;
button.disabled=true;button.textContent='Sending…';status.textContent='';
try{
const res=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(data)});
if(!res.ok||!(await res.json()).success)throw 0;
const done=document.createElement('p');done.className='sent';done.tabIndex=-1;done.textContent='Thank you! Your message was sent. We’ll get back to you soon.';form.replaceWith(done);done.focus();
}catch{button.disabled=false;button.textContent='Send message';status.textContent='Your message didn’t send. Please try again, or email us at '+email+'.'}
}
function openBox(key){
let body='';
if(key==='join')body=areas;
else if(key==='events')body='<p>Westchester tryout dates for the upcoming season haven’t been announced. Ask the club to email you when registration opens.</p>'+btn('updates','Request updates')+'<details><summary>Past tryouts · 2026</summary><p>Both sessions took place at The School of the Holy Child, 2225 Westchester Ave, Rye, NY. The fee was $25 per player.</p><p><b>August 15 · Fall / Winter</b><br>Grades 6–10, 9–11 AM</p><p><b>February 28 · Spring</b><br>Grades 5–7, 9–10:30 AM<br>Grades 8–11, 10:30 AM–noon</p></details>';
else{
let sports=['west','updates','training'].includes(key);
const email=key==='training'?'Info@TrainOvertime.com':'Info@TeamOvertime.org', direct=!!formKeys[email];
body=(key==='training'?'<img src="drills.webp" alt="A coach leading ball-handling drills"><p>Ask Overtime Training Co. about workout times and availability.</p>':'')+'<form data-email="'+email+'">'+(sports?'<label>Player Name<input required name="player" autocomplete="off" maxlength="90"></label><label>Player Grade<input required name="grade" maxlength="24"></label>':'')+'<label>'+(sports?'Parent or Guardian Name':'Your Name')+'<input required name="name" autocomplete="name" maxlength="90"></label>'+(direct?'<label>Email<input required type="email" name="email" autocomplete="email" maxlength="120"></label>':'')+(key==='partner'?'<label>Company Name<input required name="company" autocomplete="organization" maxlength="90"></label><label>How Did You Hear About Us?<select required name="source"><option value="">Select one</option>'+sources.map(s=>'<option>'+s+'</option>').join('')+'</select></label>':'')+'<label>Message<textarea required name="message" rows="3" maxlength="650">'+(sports?'Please send me details about '+topics[key].toLowerCase().replace('bandits (westchester)','the Bandits (Westchester)')+'. ':'')+'</textarea></label>'+(direct?'<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none"><p class="status" role="alert"></p><button type="submit">Send message</button>':'<p>Review and send your message in your email app.</p><button type="submit">Open email draft</button>')+'</form><p><a href="mailto:'+email+'">'+email+'</a> · <a href="tel:+19142003534">(914) 200-3534</a></p>'}
panel.innerHTML='<div class="tag">Team Overtime</div><h2 id="topic">'+topics[key]+'</h2>'+body;
modal.setAttribute('aria-labelledby','topic');if(!modal.open)modal.showModal();modal.scrollTop=0;$('#close').focus();
if($('form'))$('form').onsubmit=e=>{e.preventDefault();if(formKeys[e.target.dataset.email])return send(e.target,topics[key]);let f=new FormData(e.target);let msg=f.get('message')+'\n\n'+f.get('name')+(f.get('company')?'\nCompany: '+f.get('company'):'')+(f.get('source')?'\nHeard about us: '+f.get('source'):'')+(f.get('player')?'\nPlayer: '+f.get('player'):'')+(f.get('grade')?'\nGrade: '+f.get('grade'):'');location.href='mailto:'+e.target.dataset.email+'?subject='+encodeURIComponent(topics[key])+'&body='+encodeURIComponent(msg)}
}
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false);let b=e.target.closest('[data-open]');if(b)openBox(b.dataset.open);if(e.target.id==='close'||e.target===modal&& !document.elementFromPoint(e.clientX,e.clientY)?.closest('#panel'))modal.close()});
const linked=location.hash.slice(1);if(Object.hasOwn(topics,linked))openBox(linked);
