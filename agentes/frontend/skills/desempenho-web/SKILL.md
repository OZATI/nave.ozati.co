---
name: desempenho-web
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Versão curta do dia a dia para medir e corrigir uma página lenta ou pesada: mede no perfil de celular, acha o maior culpado, aplica as correções rápidas e mede de novo. Use quando alguém disser "a página está lenta", quando o Lighthouse ou o PageSpeed Insights cair, antes de um PR que adiciona imagem, fonte, script ou biblioteca grande, ou quando a tela pular enquanto carrega.
---

# Desempenho web

Esta skill deixa uma página mais rápida para quem abre no celular, medindo antes e depois, sem chute. A palavra que guia é **maior culpado**: em vez de mexer em tudo, achar o que mais atrasa e corrigir primeiro.

É a versão curta. A completa, com as 5 camadas de carregamento, servidor e CDN, rede 3G, efeitos pesados e orçamento, é a skill compartilhada `velocidade-e-rede`, em `../../../../skills/velocidade-e-rede/`. Esta skill não repete aquele conteúdo: usa as mesmas metas e ferramentas e manda para lá quando o caso pedir.

## Quando usar
- "A página está lenta", "pesada no celular", "a tela pula enquanto carrega".
- Nota do Lighthouse ou do PageSpeed Insights caiu.
- PR que adiciona imagem grande, fonte, script de terceiro ou biblioteca.

**Quando não é esta skill:** página nova inteira, deploy grande, efeito 3D, vidro ou animação pesada, CDN, cache e servidor vão para a `velocidade-e-rede` completa. API lenta é do Backend.

## Regras
- Medir antes de mexer e depois de mexer, no mesmo perfil (celular, rede lenta) e na mesma página.
- Usar as metas da `velocidade-e-rede`: LCP até 2,5 s, INP até 200 ms, CLS até 0,1, no percentil 75 das visitas (web.dev).
- Corrigir um culpado por vez e medir; três mudanças juntas não dizem qual funcionou.
- Começar pelo elemento da maior pintura (LCP): quase sempre a imagem ou o título do topo.
- Usar o que o projeto já tem (componente de imagem do framework, CDN, build) antes de trazer biblioteca nova.
- Escrever "não medido" quando não deu para medir; nunca prometer porcentagem.

## Passo a passo
1. **Medir antes.** Rodar o Lighthouse no perfil de celular 3 vezes e ficar com a mediana, ou o PageSpeed Insights se a página estiver no ar. Se o site já tem visitas, anotar também os dados de campo do PageSpeed Insights. Comandos e perfis no passo 1 da `velocidade-e-rede`; o medidor sem navegador está em `../../../../skills/velocidade-e-rede/ferramentas/primeira-vista.py`.
   **Pronto quando:** há LCP, CLS, TBT (laboratório) e, se houver, INP de campo, com data, endereço e perfil.
2. **Achar o maior culpado.** No relatório, ver qual é o elemento do LCP, o que bloqueia a pintura, as tarefas longas e o que causa pulo de layout. Usar a tabela de [maior-culpado.md](referencias/maior-culpado.md).
   **Pronto quando:** está escrito, em uma linha, o que mais atrasa e qual métrica ele piora.
3. **Corrigir o culpado.** Aplicar a correção da tabela, no padrão do projeto. Se a correção exige mudar servidor, CDN, camadas ou efeito pesado, parar e passar para a `velocidade-e-rede`.
   **Pronto quando:** a mudança está feita num branch, ou o caso foi passado para a skill completa com o motivo.
4. **Medir depois.** Mesmo perfil, mesma página, 3 rodadas, mediana. Regras de comparação em [medir-sem-se-enganar.md](referencias/medir-sem-se-enganar.md).
   **Pronto quando:** há antes e depois lado a lado; se piorou ou não mudou, a mudança foi desfeita ou explicada.
5. **Repetir ou parar.** Voltar ao passo 2 enquanto alguma meta estiver fora e houver correção rápida. Parar quando as metas forem atingidas ou o próximo culpado for estrutural.
   **Pronto quando:** as metas estão dentro, ou o que falta está anotado como "para a velocidade-e-rede".
6. **Ver no celular.** Abrir a página num celular de verdade ou, sem aparelho, no modo de aparelho do DevTools com rede limitada. Rolar e tocar nos controles principais.
   **Pronto quando:** o teste foi feito e anotado, ou a entrega diz que não houve aparelho real.
7. **Registrar no PR.** Tabela de antes e depois, o que mudou e o que ficou para depois.
   **Pronto quando:** o PR tem a tabela com números reais e a linha "o que não conferi".

## Entrega
Seção no PR:
```markdown
### Desempenho: <página>, <data>
Perfil: <Lighthouse celular | PageSpeed Insights> · Rodadas: 3, mediana

| Métrica | Antes | Depois | Meta |
|---|---|---|---|
| LCP | | | ≤ 2,5 s |
| CLS | | | ≤ 0,1 |
| TBT (laboratório) | | | ≤ 200 ms |
| INP (campo, se houver) | | | ≤ 200 ms |

**Maior culpado:** <uma linha> · **O que mudou:** <lista curta>
**Ficou para a velocidade-e-rede:** <se houver>
**O que não conferi:** <ex.: sem dados de campo; sem aparelho real; só a página inicial>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/maior-culpado.md](referencias/maior-culpado.md) | Nos passos 2 e 3, para achar e corrigir o culpado |
| [referencias/medir-sem-se-enganar.md](referencias/medir-sem-se-enganar.md) | Nos passos 1 e 4, para medir e comparar direito |
| [exemplos/pagina-de-produto.md](exemplos/pagina-de-produto.md) | Para ver um antes e depois no PR (caso fictício) |

## Fora do escopo
- Tudo o que a `velocidade-e-rede` cobre em profundidade: camadas, CDN, cache, servidor, rede 3G, 3D, vidro, orçamento do projeto.
- Otimizar API e banco de dados (Backend).
- Trocar de framework ou de hospedagem.
- Prometer nota do Lighthouse ou ganho de vendas.

## Fontes
Consultadas em 12/12/2026.
- Skill compartilhada da NAVE: `../../../../skills/velocidade-e-rede/SKILL.md` (metas, perfis, medidor e as fontes completas).
- [Web Vitals, web.dev](https://web.dev/articles/vitals): LCP 2,5 s, INP 200 ms, CLS 0,1, no percentil 75.
- [Optimize LCP, web.dev](https://web.dev/articles/optimize-lcp): nunca usar carregamento adiado na imagem do LCP; `fetchpriority`.
- [Optimize CLS, web.dev](https://web.dev/articles/optimize-cls): largura e altura em imagem e vídeo.
- [Optimize long tasks, web.dev](https://web.dev/articles/optimize-long-tasks): tarefa longa é a que passa de 50 ms.
- [Lab and field data differences, web.dev](https://web.dev/articles/lab-and-field-data-differences) e [Total Blocking Time, web.dev](https://web.dev/articles/tbt): laboratório e campo; TBT como sinal de INP.
- [Lighthouse, Chrome for Developers](https://developer.chrome.com/docs/lighthouse/overview) e [PageSpeed Insights](https://pagespeed.web.dev/).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: versão curta do dia a dia, apontando para a skill compartilhada velocidade-e-rede |
