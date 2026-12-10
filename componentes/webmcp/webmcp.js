/* WebMCP da NAVE (09/12/2026).
 *
 * WebMCP é um padrão em teste no Chrome: o site entrega ferramentas ao agente de IA do navegador.
 * Guia: https://developer.chrome.com/docs/ai/webmcp · proposta: https://github.com/webmachinelearning/webmcp
 *
 * Este arquivo só é baixado quando o navegador tem document.modelContext (veja o carregador no fim do index.html).
 * Nos outros navegadores nada muda e nada baixa.
 *
 * O que faz:
 *  1. Ferramentas só de leitura (annotations.readOnlyHint): listCrew, getAstronautSummary, listSkills e getSkill, com os dados de
 *     componentes/webmcp/tripulacao.json (gerado por ferramentas/gerar-webmcp.py a partir do gerar-agentes.py).
 *  2. Formulário de contato (ferramenta declarativa toolname="requestContact", sem toolautosubmit):
 *     quando o agente preenche, mostra um aviso para a pessoa conferir; quando a pessoa envia, devolve ao agente
 *     só o resultado (recebido, campos a corrigir, não enviado), nunca o que foi digitado.
 *
 * Regras de segurança: nenhuma ferramenta envia, paga ou apaga; nada de dado pessoal nas respostas; o que o agente
 * manda é tratado como texto não confiável (lista fechada de valores, nada vira HTML, nada é repetido de volta).
 */
const mc = document.modelContext;
const DADOS = new URL("tripulacao.json?v=2", import.meta.url);
let dados = null;

function idioma() {
  // dados em PT e EN; as outras línguas recebem EN (o agente traduz para a pessoa)
  return (document.documentElement.lang || "").toLowerCase().startsWith("pt") ? "pt" : "en";
}

async function carregar() {
  if (!dados) {
    dados = fetch(DADOS, { credentials: "omit" }).then((r) => {
      if (!r.ok) throw new Error("dados");
      return r.json();
    });
    dados.catch(() => { dados = null; });
  }
  return dados;
}

// entrada do agente: só texto curto de uma lista fechada; qualquer outra coisa vira null
function escolha(valor, lista) {
  if (typeof valor !== "string") return null;
  const v = valor.trim().toLowerCase().slice(0, 60);
  return lista.includes(v) ? v : null;
}

function texto(obj) {
  return JSON.stringify(obj);
}

function astronauta(a, l, base) {
  return {
    id: a.id,
    name: a.nome[l],
    whatItDoes: a.linha[l] || null,
    status: a.versao ? (l === "pt" ? "Pronto" : "Ready") : (l === "pt" ? "Em preparo" : "In the works"),
    version: a.versao || null,
    page: a.pagina ? new URL(a.pagina[l], base).href : null,
  };
}

async function listCrew(entrada) {
  const d = await carregar();
  const l = idioma();
  const ids = d.colunas.map((c) => c.id);
  const pedida = entrada && entrada.column != null ? escolha(entrada.column, ids) : null;
  if (entrada && entrada.column != null && !pedida) {
    return texto({ error: "Unknown column.", validColumns: ids });
  }
  const base = new URL("../../", import.meta.url);
  return texto({
    site: "NAVE",
    note: l === "pt" ? "Astronautas são agentes de IA. Cada um tem uma função." : "Astronauts are AI agents. Each one has one job.",
    columns: d.colunas.filter((c) => !pedida || c.id === pedida).map((c) => ({
      id: c.id,
      name: c.nome[l],
      about: c.sobre[l],
      astronauts: d.astronautas.filter((a) => a.coluna === c.id).map((a) => astronauta(a, l, base)),
    })),
  });
}

async function getAstronautSummary(entrada) {
  const d = await carregar();
  const l = idioma();
  const id = escolha(entrada && entrada.astronaut, d.astronautas.map((a) => a.id));
  if (!id) return texto({ error: "Unknown astronaut. Call listCrew to see the valid ids." });
  const a = d.astronautas.find((x) => x.id === id);
  const c = d.colunas.find((x) => x.id === a.coluna);
  const base = new URL("../../", import.meta.url);
  return texto(Object.assign(astronauta(a, l, base), {
    column: c ? c.nome[l] : null,
    summary: a.resumo ? a.resumo[l] : null,
    // ferramentas em camadas: "bordo" (a NAVE opera), "seu" (sistema da clínica ou dado do paciente, só consulta), "fonte" (base oficial)
    tools: (a.ferramentas || []).map((f) => ({ name: f.nome[l], layer: { bordo: "on-board", seu: "your-system-read-only", fonte: "official-source" }[f.camada],
      purpose: f.para ? f.para[l] : null, url: f.url, maintainer: f.mantem ? f.mantem[l] : null })),
    getStarted: new URL(l === "pt" ? "contato/" : "en/contato/", base).href,
  }));
}

