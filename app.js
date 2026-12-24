{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// launcher preview, written for this site; nothing here is saved or sent
const ui=$('#ui');if(ui){const at=s=>ui.querySelector(s),start=at('.start'),room=at('.room');
 const step=(el,k,v,ms)=>{const n=el[k+'Run']=(el[k+'Run']||0)+1;setTimeout(()=>{if(el[k+'Run']===n)el.dataset[k]=v},ms)};
 ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.page){for(const x of ui.querySelectorAll('.side button'))x.setAttribute('aria-pressed',x===b);for(const x of ui.querySelectorAll('.page'))x.hidden=x.dataset.page!==b.dataset.page}
  else if(b===start){if(b.dataset.start==='0'){b.dataset.start='1';step(b,'start','2',1900)}else if(b.dataset.start==='2')b.dataset.start='0'}
  else if(b.matches('.switch')){const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);at('.shot2').classList.toggle('plain',!on)}
  else if(b.closest('.seg')){for(const x of b.parentElement.children)x.setAttribute('aria-pressed',x===b)}
  else if(b.matches('.get')){const g=b.dataset.get;if(g==='0'){b.dataset.get='1';step(b,'get','2',1500)}else if(g!=='1')b.dataset.get=g==='2'?'3':'2'}
  else if(b.matches('.make')){const on=room.dataset.room==='0';room.dataset.room=on?'1':'0';at('.num').textContent=on?String(Math.floor(1e5+Math.random()*9e5)).replace(/(...)/,'$1 '):'••• •••';step(room,'room',on?'2':'0',on?2600:0)}});}
const scenes=[[4,'Sunset'],[1,'Morning'],[2,'Noon'],[3,'Street'],[7,'Rain'],[5,'Evening'],[6,'Night']];
$('#tabs').innerHTML=scenes.map(([n,t])=>`<button type="button" data-n="${n}" aria-pressed="false">${t}</button>`).join('');
const show=n=>{const t=scenes.find(x=>x[0]===n)[1];$('#new').src=`img/s${n}-after.webp`;$('#old').src=`img/s${n}-before.webp`;$('#new').alt=t+' with BASIM Graphics';$('#old').alt=t+' without the mod';$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.n)});
$('#cut').addEventListener('input',e=>$('#cmp').style.setProperty('--p',e.target.value+'%'));show(4);
}
