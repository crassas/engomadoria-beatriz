import {business,wa,packMessage} from './data.mjs';
import {estado} from './horario.mjs';
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

const menu=$('.menu-toggle'),mobile=$('#mobile-menu');
const closeMenu=()=>{mobile.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')};
if(menu&&mobile){
  menu.addEventListener('click',()=>{const open=mobile.hidden;mobile.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
  mobile.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobile.hidden){closeMenu();menu.focus()}});
  matchMedia('(min-width: 941px)').addEventListener('change',closeMenu);
}

// A barra rápida aparece depois do primeiro ecrã e sai quando os contactos já estão à vista.
const dock=$('.dock'),foot=$('.footer');
if(dock&&foot&&'IntersectionObserver'in window){
  let past=!$('.hero'),end=false;const set=()=>dock.classList.toggle('on',past&&!end);
  const io=new IntersectionObserver(es=>{for(const e of es){if(e.target===foot)end=e.isIntersecting;else past=!e.isIntersecting}set()});
  io.observe(foot);const first=$('.actions');if($('.hero')&&first)io.observe(first);set();
}else dock?.classList.add('on');

const select=$('#service-select');
if(select){
  const pack=$('#request-pack'),kilos=$('#request-quantity'),notes=$('#request-notes');
  const alMessage=n=>'Olá, Beatriz! Gostaria de informações sobre roupa branca para Alojamento Local a 2 €/kg.'+(Number.isFinite(n)&&n>0&&n<=10000?` Tenho aproximadamente ${n.toLocaleString('pt-PT')} kg de roupa branca.`:'')+' Pode confirmar as condições, a disponibilidade e o prazo?';
  const findPack=n=>business.packs.find(p=>p.pieces===Number(n));
  const update=()=>{
    const type=select.value;$('#request-pack-field').hidden=type!=='pack';$('#request-al-field').hidden=type!=='al';
    let m=type==='pack'?packMessage(findPack(pack.value)):type==='al'?alMessage(Number(kilos.value)):type==='outro'?'Olá, Beatriz! Gostaria de esclarecer uma dúvida sobre os vossos serviços.':`Olá, Beatriz! Gostaria de informações sobre ${type.toLocaleLowerCase('pt-PT')}. Pode confirmar a disponibilidade e o orçamento?`;
    const n=notes.value.trim();if(n)m+='\n\n'+n.slice(0,500);
    $('#message-preview').textContent=m;$('#request-whatsapp').href=wa(m);
  };
  for(const el of [select,pack,kilos,notes])for(const ev of ['input','change'])el.addEventListener(ev,update);
  $('#request-form').addEventListener('submit',e=>{e.preventDefault();update();$('#request-whatsapp').click()});
  const choose=p=>{
    all('.pack-option').forEach(x=>x.setAttribute('aria-pressed',String(Number(x.dataset.pieces)===p.pieces)));
    const t=`${p.pieces} peças · ${p.price} €`;$('#pack-summary').textContent=t;const pr=$('#pack-price'),novo=String(p.price);$('#pack-what').textContent=p.pieces+' peças engomadas';$('#pack-unit').textContent=(p.price/p.pieces).toFixed(2).replace('.',',')+' € por peça';if(pr.textContent!==novo){pr.textContent=novo;pr.classList.remove('muda');void pr.offsetWidth;pr.classList.add('muda')}$('#pack-status').textContent='Pack selecionado: '+t;
    $('#pack-note').textContent=p.pieces<business.pickupMinimumPieces?`Entregue e levante na loja. A recolha em casa pede pelo menos ${business.pickupMinimumPieces} peças.`:'Pode pedir recolha e entrega. A Beatriz confirma a zona, o dia e o prazo.';
    $('#pack-whatsapp').href=wa(packMessage(p));pack.value=String(p.pieces);select.value='pack';update();
  };
  all('.pack-option').forEach(b=>b.addEventListener('click',()=>choose(findPack(b.dataset.pieces))));
  all('[data-intent]').forEach(a=>a.addEventListener('click',()=>{select.value=a.dataset.intent;update()}));
  const kg=$('#kg'),kgSet=()=>{
    const n=Number(kg.value),ok=Number.isFinite(n)&&n>0&&n<=10000;
    $('#kg-total').textContent=ok?(n*business.alPricePerKg).toLocaleString('pt-PT',{maximumFractionDigits:2}):'2';$('#kg-now').textContent=ok?n.toLocaleString('pt-PT'):'1';
    $('#kg-whatsapp').href=wa(alMessage(ok?n:NaN));
  };
  kg.addEventListener('input',kgSet);
  all('[data-kg]').forEach(b=>b.addEventListener('click',()=>{kg.value=String(Math.min(10000,Math.max(1,(Number(kg.value)||0)+Number(b.dataset.kg))));kgSet()}));
  update();kgSet();
}