// ---- skills: o mesmo conteúdo da seção Skills da página de cada astronauta e das páginas de skill
function skill(s, l, base, detalhe) {
  const o = {
    id: s.id,
    title: s.titulo[l],
    whatItDoes: s.faz[l] || null,
    whenToUse: s.quando ? s.quando[l] || null : null,
    origin: "NAVE",
    ready: s.pronta,
    status: s.pronta ? (l === "pt" ? "Pronta" : "Ready") : (l === "pt" ? "Em preparo" : "In the works"),
    page: s.pagina ? new URL(s.pagina[l], base).href : null,
  };
  if (detalhe) {
    Object.assign(o, {
      description: s.descricao,
      version: s.versao,
      license: s.licenca,
      skillFile: s.pagina ? new URL(s.pagina.pt + "SKILL.md", base).href : null,
    });
  }
  return o;
}

async function listSkills(entrada) {
  const d = await carregar();
  const l = idioma();
  const base = new URL("../../", import.meta.url);
  const prontos = d.astronautas.filter((a) => a.skills);
  const pedido = entrada && entrada.astronaut != null ? escolha(entrada.astronaut, prontos.map((a) => a.id)) : null;
  if (entrada && entrada.astronaut != null && !pedido) {
    return texto({ error: "Unknown astronaut, or it has no file yet. Call listCrew to see the ids.", validAstronauts: prontos.map((a) => a.id) });
  }
  const so = entrada && entrada.status != null ? escolha(entrada.status, ["ready", "in_the_works"]) : null;
  const passa = (s) => !so || (so === "ready") === s.pronta;
  return texto({
    site: "NAVE",
    note: l === "pt"
      ? "Skill é um arquivo de instruções que o agente segue numa tarefa. \"Em preparo\" ainda não tem arquivo para instalar."
      : "A skill is an instruction file the agent follows for one kind of task. \"In the works\" has no file to install yet.",
    astronauts: prontos.filter((a) => !pedido || a.id === pedido).map((a) => ({
      id: a.id,
      name: a.nome[l],
      skills: a.skills.nossas.map((id) => d.skills[id]).filter(Boolean).filter(passa).map((s) => skill(s, l, base, false)),
      communitySkills: so === "in_the_works" ? [] : a.skills.comunidade.map((c) => ({ name: c.name[l], origin: "community", source: c.source })),
    })),
  });
}

async function getSkill(entrada) {
  const d = await carregar();
  const l = idioma();
  const id = escolha(entrada && entrada.skill, Object.keys(d.skills));
  if (!id) return texto({ error: "Unknown skill. Call listSkills to see the valid ids." });
  const s = d.skills[id];
  const base = new URL("../../", import.meta.url);
  return texto(Object.assign(skill(s, l, base, true), {
    usedBy: d.astronautas.filter((a) => a.skills && a.skills.nossas.includes(id)).map((a) => ({ id: a.id, name: a.nome[l] })),
  }));
}

