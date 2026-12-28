// Where each button sends people to pay. Swap these for new payment links when the old site is retired.
const checkout={
  sponsorship:'https://www.teamovertime.org/store/p7/Player_Sponsorship.html',
  partnership:'https://www.teamovertime.org/store/p6/Team_Partnership.html',
  donations:'https://www.teamovertime.org/store/p8/Donations.html'
};
const PER_PLAYER=2500, PARTNERSHIP=25000;
const $=s=>document.querySelector(s), nav=$('nav');
const money=n=>'$'+n.toLocaleString('en-US');
const show=(section,amount)=>$(section+' .price').textContent=money(amount);
function update(){
  const players=+$('[name=players]:checked').value, gift=+$('[name=amount]:checked').value;
  show('.sponsor',players*PER_PLAYER);show('.partner',PARTNERSHIP);show('.donate',gift);
  $('#count').textContent=players+(players===1?' player':' players');
  $('#gift').textContent=money(gift);
  document.querySelectorAll('.jersey').forEach(j=>j.classList.toggle('on',+j.dataset.n<=players));
}
document.addEventListener('change',update);
document.querySelectorAll('.jersey').forEach(j=>j.onclick=()=>{$('[name=players][value="'+j.dataset.n+'"]').checked=true;update()});
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();window.open(checkout[f.dataset.product],'_blank','noopener')});
function menu(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
update();
