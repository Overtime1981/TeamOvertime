const $=s=>document.querySelector(s), nav=$('nav'), viewer=$('#viewer'), big=$('#viewer img');
function menu(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});

// Highlights: silent background loop on larger screens, full playback with sound on request.
const video=$('video'), calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&innerWidth>760&&!navigator.connection?.saveData)video.play().then(()=>$('#pause').hidden=false,()=>{});
$('#pause').onclick=()=>{video.paused?video.play():video.pause();$('#pause').textContent=(video.paused?'Play':'Pause')+' background video'};
$('#watch').onclick=()=>{$('#reel').classList.add('playing');video.controls=true;video.loop=false;video.muted=false;video.currentTime=0;video.play();video.focus()};

const morph=change=>document.startViewTransition&&!calm?document.startViewTransition(change):(change(),null);
const tiles=[...document.querySelectorAll('.wall button')];
const shown=()=>tiles.filter(t=>!t.hidden);
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>morph(()=>{
  document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  tiles.forEach(t=>t.hidden=b.dataset.show!=='all'&&t.dataset.kind!==b.dataset.show);
}));

let at=0;
function show(i){const list=shown();at=(i+list.length)%list.length;const img=list[at].firstChild;big.src=img.src;big.alt=img.alt;$('#viewer p').textContent=(at+1)+' of '+list.length}
function open(tile){
  const img=tile.firstChild;img.style.viewTransitionName='photo';
  morph(()=>{img.style.viewTransitionName='';show(shown().indexOf(tile));viewer.showModal();$('#shut').focus()});
}
function close(){
  const tile=shown()[at], img=tile.firstChild;
  tile.scrollIntoView({block:'nearest',behavior:'instant'});
  const t=morph(()=>{viewer.close();img.style.viewTransitionName='photo';tile.focus({preventScroll:true})});
  const clear=()=>img.style.viewTransitionName='';
  t?t.finished.finally(clear):clear();
}
tiles.forEach(t=>t.onclick=()=>open(t));
$('#shut').onclick=close;$('#back').onclick=()=>show(at-1);$('#forward').onclick=()=>show(at+1);
viewer.oncancel=e=>{e.preventDefault();close()};
viewer.onclick=e=>{if(e.target===viewer)close()};
document.addEventListener('keydown',e=>{
  if(!viewer.open){if(e.key==='Escape')menu(false);return}
  if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1);
});
let startX=null;
viewer.addEventListener('touchstart',e=>startX=e.touches.length===1?e.touches[0].clientX:null,{passive:true});
viewer.addEventListener('touchend',e=>{if(startX===null)return;const d=e.changedTouches[0].clientX-startX;if(Math.abs(d)>50)show(at+(d<0?1:-1));startX=null});
