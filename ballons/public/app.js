{
const $=i=>document.getElementById(i);
// Name, Breite im 12er-Raster, Farbe solange das Foto fehlt, Schriftfarbe darauf
const FIGUREN=[['hund',5,'#ef7d22','#221a1c'],['schwert',3,'#2a62b8'],['blume',4,'#d8274a'],['giraffe',3,'#ffd02e','#221a1c'],['maus',5,'#1b7f8c'],['krone',4,'#ef7d22','#221a1c'],['herz',7,'#d8274a'],['raupe',5,'#2a62b8']];
const gross=s=>s[0].toUpperCase()+s.slice(1);
$('grid').innerHTML=FIGUREN.map(([n,w,f,t='#fff'])=>`<button type="button" data-n="${n}" aria-pressed="false" style="--w:${w}"><span class="foto" style="--f:${f};--t:${t}"><span aria-hidden="true">Foto folgt</span><img src="bilder/${n}.jpg" alt="" onerror="this.remove()"></span><b>${gross(n)}<i></i></b></button>`).join('');

let run=[],timer;
$('grid').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');
  const w=[...$('grid').querySelectorAll('[aria-pressed=true]')].map(b=>gross(b.dataset.n));
  $('wunsch').textContent=w.length?'Eure Auswahl: '+w.join(', '):'';
  run.push(b.dataset.n);clearTimeout(timer);
  timer=setTimeout(()=>{const r=run;run=[];if(r.length===4&&new Set(r).size===4)look(r.join('-'))},1500);
};

// Passt die Reihenfolge nicht, schlägt das Entschlüsseln fehl und es passiert nichts.
const raw=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function look(word){
  try{
    const m=await crypto.subtle.importKey('raw',new TextEncoder().encode(word),'PBKDF2',false,['deriveKey']);
    const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:raw(EXTRA.s),iterations:EXTRA.n},m,{name:'AES-GCM',length:256},false,['decrypt']);
    const t=new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw(EXTRA.i)},k,raw(EXTRA.d)));
    const x=$('x'),back=document.activeElement;
    x.innerHTML=t;x.hidden=false;x.scrollTop=0;$('page').inert=true;document.documentElement.style.overflow='hidden';
    const zu=()=>{x.hidden=true;x.innerHTML='';$('page').inert=false;document.documentElement.style.overflow='';removeEventListener('keydown',esc);back?.focus()};
    const esc=e=>e.key==='Escape'&&zu();
    addEventListener('keydown',esc);
    x.querySelectorAll('[data-zu]').forEach(b=>b.onclick=zu);
    x.querySelector('[data-zu]')?.focus({preventScroll:true});
  }catch{}
}
}
