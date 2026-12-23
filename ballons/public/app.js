{
const $=i=>document.getElementById(i),col=i=>`--c:${FARBEN[i%6][0]};--d:${FARBEN[i%6][1]}`;
const [pink,teal,orange,lila,blau]=FARBEN;

// Wimpelkette
let f='<path d="M0 8Q300 92 600 40T1200 14" fill="none" stroke="#40122f" stroke-width="3"/>';
const Q=(a,b,c,t)=>(1-t)**2*a+2*t*(1-t)*b+t*t*c;
for(let i=0;i<20;i++){const h=i<10,t=((i%10)+.5)/10,x=h?Q(0,300,600,t):Q(600,900,1200,t),y=h?Q(8,92,40,t):Q(40,-12,14,t),k=['#d92662','#fff','#0b8f94','#ff8a2b'][i%4];
f+=`<path d="M${x-22} ${y-1}h44l-22 52Z" fill="${k}"/><path d="M${x} ${y-1}h22l-22 52Z" fill="#40122f" opacity=".1"/>`}
$('flags').innerHTML=f;

// Titelbild
const konf=[[60,60,20],[300,30,60],[520,250,10],[30,250,45],[395,95,80],[250,120,30],[540,60,50],[110,150,70],[500,400,20]].map(([x,y,r],i)=>`<rect x="${x}" y="${y}" width="16" height="8" rx="2" fill="${['#d92662','#0b8f94','#fff','#ff8a2b'][i%4]}" transform="rotate(${r} ${x} ${y})"/>`).join('');
$('dog').style.cssText=col(0);
$('dog').innerHTML=`<circle cx="290" cy="235" r="222" fill="#ffdc70"/>${konf}
${luft(474,120,50,...teal,'C500 250 440 300 452 400')}${luft(404,70,42,'#fff','#f0d9c4','C410 200 460 280 452 400')}${luft(520,215,38,...orange,'C520 320 460 330 452 400')}
<ellipse cx="270" cy="432" rx="200" ry="20" fill="#e0a010"/>
<g transform="translate(8 -28) scale(2.62)">${FIG.hund[1]()}<path d="M58 34L75-1 92 34Q75 42 58 34Z" transform="rotate(4 75 30) translate(0 28)" fill="#0b8f94"/><g transform="rotate(4 75 30) translate(0 28)"><path d="M75-1L92 34Q84 38 75 38Z" fill="#0a7378"/><circle cx="72" cy="20" r="3" fill="#ffd24a"/><circle cx="82" cy="29" r="3" fill="#fff"/><circle cx="66" cy="31" r="2.6" fill="#fff"/>${ball(75,-2,6,'#ffd24a','#e09a10')}</g></g>`;

// Figuren
const names=Object.keys(FIG),bg=['#fff','#ffdc70','#d3f1ee','#ffe3d1'];
$('grid').innerHTML=names.map((n,i)=>`<button type="button" data-n="${n}" data-i="${i}" style="--bg:${bg[(i+(i>3))%4]};${col([0,4,3,2,1,5,0,1][i])}"><svg viewBox="0 0 200 200" aria-hidden="true">${FIG[n][1]()}</svg>${FIG[n][0]}</button>`).join('');
const now=[0,4,3,2,1,5,0,1];
let run=[],timer;
$('grid').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  const i=+b.dataset.i;now[i]=(now[i]+1)%6;
  b.style.setProperty('--c',FARBEN[now[i]][0]);b.style.setProperty('--d',FARBEN[now[i]][1]);
  b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');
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
    x.querySelectorAll('[data-fig]').forEach(s=>s.innerHTML=FIG[s.dataset.fig][1]());
    x.querySelector('[data-zu]')?.focus({preventScroll:true});
  }catch{}
}

// Ablauf
$('s1').innerHTML=`<path d="M22 44H178Q190 44 190 56V130Q190 142 178 142H92L56 176V142H22Q10 142 10 130V56Q10 44 22 44Z" fill="#0b8f94"/><path d="M34 74H166M34 96H140M34 118H110" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
$('s2').innerHTML=`<path d="M84 184V74" stroke="#a81a4c" stroke-width="48" stroke-linecap="round"/><path d="M80 182V74" stroke="#d92662" stroke-width="36" stroke-linecap="round"/><path d="M84 52V22" stroke="#40122f" stroke-width="10"/><path d="M50 20H118" stroke="#40122f" stroke-width="16" stroke-linecap="round"/><path d="M106 168Q140 168 146 130" fill="none" stroke="#40122f" stroke-width="9"/>${luft(150,82,34,'#ffc930','#e09a10')}`;
$('s3').style.cssText=col(2);$('s3').innerHTML=FIG.hund[1]();

// Ballonstrauß
$('bunch').innerHTML=[[120,120,58,pink],[280,116,58,orange],[200,82,62,['#ffc930','#e09a10']],[150,206,52,lila],[256,208,54,['#fff','#cfe8e6']]].map(([x,y,r,c])=>luft(x,y,r,...c,`Q${(x+200)/2+8} 320 200 372`)).join('')+`<path d="M200 366C168 336 150 356 164 368S190 376 200 368C232 338 250 358 236 370S210 378 200 368" fill="none" stroke="#ffc930" stroke-width="8" stroke-linecap="round"/>`;
}
