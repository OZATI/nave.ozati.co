#!/usr/bin/env node
// Compara dois relatórios do orcamento-pagina.mjs (antes e depois) e imprime uma tabela por página.
// Uso: node comparar.mjs relatorios/<antes>_orcamento.json relatorios/<depois>_orcamento.json
import { readFileSync } from 'node:fs'

const [fa, fd] = process.argv.slice(2)
if (!fa || !fd) { console.error('uso: node comparar.mjs <antes.json> <depois.json>'); process.exit(2) }
const A = JSON.parse(readFileSync(fa, 'utf8')), D = JSON.parse(readFileSync(fd, 'utf8'))

const pior = (p, k) => Math.max(p.parado_celular?.[k] ?? 0, p.parado_computador?.[k] ?? 0)
const MEDIDAS = [
  ['LCP (s)', p => p.carga.lcp_s], ['TBT (ms)', p => p.carga.tbt_ms], ['CLS', p => p.carga.cls],
  ['Nota Lighthouse', p => p.carga.nota], ['Arquivos', p => p.carga.arquivos],
  ['CSS', p => p.carga.arquivos_css], ['JS', p => p.carga.arquivos_js],
  ['KB total (gzip)', p => p.carga.kb_total], ['KB HTML (gzip)', p => p.carga.kb_html],
  ['Animações paradas', p => pior(p, 'animacoes_ativas')], ['Animações fora da tela', p => pior(p, 'animacoes_fora_da_tela')],
  ['Laços rAF', p => pior(p, 'lacos_raf')], ['Bloqueio parado (ms)', p => pior(p, 'bloqueio_parado_ms')],
  ['Canvas (MP)', p => pior(p, 'canvas_megapixels')],
]
console.log(`ANTES : ${A.base}  (${A.quando})${A.rotulo ? '  [' + A.rotulo + ']' : ''}`)
console.log(`DEPOIS: ${D.base}  (${D.quando})${D.rotulo ? '  [' + D.rotulo + ']' : ''}\n`)
let piorou = 0
for (const [id, pa] of Object.entries(A.paginas)) {
  const pd = D.paginas[id]
  if (!pd) { console.log(`${pa.nome}: sem medida no "depois"\n`); continue }
  console.log(`${pa.nome}: ${pa.ok ? 'passava' : 'reprovava'} → ${pd.ok ? 'PASSA' : 'reprova'}${pd.falhas.length ? '  (falta: ' + pd.falhas.join(', ') + ')' : ''}`)
  console.log('  ' + 'medida'.padEnd(24) + 'antes'.padStart(9) + 'depois'.padStart(9) + '   variação')
  for (const [nome, f] of MEDIDAS) {
    const x = f(pa), y = f(pd)
    if (x == null || y == null) continue
    const d = y - x, pct = x ? Math.round((d / x) * 100) : 0
    if (d > 0 && !/Nota/.test(nome) && pct > 10) piorou++
    console.log('  ' + nome.padEnd(24) + String(x).padStart(9) + String(y).padStart(9) + `   ${d > 0 ? '+' : ''}${Math.round(d * 10) / 10}${x ? ` (${pct > 0 ? '+' : ''}${pct}%)` : ''}`)
  }
  console.log()
}
console.log(piorou ? `ATENÇÃO: ${piorou} medida(s) piorou mais de 10%.` : 'Nenhuma medida piorou mais de 10%.')
console.log('Lembrete: tempos (LCP, TBT) variam com o computador; contagens (arquivos, animações, laços) não.')
