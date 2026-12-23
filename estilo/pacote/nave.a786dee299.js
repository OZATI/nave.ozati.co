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
try{(function(){(()=>{let ioAnterior=null;let largoAnterior=null;let atualizarRolos=()=>{};addEventListener("load",()=>atualizarRolos());function iniciar(raiz=document){const $=(s)=>raiz.querySelector(s);const $$=(s)=>[...raiz.querySelectorAll(s)];const rtl=document.documentElement.dir==="rtl";const suave=matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth";const rolos=$$("[data-ag-rolo]").map((rolo)=>{const lista=rolo.querySelector(".ag-lista");const marcar=()=>{const pos=Math.abs(lista.scrollLeft);const resto=lista.scrollWidth-lista.clientWidth-pos;rolo.toggleAttribute("data-tem-ant",pos>2);rolo.toggleAttribute("data-tem-prox",resto>2);};let pedido=0;lista.addEventListener("scroll",()=>{if(!pedido)pedido=requestAnimationFrame(()=>{pedido=0;marcar();});},{passive:true});for(const b of rolo.querySelectorAll("[data-ag-seta]")){b.hidden=false;b.addEventListener("click",()=>{const sentido=(b.dataset.agSeta==="prox"?1:-1)*(rtl?-1:1);lista.scrollBy({left:sentido*lista.clientWidth*0.9,behavior:suave});});}
let espera=0;lista.addEventListener("wheel",(e)=>{if(!e.shiftKey||e.ctrlKey||e.metaKey)return;const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;if(!d)return;const pos=Math.abs(lista.scrollLeft);const fim=lista.scrollWidth-lista.clientWidth;if((d<0&&pos<=2)||(d>0&&pos>=fim-2))return;e.preventDefault();if(espera)return;espera=setTimeout(()=>{espera=0;},260);const card=lista.querySelector(".ag:not([hidden])");const passo=card?card.getBoundingClientRect().width+(parseFloat(getComputedStyle(lista).columnGap)||0):lista.clientWidth*0.9;lista.scrollBy({left:Math.sign(d)*(rtl?-1:1)*passo,behavior:suave});},{passive:false});if("ResizeObserver"in window)new ResizeObserver(marcar).observe(lista);rolo.classList.add("ag-rolo--js");marcar();return marcar;});atualizarRolos=()=>rolos.forEach((m)=>m());const dica=$("[data-ag-dica]");if(dica&&rolos.length&&matchMedia("(hover: hover) and (pointer: fine)").matches)dica.hidden=false;const busca=$("[data-ag-busca]");const campo=busca&&busca.querySelector("input");const nada=$("[data-ag-nada]");const conta=$("[data-ag-conta]");const contaInicial=conta&&conta.textContent;if(campo){busca.hidden=false;const cards=$$(".ag[data-busca]");const sem=(t)=>t.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");const textos=cards.map((c)=>sem(c.dataset.busca));const filtrar=()=>{const termos=sem(campo.value).trim().split(/\s+/).filter(Boolean);let achados=0;cards.forEach((c,i)=>{const ok=termos.every((t)=>textos[i].includes(t));c.hidden=!ok;achados+=ok;});for(const col of $$(".ag-col"))col.hidden=!col.querySelector(".ag:not([hidden])");atualizarRolos();if(nada)nada.hidden=achados>0;if(conta)conta.textContent=termos.length?conta.dataset.modelo.replace("{n}",achados).replace("{t}",cards.length):contaInicial;};campo.addEventListener("input",filtrar);}
if(largoAnterior)largoAnterior.mq.removeEventListener("change",largoAnterior.fn);largoAnterior=null;const topoMapa=$(".ag-mapa-topo");const miolo=$(".ag-trilho-miolo");if(campo&&topoMapa&&miolo){const bloco=document.createElement("div");bloco.className="ag-busca-bloco";busca.before(bloco);bloco.append(busca);if(conta)bloco.append(conta);const largo=matchMedia("(min-width: 96rem)");const posicionar=()=>{const alvo=largo.matches?miolo:topoMapa;if(bloco.parentElement===alvo)return;const comFoco=document.activeElement===campo;if(largo.matches)miolo.prepend(bloco);else topoMapa.append(bloco);if(comFoco)campo.focus({preventScroll:true});};posicionar();largo.addEventListener("change",posicionar);largoAnterior={mq:largo,fn:posicionar};}
if(ioAnterior)ioAnterior.disconnect();const links=$$(".ag-indice a[href^='#']");const alvos=links.map((a)=>document.getElementById(a.hash.slice(1))).filter(Boolean);if(alvos.length&&"IntersectionObserver"in window){const vistos=new Set();const marcar=()=>{const atual=alvos.find((el)=>vistos.has(el));links.forEach((a)=>(a.hash==="#"+(atual&&atual.id)?a.setAttribute("aria-current","location"):a.removeAttribute("aria-current")));};const io=new IntersectionObserver((entradas)=>{for(const e of entradas)e.isIntersecting?vistos.add(e.target):vistos.delete(e.target);marcar();},{rootMargin:"-25% 0px -55% 0px"});alvos.forEach((el)=>io.observe(el));ioAnterior=io;}
for(const a of $$("[data-capa]")){const janela=document.getElementById(a.dataset.capa);if(!janela||typeof janela.showModal!=="function")continue;a.addEventListener("click",(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;e.preventDefault();janela.showModal();});janela.addEventListener("click",(e)=>{const r=janela.getBoundingClientRect();if(e.target===janela&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))janela.close();});janela.addEventListener("close",()=>a.focus());}
const avisoPagina=$("[data-copiar-aviso]");for(const b of $$("[data-copiar]")){if(!navigator.clipboard)continue;b.hidden=false;const zona=b.closest("[data-copiar-zona]");const aviso=(zona&&zona.querySelector("[data-copiar-aviso]"))||avisoPagina;b.addEventListener("click",async()=>{const alvo=document.getElementById(b.dataset.copiar);try{await navigator.clipboard.writeText(alvo.textContent.trim());if(aviso){aviso.textContent="";setTimeout(()=>{aviso.textContent=b.dataset.copiado;},60);}}catch{const sel=getSelection();const r=document.createRange();r.selectNodeContents(alvo);sel.removeAllRanges();sel.addRange(r);}});}
for(const sec of $$("[data-ag-pais]")){const seg=sec.querySelector("[data-ag-pais-seg]");const blocos=[...sec.querySelectorAll("[data-pais]")];const opcoes=seg?[...seg.querySelectorAll("input[type=radio]")]:[];if(!opcoes.length)continue;let salvo=null;try{salvo=localStorage.getItem("nave_pais");}catch(_){}
const tem=(p)=>opcoes.some((o)=>o.value===p);const mostrar=(p)=>{for(const o of opcoes)o.checked=o.value===p;for(const b of blocos)b.hidden=b.dataset.pais!==p;};mostrar(tem(salvo)?salvo:tem(sec.dataset.padrao)?sec.dataset.padrao:opcoes[0].value);seg.hidden=false;sec.classList.add("as-pais--js");seg.addEventListener("change",(e)=>{const p=e.target.value;mostrar(p);try{localStorage.setItem("nave_pais",p);}catch(_){}});}
atualizarRolos();}
iniciar();window.naveAgentes={iniciar};})();

}).call(window)}catch(e){console.error(e)}
try{(function(__s){(()=>{"use strict";const raiz=document.documentElement;const script=__s;if(!script||!window.fetch||!window.DOMParser)return soltar();const CHAVE="nave_idioma";const ATRIBUTOS=["href","hreflang","lang","aria-label","aria-current","title","alt","placeholder","src","srcset"];const URLS=["href","src","poster","action","data"];const pares={...(window.naveParesIdioma||{})};for(const a of document.querySelectorAll("[data-seletor-idioma] .si-lista a[hreflang]"))pares[a.hreflang]||=a.getAttribute("href");const enderecos={};for(const[cod,u]of Object.entries(pares))enderecos[cod]=new URL(u,location.href).href;if(Object.keys(enderecos).length<2)return soltar();const BASE=new URL("../",script.src).href;const paraPt=(u)=>{if(!u.startsWith(BASE))return u;const resto=u.slice(BASE.length);if(resto.startsWith("en/agents/"))return BASE+"agentes/"+resto.slice("en/agents/".length);if(/^en\/?(#.*)?$/.test(resto))return BASE+resto.replace(/^en\/?/,"");return u;};const dePasta=location.href.startsWith(BASE+"en/")?"en":"pt-BR";const cache={};const adiantado=window.naveIdiomaAdiantado;const baixar=(cod)=>(cache[cod]||=(adiantado?.cod===cod?adiantado.pedido:fetch(enderecos[cod]).then((r)=>{if(!r.ok)throw new Error(`idioma: ${cod} ${r.status}`);return r.text();})).then((html)=>{const doc=new DOMParser().parseFromString(html,"text/html");const base=doc.createElement("base");base.href=enderecos[cod];doc.head.prepend(base);for(const el of doc.body.querySelectorAll(URLS.map((n)=>`[${n}]`).join(","))){for(const n of URLS){const v=el.getAttribute(n);if(v===null||v.startsWith("#")||/^(mailto|tel|data|javascript):/i.test(v))continue;let abs=new URL(v,enderecos[cod]).href;if(n==="href"&&el.localName==="a"&&!el.hasAttribute("hreflang")&&!el.hasAttribute("download")&&dePasta==="pt-BR")abs=paraPt(abs);el.setAttribute(n,abs);}
const ss=el.getAttribute("srcset");if(ss)el.setAttribute("srcset",ss.split(",").map((p)=>p.trim().replace(/^\S+/,(u)=>new URL(u,enderecos[cod]).href)).join(", "));}
return doc;}));function espelhar(vivo,novo,aplicar){if(aplicar){for(const n of ATRIBUTOS){const v=novo.getAttribute(n);if(v!==null){if(vivo.getAttribute(n)!==v)vivo.setAttribute(n,v);}
else if(n==="aria-current"||n==="lang"||n==="hreflang")vivo.removeAttribute(n);}}
if(novo.localName==="svg")return;const textos=(el)=>[...el.childNodes].filter((c)=>c.nodeType===3&&c.data.trim());const tv=textos(vivo),tn=textos(novo);if(tv.length!==tn.length)throw new Error("textos");if(aplicar)tn.forEach((t,i)=>{if(tv[i].data!==t.data)tv[i].data=t.data;});const fv=[...vivo.children];let j=0;for(const filho of novo.children){while(j<fv.length&&fv[j].localName!==filho.localName)j++;if(j>=fv.length)throw new Error("forma");espelhar(fv[j++],filho,aplicar);}}
const aviso=document.createElement("div");aviso.setAttribute("role","status");aviso.style.cssText="position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";let atual=raiz.lang||"pt-BR";let pedido=0;async function trocar(cod){if(!enderecos[cod]||cod===atual)return;const meu=++pedido;const doc=await baixar(cod);if(meu!==pedido)return;const pares=[[document.querySelector("header.site-header"),doc.querySelector("header.site-header")],[document.querySelector("footer.site-footer"),doc.querySelector("footer.site-footer")],[document.querySelector("a.skip-link"),doc.querySelector("a.skip-link")],].filter(([a,b])=>a&&b);const mainVivo=document.getElementById("conteudo");const mainNovo=doc.getElementById("conteudo");if(!mainVivo||!mainNovo)throw new Error("main");for(const[a,b]of pares)espelhar(a,b,false);const secoes=[...mainVivo.querySelectorAll("section[id], h2[id], h3[id]")].filter((el)=>!el.closest("nav, aside"));const ancora=secoes.find((el)=>el.getBoundingClientRect().bottom>80);const desvio=ancora?ancora.getBoundingClientRect().top:0;for(const[a,b]of pares)espelhar(a,b,true);const novo=document.importNode(mainNovo,true);mainVivo.replaceWith(novo);document.title=doc.title;const desc=doc.querySelector('meta[name="description"]')?.content;if(desc)document.querySelector('meta[name="description"]')?.setAttribute("content",desc);raiz.lang=doc.documentElement.lang||cod;const dir=doc.documentElement.getAttribute("dir");dir?raiz.setAttribute("dir",dir):raiz.removeAttribute("dir");for(const d of document.querySelectorAll("[data-seletor-idioma]")){const lista=d.querySelector(".si-lista");for(const a of d.querySelectorAll(".si-lista a[hreflang]")){if(a.hreflang===cod){a.setAttribute("aria-current","page");lista?.prepend(a.closest("li"));}
else a.removeAttribute("aria-current");}}
atual=cod;raiz.setAttribute("data-idioma",cod);window.naveAgentes?.iniciar(novo);const mesma=ancora?.id&&document.getElementById(ancora.id);if(mesma)scrollBy({top:mesma.getBoundingClientRect().top-desvio,behavior:"instant"});document.dispatchEvent(new CustomEvent("nave:idioma",{detail:{codigo:cod}}));}
document.addEventListener("click",(e)=>{const a=e.target.closest?.("[data-seletor-idioma] .si-lista a[hreflang]");if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const cod=a.hreflang;if(!enderecos[cod])return;e.preventDefault();try{localStorage.setItem(CHAVE,cod);}catch(_){}
const d=a.closest("[data-seletor-idioma]");const nome=a.textContent.trim();d.open=false;trocar(cod).then(()=>{d.querySelector("summary")?.focus({preventScroll:true});if(!aviso.isConnected)document.body.append(aviso);aviso.textContent=nome;}).catch(()=>{location.href=enderecos[cod];});});function soltar(){raiz.style.visibility="";}
const alvo=raiz.getAttribute("data-idioma-alvo");raiz.removeAttribute("data-idioma-alvo");if(alvo&&alvo!==atual&&enderecos[alvo]){const ir=()=>trocar(alvo).catch(()=>{}).finally(soltar);if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",ir,{once:true});else ir();}else soltar();window.naveIdiomaVivo={trocar,atual:()=>atual};})();

}).call(window,{src:new URL("../nave-idioma-vivo.js",__b).href})}catch(e){console.error(e)}
try{(function(){window.NAVE_CONFIG=Object.freeze({capturaApi:"",propostaApi:"",metaPixelId:"",ga4Id:""});

}).call(window)}catch(e){console.error(e)}
try{(function(){(()=>{"use strict";const CHAVE="nave_sacolinha";const MAX=30;const VALIDO=/^(equipe|astronauta):[a-z0-9][a-z0-9-]{0,59}$/;const ORQ="astronauta:orquestrador";let memoria=[];let semGuardar=false;let digitado={};let abriuDe=null;let enviando=false;const limpar=(l)=>[...new Set((Array.isArray(l)?l:[]).filter((i)=>typeof i==="string"&&VALIDO.test(i)))].slice(0,MAX);const ler=()=>{if(semGuardar)return[...memoria];let cru=null;try{cru=localStorage.getItem(CHAVE);}catch(_){semGuardar=true;return[...memoria];}
try{return limpar(JSON.parse(cru)?.itens);}catch(_){return[];}};const gravar=(l)=>{memoria=limpar(l);try{memoria.length?localStorage.setItem(CHAVE,JSON.stringify({v:1,itens:memoria})):localStorage.removeItem(CHAVE);}catch(_){semGuardar=true;}
document.dispatchEvent(new CustomEvent("nave:sacolinha"));};window.naveSacolinha={itens:ler};const voz=document.createElement("div");voz.setAttribute("role","status");voz.className="visually-hidden";let some=0;const dizer=(t,visivel)=>{const p=painel(),alvo=p?.open?p:document.body;clearTimeout(some);voz.className=visivel?"sac-aviso":"visually-hidden";if(visivel)some=setTimeout(()=>{voz.className="visually-hidden";},7000);if(voz.parentNode!==alvo)alvo.append(voz);voz.textContent="";setTimeout(()=>{voz.textContent=t;},60);};const $=(s,r=document)=>r.querySelector(s);const $$=(s,r=document)=>[...r.querySelectorAll(s)];const painel=()=>$("[data-sac]");const cria=(tag,classe,texto)=>{const el=document.createElement(tag);if(classe)el.className=classe;if(texto)el.textContent=texto;return el;};const troca=(t,v)=>t.replace(/\{(\w)\}/g,(_,k)=>v[k]??"");let bruto=null,dados=null;const info=()=>{const el=$("[data-sac-dados]");if(el===bruto)return dados;bruto=el;dados=el?JSON.parse(el.textContent):null;if(!dados)return null;dados.itens={};const por=(id,li,nome,resto)=>{if(li)dados.itens[id]={n:$(nome,li).textContent,c:li.style.getPropertyValue("--cor"),...resto};};const ids=(tipo,l)=>l.split(" ").map((s)=>`${tipo}:${s}`);for(const[s,[m,k,a]]of Object.entries(dados.e))por(`equipe:${s}`,$(`#equipe-${s}`),".eq-nome",{m:ids("astronauta",m),k:ids("equipe",k),a:a?ids("astronauta",a):[]});for(const b of $$('.ag [data-sac-item^="astronauta:"]'))por(b.dataset.sacItem,b.closest("li"),".ag-nome");return dados;};const conhecidos=()=>{const d=info();return d?ler().filter((i)=>d.itens[i]):ler();};function botoes(){const l=ler();for(const b of $$("[data-sac-item]")){b.hidden=false;b.classList.toggle("is-on",l.includes(b.dataset.sacItem));}}
function mudar(item,por){const l=ler(),d=info();const nome=d?.itens[item]?.n;if(por&&!l.includes(item)){if(l.length>=MAX){if(d)dizer(d.t.cheia,true);return false;}
l.push(item);}else if(!por){const i=l.indexOf(item);if(i>=0)l.splice(i,1);}
gravar(l);if(nome)dizer(troca(por?d.t.entrou:d.t.saiu,{n:nome}));return true;}
const comOrq=(l,d)=>(l.filter((i)=>i.startsWith("equipe:")).length>1&&d.itens[ORQ]&&!dentro(l,d).has(ORQ)?[...l,ORQ]:l);function linha(item,d,acao){const x=d.itens[item];const li=cria("li","sac-item");li.style.setProperty("--cor",x.c);const txt=cria("div","sac-item-t");txt.append(cria("span","sac-item-n",x.n),cria("span","sac-item-l",(item.startsWith("equipe:")?d.t.tipo_e:d.t.tipo_a)+(acao?"":` · ${d.t.junto}`)));if(!acao){li.append(txt);return li;}
const b=cria("button",acao==="por"?"button button-secondary button-compact":"button-icon");b.type="button";b.dataset[acao==="por"?"sacPor":"sacTirar"]=item;b.setAttribute("aria-label",troca(d.t[acao],{n:x.n}));if(acao==="por")b.textContent=d.t.mais;else b.innerHTML='<svg class="i" aria-hidden="true" focusable="false"><use href="#i-x"/></svg>';li.append(txt,b);return li;}
const dentro=(l,d)=>new Set(l.flatMap((i)=>[i,...(d.itens[i].m||[])]));function sugestoes(l,d){const tem=dentro(l,d),out=[];for(const i of l){const lista=i.startsWith("equipe:")?d.itens[i].k||[]:Object.keys(d.itens).filter((e)=>d.itens[e].m?.includes(i)||d.itens[e].a?.includes(i));for(const s of lista)if(!tem.has(s)&&!out.includes(s))out.push(s);}
return out.slice(0,3);}
function desenhar(){botoes();const p=painel(),d=info();if(!p||!d)return;const l=conhecidos();if(l.length<ler().length)return gravar(l);$("[data-sac-vazio]",p).hidden=l.length>0;$("[data-sac-cheio]",p).hidden=!l.length;const todos=comOrq(l,d);$("[data-sac-lista]",p).replaceChildren(...todos.map((i)=>linha(i,d,l.includes(i)&&"tirar")));const notas=[];for(const i of l){const e=l.find((q)=>d.itens[q].m?.includes(i));if(e)notas.push(troca(d.t.ja,{n:d.itens[i].n,e:d.itens[e].n}));}
if(todos!==l)notas.push(d.t.orq);const nota=$("[data-sac-nota]",p);nota.hidden=!notas.length;nota.textContent=notas.join(" ");const s=sugestoes(l,d);$("[data-sac-comb]",p).hidden=!s.length;$("[data-sac-comb-lista]",p).replaceChildren(...s.map((i)=>linha(i,d,"por")));for(const ul of $$("[data-sac-resumo]",p))ul.replaceChildren(...todos.map((i)=>cria("li","",d.itens[i].n)));const nomes=todos.map((i)=>`- ${i.startsWith("equipe:") ? d.t.tipo_e : d.t.tipo_a}: ${d.itens[i].n}`);const wa=$("[data-sac-wa]",p);wa.href=wa.href.split("?")[0]+"?text="+encodeURIComponent([d.t.wa,...nomes].join("\n"));}
function vista(nome,foco=true){const p=painel();for(const v of $$("[data-sac-vista]",p))v.hidden=v.dataset.sacVista!==nome;const t=$(`[data-sac-vista="${nome}"] .sac-t`,p);p.setAttribute("aria-labelledby",t.id);p.scrollTop=0;if(foco)t.focus();}
function abrir(de){const p=painel();if(!p||p.open)return;abriuDe=de||null;desenhar();vista("nave",false);p.showModal();$(".sac-t",p).focus();}
const api=()=>String(window.NAVE_CONFIG?.propostaApi||"");const CAMPOS=["nome","email","empresa","whatsapp"];const regra={nome:(v)=>v.length>=2&&v.length<=120,email:(v)=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),empresa:(v)=>v.length>=2&&v.length<=120,whatsapp:(v)=>{if(!v)return true;const n=v.replace(/\D/g,"").length;return/^[\d+\s()-]+$/.test(v)&&n>=10&&n<=15;},};const valor=(f,c)=>f.elements[c].value.trim();function erroCampo(f,c,texto){const e=$(`#sac-${c}-erro`,f),i=f.elements[c];e.textContent=texto||"";e.hidden=!texto;texto?i.setAttribute("aria-invalid","true"):i.removeAttribute("aria-invalid");}
function mostrarErros(f,campos){const d=info(),caixa=$("[data-sac-erros]",f);for(const c of CAMPOS)erroCampo(f,c,campos.includes(c)?d.t["e_"+c]:"");$("[data-sac-erros-lista]",f).replaceChildren(...campos.map((c)=>{const li=cria("li");if(!CAMPOS.includes(c)){li.textContent=d.t["e_"+c];return li;}
const a=cria("a","",d.t["e_"+c]);a.href=`#sac-${c}`;a.addEventListener("click",(e)=>{e.preventDefault();f.elements[c].focus();});li.append(a);return li;}));caixa.hidden=!campos.length;if(campos.length)caixa.focus();}
function falha(f,texto){const a=$("[data-sac-falha]",f);a.textContent=texto||"";a.hidden=!texto;if(texto&&!painel().open)dizer(texto,true);if(texto)a.scrollIntoView({block:"nearest"});}
function espera(d,s){const seg=Number(s)>0?Number(s):3600;return seg>5400?troca(d.t.limite_h,{h:Math.ceil(seg/3600)}):troca(d.t.limite,{m:Math.max(1,Math.ceil(seg/60))});}
async function enviar(f){if(enviando)return;const d=info(),itens=conhecidos();falha(f,"");const ruins=CAMPOS.filter((c)=>!regra[c](valor(f,c)));if(!itens.length)ruins.push("itens");mostrarErros(f,ruins);if(ruins.length)return;const corpo={nome:valor(f,"nome"),email:valor(f,"email"),empresa:valor(f,"empresa"),itens:comOrq(itens,d).slice(0,MAX).map((i)=>{const[tipo,slug]=i.split(":");return{tipo,slug};}),idioma:document.documentElement.lang==="en"?"en":"pt-BR",origem:"agentes",site:f.elements.site.value,};if(valor(f,"whatsapp"))corpo.whatsapp=valor(f,"whatsapp");const b=$("[data-sac-enviar]",f),rotulo=b.textContent;enviando=true;b.setAttribute("aria-disabled","true");b.textContent=d.t.enviando;const corta=new AbortController();const relogio=setTimeout(()=>corta.abort(),15000);try{const r=await fetch(api(),{method:"POST",credentials:"omit",headers:{"Content-Type":"application/json"},body:JSON.stringify(corpo),signal:corta.signal});const j=await r.json().catch(()=>({}));if(r.status===201&&j.ok){digitado={};f.reset();gravar([]);if(painel().open)vista("ok");else dizer($("#sac-ok-t").textContent,true);}else if(r.status===422&&Array.isArray(j.campos)){const meus=j.campos.filter((c)=>CAMPOS.includes(c)||c==="itens");meus.length?mostrarErros(f,meus):falha(f,d.t.servidor);}else if(r.status===429)falha(f,espera(d,r.headers.get("Retry-After")));else falha(f,d.t.servidor);}catch(_){falha(f,d.t.servidor);}finally{clearTimeout(relogio);enviando=false;b.removeAttribute("aria-disabled");b.textContent=rotulo;}}
document.addEventListener("click",(e)=>{const alvo=e.target.closest?.("[data-sac-item],[data-sac-topo],[data-sac-fechar],[data-sac-voltar],[data-sac-pedir],[data-sac-tirar],[data-sac-por],[data-sac]");if(!alvo)return;const p=painel(),a=alvo.dataset;if(a.sacItem){mudar(a.sacItem,!ler().includes(a.sacItem));return;}
if("sacTopo"in a){if(!p||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();abrir(alvo);return;}
if(!p)return;if("sacFechar"in a){if(alvo.localName==="a")abriuDe=null;p.close();}
else if("sacVoltar"in a)vista("nave");else if("sacPedir"in a){if(!api()){vista("direto");return;}
const f=$("[data-sac-form]",p);for(const c of CAMPOS)if(!f.elements[c].value&&digitado[c])f.elements[c].value=digitado[c];vista("form");}else if(a.sacTirar||a.sacPor){const lista=alvo.closest("ul"),n=[...lista.children].indexOf(alvo.closest("li"));mudar(a.sacTirar||a.sacPor,!!a.sacPor);const resto=$$("button",lista);(resto[Math.min(n,resto.length-1)]||$(".sac-t",p)).focus();}else if(alvo===p&&e.target===p){const r=p.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)p.close();}});document.addEventListener("submit",(e)=>{if(e.target.matches?.("[data-sac-form]")){e.preventDefault();enviar(e.target);}});document.addEventListener("input",(e)=>{const f=e.target.closest?.("[data-sac-form]");if(!f||!CAMPOS.includes(e.target.name))return;digitado[e.target.name]=e.target.value;if(e.target.getAttribute("aria-invalid")&&regra[e.target.name](e.target.value.trim()))erroCampo(f,e.target.name,"");});document.addEventListener("close",(e)=>{if(!e.target.matches?.("[data-sac]"))return;if(location.hash==="#sacola")history.replaceState(null,"",location.pathname+location.search);if(abriuDe?.isConnected)abriuDe.focus({preventScroll:true});abriuDe=null;},true);document.addEventListener("nave:sacolinha",desenhar);document.addEventListener("nave:idioma",()=>document.dispatchEvent(new CustomEvent("nave:sacolinha")));addEventListener("storage",(e)=>{if(!e.key||e.key===CHAVE)desenhar();});addEventListener("pageshow",(e)=>{if(e.persisted)desenhar();});const pelaHash=()=>{if(location.hash!=="#sacola")return;abrir($("[data-sac-topo]"));setTimeout(()=>{const p=painel();if(p?.open&&[p,document.body].includes(document.activeElement))$(".sac-t",p).focus();},60);};addEventListener("hashchange",pelaHash);document.dispatchEvent(new CustomEvent("nave:sacolinha"));pelaHash();})();

}).call(window)}catch(e){console.error(e)}
try{(function(){(function(){"use strict";var LOCAL=/^(127\.0\.0\.1|localhost)$/.test(location.hostname);var q=new URLSearchParams(location.search);var cfg=window.NAVE_CONFIG||{};var base=String(cfg.capturaApi||"").replace(/\/captura\/?$/,"");if(LOCAL&&q.get("api")==="local")base="http://127.0.0.1:8790/api";if(!/^https?:\/\//.test(base))return;var resumo=null;var lingua=function(){return document.documentElement.lang||"pt-BR";};var umaCasa=function(n){return n.toLocaleString(lingua(),{minimumFractionDigits:1,maximumFractionDigits:1});};var compacto=function(n){try{return new Intl.NumberFormat(lingua(),{notation:"compact",maximumFractionDigits:1}).format(n);}
catch(_){return String(n);}};function aplicar(raiz){if(!resumo)return;var ag=resumo.agentes||{};raiz.querySelectorAll("[data-ag-nota]").forEach(function(el){var a=ag[el.getAttribute("data-ag-nota")];if(!a||typeof a.nota!=="number")return;var txt=el.querySelector("[data-ag-nota-txt]");var n=(el.getAttribute("data-n")||"{n}").replace("{n}",a.avaliacoes.toLocaleString(lingua()));if(txt)txt.textContent=umaCasa(a.nota)+" · "+n;var est=el.querySelector("[data-ag-estrelas]");if(est)est.style.setProperty("--nota",String(Math.max(0,Math.min(5,a.nota))));var u=el.querySelector(":scope > svg use");if(u)u.setAttribute("href","#i-estrela-cheia");el.classList.add("tem-nota");});raiz.querySelectorAll("[data-ag-gh]").forEach(function(el){var repo=el.getAttribute("data-ag-gh");var a=null;for(var s in ag)if(ag[s].repo===repo&&typeof ag[s].estrelas_github==="number"){a=ag[s];break;}
var txt=el.querySelector("[data-ag-gh-txt]");if(a&&txt)txt.textContent=(el.getAttribute("data-n")||"{n}").replace("{n}",compacto(a.estrelas_github));});}
function ligarVoto(raiz){raiz.querySelectorAll("form[data-ag-votar]").forEach(function(f){if(f.dataset.ligado)return;f.dataset.ligado="1";f.hidden=false;var fechado=f.parentNode.querySelector("[data-ag-votar-fechado]");if(fechado)fechado.hidden=true;var msg=f.querySelector("[data-ag-votar-msg]");var botao=f.querySelector("button[type=submit]");f.addEventListener("submit",function(e){e.preventDefault();var marcada=f.querySelector("input[name=nota]:checked");if(!marcada){msg.textContent=f.dataset.votarEscolha;return;}
botao.disabled=true;fetch(base+"/avaliacao",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({agente:f.getAttribute("data-ag-votar"),nota:parseInt(marcada.value,10),site:f.elements.site.value})}).then(function(r){return r.json().catch(function(){return{};}).then(function(j){return{s:r.status,j:j};});}).then(function(x){if(x.s===201)msg.textContent=x.j.resultado==="trocada"?f.dataset.votarTroca:f.dataset.votarOk;else if(x.s===429)msg.textContent=x.j.erro==="bloqueado"?f.dataset.votarBloq:f.dataset.votarLim;else msg.textContent=f.dataset.votarErro;if(x.s===201||x.j.erro==="bloqueado")carregar(true);}).catch(function(){msg.textContent=f.dataset.votarErro;}).then(function(){botao.disabled=false;});});});}
function carregar(denovo){if(!document.querySelector("[data-ag-nota], [data-ag-gh]"))return;fetch(base+"/agentes/resumo",{cache:denovo?"reload":"default"}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&j.ok){resumo=j;aplicar(document);}}).catch(function(){});}
function iniciar(){ligarVoto(document);carregar(false);}
document.addEventListener("nave:idioma",function(){ligarVoto(document);aplicar(document);});document.readyState==="loading"?document.addEventListener("DOMContentLoaded",iniciar):iniciar();})();

}).call(window)}catch(e){console.error(e)}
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