async function registrar() {
  let d;
  try { d = await carregar(); } catch (e) { return; }
  const ferramentas = [
    {
      name: "listCrew",
      title: "List the NAVE crew",
      description: "Lists NAVE's AI astronauts (AI agents a business can put to work), grouped by area. Read-only: it only returns public information from this site. Optionally filter by one area.",
      inputSchema: {
        type: "object",
        properties: {
          column: { type: "string", enum: d.colunas.map((c) => c.id), description: "Optional area id to show only that area: " + d.colunas.map((c) => c.id + " (" + c.nome.en + ")").join(", ") + "." },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: listCrew,
    },
    {
      name: "getAstronautSummary",
      title: "Read an astronaut's summary",
      description: "Returns the public summary of one NAVE astronaut: what it does, its area, whether it is ready, its tools (on board, the client's own systems it only reads, and official sources) and the link to its page. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          astronaut: { type: "string", enum: d.astronautas.map((a) => a.id), description: "Astronaut id, as returned by listCrew." },
        },
        required: ["astronaut"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: getAstronautSummary,
    },
    {
      name: "listSkills",
      title: "List the skills of the NAVE crew",
      description: "Lists the skills (instruction files an AI agent follows for one kind of task) of each NAVE astronaut: title, what it does, when to use it, whether it is ready or still in the works, and the link to its page. Community skills come with their source repository. Read-only. Optionally filter by astronaut or by status.",
      inputSchema: {
        type: "object",
        properties: {
          astronaut: { type: "string", enum: d.astronautas.filter((a) => a.skills).map((a) => a.id), description: "Optional astronaut id, as returned by listCrew." },
          status: { type: "string", enum: ["ready", "in_the_works"], description: "Optional: only skills that are ready, or only those still in the works." },
        },
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: listSkills,
    },
    {
      name: "getSkill",
      title: "Read one skill",
      description: "Returns one NAVE skill: title, description, when to use it, status, version, license, which astronauts use it, and the links to its page and its SKILL.md file. Read-only.",
      inputSchema: {
        type: "object",
        properties: {
          skill: { type: "string", enum: Object.keys(d.skills || {}), description: "Skill id, as returned by listSkills." },
        },
        required: ["skill"],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: true },
      execute: getSkill,
    },
  ];
  for (const f of ferramentas) {
    try { await mc.registerTool(f); } catch (e) { /* versão do Chrome sem o recurso: segue sem a ferramenta */ }
  }
}

// ---- formulário declarativo: aviso quando o agente preenche, e resultado sem dados pessoais
function formulariosDe(nome) {
  return Array.prototype.filter.call(document.querySelectorAll("form[toolname]"), (f) => f.getAttribute("toolname") === nome);
}

function aviso(form, mostrar) {
  const caixa = form.querySelector("[data-captura-agente]");
  if (!caixa) return;
  if (mostrar) {
    const raiz = form.closest("[data-captura-raiz]") || document;
    const m = raiz.querySelector('[data-captura-msgs] [data-msg="agente"]');
    caixa.textContent = m ? m.textContent : "";
    caixa.hidden = !caixa.textContent;
  } else {
    caixa.hidden = true;
    caixa.textContent = "";
  }
}

function avisarCampos(form) {
  // o navegador preenche sem eventos: avisa o contador de letras, o seletor desenhado e a validação
  Array.prototype.forEach.call(form.elements, (c) => {
    if (!c.name || c.type === "submit") return;
    c.dispatchEvent(new Event(c.type === "checkbox" || c.tagName === "SELECT" ? "change" : "input", { bubbles: true }));
  });
}

function resultado(form) {
  const raiz = form.closest("[data-captura-raiz]") || form.parentNode;
  const erros = form.querySelector("[data-captura-erros]");
  const aviso = form.querySelector("[data-captura-aviso]");
  const obrigado = raiz.querySelector("[data-captura-obrigado]");
  const R = {
    ok: "Request received. The team will reply on the WhatsApp number the person gave.",
    campos: "Not sent: some fields need fixing. The person can see them marked on the page.",
    rascunho: "Not sent: sending is not turned on yet on this preview of the site. What was typed stays in the form.",
    erro: "Not sent: the site could not deliver the request right now. What was typed stays in the form; the person can try again.",
    espera: "Still sending. The result will show on the page.",
  };
  return new Promise((fim) => {
    let feito = false;
    const ver = () => {
      if (feito) return;
      let r = null;
      if (obrigado && !obrigado.hidden) r = R.ok;
      else if (erros && !erros.hidden) r = R.campos;
      else if (aviso && !aviso.hidden) {
        const t = aviso.getAttribute("data-tipo");
        r = t === "rascunho" ? R.rascunho : (t === "enviando" ? null : R.erro);
      }
      if (r) { feito = true; obs.disconnect(); clearTimeout(prazo); fim(r); }
    };
    const obs = new MutationObserver(ver);
    [erros, aviso, obrigado].forEach((n) => { if (n) obs.observe(n, { attributes: true, attributeFilter: ["hidden", "data-tipo"] }); });
    const prazo = setTimeout(() => { if (!feito) { feito = true; obs.disconnect(); fim(R.espera); } }, 20000);
    setTimeout(ver, 0);   // a validação do captura.js roda antes, no mesmo envio
  });
}

function ligarFormularios() {
  mc.addEventListener("toolactivated", (e) => {
    formulariosDe(e.toolName).forEach((f) => { avisarCampos(f); aviso(f, true); });
  });
  mc.addEventListener("toolcancel", (e) => {
    formulariosDe(e.toolName).forEach((f) => aviso(f, false));
  });
  document.querySelectorAll("form[toolname]").forEach((f) => {
    f.addEventListener("submit", (e) => {
      if (!e.agentInvoked || typeof e.respondWith !== "function") return;
      e.preventDefault();   // o captura.js já impede o envio normal; o respondWith pede de novo
      try { e.respondWith(resultado(f)); } catch (x) { /* sem resposta ao agente; o envio da pessoa segue */ }
    });
    f.addEventListener("reset", () => aviso(f, false));
  });
}

if (mc) {
  ligarFormularios();
  registrar();
}