// A carrinha anda com o dedo: entra pela esquerda, passa e segue caminho.
const road=$('.road');
if(road&&!calm){
  const van=road.firstElementChild;let seen=false,frame=0,x=null;
  const goal=()=>{const r=road.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));return -van.offsetWidth*.55+p*(innerWidth+van.offsetWidth*.1)};
  const step=()=>{frame=0;const g=goal();x=x===null?g:x+(g-x)*.16;van.style.setProperty('--x',x.toFixed(1)+'px');if(seen&&Math.abs(g-x)>.4)frame=requestAnimationFrame(step)};
  const go=()=>{if(seen&&!frame)frame=requestAnimationFrame(step)};
  new IntersectionObserver(es=>{seen=es[0].isIntersecting;go()},{rootMargin:'100px'}).observe(road);
  addEventListener('scroll',go,{passive:true});addEventListener('resize',go,{passive:true});
}

// Loja aberta ou fechada, pelo horário habitual.
const lojas=all('[data-open]'),abrir=()=>{const e=estado();for(const p of lojas){p.textContent=e.texto;p.hidden=!e.texto;p.classList.toggle('is-open',e.aberta)}};
if(lojas.length){abrir();setInterval(abrir,60000)}

// Os filmes passam uns para os outros. Carregam um de cada vez, param fora do ecrã e podem ser parados.
const film=$('[data-film]');
if(film){
  const slides=all('.slide'),tabs=all('.film-tabs button'),play=$('.film-play'),use=play.querySelector('use'),movel=matchMedia('(max-width:820px)');
  const poupar=navigator.connection?.saveData===true;
  let at=0,parado=calm||poupar,visivel=true,raf=0;
  const video=i=>{const s=slides[i];let v=s.querySelector('video');if(!v){v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.setAttribute('aria-hidden','true');v.tabIndex=-1;v.src=`assets/filmes/${s.dataset.slide}-${movel.matches?'m':'d'}.mp4`;v.style.opacity='0';v.addEventListener('playing',()=>{v.style.opacity='1'},{once:true});v.addEventListener('ended',()=>{if(i===at)ir((at+1)%slides.length)});s.append(v)}return v};
  const barra=()=>{raf=0;const v=slides[at].querySelector('video');if(v?.duration)tabs[at].style.setProperty('--p',(v.currentTime/v.duration).toFixed(3));if(!parado&&visivel)raf=requestAnimationFrame(barra)};
  const correr=()=>{const v=slides[at].querySelector('video');if(parado||!visivel||document.hidden){v?.pause();return}video(at).play().catch(()=>{});if(!raf)raf=requestAnimationFrame(barra);const n=(at+1)%slides.length;setTimeout(()=>{if(!parado)video(n)},1500)};
  const ir=i=>{const antes=at;at=i;slides.forEach((s,k)=>{s.classList.toggle('on',k===i);s.classList.toggle('out',k===antes&&k!==i)});setTimeout(()=>{if(at!==antes){slides[antes].classList.remove('out');const v=slides[antes].querySelector('video');v?.pause()}},950);tabs.forEach((t,k)=>{t.setAttribute('aria-pressed',String(k===i));t.style.setProperty('--p',parado&&k===i?1:0)});const v=slides[i].querySelector('video');if(v)v.currentTime=0;correr()};
  const estadoFilme=()=>{play.hidden=false;play.setAttribute('aria-label',parado?'Continuar os filmes':'Parar os filmes');use.setAttribute('href',parado?'#i-tocar':'#i-pausa')};
  tabs.forEach((t,i)=>t.addEventListener('click',()=>ir(i)));
  play.addEventListener('click',()=>{parado=!parado;estadoFilme();correr()});
  document.addEventListener('visibilitychange',correr);
  new IntersectionObserver(es=>{visivel=es[0].isIntersecting;correr()}).observe(film);
  if(parado)tabs[0].style.setProperty('--p',1);estadoFilme();
}

// O tambor da lavandaria roda quando está à vista.
const tambor=$('[data-tambor]');
if(tambor&&!calm&&navigator.connection?.saveData!==true)new IntersectionObserver(es=>{
  let v=tambor.parentNode.querySelector('video');
  if(es[0].isIntersecting){if(!v){v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('aria-hidden','true');v.src=tambor.dataset.tambor;tambor.after(v)}v.play().catch(()=>{})}else v?.pause();
},{rootMargin:'120px'}).observe(tambor);
