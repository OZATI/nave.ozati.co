# Medir sem se enganar

## Laboratório e campo
- **Laboratório** (Lighthouse, PageSpeed Insights parte de cima, DevTools): página carregada num ambiente controlado, com aparelho e rede simulados. Bom para comparar antes e depois.
- **Campo** (PageSpeed Insights com dados do CrUX, quando o site tem visitas suficientes): o que pessoas reais viveram. É a medida que conta para as metas no percentil 75.
- Os dois podem discordar; web.dev tem um artigo só sobre isso (link em Fontes do SKILL.md). Relate os dois quando existirem e diga qual é qual.
- INP depende de interação real. O Lighthouse no modo de carregamento mede o TBT, que é uma medida de laboratório; segundo web.dev, TBT baixo costuma andar junto com INP baixo. Use o TBT como sinal, e o INP de campo como resposta.

## Regras de comparação
1. **Mesmo perfil:** celular, rede limitada. O perfil e os comandos estão no passo 1 da `velocidade-e-rede`.
2. **Mesma página e mesmo estado:** mesmo endereço, sem login num e com login no outro, sem extensão do navegador ligada (use janela anônima).
3. **Três rodadas, mediana:** a nota varia de uma rodada para outra; uma rodada só engana.
4. **Mesmo ambiente:** antes e depois no mesmo lugar (local, prévia ou produção). Servidor local não tem a latência do real.
5. **Anotar data e versão:** commit ou link da prévia de cada medida.

## Como escrever o resultado
- Número com unidade e de onde veio: "LCP 3,1 s (Lighthouse, celular, mediana de 3)".
- Mudança pequena dentro da variação normal entre rodadas é "sem mudança clara", não "melhorou".
- Sem medida: "não medido" e o motivo. Nada de "deve ficar uns 30% mais rápido".
- Dado de campo junta visitas de um período, então pode demorar a refletir a mudança. Veja o período no próprio relatório e diga quando olhar de novo.
