/* NAVE · pacote de scripts (gerado por montar.py; não edite) */
(function(){var __b=document.currentScript&&document.currentScript.src;
try{(function(){(()=>{const todos=[...document.querySelectorAll("details[data-seletor-idioma]")];if(!todos.length)return;const margem=12;function ajustar(lista){lista.style.translate="";lista.style.maxHeight="";const largura=document.documentElement.clientWidth;lista.style.animation="none";const r=lista.getBoundingClientRect();lista.style.animation="";let dx=0;if(r.left<margem)dx=margem-r.left;else if(r.right>largura-margem)dx=largura-margem-r.right;if(dx)lista.style.translate=`${Math.round(dx)}px 0`;const cima=lista.closest('[data-abre="cima"]');const barra=cima&&document.querySelector(".site-header .site-bar");const teto=barra?Math.max(0,barra.getBoundingClientRect().bottom):0;const espaco=cima?r.bottom-teto-margem:innerHeight-margem-r.top;if(lista.scrollHeight>espaco)lista.style.maxHeight=`${Math.max(176, Math.floor(espaco))}px`;}
for(const d of todos){const resumo=d.querySelector("summary");const lista=d.querySelector(".si-lista");const links=()=>[...lista.querySelectorAll("a")];const focar=(i)=>{const l=links();l[(i+l.length)%l.length]?.focus();};d.addEventListener("toggle",()=>{if(d.open){for(const o of todos)if(o!==d)o.open=false;ajustar(lista);}
else{lista.style.translate="";lista.style.maxHeight="";}});resumo.addEventListener("keydown",(e)=>{if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();d.open=true;const l=links();if(e.key==="ArrowUp")return focar(l.length-1);const atual=l.findIndex((a)=>a.hasAttribute("aria-current"));focar(atual>=0?atual:0);});lista.addEventListener("keydown",(e)=>{const i=links().indexOf(document.activeElement);const mapa={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:-1};if(!(e.key in mapa))return;e.preventDefault();focar(mapa[e.key]);});d.addEventListener("keydown",(e)=>{if(e.key==="Escape"&&d.open){d.open=false;resumo.focus();}});d.addEventListener("focusout",(e)=>{if(d.open&&e.relatedTarget&&!d.contains(e.relatedTarget))d.open=false;});}
document.addEventListener("click",(e)=>{for(const d of todos)if(d.open&&!d.contains(e.target))d.open=false;});addEventListener("resize",()=>{for(const d of todos)if(d.open)ajustar(d.querySelector(".si-lista"));});})();

}).call(window)}catch(e){console.error(e)}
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
try{(function(){(()=>{if('name'in HTMLDetailsElement.prototype)return
document.addEventListener('toggle',(e)=>{const aberto=e.target
if(!(aberto instanceof HTMLDetailsElement)||!aberto.open)return
const nome=aberto.getAttribute('name')
if(!nome)return
document.querySelectorAll('details[name]').forEach((d)=>{if(d!==aberto&&d.getAttribute('name')===nome)d.open=false})},true)})()

}).call(window)}catch(e){console.error(e)}
try{(function(__s){(()=>{"use strict";const raiz=document.documentElement;const script=__s;if(!script||!window.fetch)return soltar();const BASE=new URL("../",script.src).href;const CHAVE="nave_idioma";const PULAR="script,style,noscript,template,details[data-seletor-idioma]";const ATRIBUTOS=["alt","aria-label","title","placeholder","content"];const BLOCO="p,li,h1,h2,h3,h4,h5,h6,dt,dd,summary,figcaption,blockquote,td,th,label,button,div.faixa,div.balao,div.topo";const junta=(t)=>t.replace(/[ \t\n\r\f]+/g," ").replace(/^ | $/g,"");const nos=[];const atrs=[];const filtro={acceptNode:(n)=>(n.nodeType===1&&n.matches(PULAR)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT)};const andar=document.createTreeWalker(raiz,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,filtro);for(let n=andar.currentNode;n;n=andar.nextNode()){if(n.nodeType===3){const t=junta(n.data);if(t)nos.push({no:n,original:t,atual:t});continue;}
for(const nome of ATRIBUTOS){if(nome==="content"&&n.localName!=="meta")continue;const v=n.getAttribute(nome);const t=v&&junta(v);if(t)atrs.push({el:n,nome,original:t,atual:t});}}
const seletores=[...document.querySelectorAll("details[data-seletor-idioma]")];const linksDoIdioma=(d)=>[...d.querySelectorAll(".si-lista a[hreflang]")];const pastas={};for(const a of seletores.flatMap(linksDoIdioma))pastas[a.hreflang]=BASE+(a.hreflang==="pt-BR"?"":a.hreflang.toLowerCase()+"/");if(!Object.keys(pastas).length)return soltar();let atual=raiz.lang||"pt-BR";const inicial=atual;const dicionarios={};const adiantado=window.naveI18nAdiantado;const carregar=(cod)=>(dicionarios[cod]||=(adiantado?.cod===cod?adiantado.pedido:fetch(`${BASE}i18n/${cod.toLowerCase()}.json`,{cache:"no-cache"})).then((r)=>{if(!r.ok)throw new Error(`i18n: ${cod} ${r.status}`);return r.json();}));let chaves=null;async function prepararChaves(){if(chaves)return;const dic=inicial==="pt-BR"?null:await carregar(inicial);const resolver=(lista,inverso)=>{const vistos={},contagem={};for(const r of lista){const t=r.original;const i=(vistos[t]=(vistos[t]??-1)+1);const v=inverso?.[t];r.chave=v===undefined?t:Array.isArray(v)?v[i]??t:v;r.n=contagem[r.chave]=(contagem[r.chave]??-1)+1;}};resolver(nos,dic?.inverso);resolver(atrs,dic?.atributosInverso);chaves=true;}
const traduzir=(tabela,r)=>{const v=tabela?.[r.chave];return v===undefined?r.chave:Array.isArray(v)?v[r.n]??r.chave:v;};const aviso=document.createElement("div");aviso.setAttribute("role","status");aviso.setAttribute("data-i18n-aviso","");aviso.style.cssText="position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";function aplicar(dic){for(const r of nos){if(junta(r.no.data)!==r.atual)continue;const novo=traduzir(dic.textos,r);if(novo===r.atual)continue;const m=r.no.data.match(/^([ \t\n\r\f]*)[\s\S]*?([ \t\n\r\f]*)$/);r.no.data=m[1]+novo+m[2];r.atual=novo;}
for(const r of atrs){const v=r.el.getAttribute(r.nome);if(v===null||junta(v)!==r.atual)continue;const novo=traduzir(dic.atributos,r);if(novo!==r.atual)r.el.setAttribute(r.nome,novo);r.atual=novo;}
for(const a of document.querySelectorAll("a[data-href-pt][data-href-en]")){a.href=BASE+(dic.codigo==="pt-BR"?a.dataset.hrefPt:a.dataset.hrefEn);}
raiz.lang=dic.codigo;if(dic.dir==="rtl")raiz.dir="rtl";else raiz.removeAttribute("dir");for(const s of document.querySelectorAll("style[data-i18n-estilo]"))s.remove();for(const css of dic.estilos||[]){const s=document.createElement("style");s.setAttribute("data-i18n-estilo","");s.textContent=css.replaceAll("{raiz}",BASE);document.head.append(s);}
if(dic.dir==="rtl"){for(const el of document.body.querySelectorAll(BLOCO)){if(el.hasAttribute("dir")||el.closest(PULAR))continue;el.setAttribute("dir","auto");el.setAttribute("data-i18n-dir","");}}else{for(const el of document.querySelectorAll("[data-i18n-dir]")){el.removeAttribute("dir");el.removeAttribute("data-i18n-dir");}}
for(const d of seletores){const resumo=d.querySelector("summary");const spans=resumo?[...resumo.querySelectorAll(":scope > span")]:[];if(spans.length===3){spans[0].textContent=`${dic.rotulo}: `;spans[1].textContent=dic.sigla;spans[2].textContent=`, ${dic.nome}`;}
const lista=d.querySelector(".si-lista");lista?.setAttribute("aria-label",dic.rotulo);for(const a of linksDoIdioma(d)){if(a.hreflang===dic.codigo){a.setAttribute("aria-current","page");lista.prepend(a.closest("li"));}else a.removeAttribute("aria-current");}}
atual=dic.codigo;raiz.setAttribute("data-idioma",atual);document.dispatchEvent(new CustomEvent("nave:idioma",{detail:{codigo:atual}}));}
let pedido=0;async function trocar(cod){if(!pastas[cod])return false;const meu=++pedido;await prepararChaves();const dic=await carregar(cod);if(meu!==pedido)return false;if(cod!==atual)aplicar(dic);return true;}
for(const d of seletores){d.addEventListener("click",(e)=>{const a=e.target.closest?.(".si-lista a[hreflang]");if(!a||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();const cod=a.hreflang;try{localStorage.setItem(CHAVE,cod);}catch(_){}
d.open=false;trocar(cod).then(()=>{d.querySelector("summary")?.focus({preventScroll:true});if(!aviso.isConnected)document.body.append(aviso);aviso.textContent=a.textContent.trim();}).catch(()=>{location.href=a.href;});});}
function soltar(){raiz.style.visibility="";}
let salvo=null;try{salvo=localStorage.getItem(CHAVE);}catch(_){}
const principal=/\/(index\.html)?$/.test(location.pathname);const alvo=raiz.getAttribute("data-i18n-alvo")||(principal&&salvo&&salvo!==atual&&pastas[salvo]?salvo:null);raiz.removeAttribute("data-i18n-alvo");if(alvo&&alvo!==atual&&pastas[alvo]){carregar(alvo).catch(()=>{});const ir=()=>trocar(alvo).catch(()=>{}).finally(soltar);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ir,{once:true});else ir();}else soltar();window.naveIdioma={trocar:(cod)=>trocar(cod),atual:()=>atual};})();

}).call(window,{src:new URL("../../i18n/i18n.js",__b).href})}catch(e){console.error(e)}
try{(function(){const CORES={astronauta:['#6d7cff','#3f46c9'],alien:['#3fe0a0','#128a68'],robo:['#ffb23e','#d96a12'],polvo:['#ff6fb5','#b8307a'],gato:['#ff7a59','#b8432a'],nuvem:['#4cc9f0','#1f7fa8'],planeta:['#b26bff','#6a2fc0'],gota:['#2fd4c8','#13867f'],estrela:['#ffd84d','#b8860b'],urso:['#d9a066','#8a5a2b'],coelho:['#a6e05a','#5b8f1f'],gema:['#ff5d73','#b3263c'],}
const CORPO={astronauta:'M100 46c34 0 56 23 56 56v26c0 28-22 42-56 42s-56-14-56-42v-26c0-33 22-56 56-56z',alien:'M100 42c42 0 68 24 66 58-2 38-34 74-66 74s-64-36-66-74c-2-34 24-58 66-58z',robo:'M70 50h60c22 0 34 12 34 34v52c0 22-12 34-34 34H70c-22 0-34-12-34-34V84c0-22 12-34 34-34z',polvo:'M100 44c33 0 54 24 54 56v40a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0a10.8 10.8 0 0 1-21.6 0V100c0-32 21-56 54-56z',gato:'M62 74L58 40l30 16c4-1 8-2 12-2s8 1 12 2l30-16-4 34c10 10 16 23 16 38v12c0 28-24 42-54 42s-54-14-54-42v-12c0-15 6-28 16-38z',nuvem:'M66 152c-17 0-29-12-29-28 0-14 10-25 24-27 2-26 19-44 42-44 20 0 35 12 41 29 16 2 28 16 28 32 0 21-16 38-37 38z',planeta:'M100 50c30 0 52 24 52 54s-22 54-52 54-52-24-52-54 22-54 52-54z',gota:'M100 36c20 28 56 52 56 88 0 30-25 48-56 48s-56-18-56-48c0-36 36-60 56-88z',estrela:'M108 50L118 62Q126 72 138 77L153 82Q165 87 158 98L149 111Q142 122 141 135L141 150Q140 163 127 160L113 155Q100 152 87 155L73 160Q60 163 59 150L59 135Q58 122 51 111L42 98Q35 87 47 82L62 77Q74 72 82 62L92 50Q100 40 108 50z',urso:'M100 58c32 0 54 22 54 52v12c0 28-24 44-54 44s-54-16-54-44v-12c0-30 22-52 54-52zM48 62a16 16 0 1 1 32 0a16 16 0 1 1-32 0zM120 62a16 16 0 1 1 32 0a16 16 0 1 1-32 0z',coelho:'M100 72c30 0 52 20 52 48v6c0 28-22 44-52 44s-52-16-52-44v-6c0-28 22-48 52-48zM69 54a11 25 0 1 1 22 0a11 25 0 1 1-22 0zM109 54a11 25 0 1 1 22 0a11 25 0 1 1-22 0z',gema:'M82 50L118 50Q132 50 139 62L157 96Q164 108 157 120L139 154Q132 166 118 166L82 166Q68 166 61 154L43 120Q36 108 43 96L61 62Q68 50 82 50z',}
const SEMPRE_CAPACETE=new Set(['astronauta','polvo','gato','nuvem','planeta','gota','estrela','urso','coelho','gema'])
function partes(tipo,claro,comCapacete){const antena=tipo==='alien'?(comCapacete?`<g class="antena"><path d="M82 56C78 46 72 44 68 43M118 56c4-10 10-12 14-13" style="stroke:${claro}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="66" cy="43" r="7" fill="#eafff5"/><circle cx="134" cy="43" r="7" fill="#eafff5"/></g>`:`<g class="antena"><path d="M78 52C70 30 58 28 52 24M122 52c8-22 20-24 26-28" style="stroke:${claro}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="50" cy="23" r="9" fill="#eafff5"/><circle cx="150" cy="23" r="9" fill="#eafff5"/></g>`):tipo==='robo'?(comCapacete?`<g class="antena"><path d="M100 52V40" style="stroke:${claro}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="36" r="8" fill="#fff4de"/></g>`:`<g class="antena"><path d="M100 52V28" style="stroke:${claro}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="24" r="10" fill="#fff4de"/></g>`):''
const anelAtras=tipo==='planeta'?`<path d="M36 142c14-16 114-16 128 0" style="stroke:${claro}" stroke-width="8" fill="none" stroke-linecap="round" opacity=".55"/>`:''
const anelFrente=tipo==='planeta'?`<path d="M36 142c14 14 114 14 128 0" stroke="#f4f1e8" stroke-width="8" fill="none" stroke-linecap="round" opacity=".85"/>`:''
const orelhas=tipo==='gato'?`<path d="M66 66l-2-16 14 8zM134 66l2-16-14 8z" fill="#ffd9cc" opacity=".8"/>`:tipo==='urso'?`<circle cx="64" cy="62" r="8" fill="#ffe1c2" opacity=".75"/><circle cx="136" cy="62" r="8" fill="#ffe1c2" opacity=".75"/>`:tipo==='coelho'?`<ellipse cx="80" cy="54" rx="5" ry="15" fill="#f3ffe0" opacity=".75"/><ellipse cx="120" cy="54" rx="5" ry="15" fill="#f3ffe0" opacity=".75"/>`:tipo==='gema'?`<path d="M82 62h36l12 22H70z" fill="#fff" opacity=".18"/>`:''
return{antena,anelAtras,anelFrente,orelhas}}
let sequencia=0
const PELUCIA=new Map()
const PRONTA=new Map()
const TEM_CANVAS=typeof HTMLCanvasElement!=='undefined'&&'toBlob'in HTMLCanvasElement.prototype
const MARGEM=20
function defsCorpo(id,claro,escuro){return`<radialGradient id="${id}c" cx=".38" cy=".28" r=".85"><stop offset="0" style="stop-color:${claro}"/><stop offset="1" style="stop-color:${escuro}"/></radialGradient>
    <filter id="${id}p" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="11" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 .9 0 -.32" result="g"/>
      <feComposite in="g" in2="d" operator="in" result="brilho"/>
      <feMerge><feMergeNode in="d"/><feMergeNode in="brilho"/></feMerge>
    </filter>`}
function pelucia(tipo,claro,escuro,px){const chave=`${tipo}|${claro}|${escuro}|${px}`
if(!PELUCIA.has(chave)){PELUCIA.set(chave,(async()=>{const lado=200+MARGEM*2
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="${-MARGEM} ${-MARGEM} ${lado} ${lado}"><defs>${defsCorpo('r', claro, escuro)}</defs><path d="${CORPO[tipo]}" fill="url(#rc)" filter="url(#rp)"/></svg>`
const img=new Image(px,px)
img.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
await img.decode()
const tela=document.createElement('canvas')
tela.width=tela.height=px
tela.getContext('2d').drawImage(img,0,0,px,px)
const blob=await new Promise((ok)=>tela.toBlob(ok,'image/png'))
if(!blob)return null
const url=URL.createObjectURL(blob)
PRONTA.set(chave,url)
return url})().catch(()=>null))}
return{chave,promessa:PELUCIA.get(chave)}}
function corDe(estilo,nome,padrao){const v=estilo.getPropertyValue(nome).trim()
if(!v)return padrao
return/var\(|light-dark|currentcolor|inherit/i.test(v)?null:v}
const ESTILO=`
  :host { display:inline-block; width:var(--trip-tam, 96px); height:var(--trip-tam, 96px); }
  svg { width:100%; height:100%; overflow:visible; }
  .tudo { animation: flutuar 4s ease-in-out infinite; transform-origin:100px 170px; }
  .olhar { animation: olhar 7s ease-in-out infinite; }
  .olho { animation: piscar 4.5s infinite; transform-box:fill-box; transform-origin:center; }
  .antena { animation: balancar 3s ease-in-out infinite; transform-origin:100px 60px; }
  .pontos, .boca, .sorriso { display:none; }
  .luz { animation: luz 2s ease-in-out infinite; }

  :host([estado=ouvindo]) .tudo { animation: ouvir 1.6s ease-in-out infinite; }
  :host([estado=ouvindo]) .olho { transform: scale(1.15); }
  :host([estado=pensando]) .olhar { animation: pensar 1.8s ease-in-out infinite; }
  :host([estado=pensando]) .pontos { display:block; }
  .pontos circle { animation: ponto 1.2s ease-in-out infinite; }
  .pontos circle:nth-child(2) { animation-delay:.2s; } .pontos circle:nth-child(3) { animation-delay:.4s; }
  :host([estado=falando]) .boca { display:block; animation: falar .32s ease-in-out infinite alternate; transform-origin:100px 134px; }
  :host([estado=falando]) .tudo { animation: flutuar 1.4s ease-in-out infinite; }
  :host([estado=feliz]) .olho { display:none; }
  :host([estado=feliz]) .sorriso { display:block; }
  :host([estado=feliz]) .tudo { animation: pular .8s cubic-bezier(.3,.7,.4,1) infinite; }

  @keyframes flutuar { 50% { transform: translateY(-6px) scale(1.015,.99); } }
  @keyframes olhar { 0%,35%,100% { transform:translate(0,0) } 40%,55% { transform:translate(9px,-2px) } 62%,75% { transform:translate(-8px,2px) } 80% { transform:translate(0,0) } }
  @keyframes piscar { 0%,92%,100% { scale:1 1 } 95% { scale:1 .1 } }
  @keyframes balancar { 0%,100% { transform:rotate(-4deg) } 50% { transform:rotate(4deg) } }
  @keyframes ouvir { 0%,100% { transform:rotate(-4deg) } 50% { transform:rotate(4deg) } }
  @keyframes pensar { 0%,100% { transform:translate(-9px,-9px) } 50% { transform:translate(9px,-9px) } }
  @keyframes ponto { 0%,100% { opacity:.25; translate:0 0 } 50% { opacity:1; translate:0 -6px } }
  @keyframes falar { from { transform:scaleY(.25) } to { transform:scaleY(1.2) } }
  @keyframes pular { 40% { transform:translateY(-18px) scale(.96,1.06) } 80% { transform:translateY(0) scale(1.07,.93) } }
  @keyframes luz { 50% { opacity:.3 } }
  @media (prefers-reduced-motion: reduce) { * { animation:none !important; } }
  /* Quem está atrás na pilha da janela (nave.css põe --trip-pausa: paused) fica parado: aparece a 45%, quase não se vê. */
  :host * { animation-play-state: var(--trip-pausa, running) !important; }
  :host([fora]) * { animation-play-state: paused !important; }
`
const FOLHA=(()=>{try{const f=new CSSStyleSheet();f.replaceSync(ESTILO);return'adoptedStyleSheets'in Document.prototype?f:null}catch{return null}})()
const PERTO='300px'
const POR_VEZ=6
const fila=new Set()
let agendado=false
function desenharNaFolga(){if(agendado||!fila.size)return
agendado=true
const passo=(prazo)=>{agendado=false
let n=0
for(const t of fila){if(n++>=POR_VEZ||(prazo?.timeRemaining&&prazo.timeRemaining()<4))break
t.desenhar()}
desenharNaFolga()}
window.requestIdleCallback?requestIdleCallback(passo,{timeout:4000}):setTimeout(passo,120)}
const URGENTE=new Set()
const LOTE=6
let urgenteAgendado=false
function desenharUrgentes(){if(urgenteAgendado||!URGENTE.size)return
urgenteAgendado=true
setTimeout(()=>{urgenteAgendado=false
const inicio=performance.now()
const lote=[]
for(const t of URGENTE){if(lote.length>=LOTE)break;URGENTE.delete(t);if(!t.desenhado&&t.isConnected)lote.push(t)}
const cores=lote.map((t)=>t.lerCores())
lote.forEach((t,i)=>{if(t.desenhado)return
if(i&&performance.now()-inicio>8)URGENTE.add(t)
else t.desenhar(cores[i])})
desenharUrgentes()},0)}
const vigia='IntersectionObserver'in window?new IntersectionObserver((itens)=>itens.forEach(({target:t,isIntersecting:perto})=>{t.toggleAttribute('fora',!perto)
if(perto&&!t.desenhado&&!t.closest('[inert]')){URGENTE.add(t);desenharUrgentes()}}),{rootMargin:PERTO}):null
class NaveTripulante extends HTMLElement{static observedAttributes=['tipo','size','capacete']
static FORMATOS={CORES,CORPO,SEMPRE_CAPACETE,partes}
static desenharJa(raiz){for(const t of raiz?.querySelectorAll?.('nave-tripulante')??[])if(!t.desenhado)URGENTE.add(t)
desenharUrgentes()}
connectedCallback(){const raiz=this.shadowRoot??this.attachShadow({mode:'open'})
if(FOLHA)raiz.adoptedStyleSheets=[FOLHA]
this.medir()
if(!FOLHA||!vigia)this.desenhar()
vigia?.observe(this)
if(!this.desenhado){fila.add(this);desenharNaFolga()}}
disconnectedCallback(){vigia?.unobserve(this);fila.delete(this);URGENTE.delete(this)}
attributeChangedCallback(){this.medir();if(this.desenhado)this.desenhar()}
medir(){this.style.setProperty('--trip-tam',`${Number(this.getAttribute('size')) || 96}px`)}
lerCores(){const tipo=Object.hasOwn(CORES,this.getAttribute('tipo'))?this.getAttribute('tipo'):'astronauta'
const estilo=getComputedStyle(this)
return[corDe(estilo,'--trip-cor',CORES[tipo][0]),corDe(estilo,'--trip-escuro',CORES[tipo][1])]}
desenhar(cores){fila.delete(this)
URGENTE.delete(this)
this.desenhado=true
const raiz=this.shadowRoot??this.attachShadow({mode:'open'})
const tipo=Object.hasOwn(CORES,this.getAttribute('tipo'))?this.getAttribute('tipo'):'astronauta'
const[claroPadrao,escuroPadrao]=CORES[tipo]
const claro=`var(--trip-cor, ${claroPadrao})`
const escuro=`var(--trip-escuro, ${escuroPadrao})`
const comCapacete=SEMPRE_CAPACETE.has(tipo)||this.hasAttribute('capacete')
const id=`t${++sequencia}`
const[corClara,corEscura]=cores||this.lerCores()
const tam=Number(this.getAttribute('size'))||96
const px=Math.min(768,Math.ceil(tam*(window.devicePixelRatio||1)*1.2/16)*16)
const pronta=corClara&&corEscura&&TEM_CANVAS?pelucia(tipo,corClara,corEscura,px):null
this.chave=pronta?.chave
const url=pronta&&PRONTA.get(pronta.chave)
const lado=200+MARGEM*2
const corpoImagem=(u)=>`<image class="corpo" href="${u}" x="${-MARGEM}" y="${-MARGEM}" width="${lado}" height="${lado}"/>`
const{antena,anelAtras,anelFrente,orelhas}=partes(tipo,claro,comCapacete)
const capacete=comCapacete?`<circle cx="100" cy="100" r="78" fill="url(#${id}v)" stroke="#e9ecff" style="stroke:light-dark(#b4b9d4,#e9ecff)" stroke-opacity=".75" stroke-width="3"/>
         <path d="M45 72c10-22 28-34 48-37" stroke="#fff" stroke-width="7" stroke-linecap="round" fill="none" opacity=".7"/>
         <path d="M52 164c14 12 30 17 48 17s34-5 48-17" stroke="#f4f1e8" style="stroke:light-dark(#d6d8e4,#f4f1e8)" stroke-width="13" stroke-linecap="round" fill="none"/>
         <circle class="luz" cx="100" cy="181" r="5" fill="#10b981"/>`:''
raiz.innerHTML=`${FOLHA ? '' : `<style>${ESTILO}</style>`}
<svg viewBox="0 0 200 200" role="img" aria-label="Tripulante da NAVE">
  <defs>
    <radialGradient id="${id}v" cx=".5" cy=".45" r=".52"><stop offset=".7" stop-color="#bcd4ff" stop-opacity="0"/><stop offset="1" stop-color="#bcd4ff" stop-opacity=".28"/></radialGradient>
    ${url ? '' : defsCorpo(id, claro, escuro)}
  </defs>
  <g class="tudo">
    ${antena}
    ${anelAtras}
    ${url ? corpoImagem(url) : `<path class="corpo" d="${CORPO[tipo]}" fill="url(#${id}c)" filter="url(#${id}p)"/>`}
    ${orelhas}
    <g class="olhar" fill="#f4f1e8">
      <rect class="olho" x="73" y="88" width="17" height="31" rx="8.5"/>
      <rect class="olho" x="110" y="88" width="17" height="31" rx="8.5"/>
      <path class="sorriso" d="M70 106q11-17 22 0M108 106q11-17 22 0" stroke="#f4f1e8" stroke-width="9" fill="none" stroke-linecap="round"/>
    </g>
    <ellipse class="boca" cx="100" cy="134" rx="11" ry="8" fill="#1b1630"/>
    ${anelFrente}
    ${capacete}
  </g>
  <g class="pontos" fill="#f4f1e8"><circle cx="156" cy="30" r="6"/><circle cx="174" cy="20" r="6"/><circle cx="192" cy="12" r="6"/></g>
</svg>`
if(pronta&&!url){pronta.promessa.then((u)=>{if(!u||this.chave!==pronta.chave)return
const corpo=raiz.querySelector('path.corpo')
if(!corpo)return
const img=document.createElementNS('http://www.w3.org/2000/svg','image')
for(const[k,v]of Object.entries({class:'corpo',href:u,x:-MARGEM,y:-MARGEM,width:lado,height:lado}))img.setAttribute(k,v)
corpo.replaceWith(img)
raiz.querySelector(`#${id}p`)?.remove()
raiz.querySelector(`#${id}c`)?.remove()})}}}
customElements.define('nave-tripulante',NaveTripulante)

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
try{(function(){(()=>{document.documentElement.classList.add("js");const voo=document.getElementById("voo");const lista=voo?.querySelector(".voo-etapas");if(!voo||!lista||!voo.querySelector(".voo-trilho"))return;const etapas=[...lista.children];const viajante=document.getElementById("viajante");const trilho=voo.querySelector(".voo-trilho");const semMovimento=matchMedia("(prefers-reduced-motion: reduce)");const TRIPULANTES=[["astronauta","--setor-atendimento"],["robo","--setor-operacoes",true],["polvo","--setor-pessoas"],["gota","--setor-marketing"],["planeta","--setor-pesquisa"],["estrela","--setor-conteudo"],];let pedido=0,decolou=false,mexeu=false,parar,trecho=-1,troca,vez;const puff=document.createElement("span");puff.className="voo-puff";trilho.append(puff);function vestir(i){const[tipo,cor,capacete]=TRIPULANTES[Math.min(i,TRIPULANTES.length-1)];viajante.setAttribute("tipo",tipo);viajante.toggleAttribute("capacete",!!capacete);viajante.style.setProperty("--trip-cor",`var(${cor})`);voo.style.setProperty("--puff-cor",`var(${cor})`);}
function trocar(i){troca?.cancel();clearTimeout(vez);if(!mexeu||semMovimento.matches||!viajante.animate){vestir(i);return;}
troca=viajante.animate([{scale:1,opacity:1},{scale:0.15,opacity:0,offset:0.42},{scale:1.2,opacity:1,offset:0.72},{scale:1,opacity:1}],{duration:460,easing:"cubic-bezier(.3,.7,.3,1)"});vez=setTimeout(()=>vestir(i),190);puff.classList.remove("solta");void puff.offsetWidth;puff.classList.add("solta");}
function ajustar(){const ult=etapas[etapas.length-1];trilho.style.bottom="";const topo=parseFloat(getComputedStyle(trilho).top)||0;trilho.style.bottom=Math.max(0,voo.offsetHeight-ult.offsetTop-topo)+"px";}
function medir(){pedido=0;const meio=innerHeight*0.5;const caixa=trilho.getBoundingClientRect();const p=Math.min(1,Math.max(0,(meio-caixa.top)/caixa.height));voo.style.setProperty("--p",p.toFixed(4));let atual=-1;etapas.forEach((li,i)=>{if(li.getBoundingClientRect().top+40<=meio)atual=i;});etapas.forEach((li,i)=>{li.classList.toggle("passou",i<atual);li.classList.toggle("atual",i===atual);});const fim=atual===etapas.length-1;if(viajante){const y=caixa.top+p*caixa.height,centro=parseFloat(getComputedStyle(trilho).top)||0;let novo=0;etapas.forEach((li,i)=>{if(i&&li.getBoundingClientRect().top+centro<=y+1)novo=i;});if(novo!==trecho){const primeira=trecho<0;trecho=novo;primeira?vestir(novo):trocar(novo);}
viajante.setAttribute("estado",fim?"feliz":mexeu?"falando":"parado");clearTimeout(parar);if(!fim)parar=setTimeout(()=>viajante.setAttribute("estado","parado"),900);}
if(fim&&mexeu&&!decolou){decolou=true;window.naveEspaco?.saltar(1.4);}
if(atual<etapas.length-1)decolou=false;}
const agendar=()=>{mexeu=true;pedido||=requestAnimationFrame(medir);};addEventListener("scroll",agendar,{passive:true});addEventListener("resize",()=>{ajustar();agendar();},{passive:true});ajustar();medir();document.fonts?.ready.then(()=>{ajustar();medir();});})();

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
try{(function(){(()=>{const semMovimento=matchMedia("(prefers-reduced-motion: reduce)");for(const trilho of document.querySelectorAll("[data-rail]")){const controles=document.querySelector(`[data-rail-controls="${trilho.dataset.rail}"]`);const anterior=controles?.querySelector("[data-rail-prev]");const proximo=controles?.querySelector("[data-rail-next]");if(!anterior||!proximo)continue;const rtl=()=>getComputedStyle(trilho).direction==="rtl";const passo=()=>{const item=trilho.firstElementChild;const espaco=parseFloat(getComputedStyle(trilho).columnGap)||0;return item?item.getBoundingClientRect().width+espaco:trilho.clientWidth;};let pedido=0;function atualizar(){pedido=0;const max=trilho.scrollWidth-trilho.clientWidth;const rola=max>2;controles.hidden=!rola;trilho.classList.toggle("has-controls",rola);const pos=Math.abs(trilho.scrollLeft);anterior.setAttribute("aria-disabled",String(pos<=2));proximo.setAttribute("aria-disabled",String(pos>=max-2));}
function mover(sentido,botao){if(botao.getAttribute("aria-disabled")==="true")return;trilho.scrollBy({left:sentido*passo()*(rtl()?-1:1),behavior:semMovimento.matches?"auto":"smooth"});}
anterior.addEventListener("click",()=>mover(-1,anterior));proximo.addEventListener("click",()=>mover(1,proximo));trilho.addEventListener("scroll",()=>{pedido||=requestAnimationFrame(atualizar);},{passive:true});new ResizeObserver(atualizar).observe(trilho);atualizar();}})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{"use strict";const card=document.getElementById("nave-card");const nomes=card?[...card.querySelectorAll(".ponte-cena")].map((c)=>c.dataset.cena):[];if(nomes.length<2||!card.animate)return;const calmo=matchMedia("(prefers-reduced-motion: reduce)");const botao=document.querySelector(".ponte-pausa:not(.ponte-proxima)");const proxima=document.querySelector(".ponte-proxima");const raiz=document.documentElement;const SUAVE="cubic-bezier(.2, .8, .2, 1)";const SEGURA=5800;const baralho=document.createElement("div");baralho.className="ponte-baralho";card.before(baralho);baralho.append(card);function mostrar(el,nome){el.querySelectorAll("[data-cena-de]").forEach((e)=>{e.hidden=e.dataset.cenaDe!==nome;});el.querySelectorAll("[data-cena-item]").forEach((e)=>e.classList.toggle("ativo",e.dataset.cenaItem===nome));el.querySelectorAll(".ponte-cena").forEach((c)=>{c.hidden=c.dataset.cena!==nome;});}
function copia(nome){const c=card.cloneNode(true);["id","role","aria-label"].forEach((a)=>c.removeAttribute(a));c.setAttribute("aria-hidden","true");c.inert=true;c.querySelectorAll(".ponte-cena").forEach((e)=>{if(e.dataset.cena!==nome)e.remove();});c.querySelectorAll("[data-cena-de]").forEach((e)=>{if(e.dataset.cenaDe!==nome)e.remove();});c.querySelectorAll(".oculto, .entra, .aprovado, .ativo.ponte-precisa").forEach((e)=>e.classList.remove("oculto","entra","aprovado","ativo"));c.querySelector(".pm-digitando")?.classList.add("oculto");mostrar(c,nome);c.dataset.tela=nome;return c;}
card.dataset.tela=nomes[0];mostrar(card,nomes[0]);const pilha=[card,...nomes.slice(1).map(copia)];pilha.slice(1).forEach((c)=>baralho.append(c));const posicionar=()=>pilha.forEach((el,i)=>{el.dataset.pos=i;});posicionar();let poseFundo=null;let ocupado=false,refazer=false;function refazerCopias(){refazer=false;pilha.forEach((el,i)=>{if(el===card)return;const nova=copia(el.dataset.tela);nova.dataset.pos=i;el.replaceWith(nova);pilha[i]=nova;});}
new MutationObserver(()=>{if(ocupado)refazer=true;else refazerCopias();}).observe(raiz,{attributes:true,attributeFilter:["lang"]});let visivel=false,pausado=false,saltar=false,acordar=null;const anima=()=>!calmo.matches;const pode=()=>visivel&&!pausado&&!document.hidden&&anima();const mexeu=()=>{if((pode()||saltar)&&acordar){const r=acordar;acordar=null;r();}};const quandoPuder=()=>(pode()||saltar?Promise.resolve():new Promise((r)=>{acordar=r;}));const dormir=(ms)=>new Promise((r)=>setTimeout(r,ms));async function esperar(ms){while(ms>0&&!saltar){await quandoPuder();const t=performance.now();await dormir(Math.min(ms,120));if(pode())ms-=performance.now()-t;}
return saltar;}
new IntersectionObserver(([e])=>{visivel=e.isIntersecting;mexeu();},{threshold:0.15}).observe(baralho);document.addEventListener("visibilitychange",mexeu);function pausar(sim){pausado=sim;baralho.classList.toggle("ponte-parada",sim);botao?.toggleAttribute("data-parado",sim);baralho.getAnimations({subtree:true}).forEach((a)=>(sim?a.pause():a.play()));mexeu();}
function botoes(){if(botao)botao.hidden=!anima();if(proxima)proxima.hidden=false;}
botoes();botao?.addEventListener("click",()=>pausar(!pausado));calmo.addEventListener?.("change",()=>{botoes();mexeu();});function pedirProxima(){if(ocupado)return;saltar=true;if(acordar){const r=acordar;acordar=null;r();}
if(!anima())trocarSemAnimar();}
proxima?.addEventListener("click",pedirProxima);let x0=null;baralho.addEventListener("pointerdown",(e)=>{x0=e.clientX;});baralho.addEventListener("pointerup",(e)=>{if(x0!==null&&Math.abs(e.clientX-x0)>48)pedirProxima();x0=null;});const cenaDe=(el)=>el.querySelector(".ponte-cena:not([hidden])");function mudar(cena,fn){const vis=[...cena.children].filter((c)=>c.offsetParent);const antes=vis.map((c)=>c.getBoundingClientRect().top);fn();vis.forEach((c,k)=>{if(!c.offsetParent)return;const d=antes[k]-c.getBoundingClientRect().top;if(Math.abs(d)>1)c.animate([{transform:`translateY(${d}px)`},{transform:"none"}],{duration:480,easing:SUAVE});});}
function revelar(el){el.classList.remove("oculto");el.classList.add("entra");el.addEventListener("animationend",()=>el.classList.remove("entra"),{once:true});}
function ultimaFala(cena){const falas=[...cena.querySelectorAll(":scope > .pm.ia")];return falas.find((f)=>f.querySelector(".pm-cartao"))||falas.at(-1);}
const estado=(el,nome)=>{el.dataset.estado=nome;};const bonecos=(el)=>customElements.get("nave-tripulante")?.desenharJa?.(el);function preparar(el){bonecos(el);const cena=cenaDe(el);if(!cena)return;estado(el,"digitando");cena.classList.remove("aprovado");cena.querySelectorAll(".pm-linha[data-espera]").forEach((l)=>l.classList.add("pendente"));el.querySelector(".ponte-precisa")?.classList.remove("ativo");ultimaFala(cena)?.classList.add("oculto");cena.querySelector(".pm-digitando")?.classList.remove("oculto");}
function completar(el){bonecos(el);const cena=cenaDe(el);if(!cena)return;estado(el,cena.classList.contains("aprovado")?"pronto":"espera");cena.querySelectorAll(".oculto").forEach((e)=>e.classList.remove("oculto"));cena.querySelector(".pm-digitando")?.classList.add("oculto");}
async function tocar(el,primeira){const cena=cenaDe(el);const precisa=el.querySelector(".ponte-precisa");const dig=cena.querySelector(".pm-digitando");let gasto=0;const passo=async(ms)=>{gasto+=ms;return esperar(ms);};if(!primeira){if(await passo(1100))return;mudar(cena,()=>{dig?.classList.add("oculto");revelar(ultimaFala(cena));});}else{dig?.classList.add("oculto");}
estado(el,"trabalha");if(await passo(primeira?1400:1000))return;precisa?.classList.add("ativo");estado(el,"espera");if(await passo(1500))return;const aprovar=cena.querySelector(".pm-cartao .acao-par span");aprovar?.classList.add("apertou");if(await passo(200))return;aprovar?.classList.remove("apertou");cena.classList.add("aprovado");cena.querySelectorAll(".pm-linha[data-espera]").forEach((l)=>l.classList.remove("pendente"));precisa?.classList.remove("ativo");estado(el,"pronto");await passo(Math.max(1200,SEGURA-gasto));}
function girar(){const sai=pilha.shift();pilha.push(sai);return sai;}
function trocarSemAnimar(){saltar=false;const sai=girar();completar(sai);completar(pilha[0]);posicionar();}
async function trocar(){ocupado=true;const sai=girar();const lado=raiz.dir==="rtl"?1:-1;sai.style.transition="none";sai.style.zIndex=5;const fundo=(poseFundo??=getComputedStyle(pilha.at(-2)).transform);sai.dataset.pos=pilha.length-1;pilha.forEach((el,i)=>{if(el!==sai)el.dataset.pos=i;});const inteira=pausado;if(inteira)completar(pilha[0]);else if(pilha[0].dataset.estado!=="digitando")preparar(pilha[0]);const lateral=`translate(${lado * 46}%, -2%) rotate(${lado * 8}deg) scale(.97)`;const ida=sai.animate([{transform:"none"},{transform:lateral}],{duration:575,easing:"cubic-bezier(.3, 0, .2, 1)",fill:"forwards"});await ida.finished.catch(()=>{});sai.style.zIndex="";const volta=sai.animate([{transform:lateral},{transform:fundo==="none"?"none":fundo}],{duration:675,easing:"cubic-bezier(.4, 0, .2, 1)"});ida.cancel();await volta.finished.catch(()=>{});sai.style.transition="";completar(sai);if(!pausado&&anima()&&pilha[1]!==sai)preparar(pilha[1]);ocupado=false;if(refazer)refazerCopias();return inteira;}
async function rodar(){baralho.classList.add("ponte-viva");bonecos(pilha[1]);let primeira=true;for(;;){await quandoPuder();if(!saltar)await tocar(pilha[0],primeira);if(!saltar)await quandoPuder();saltar=false;primeira=await trocar();}}
if(anima())rodar();else completar(card);if(!anima())calmo.addEventListener?.("change",function inicio(){if(!anima())return;calmo.removeEventListener("change",inicio);rodar();});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{const sec=document.getElementById("vozes");const janela=sec?.querySelector(".vozes-janela");const trilho=janela?.querySelector(".vozes-trilho");const lista=trilho?.querySelector(".vozes-mural");const botao=sec?.querySelector(".vozes-pausa");if(!lista)return;const menos=matchMedia("(prefers-reduced-motion: reduce)");if(menos.matches||document.documentElement.dataset.carga==="leve")return;const VELOCIDADE=26;let copia;function copiar(){copia?.remove();copia=lista.cloneNode(true);copia.classList.add("vozes-copia");copia.setAttribute("aria-hidden","true");copia.inert=true;trilho.append(copia);}
const medir=new ResizeObserver(([e])=>{const alt=e.borderBoxSize?.[0]?.blockSize||e.contentRect.height;sec.style.setProperty("--vozes-dur",Math.max(30,alt/VELOCIDADE).toFixed(1)+"s");});const ligar=new IntersectionObserver(([e])=>{if(!e.isIntersecting||e.boundingClientRect.top<0)return;ligar.disconnect();copiar();medir.observe(lista);sec.classList.add("anda");if(botao)botao.hidden=false;new IntersectionObserver(([v])=>sec.classList.toggle("fora",!v.isIntersecting)).observe(janela);document.addEventListener("nave:idioma",copiar);},{rootMargin:"0px 0px 100% 0px"});const mexeu=()=>{for(const t of GATILHOS)removeEventListener(t,mexeu);ligar.observe(sec);};const GATILHOS=["scroll","pointerdown","keydown","wheel","touchstart"];for(const t of GATILHOS)addEventListener(t,mexeu,{passive:true});botao?.addEventListener("click",()=>{const parado=sec.classList.toggle("parado");botao.querySelector("use")?.setAttribute("href",parado?"#i-tocar":"#i-pausa");});janela.addEventListener("focusin",(e)=>{sec.classList.add("focado");e.target.scrollIntoView({block:"nearest",behavior:"instant"});});janela.addEventListener("focusout",(e)=>{if(janela.contains(e.relatedTarget))return;sec.classList.remove("focado");janela.scrollTop=0;});menos.addEventListener("change",(e)=>{if(!e.matches)return;ligar.disconnect();sec.classList.remove("anda");copia?.remove();if(botao)botao.hidden=true;});})();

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
try{(function(){window.NAVE_CONFIG=Object.freeze({capturaApi:"",propostaApi:"",metaPixelId:"",ga4Id:""});

}).call(window)}catch(e){console.error(e)}
try{(function(){(function(){"use strict";var cfg=window.NAVE_CONFIG||{};var META=/^\d{5,20}$/.test(cfg.metaPixelId||"")?cfg.metaPixelId:"";var GA4=/^G-[A-Z0-9]{4,15}$/.test(cfg.ga4Id||"")?cfg.ga4Id:"";var estado="parado";var fila=[];var carregado=false;var api={ativa:function(){return estado==="ligado";},evento:function(){},dadosServidor:function(){return null;},motivo:META||GA4?"espera-aceite":"sem-id"};window.naveTelemetria=api;if(!META&&!GA4)return;function escolha(){return window.naveConsentimento?window.naveConsentimento.escolha():null;}
function script(src){var s=document.createElement("script");s.async=true;s.src=src;document.head.appendChild(s);}
function ligar(){if(estado==="ligado")return;estado="ligado";api.motivo="ligada";if(carregado)return fila.splice(0).forEach(mandar);carregado=true;if(META){var f=window.fbq=function(){f.callMethod?f.callMethod.apply(f,arguments):f.queue.push(arguments);};if(!window._fbq)window._fbq=f;f.push=f;f.loaded=true;f.version="2.0";f.queue=[];script("https://connect.facebook.net/en_US/fbevents.js");window.fbq("init",META);window.fbq("track","PageView");}
if(GA4){window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments);};window.gtag("js",new Date());window.gtag("config",GA4);script("https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA4));}
fila.splice(0).forEach(mandar);}
function mandar(ev){var d=ev.dados||{};if(ev.nome==="visualizou_captura"){if(META)window.fbq("trackCustom","visualizou_captura",{origem:d.origem});if(GA4)window.gtag("event","visualizou_captura",{origem:d.origem});}else if(ev.nome==="enviou_captura"){if(META)window.fbq("track","Lead",{},{eventID:d.event_id});if(GA4)window.gtag("event","enviou_captura",{origem:d.origem});}}
function talvez(){if(estado==="parado"&&escolha()==="aceitou"&&document.readyState==="complete")ligar();}
function cookie(nome){var m=document.cookie.match(new RegExp("(?:^|; )"+nome+"=([^;]*)"));return m?decodeURIComponent(m[1]):"";}
api.evento=function(nome,dados){if(escolha()==="recusou"||estado==="recusado")return;var ev={nome:nome,dados:dados};if(estado==="ligado")mandar(ev);else if(fila.length<20)fila.push(ev);};api.dadosServidor=function(eventId){if(estado!=="ligado")return null;var d={medicao:"aceitou",event_id:eventId};var fbp=cookie("_fbp"),fbc=cookie("_fbc"),ga=cookie("_ga").replace(/^GA\d\.\d\./,"");if(fbp)d.fbp=fbp;if(fbc)d.fbc=fbc;if(/^\d+\.\d+$/.test(ga))d.ga_client_id=ga;return d;};document.addEventListener("nave:consentimento",function(e){if(e.detail&&e.detail.escolha==="aceitou"){if(estado==="recusado")estado="parado";talvez();}else{estado="recusado";fila.length=0;api.motivo="recusou";}});if(escolha()===null&&window.naveConsentimento)window.naveConsentimento.abrir();if(escolha()==="recusou"){estado="recusado";api.motivo="recusou";}
function depoisDoLoad(){(window.requestIdleCallback||function(fn){setTimeout(fn,1500);})(talvez,{timeout:4000});}
if(document.readyState==="complete")depoisDoLoad();else window.addEventListener("load",depoisDoLoad,{once:true});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(function(){"use strict";var selects=document.querySelectorAll("select[data-seletor-campo]");if(!selects.length)return;var NS="http://www.w3.org/2000/svg";var MARGEM=12;var abertos=[];function svg(cls,d,larg){var s=document.createElementNS(NS,"svg");s.setAttribute("class",cls);s.setAttribute("viewBox","0 0 24 24");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width",larg);s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.setAttribute("aria-hidden","true");s.setAttribute("focusable","false");var p=document.createElementNS(NS,"path");p.setAttribute("d",d);s.appendChild(p);return s;}
var semAcento=function(t){return t.normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();};Array.prototype.forEach.call(selects,function(sel,n){var base=sel.id||"seletor-campo-"+n;var rotulo=sel.id&&document.querySelector('label[for="'+sel.id+'"]');if(rotulo&&!rotulo.id)rotulo.id=base+"-rotulo";var caixa=document.createElement("div");caixa.className="seletor-campo";sel.parentNode.insertBefore(caixa,sel);caixa.appendChild(sel);var botao=document.createElement("button");botao.type="button";botao.className="field-input sc-botao";botao.id=base+"-botao";botao.setAttribute("role","combobox");botao.setAttribute("aria-haspopup","listbox");botao.setAttribute("aria-expanded","false");botao.setAttribute("aria-controls",base+"-lista");if(rotulo)botao.setAttribute("aria-labelledby",rotulo.id);else if(sel.getAttribute("aria-label"))botao.setAttribute("aria-label",sel.getAttribute("aria-label"));if(sel.getAttribute("aria-describedby"))botao.setAttribute("aria-describedby",sel.getAttribute("aria-describedby"));var valor=document.createElement("span");valor.className="sc-valor";botao.appendChild(valor);botao.appendChild(svg("sc-seta","M7 10l5 5 5-5","2"));caixa.appendChild(botao);var lista=document.createElement("ul");lista.className="sc-lista";lista.id=base+"-lista";lista.setAttribute("role","listbox");lista.tabIndex=-1;if(rotulo)lista.setAttribute("aria-labelledby",rotulo.id);lista.hidden=true;caixa.appendChild(lista);sel.tabIndex=-1;sel.setAttribute("aria-hidden","true");var ativo=-1;var busca="",buscaRelogio=0;function opcoes(){return Array.prototype.slice.call(sel.options);}
function itens(){return Array.prototype.slice.call(lista.children);}
function aberto(){return!lista.hidden;}
function desenhar(){var op=sel.options[sel.selectedIndex];valor.textContent=op?op.textContent.trim():"";botao.toggleAttribute("data-vazio",!op||op.value==="");lista.textContent="";opcoes().forEach(function(o,i){var li=document.createElement("li");li.className="sc-op";li.id=base+"-op-"+i;li.setAttribute("role","option");li.setAttribute("aria-selected",i===sel.selectedIndex?"true":"false");if(o.disabled)li.setAttribute("aria-disabled","true");if(o.value==="")li.setAttribute("data-vazio","");var t=document.createElement("span");t.textContent=o.textContent.trim();li.appendChild(t);li.appendChild(svg("sc-check","M5 12.5l4.5 4.5L19 7.5","2.2"));lista.appendChild(li);});if(aberto())destacar(ativo,false);}
function destacar(i,rolar){var l=itens();if(!l.length)return;i=Math.max(0,Math.min(l.length-1,i));ativo=i;l.forEach(function(li,k){li.toggleAttribute("data-ativo",k===i);});botao.setAttribute("aria-activedescendant",l[i].id);if(rolar!==false)l[i].scrollIntoView({block:"nearest"});}
function ajustar(){caixa.removeAttribute("data-abre");lista.style.maxHeight="";lista.style.translate="";var largura=document.documentElement.clientWidth;lista.style.animation="none";var r=lista.getBoundingClientRect(),dx=0;lista.style.animation="";if(r.left<MARGEM)dx=MARGEM-r.left;else if(r.right>largura-MARGEM)dx=largura-MARGEM-r.right;if(dx)lista.style.translate=Math.round(dx)+"px 0";var b=botao.getBoundingClientRect();var alto=lista.scrollHeight;var baixo=innerHeight-b.bottom-MARGEM;var barra=document.querySelector(".site-header .site-bar");var teto=barra?Math.max(0,barra.getBoundingClientRect().bottom):0;var cima=b.top-teto-MARGEM;var paraCima=alto>baixo&&cima>baixo;if(paraCima)caixa.setAttribute("data-abre","cima");var espaco=paraCima?cima:baixo;if(alto>espaco)lista.style.maxHeight=Math.max(132,Math.floor(espaco))+"px";}
function abrir(i){if(sel.disabled)return;if(!aberto()){abertos.forEach(function(f){f(false);});desenhar();lista.hidden=false;caixa.setAttribute("data-aberto","");botao.setAttribute("aria-expanded","true");ajustar();}
destacar(i==null?Math.max(0,sel.selectedIndex):i);}
function fechar(devolverFoco){if(!aberto())return;lista.hidden=true;caixa.removeAttribute("data-aberto");caixa.removeAttribute("data-abre");botao.setAttribute("aria-expanded","false");botao.removeAttribute("aria-activedescendant");if(devolverFoco)botao.focus();}
abertos.push(function(){fechar(false);});function escolher(i){var o=sel.options[i];if(!o||o.disabled)return;if(sel.selectedIndex!==i){sel.selectedIndex=i;sel.dispatchEvent(new Event("input",{bubbles:true}));sel.dispatchEvent(new Event("change",{bubbles:true}));}
desenhar();}
function procurar(letra){clearTimeout(buscaRelogio);buscaRelogio=setTimeout(function(){busca="";},600);busca+=semAcento(letra);var l=opcoes();var inicio=aberto()?ativo:sel.selectedIndex;var repetida=busca.length>1&&busca.split("").every(function(c){return c===busca[0];});var alvo=repetida?busca[0]:busca;for(var k=1;k<=l.length;k++){var i=(inicio+(repetida||busca.length===1?k:k-1)+l.length)%l.length;if(semAcento(l[i].textContent.trim()).indexOf(alvo)===0)return i;}
return-1;}
botao.addEventListener("click",function(){if(aberto())fechar(false);else abrir();});botao.addEventListener("keydown",function(e){var k=e.key,n=sel.options.length;if(!aberto()){if(k==="ArrowDown"||k==="ArrowUp"||k==="Enter"||k===" "){e.preventDefault();return abrir();}
if(k==="Home"){e.preventDefault();return abrir(0);}
if(k==="End"){e.preventDefault();return abrir(n-1);}}else{if(e.altKey&&k==="ArrowUp"){e.preventDefault();escolher(ativo);return fechar(true);}
var mapa={ArrowDown:ativo+1,ArrowUp:ativo-1,Home:0,End:n-1,PageDown:ativo+10,PageUp:ativo-10};if(k in mapa){e.preventDefault();return destacar(mapa[k]);}
if(k==="Enter"||k===" "){e.preventDefault();escolher(ativo);return fechar(true);}
if(k==="Escape"){e.preventDefault();return fechar(true);}
if(k==="Tab"){escolher(ativo);return fechar(false);}}
if(k.length===1&&k!==" "&&!e.ctrlKey&&!e.metaKey&&!e.altKey){var i=procurar(k);if(i<0)return;if(aberto())destacar(i);else abrir(i);}});lista.addEventListener("mousedown",function(e){e.preventDefault();});lista.addEventListener("click",function(e){var li=e.target.closest(".sc-op");if(!li||li.getAttribute("aria-disabled")==="true")return;escolher(itens().indexOf(li));fechar(true);});lista.addEventListener("pointermove",function(e){var li=e.target.closest(".sc-op");if(li&&e.pointerType==="mouse"){var i=itens().indexOf(li);if(i!==ativo)destacar(i,false);}});botao.addEventListener("blur",function(e){if(aberto()&&!(e.relatedTarget&&caixa.contains(e.relatedTarget)))fechar(false);});document.addEventListener("click",function(e){if(aberto()&&!caixa.contains(e.target))fechar(false);});addEventListener("resize",function(){if(aberto())ajustar();});sel.addEventListener("focus",function(){botao.focus();});if(rotulo)rotulo.addEventListener("click",function(e){e.preventDefault();botao.focus();});function copiarEstado(){var inv=sel.getAttribute("aria-invalid");if(inv)botao.setAttribute("aria-invalid",inv);else botao.removeAttribute("aria-invalid");botao.disabled=sel.disabled;if(sel.disabled)fechar(false);}
new MutationObserver(copiarEstado).observe(sel,{attributes:true,attributeFilter:["aria-invalid","disabled"]});new MutationObserver(desenhar).observe(sel,{childList:true,subtree:true,characterData:true});sel.addEventListener("change",desenhar);if(sel.form)sel.form.addEventListener("reset",function(){setTimeout(desenhar,0);});copiarEstado();desenhar();});})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(function(){"use strict";var q=new URLSearchParams(location.search);var UTM=["utm_source","utm_medium","utm_campaign"];var utm={};UTM.forEach(function(k){var v=(q.get(k)||"").trim();if(v)utm[k]=v.slice(0,150);});if(Object.keys(utm).length){document.querySelectorAll('a[href*="contato/"]').forEach(function(a){try{var u=new URL(a.href,location.href);if(!/\/contato\/$/.test(u.pathname))return;Object.keys(utm).forEach(function(k){if(!u.searchParams.has(k))u.searchParams.set(k,utm[k]);});a.href=u.href;}catch(e){}});}
var forms=document.querySelectorAll("form[data-captura]");if(!forms.length)return;var cfg=window.NAVE_CONFIG||{};var LOCAL=/^(127\.0\.0\.1|localhost)$/.test(location.hostname);var endpoint=cfg.capturaApi||"";if(LOCAL&&q.get("api")==="local")endpoint="http://127.0.0.1:8790/api/captura";var POLITICA="1";var tel=function(){return window.naveTelemetria;};function limpaOrigem(v){v=String(v||"").toLowerCase().replace(/[^a-z0-9_\-:.\/#]/g,"").slice(0,50);return/^[a-z0-9]/.test(v)?v:"";}
function novoId(){if(window.crypto&&crypto.randomUUID)return crypto.randomUUID();return Date.now().toString(36)+Math.random().toString(36).slice(2,10);}
var CHAVE="nave_captura_rascunho";var VALIDADE=2*60*60*1000;var CAMPOS_RASCUNHO=["nome","empresa","whatsapp","email","tarefa","tamanho_equipe"];function lerRascunho(){try{var d=JSON.parse(sessionStorage.getItem(CHAVE)||"null");if(!d||typeof d!=="object"||!d.v||typeof d.t!=="number"||Date.now()-d.t>VALIDADE){sessionStorage.removeItem(CHAVE);return null;}
return d.v;}catch(e){return null;}}
function gravarRascunho(form){try{var v={},algum=false;CAMPOS_RASCUNHO.forEach(function(n){var c=form.elements[n];if(c&&c.value){v[n]=c.value;algum=true;}});if(algum)sessionStorage.setItem(CHAVE,JSON.stringify({t:Date.now(),v:v}));else sessionStorage.removeItem(CHAVE);}catch(e){}}
function apagarRascunho(){try{sessionStorage.removeItem(CHAVE);}catch(e){}}
forms.forEach(function(form){var raiz=form.closest("[data-captura-raiz]")||form.parentNode;var botao=form.querySelector("[data-captura-enviar]");var aviso=form.querySelector("[data-captura-aviso]");var caixaErros=form.querySelector("[data-captura-erros]");var listaErros=form.querySelector("[data-captura-lista]");var obrigado=raiz.querySelector("[data-captura-obrigado]");var conta=form.querySelector("[data-captura-conta]");var tarefa=form.elements.tarefa;var enviando=false;var enviado=false;var textoBotao=botao.textContent;var origem=form.getAttribute("data-origem")||"secao-captura";if(form.hasAttribute("data-origem-url")){var o=limpaOrigem(q.get("origem"));if(o)origem=origem+":"+o;}
function msg(chave,troca){var el=raiz.querySelector('[data-msg="'+chave+'"]');var t=el?el.textContent.trim():chave;return troca?t.replace("{min}",troca):t;}
botao.disabled=false;function contar(){if(!conta)return;var n=tarefa.value.length;conta.textContent=n+"/1000";conta.classList.toggle("perto",n>900);}
tarefa.addEventListener("input",contar);var rasc=lerRascunho();if(rasc){CAMPOS_RASCUNHO.forEach(function(n){var c=form.elements[n];if(!c||c.value||typeof rasc[n]!=="string")return;c.value=rasc[n].slice(0,c.maxLength>0?c.maxLength:1000);if(c.tagName==="SELECT")c.dispatchEvent(new Event("change",{bubbles:true}));});}
contar();var adia=null,pendente=false;function guardar(){pendente=true;clearTimeout(adia);adia=setTimeout(function(){pendente=false;gravarRascunho(form);},300);}
form.addEventListener("input",guardar);form.addEventListener("change",guardar);addEventListener("pagehide",function(){clearTimeout(adia);if(pendente&&!enviado)gravarRascunho(form);});form.addEventListener("reset",function(){setTimeout(function(){gravarRascunho(form);contar();},0);});function campoErro(campo){return form.querySelector("#"+campo.id+"-erro");}
function rotulo(campo){var l=form.querySelector('label[for="'+campo.id+'"]');if(!l)return campo.name;var s=l.querySelector("span:not(.captura-opc)");if(campo.type==="checkbox")return"";return(s||l).textContent.trim();}
function limparCampo(campo){campo.removeAttribute("aria-invalid");var p=campoErro(campo);if(p){p.hidden=true;p.textContent="";}
var li=listaErros.querySelector('[data-campo="'+campo.name+'"]');if(li)li.remove();if(!listaErros.children.length)caixaErros.hidden=true;}
function mostrarErros(erros){listaErros.textContent="";var primeiro=null;Object.keys(erros).forEach(function(nome){var campo=form.elements[nome];if(!campo||!campo.id)return;campo.setAttribute("aria-invalid","true");var p=campoErro(campo);if(p){p.textContent=erros[nome];p.hidden=false;}
var li=document.createElement("li");li.setAttribute("data-campo",nome);var a=document.createElement("a");a.href="#"+campo.id;var r=rotulo(campo);a.textContent=r?r+": "+erros[nome]:erros[nome];a.addEventListener("click",function(e){e.preventDefault();campo.focus();});li.appendChild(a);listaErros.appendChild(li);primeiro=primeiro||campo;});if(!primeiro)return false;caixaErros.hidden=false;caixaErros.focus();return true;}
["nome","empresa","whatsapp","email","tarefa","tamanho_equipe","consentimento"].forEach(function(n){var c=form.elements[n];if(c)c.addEventListener(c.type==="checkbox"||c.tagName==="SELECT"?"change":"input",function(){if(c.getAttribute("aria-invalid"))limparCampo(c);});});function texto(n,min,max,erros){var v=form.elements[n].value.trim();if(!v)erros[n]=msg("obrigatorio");else if(v.length<min)erros[n]=msg("curto");else if(v.length>max)erros[n]=msg("longo");}
function validar(){var e={};texto("nome",2,120,e);texto("empresa",2,120,e);var w=form.elements.whatsapp.value.trim();var limpo=w.replace(/[\s().\-]/g,"");var inter=/^(\+|00)/.test(limpo);var dig=limpo.replace(/^(\+|00)/,"");if(!w)e.whatsapp=msg("obrigatorio");else if(!/^\d+$/.test(dig)||(inter?dig.length<8||dig.length>15:dig.length!==10&&dig.length!==11))e.whatsapp=msg("whatsapp");var m=form.elements.email.value.trim();if(m&&(m.length>254||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)))e.email=msg("email");texto("tarefa",3,1000,e);if(!form.elements.consentimento.checked)e.consentimento=msg("aceite");return e;}
function doServidor(erros){var e={},geral=false;Object.keys(erros||{}).forEach(function(n){var cod=erros[n];if(!form.elements[n]||!form.elements[n].id||cod==="versao_desconhecida"){geral=true;return;}
if(n==="consentimento")e[n]=msg("aceite");else if(cod==="invalido")e[n]=msg(n==="whatsapp"||n==="email"?n:"invalido");else e[n]=msg(cod==="obrigatorio"||cod==="curto"||cod==="longo"?cod:"invalido");});return{campos:e,geral:geral};}
function avisar(tipo,texto){aviso.textContent=texto;aviso.setAttribute("data-tipo",tipo);aviso.hidden=false;}
function semAviso(){aviso.hidden=true;aviso.textContent="";aviso.removeAttribute("data-tipo");}
function ocupado(sim){enviando=sim;botao.setAttribute("aria-disabled",sim?"true":"false");botao.textContent=sim?msg("enviando"):textoBotao;}
function pronto(){enviado=true;clearTimeout(adia);apagarRascunho();form.hidden=true;obrigado.hidden=false;obrigado.focus();}
if("IntersectionObserver"in window){var io=new IntersectionObserver(function(ent){if(!ent.some(function(x){return x.isIntersecting;}))return;io.disconnect();if(tel())tel().evento("visualizou_captura",{origem:origem});},{threshold:0.5});io.observe(form);}
form.addEventListener("submit",function(ev){ev.preventDefault();if(enviando)return;semAviso();textoBotao=botao.textContent;var erros=validar();if(mostrarErros(erros))return;caixaErros.hidden=true;if(!endpoint)return avisar("rascunho",msg("rascunho"));var f=form.elements;var corpo={nome:f.nome.value.trim(),empresa:f.empresa.value.trim(),whatsapp:f.whatsapp.value.trim(),tarefa:f.tarefa.value.trim(),origem:origem,consentimento:true,politica_versao:POLITICA,idioma:document.documentElement.lang||"pt-BR",site:f.site.value};if(f.email.value.trim())corpo.email=f.email.value.trim();if(f.tamanho_equipe.value)corpo.tamanho_equipe=f.tamanho_equipe.value;Object.keys(utm).forEach(function(k){corpo[k]=utm[k];});var eventId=novoId();var extra=tel()&&tel().dadosServidor(eventId);if(extra)Object.keys(extra).forEach(function(k){corpo[k]=extra[k];});ocupado(true);var ctl=window.AbortController?new AbortController():null;var prazo=setTimeout(function(){if(ctl)ctl.abort();},15000);fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(corpo),credentials:"omit",mode:"cors",signal:ctl?ctl.signal:undefined}).then(function(r){return r.json().catch(function(){return{};}).then(function(j){return{r:r,j:j};});}).then(function(x){var r=x.r,j=x.j;if(r.status===201){pronto();if(tel())tel().evento("enviou_captura",{origem:origem,event_id:eventId});}else if(r.status===422){var d=doServidor(j.erros);if(!mostrarErros(d.campos)||d.geral)avisar("erro",msg("erro"));}else if(r.status===429){var s=Number(j.tentar_em)||Number(r.headers.get("Retry-After"))||600;avisar("limite",msg("limite",String(Math.max(1,Math.ceil(s/60)))));}else{avisar("erro",msg("erro"));}}).catch(function(){avisar(LOCAL?"rascunho":"erro",msg(LOCAL?"rascunho":"erro"));}).then(function(){clearTimeout(prazo);ocupado(false);});});});})();

}).call(window)}catch(e){console.error(e)}
})();
