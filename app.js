{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// the launcher is drawn at its own window size and scaled to the page; on a phone it stays readable and scrolls sideways
const frame=$('#frame'),fit=$('.fit'),app=$('.fit iframe'),size=()=>fit.style.setProperty('--k',Math.min(1,Math.max(.6,frame.clientWidth/1240)));
new ResizeObserver(size).observe(frame);size();
const doc=()=>{try{return app.contentDocument}catch{return null}};
const mark=()=>{const on=doc()?.querySelector('[id^="tab-"][aria-selected="true"],[id^="tab-"].active,[id^="tab-"].is-active');if(on)$$('#pick button').forEach(b=>b.setAttribute('aria-pressed',on.id==='tab-'+b.dataset.tab))};
$('#pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;app.loading='eager';doc()?.getElementById('tab-'+b.dataset.tab)?.click();setTimeout(mark,60)});
app.addEventListener('load',()=>doc()?.addEventListener('click',()=>setTimeout(mark,60)));
const scenes=[[4,'Sunset'],[1,'Morning'],[2,'Noon'],[3,'Street'],[7,'Rain'],[5,'Evening'],[6,'Night']];
$('#tabs').innerHTML=scenes.map(([n,t])=>`<button type="button" data-n="${n}" aria-pressed="false">${t}</button>`).join('');
const show=n=>{const t=scenes.find(x=>x[0]===n)[1];$('#new').src=`img/s${n}-after.webp`;$('#old').src=`img/s${n}-before.webp`;$('#new').alt=t+' with BASIM Graphics';$('#old').alt=t+' without the mod';$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.n)});
$('#cut').addEventListener('input',e=>$('#cmp').style.setProperty('--p',e.target.value+'%'));show(4);
}
