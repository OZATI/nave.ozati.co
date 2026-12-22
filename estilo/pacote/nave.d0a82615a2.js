/* NAVE · pacote de scripts (gerado por montar.py; não edite) */
(function(){var __b=document.currentScript&&document.currentScript.src;
try{(function(){(function initNavTransition(){const header=document.querySelector('.site-header');if(!header)return;let ticking=false;function update(){header.classList.toggle('slim',window.scrollY>24);ticking=false;}
update();window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){"use strict";const GLASS_CONTROLS='.button, .button-icon, .filter-option';const LENS_ID='vidro-lente';function markTouchPoint(event){const control=event.target.closest(GLASS_CONTROLS);if(!control){return;}
const box=control.getBoundingClientRect();control.style.setProperty('--toque-x',`${event.clientX - box.left}px`);control.style.setProperty('--toque-y',`${event.clientY - box.top}px`);}
function lensMap(){const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="none">
    <defs>
      <linearGradient id="x"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient>
      <linearGradient id="y" x2="0" y2="1"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#0f0"/></linearGradient>
      <filter id="f"><feGaussianBlur stdDeviation="16"/></filter>
    </defs>
    <rect width="400" height="400" fill="url(#x)"/>
    <rect width="400" height="400" fill="url(#y)" style="mix-blend-mode:screen"/>
    <rect x="40" y="50" width="320" height="300" rx="90" fill="rgb(128,128,0)" filter="url(#f)"/>
  </svg>`;return`data:image/svg+xml,${encodeURIComponent(svg)}`;}
function enableLens(){const supportsBackdropFilter='userAgentData'in navigator&&CSS.supports('backdrop-filter','blur(1px)');const prefersSolid=matchMedia('(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)').matches;if(!supportsBackdropFilter||prefersSolid){return;}
const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('aria-hidden','true');svg.setAttribute('width','0');svg.setAttribute('height','0');svg.style.position='absolute';svg.innerHTML=`<filter id="${LENS_ID}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
    <feImage href="${lensMap()}" x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="mapa"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="8" xChannelSelector="R" yChannelSelector="G" result="desvioR"/>
    <feColorMatrix in="desvioR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="vermelho"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="9" xChannelSelector="R" yChannelSelector="G" result="desvioG"/>
    <feColorMatrix in="desvioG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="verde"/>
    <feDisplacementMap in="SourceGraphic" in2="mapa" scale="10" xChannelSelector="R" yChannelSelector="G" result="desvioB"/>
    <feColorMatrix in="desvioB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="azul"/>
    <feBlend in="vermelho" in2="verde" mode="screen" result="vermelhoVerde"/>
    <feBlend in="vermelhoVerde" in2="azul" mode="screen"/>
  </filter>`;document.body.append(svg);document.documentElement.classList.add('has-lente');}
document.addEventListener('pointerdown',markTouchPoint,{passive:true});enableLens();

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const header=document.querySelector(".site-header");const nav=header?.querySelector(".site-nav");if(!nav)return;nav.addEventListener("beforetoggle",(e)=>{if(e.newState!=="open")return;const fim=header.querySelector(".site-bar").getBoundingClientRect().bottom;header.style.setProperty("--barra-fim",`${Math.round(fim)}px`);});nav.addEventListener("click",(e)=>{if(e.target.closest("a")&&nav.matches(":popover-open"))nav.hidePopover();});const limpa=(p)=>p.replace(/index\.html$/,"");const aqui=limpa(location.pathname);for(const a of nav.querySelectorAll(".site-menu > li > a")){if(a.hasAttribute("aria-current"))continue;const alvo=limpa(new URL(a.href,location.href).pathname);const atual=a.dataset.nav==="inicio"?aqui===alvo:aqui.startsWith(alvo);if(atual)a.setAttribute("aria-current","page");}
const itens=[...nav.querySelectorAll(".nv-tem-painel")].map((item)=>({item,botao:item.querySelector(".nv-abre"),painel:item.querySelector(".nv-painel"),})).filter((p)=>p.botao&&p.painel);const abrir=(p,sim)=>{p.item.classList.toggle("is-aberto",sim);p.botao.setAttribute("aria-expanded",String(sim));};for(const p of itens){const{item,botao,painel}=p;botao.hidden=false;botao.addEventListener("click",()=>{const sim=!item.classList.contains("is-aberto");for(const outro of itens)if(outro!==p){abrir(outro,false);outro.item.classList.remove("is-fechado");}
item.classList.remove("is-fechado");abrir(p,sim);if(sim)(painel.querySelector(".nv-col-item.is-ativo > .nv-col")||painel.querySelector("a"))?.focus();});item.addEventListener("pointerleave",()=>item.classList.remove("is-fechado"));item.addEventListener("pointerenter",()=>{for(const outro of itens)if(outro!==p)abrir(outro,false);});item.addEventListener("focusout",(e)=>{if(!item.contains(e.relatedTarget)){abrir(p,false);item.classList.remove("is-fechado");}});for(const col of painel.querySelectorAll(".nv-col-item")){const marcar=()=>{for(const outro of painel.querySelectorAll(".nv-col-item.is-ativo"))outro.classList.remove("is-ativo");col.classList.add("is-ativo");};col.addEventListener("pointerenter",marcar);col.addEventListener("focusin",marcar);}}
if(!itens.length)return;document.addEventListener("keydown",(e)=>{if(e.key!=="Escape")return;for(const p of itens){if(!(p.item.classList.contains("is-aberto")||p.item.matches(":hover")))continue;const dentro=p.painel.contains(document.activeElement);abrir(p,false);p.item.classList.add("is-fechado");if(dentro)p.botao.focus();}});document.addEventListener("pointerdown",(e)=>{for(const p of itens)if(p.item.classList.contains("is-aberto")&&!p.item.contains(e.target))abrir(p,false);});})();(()=>{if(!("IntersectionObserver"in window))return;const html=document.documentElement;const ENTRADA=".reveal, .reveal-group, .lv-apoio-faixa";const vistos=new WeakSet();const fora=new IntersectionObserver((itens)=>{for(const e of itens){const r=e.boundingClientRect;e.target.classList.toggle("is-fora",!e.isIntersecting||(!r.width&&!r.height));}});const vigiar=(el)=>{if(!el||el.nodeType!==1||vistos.has(el))return;vistos.add(el);fora.observe(el);};const continua=(a)=>a.effect?.getTiming?.().iterations===Infinity;const varrer=()=>{for(const a of document.getAnimations?.()||[])if(continua(a))vigiar(a.effect.target);};window.requestIdleCallback?requestIdleCallback(varrer,{timeout:3000}):setTimeout(varrer,1500);document.addEventListener("animationstart",(e)=>{const el=e.target;if(!vistos.has(el)&&!el.closest(ENTRADA))vigiar(el);});if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const blocos=[...document.querySelectorAll(ENTRADA)];if(!blocos.length)return;let primeiro=true;const entrar=new IntersectionObserver((itens)=>{for(const e of itens){if(!e.isIntersecting)continue;e.target.classList.add("is-visto");if(!primeiro)e.target.classList.add("is-entra");entrar.unobserve(e.target);}
if(primeiro){primeiro=false;html.classList.add("js-entrada");}},{rootMargin:"0px 0px -8% 0px"});for(const el of blocos)entrar.observe(el);})();(()=>{const header=document.querySelector(".site-header");if(!header)return;const acerta=()=>{const slim=window.scrollY>8;if(header.classList.contains("slim")!==slim)header.classList.toggle("slim",slim);};acerta();addEventListener("scroll",acerta,{passive:true});new MutationObserver(acerta).observe(header,{attributes:true,attributeFilter:["class"]});})();(()=>{const botoes=document.querySelectorAll("[data-sac-topo]");if(!botoes.length)return;const mostrar=()=>{let n=0;try{n=JSON.parse(localStorage.getItem("nave_sacolinha")||"null")?.itens?.length||0;}catch(_){}
if(window.naveSacolinha)n=window.naveSacolinha.itens().length;const aqui=!!document.querySelector("[data-sac-item]");for(const b of botoes){b.querySelector("[data-n]").dataset.n=n;b.hidden=!n&&!aqui;}};mostrar();document.addEventListener("nave:sacolinha",mostrar);addEventListener("storage",(e)=>{if(!e.key||e.key==="nave_sacolinha")mostrar();});addEventListener("pageshow",(e)=>{if(e.persisted)mostrar();});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const CHAVE='nave_tema'
const root=document.documentElement
const sistema=matchMedia('(prefers-color-scheme: dark)')
const controles=document.querySelectorAll('[data-tema-controle]')
const botoes=document.querySelectorAll('[data-tema-botao]')
const avisar=()=>document.dispatchEvent(new CustomEvent('nave:tema'))
function aplicar(tema){root.setAttribute('data-tema',tema)
avisar()}
function sincronizar(){const escolhido=root.getAttribute('data-tema')
const escuro=escolhido?escolhido==='escuro':sistema.matches
controles.forEach((form)=>{const entrada=form.querySelector('input[name="tema"]')
if(entrada)entrada.checked=escuro})
botoes.forEach((b)=>b.setAttribute('aria-pressed',String(escuro)))}
function escolher(tema){try{localStorage.setItem(CHAVE,tema)}catch{}
aplicar(tema)}
botoes.forEach((b)=>{b.addEventListener('click',()=>escolher(b.getAttribute('aria-pressed')==='true'?'claro':'escuro'))
b.hidden=false})
controles.forEach((form)=>{form.addEventListener('submit',(e)=>e.preventDefault())
form.addEventListener('change',(e)=>{if(e.target.name!=='tema')return
escolher(e.target.checked?'escuro':'claro')})
form.hidden=false})
sistema.addEventListener?.('change',()=>{sincronizar()
if(!root.hasAttribute('data-tema'))avisar()})
addEventListener('storage',(e)=>{if(e.key===CHAVE&&(e.newValue==='claro'||e.newValue==='escuro'))aplicar(e.newValue)})
new MutationObserver(sincronizar).observe(root,{attributes:true,attributeFilter:['data-tema']})
sincronizar()})()

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const todos=[...document.querySelectorAll("details[data-seletor-idioma]")];if(!todos.length)return;const margem=12;function ajustar(lista){lista.style.translate="";lista.style.maxHeight="";const largura=document.documentElement.clientWidth;lista.style.animation="none";const r=lista.getBoundingClientRect();lista.style.animation="";let dx=0;if(r.left<margem)dx=margem-r.left;else if(r.right>largura-margem)dx=largura-margem-r.right;if(dx)lista.style.translate=`${Math.round(dx)}px 0`;const cima=lista.closest('[data-abre="cima"]');const barra=cima&&document.querySelector(".site-header .site-bar");const teto=barra?Math.max(0,barra.getBoundingClientRect().bottom):0;const espaco=cima?r.bottom-teto-margem:innerHeight-margem-r.top;if(lista.scrollHeight>espaco)lista.style.maxHeight=`${Math.max(176, Math.floor(espaco))}px`;}
for(const d of todos){const resumo=d.querySelector("summary");const lista=d.querySelector(".si-lista");const links=()=>[...lista.querySelectorAll("a")];const focar=(i)=>{const l=links();l[(i+l.length)%l.length]?.focus();};d.addEventListener("toggle",()=>{if(d.open){for(const o of todos)if(o!==d)o.open=false;ajustar(lista);}
else{lista.style.translate="";lista.style.maxHeight="";}});resumo.addEventListener("keydown",(e)=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();d.open=true;const l=links();if(e.key==="ArrowUp")return focar(l.length-1);const atual=l.findIndex((a)=>a.hasAttribute("aria-current"));focar(atual>=0?atual:0);});lista.addEventListener("keydown",(e)=>{const i=links().indexOf(document.activeElement);const mapa={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:-1};if(!(e.key in mapa))return;e.preventDefault();focar(mapa[e.key]);});d.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&d.open){d.open=false;resumo.focus();}});d.addEventListener("focusout",(e)=>{if(d.open&&e.relatedTarget&&!d.contains(e.relatedTarget))d.open=false;});}
document.addEventListener("click",(e)=>{for(const d of todos)if(d.open&&!d.contains(e.target))d.open=false;});addEventListener("resize",()=>{for(const d of todos)if(d.open)ajustar(d.querySelector(".si-lista"));});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const tela=document.getElementById('espaco')
if(!tela||!tela.getContext)return
const CARGA={inicio:{esperaMaxMs:2500},quadroCalmoMs:1000/30,densidade:3600,estrelas:{min:90,max:460},leve:{fator:.5,dprMax:1},dprMax:1.5,niveisBrilho:10,}
const ctx=tela.getContext('2d')
const reduzir=matchMedia('(prefers-reduced-motion: reduce)')
const leve=document.documentElement.getAttribute('data-carga')==='leve'
const vivo=tela.dataset.ceu!=='parado'
const parado=()=>!vivo||leve||reduzir.matches
const sonda=document.createElement('i');sonda.hidden=true;document.body.append(sonda)
const corTexto=()=>{sonda.style.color='var(--cor-texto)';return getComputedStyle(sonda).color}
let branco=corTexto()
let L=0,A=0,estrelas=[],cadentes=[],quadro=0,ultimo=0,aceso=false
let mouseX=0,mouseY=0,alvoX=0,alvoY=0,rolagem=0
let salto=0,saltoAlvo=0,proximaCadente=0
let naTela=true
let tempo=0
const N=CARGA.niveisBrilho
const pontos=Array.from({length:N},()=>new Path2D())
const halos=Array.from({length:N},()=>new Path2D())
const abertura=null
let fimAbertura=0
let rolY=0
const lerRolagem=()=>{rolY=vivo?scrollY:0;rolagem=rolY}
function nova(perto){const z=Math.random()**1.6
return{x:perto?L/2+(Math.random()-.5)*L*.3:Math.random()*L,y:perto?A/2+(Math.random()-.5)*A*.3:Math.random()*A,z,r:.35+z*1.4,a:.35+Math.random()*.65,fase:Math.random()*6.283,ritmo:.4+Math.random()*1.4,}}
const semEstrelas=vivo?[...document.querySelectorAll('[data-sem-estrelas]')]:[]
let areas=[]
function medirAreas(){const y0=scrollY
areas=semEstrelas.map((el)=>el.getBoundingClientRect()).filter((r)=>r.width).map((r)=>({x:r.left-16,y:r.top+y0-12,l:r.width+32,a:r.height+24}))
fimAbertura=abertura?abertura.getBoundingClientRect().bottom+y0:0
lerRolagem()}
function montar(){const dpr=Math.min(devicePixelRatio||1,leve?CARGA.leve.dprMax:CARGA.dprMax)
L=innerWidth;A=innerHeight
tela.width=Math.round(L*dpr);tela.height=Math.round(A*dpr)
ctx.setTransform(dpr,0,0,dpr,0,0)
const{min,max}=CARGA.estrelas
const total=Math.round(Math.max(min,Math.min(max,L*A/CARGA.densidade))*(leve?CARGA.leve.fator:1))
estrelas=Array.from({length:total},()=>nova(false))
medirAreas()
if(!quadro)desenhar(tempo)}
function lancarCadente(){const ang=Math.PI*(.72+Math.random()*.12)
const vel=9+Math.random()*6
cadentes.push({x:L*(.35+Math.random()*.65),y:-20+Math.random()*A*.35,vx:Math.cos(ang)*vel,vy:Math.sin(ang)*vel,vida:1})}
function desenhar(t){tempo=t
ctx.clearRect(0,0,L,A)
mouseX+=(alvoX-mouseX)*.04
mouseY+=(alvoY-mouseY)*.04
salto+=(saltoAlvo-salto)*.08
saltoAlvo*=.955
const cx=L/2,cy=A/2
const saltando=salto>.02
const anda=quadro&&!parado()
if(saltando)ctx.strokeStyle=branco
else for(let i=0;i<N;i++){pontos[i]=new Path2D();halos[i]=new Path2D()}
for(const s of estrelas){if(saltando){const dx=s.x-cx,dy=s.y-cy
s.x+=dx*salto*.05*(.3+s.z)
s.y+=dy*salto*.05*(.3+s.z)
if(s.x<-50||s.x>L+50||s.y<-50||s.y>A+50)Object.assign(s,nova(true))}else if(anda){s.x-=.03+s.z*.12}
let x=s.x+mouseX*s.z*22
let y=s.y+mouseY*s.z*22-rolagem*s.z*.25
x=((x%L)+L)%L
y=((y%A)+A)%A
const brilho=s.a*(.6+.4*Math.sin(t*.001*s.ritmo+s.fase))
if(saltando){const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy)||1
const rastro=salto*(20+s.z*140)
ctx.globalAlpha=Math.min(.6,brilho*.5+salto*.3)
ctx.lineWidth=s.r
ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-dx/d*rastro,y-dy/d*rastro);ctx.stroke()}else{const nivel=Math.min(N-1,Math.floor(brilho*N))
pontos[nivel].moveTo(x+s.r,y);pontos[nivel].arc(x,y,s.r,0,6.283)
if(s.z>.8){halos[nivel].moveTo(x+s.r*4,y);halos[nivel].arc(x,y,s.r*4,0,6.283)}}}
if(!saltando){ctx.fillStyle=branco
for(let i=0;i<N;i++){const alfa=(i+.5)/N
ctx.globalAlpha=alfa;ctx.fill(pontos[i])
ctx.globalAlpha=alfa*.18;ctx.fill(halos[i])}}
if(anda){if(t>proximaCadente){if(proximaCadente)lancarCadente();proximaCadente=t+3500+Math.random()*6000}
for(const c of cadentes){c.x+=c.vx;c.y+=c.vy;c.vida-=.012
const grad=ctx.createLinearGradient(c.x,c.y,c.x-c.vx*14,c.y-c.vy*14)
grad.addColorStop(0,branco);grad.addColorStop(1,'transparent')
ctx.globalAlpha=Math.max(0,c.vida)
ctx.strokeStyle=grad;ctx.lineWidth=1.6
ctx.beginPath();ctx.moveTo(c.x,c.y);ctx.lineTo(c.x-c.vx*14,c.y-c.vy*14);ctx.stroke()}
cadentes=cadentes.filter(c=>c.vida>0&&c.x>-200&&c.y<A+200)}
ctx.globalAlpha=1
const y0=rolY
for(const r of areas){const top=r.y-y0
if(top+r.a<0||top>A)continue
ctx.clearRect(r.x,top,r.l,r.a)}}
const agitado=()=>salto>.02||saltoAlvo>.02||cadentes.length>0
const deveAndar=()=>aceso&&!parado()&&!document.hidden&&naTela
function rodar(t){if(!deveAndar()&&!agitado()){quadro=0;cadentes=[];desenhar(tempo);return}
quadro=requestAnimationFrame(rodar)
if(!agitado()&&t-ultimo<CARGA.quadroCalmoMs-2)return
ultimo=t
desenhar(t)}
function ligar(){if(!aceso)return
if(deveAndar()||agitado()){if(!quadro)quadro=requestAnimationFrame(rodar)}
else if(quadro){cancelAnimationFrame(quadro);quadro=0;desenhar(tempo)}}
let pedido=0
const redesenhar=()=>{if(aceso&&!quadro&&!pedido)pedido=requestAnimationFrame(()=>{pedido=0;desenhar(tempo)})}
const trocarTema=()=>{branco=corTexto();redesenhar()}
function acender(){aceso=true
montar();ligar()
if(!reduzir.matches)tela.animate?.([{opacity:0},{opacity:1}],{duration:900,easing:'ease-out'})
addEventListener('resize',()=>{clearTimeout(montar.t);montar.t=setTimeout(montar,150)})
if(vivo){addEventListener('pointermove',e=>{if(quadro){alvoX=e.clientX/L-.5;alvoY=e.clientY/A-.5}},{passive:true})
addEventListener('scroll',()=>{const antes=rolagem
lerRolagem()
if(rolagem!==antes||areas.length)redesenhar()},{passive:true})}
document.addEventListener('visibilitychange',ligar)
reduzir.addEventListener?.('change',ligar)
matchMedia('(prefers-color-scheme: light)').addEventListener?.('change',trocarTema)
document.addEventListener('nave:tema',trocarTema)}
window.naveEspaco={saltar(forca=1){if(aceso&&vivo&&!leve&&!reduzir.matches){saltoAlvo=Math.max(saltoAlvo,forca);ligar()}}}
document.querySelectorAll('a[href="#plano"]').forEach(a=>a.addEventListener('click',()=>window.naveEspaco.saltar(.9)))
const quandoLivre=()=>(window.requestIdleCallback?requestIdleCallback(acender,{timeout:CARGA.inicio.esperaMaxMs}):setTimeout(acender,200))
if(document.readyState==='complete')quandoLivre()
else addEventListener('load',quandoLivre,{once:true})})()

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const html=document.documentElement;let nativa=false;try{nativa=new URLSearchParams(location.search).get("rolagem")==="nativa";}catch(e){}
if(nativa||html.dataset.rolagem==="nativa"||!window.requestAnimationFrame)return;const semMovimento=matchMedia("(prefers-reduced-motion: reduce)");const NORMAL={freio:0.16,ganho:1.15,teto:240,folga:1600};const LENTA={...NORMAL};let alvo=scrollY,atual=scrollY,antes=0,quadro=0,escrito=-1;const maximo=()=>Math.max(0,html.scrollHeight-innerHeight);function peso(){let k=0;const meio=innerHeight/2;for(const el of document.querySelectorAll('[data-rolagem="lenta"]')){const r=el.getBoundingClientRect();const d=meio<r.top?r.top-meio:meio>r.bottom?meio-r.bottom:0;k=Math.max(k,1-Math.min(1,d/(innerHeight*0.4)));}
return k;}
function ajuste(){const k=peso(),m={};for(const c in NORMAL)m[c]=NORMAL[c]+(LENTA[c]-NORMAL[c])*k;return m;}
function dentroDeOutro(el,dy){for(;el&&el.nodeType===1&&el!==document.body&&el!==html;el=el.parentElement){if(el.dataset?.rolagem==="nativa")return true;const s=getComputedStyle(el);if(!/(auto|scroll|overlay)/.test(s.overflowY)||el.scrollHeight<=el.clientHeight+1)continue;if(dy<0?el.scrollTop>0:el.scrollTop+el.clientHeight<el.scrollHeight-1)return true;if(s.overscrollBehaviorY==="contain"||s.overscrollBehaviorY==="none")return true;}
return false;}
const travada=()=>getComputedStyle(html).overflowY==="hidden"||getComputedStyle(document.body).overflowY==="hidden";function passo(agora){const dt=Math.min(0.05,Math.max(0,(agora-antes)/1000));antes=agora;atual+=(alvo-atual)*(1-Math.exp(-dt/ajuste().freio));if(Math.abs(alvo-atual)<0.4)atual=alvo;scrollTo({top:atual,behavior:"instant"});escrito=scrollY;quadro=atual===alvo?0:requestAnimationFrame(passo);}
addEventListener("wheel",(e)=>{if(semMovimento.matches||e.ctrlKey||e.metaKey||e.shiftKey||e.defaultPrevented)return;if(Math.abs(e.deltaX)>Math.abs(e.deltaY))return;let dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1);if(!dy||dentroDeOutro(e.target,dy)||travada())return;e.preventDefault();if(!quadro){alvo=atual=scrollY;antes=performance.now();}
const m=ajuste();dy=Math.sign(dy)*Math.min(Math.abs(dy),m.teto)*m.ganho;alvo=Math.min(maximo(),Math.max(0,alvo+dy));alvo=Math.min(atual+m.folga,Math.max(atual-m.folga,alvo));quadro||=requestAnimationFrame(passo);},{passive:false});const parar=()=>{if(quadro){cancelAnimationFrame(quadro);quadro=0;}alvo=atual=scrollY;};for(const t of["pointerdown","keydown","touchstart"])addEventListener(t,parar,{passive:true});addEventListener("scroll",()=>{if(!quadro){alvo=atual=scrollY;return;}
const salto=scrollY-escrito;if(Math.abs(salto)>3){atual+=salto;alvo=Math.min(maximo(),Math.max(0,alvo+salto));escrito=scrollY;}},{passive:true});addEventListener("resize",()=>{alvo=Math.min(alvo,maximo());},{passive:true});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(function(){"use strict";var CHAVE="nave_consentimento";var VERSAO=1;var VALIDADE=365*24*3600*1000;var FERRAMENTAS=[];var caixa=document.querySelector("[data-consentimento]");if(!caixa)return;var origem=null;function ler(){try{var v=JSON.parse(localStorage.getItem(CHAVE)||"null");if(!v||v.versao_politica!==VERSAO||!(Date.now()-Date.parse(v.data)<VALIDADE))return null;return v.escolha==="aceitou"||v.escolha==="recusou"?v.escolha:null;}catch(e){return null;}}
function mostrarEstado(){var atual=ler();caixa.querySelectorAll("[data-estado]").forEach(function(p){p.hidden=p.getAttribute("data-estado")!==atual;});}
function abrir(quem){origem=quem||null;mostrarEstado();var pular=document.querySelector(".skip-link");if(caixa.parentNode!==document.body){if(pular&&pular.parentNode===document.body)pular.after(caixa);else document.body.prepend(caixa);}
caixa.hidden=false;requestAnimationFrame(function(){caixa.classList.add("aberto");});if(origem)caixa.querySelector("[data-escolha]").focus();}
function fechar(){caixa.classList.remove("aberto");caixa.hidden=true;if(origem&&document.contains(origem))origem.focus();origem=null;}
function escolher(escolha){try{localStorage.setItem(CHAVE,JSON.stringify({escolha:escolha,versao_politica:VERSAO,data:new Date().toISOString()}));}catch(e){}
fechar();document.dispatchEvent(new CustomEvent("nave:consentimento",{detail:{escolha:escolha}}));}
caixa.addEventListener("click",function(e){var b=e.target.closest("[data-escolha]");if(b)escolher(b.getAttribute("data-escolha"));});caixa.addEventListener("keydown",function(e){if(e.key==="Escape"){e.preventDefault();fechar();}});document.addEventListener("click",function(e){var b=e.target.closest("[data-cookies-abrir]");if(b){e.preventDefault();abrir(b);}});document.querySelectorAll("[data-cookies-abrir]").forEach(function(b){b.hidden=false;});window.naveConsentimento={escolha:ler,abrir:function(){abrir(null);},versao:VERSAO};var pedido=/(?:^|[?&])cookies=mostrar(?:&|$)/.test(location.search.slice(1));if(pedido||(FERRAMENTAS.length&&!ler()))abrir(null);})();

}).call(window)}catch(e){console.error(e)}
})();
