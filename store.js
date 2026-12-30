// Square payment links. Sponsorship has one link per number of players; donors enter their amount on Square.
const checkout={
  sponsorship:{
    1:'https://square.link/u/a2huqpbV',
    2:'https://square.link/u/qmuC8OFP',
    3:'https://square.link/u/JvzOXZTf',
    4:'https://square.link/u/JWS8RQzq',
    5:'https://square.link/u/hcedVIWI'
  },
  partnership:'https://square.link/u/WuImXmnO',
  donations:'https://square.link/u/gi00h4J3'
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
document.querySelectorAll('form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const product=f.dataset.product;window.open(product==='sponsorship'?checkout.sponsorship[$('[name=players]:checked').value]:checkout[product],'_blank','noopener')});
function menu(open){nav.classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open);$('#menu').textContent=open?'×':'☰'}
$('#menu').onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
update();
