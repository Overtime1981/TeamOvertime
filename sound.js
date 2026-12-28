// Basketball swish on every button press. Plays swish.wav; a generated swish covers for it if it hasn't loaded.
(()=>{
const VOLUME=.5, targets='button,.cta,nav a,.picks label,.jersey';
let ctx, clip, playing, noise, last=0, on=true;
try{on=localStorage.getItem('swish')!=='off'}catch{}

fetch('swish.wav?v=2').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new OfflineAudioContext(1,1,48000).decodeAudioData(b)).then(b=>{clip=b}).catch(()=>{});

function layer(ac,out,at,length,peak,from,to,q){
  const src=ac.createBufferSource(), band=ac.createBiquadFilter(), gain=ac.createGain();
  src.buffer=noise;band.type='bandpass';band.Q.value=q;
  band.frequency.setValueAtTime(from,at);band.frequency.exponentialRampToValueAtTime(to,at+length);
  gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(peak,at+length*.22);
  gain.gain.exponentialRampToValueAtTime(.0001,at+length);
  src.connect(band).connect(gain).connect(out);
  src.start(at,Math.random()*.4);src.stop(at+length);
}
function swish(ac,at){
  if(clip){
    try{playing?.stop()}catch{}
    const src=playing=ac.createBufferSource(), vol=ac.createGain();
    src.buffer=clip;vol.gain.value=VOLUME;src.connect(vol).connect(ac.destination);src.start(at);return;
  }
  if(!noise){noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const out=ac.createGain();out.gain.value=VOLUME;out.connect(ac.destination);
  layer(ac,out,at,.2,.5,1400,4200,.9);        // ball rushing through the air
  layer(ac,out,at+.075,.13,.9,5200,3000,1.1); // net snapping
  layer(ac,out,at+.14,.26,.4,3400,1300,.8);   // net settling
}
function play(){
  if(!on||performance.now()-last<80)return;
  last=performance.now();
  try{ctx??=new (window.AudioContext||window.webkitAudioContext)();
    const go=()=>swish(ctx,ctx.currentTime+.005);
    ctx.state==='running'?go():ctx.resume().then(go,()=>{});
  }catch{}
}
// Mouse: start on press, so the sound is heard before a link changes page. Touch and keyboard: on click.
let mouse=false;
const hit=e=>e.isTrusted&&e.target.closest?.(targets);
document.addEventListener('pointerdown',e=>{mouse=e.pointerType==='mouse';if(mouse&&e.button===0&&hit(e))play()},true);
document.addEventListener('click',e=>{if((!mouse||e.detail===0)&&hit(e))play()},true);

const toggle=document.createElement('button');
const label=()=>{toggle.textContent='Sound effects: '+(on?'on':'off')};
toggle.onclick=()=>{on=!on;try{localStorage.setItem('swish',on?'on':'off')}catch{}label();play()};
label();
const column=document.querySelector('footer>div:last-child');column.append(document.createElement('br'),toggle);
})();
