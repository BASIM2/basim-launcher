{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// launcher preview, written for this site; nothing here is saved or sent
const go=(u,k)=>{for(const x of u.querySelectorAll('.side button'))x.setAttribute('aria-pressed',x.dataset.page===k);for(const x of u.querySelectorAll('.page'))x.hidden=x.dataset.page!==k};
document.addEventListener('click',e=>{const u=e.target.closest('.ui');if(!u)return;u.touched=1;const b=e.target.closest('.side button');if(b)go(u,b.dataset.page)});
// "See the launcher" links follow the window wherever it was placed
document.addEventListener('click',e=>{const a=e.target.closest('a[href="#launcher"]');if(!a)return;const s=$('#launcher'),w=$('#ui-own,#ui-pic,.ui:not([hidden])');if(w&&(!s||s.hidden||!s.contains(w))){e.preventDefault();w.scrollIntoView({block:'center'})}});
const calm=matchMedia('(prefers-reduced-motion:reduce)');
document.addEventListener('pointermove',e=>{const u=e.target.closest?.('.mv-tilt');for(const x of $$('.mv-tilt'))if(x!==u){x.style.removeProperty('--rx');x.style.removeProperty('--ry')}if(!u||e.pointerType==='touch'||calm.matches)return;const r=u.getBoundingClientRect();u.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*9+'deg');u.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*7+'deg')});
// pages turn by themselves until the visitor touches the window
setInterval(()=>{const u=$('.mv-auto:not([hidden])');if(!u||u.touched||calm.matches||document.hidden||u.querySelector('[contenteditable]'))return;const r=u.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const b=[...u.querySelectorAll('.side button')],i=b.findIndex(x=>x.getAttribute('aria-pressed')==='true');if(b.length>1)go(u,b[(i+1)%b.length].dataset.page)},3500);
// full launcher window: every option works on the page only; nothing is checked, installed or started
const lxPick=b=>{for(const x of b.parentElement.children)x.setAttribute('aria-pressed',x===b)};
const lxFlip=b=>b.dataset.s=b.dataset.s==='0'?'2':'0';
const lxMark=(x,k)=>{for(const b of x.querySelectorAll('[data-go]'))b.setAttribute('aria-pressed',b.dataset.go===k)};
const later=(el,ms,fn)=>{const n=el.run=(el.run||0)+1;setTimeout(()=>{if(el.run===n)fn()},ms)};
document.addEventListener('click',e=>{const x=e.target.closest('.lx'),b=e.target.closest('button');if(!x||!b)return;const at=s=>x.querySelector(s),body=at('.lx-body'),d=b.dataset;
 if(d.go){const s=body.querySelector(`[data-sec="${d.go}"]`);if(!s)return;x.goal=d.go;later(body,2500,()=>x.goal='');lxMark(x,d.go);body.scrollTo({top:s.offsetTop,behavior:calm.matches?'auto':'smooth'})}
 else if(b.closest('.seg')){lxPick(b);const s=b.closest('[data-off]');if(s){const t=at(s.dataset.off),off=b.textContent.trim()==='Off';if(t)for(const y of t.matches('select')?[t]:t.children)y.disabled=off}}
 else if(b.matches('.switch')){const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);if(d.shot2)at('.shot2').classList.toggle('plain',!on)}
 else if(d.shot){lxPick(b);for(const [k,w] of [['.on','after'],['.off','before']]){const i=at('.shot2 '+k);i.src=`img/s${d.shot}-${w}.webp`;i.alt=b.textContent+(w==='after'?' with BASIM Graphics':' without the mod')}}
 else if(d.tint){lxPick(b);d.tint.split(',').forEach((c,i)=>x.style.setProperty(['--a','--a2','--on'][i],c))}
 else if(b.matches('.get')){if(d.get==='0'){d.get='1';later(b,1500,()=>d.get='2')}else if(d.get!=='1')d.get=d.get==='2'?'3':'2'}
 else if(b.matches('.make')){const r=at('.room'),on=r.dataset.room==='0';r.dataset.room=on?'1':'0';at('.num').textContent=on?String(Math.floor(1e5+Math.random()*9e5)).replace(/(...)/,'$1 '):'••• •••';later(r,on?2600:0,()=>r.dataset.room=on?'2':'0')}
 else if(d.do==='check'){if(d.s==='1')return;const l=[...x.querySelectorAll('[data-sec=setup] .lx-cards li')],r=at('.lx-ring'),put=n=>{r.style.setProperty('--n',8*n/l.length);r.querySelector('span').firstChild.data=n};d.s='1';l.forEach(y=>y.classList.add('wait'));put(0);const step=n=>later(b,260,()=>{l[n].classList.remove('wait');put(n+1);if(n+1<l.length)step(n+1);else d.s='0'});step(0)}
 else if(d.do==='play'){const set=v=>{d.s=v;at('.lx-foot .state').dataset.s=v},log=at('.lx-log'),say=t=>{if(!log)return;const p=document.createElement('p');p.textContent=t;log.append(p);log.scrollTop=log.scrollHeight};if(d.s==='0'){set('1');if(log){log.textContent='';['Checking game files','Checking runtimes: 9 of 9','Loading mods','Starting the game'].forEach((t,i)=>later(log.appendChild(document.createElement('i')),i*430,()=>say(t)));setTimeout(()=>d.s==='2'&&say('The game is running'),2000)}later(b,1900,()=>set('2'))}else if(d.s==='2'){set('0');say('Closed')}}
 else if(d.do==='clear')at('.lx-log').textContent='';
 else if(d.do==='link'){lxFlip(b)}
 else if(d.do){if(d.s==='0'){d.s='1';later(b,1600,()=>d.s='2')}}
});
for(const t of ['wheel','touchmove','pointerdown'])document.addEventListener(t,e=>{const x=e.target.closest?.('.lx-body')?.closest('.lx');if(x)x.goal=''},{capture:true,passive:true});
document.addEventListener('scrollend',e=>{const y=e.target;if(y.matches?.('.lx-body')&&y.closest('.lx').goal)later(y,150,()=>y.closest('.lx').goal='')},true);
document.addEventListener('scroll',e=>{const y=e.target;if(!y.matches?.('.lx-body'))return;const x=y.closest('.lx');if(x.goal)return;const s=[...y.querySelectorAll('[data-sec]')],end=y.scrollTop+y.clientHeight>y.scrollHeight-4;lxMark(x,(end?s.at(-1):s.filter(z=>z.offsetTop<=y.scrollTop+90).at(-1)||s[0]).dataset.sec)},true);
const ui=$('#ui');if(ui){const at=s=>ui.querySelector(s),start=at('.start'),room=at('.room'),pc=at('.pc');
 const sum=()=>{const on=k=>ui.querySelectorAll('.seg')[k]?.querySelector('[aria-pressed=true]')?.textContent||'';const put=(k,v)=>{const x=at(`[data-sum=${k}]`);if(x)x.textContent=v};put('res',on(0));put('fg',on(1));put('mods',ui.querySelectorAll('.get[data-get="2"]').length)};
 const press=b=>{for(const x of b.parentElement.children)x.setAttribute('aria-pressed',x===b)};
 const step=(el,k,v,ms)=>{const n=el[k+'Run']=(el[k+'Run']||0)+1;setTimeout(()=>{if(el[k+'Run']===n){el.dataset[k]=v;sum()}},ms)};
 ui.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b===start){if(b.dataset.start==='0'){b.dataset.start='1';step(b,'start','2',1900)}else if(b.dataset.start==='2')b.dataset.start='0'}
  else if(b.matches('.switch')){const on=b.getAttribute('aria-checked')!=='true';b.setAttribute('aria-checked',on);at('.shot2').classList.toggle('plain',!on)}
  else if(b.closest('.seg'))press(b);
  else if(b.dataset.shot){press(b);for(const [k,w] of [['.on','after'],['.off','before']]){const i=at('.shot2 '+k);i.src=`img/s${b.dataset.shot}-${w}.webp`;i.alt=b.textContent+(w==='after'?' with BASIM Graphics':' without the mod')}}
  else if(b.dataset.tint){press(b);b.dataset.tint.split(',').forEach((c,i)=>ui.style.setProperty(['--a','--a2','--on'][i],c))}
  else if(b.matches('.scan')&&pc.dataset.pc!=='1'){const l=[...pc.querySelectorAll('li')];pc.dataset.pc='1';l.forEach(x=>x.className='');const go=n=>{if(n)l[n-1].className='ok';if(n<l.length){l[n].className='now';setTimeout(go,480,n+1)}else pc.dataset.pc='2'};go(0)}
  else if(b.matches('.get')){const g=b.dataset.get;if(g==='0'){b.dataset.get='1';step(b,'get','2',1500)}else if(g!=='1')b.dataset.get=g==='2'?'3':'2'}
  else if(b.matches('.make')){const on=room.dataset.room==='0';room.dataset.room=on?'1':'0';at('.num').textContent=on?String(Math.floor(1e5+Math.random()*9e5)).replace(/(...)/,'$1 '):'••• •••';step(room,'room',on?'2':'0',on?2600:0)}sum()});}
const scenes=[[4,'Sunset'],[1,'Morning'],[2,'Noon'],[3,'Street'],[7,'Rain'],[5,'Evening'],[6,'Night']];
$('#tabs').innerHTML=scenes.map(([n,t])=>`<button type="button" data-n="${n}" aria-pressed="false">${t}</button>`).join('');
const show=n=>{const t=scenes.find(x=>x[0]===n)[1];$('#new').src=`img/s${n}-after.webp`;$('#old').src=`img/s${n}-before.webp`;$('#new').alt=t+' with BASIM Graphics';$('#old').alt=t+' without the mod';$$('#tabs button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===n))};
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(+b.dataset.n)});
$('#cut').addEventListener('input',e=>$('#cmp').style.setProperty('--p',e.target.value+'%'));show(4);
}
