{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const scenes=[[4,'Sunset'],[1,'Morning'],[2,'Noon'],[3,'Street'],[7,'Rain'],[5,'Evening'],[6,'Night']];
$('#tabs').innerHTML=scenes.map(([n,t])=>`<button type="button" data-n="${n}" aria-pressed="false">${t}</button>`).join('');
const show=n=>{const t=scenes.find(x=>x[0]===n)[1];$('#new').src=`img/s${n}-after.webp`;$('#old').src=`img/s${n}-before.webp`;$('#new').alt=t+' with BASIM Graphics';$('#old').alt=t+' without the mod';$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.n)});
$('#cut').addEventListener('input',e=>$('#cmp').style.setProperty('--p',e.target.value+'%'));show(4);
}
