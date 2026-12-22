---
name: observabilidade
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Configura logs, métricas e alertas para um serviço, de modo que a equipe saiba que algo quebrou antes do cliente reclamar e tenha pistas para achar o porquê. Use quando um serviço novo vai ao ar, quando um serviço roda sem monitoramento, quando os alertas tocam demais ou quando uma queda foi descoberta por um cliente.
---

# Observabilidade

Observar um sistema é conseguir responder, de fora, duas perguntas: **o que está quebrado** e **por quê**. Para isso o serviço registra o que faz (logs), conta o que acontece (métricas) e avisa uma pessoa quando algo foge do normal (alertas). A palavra que guia esta skill é **sintoma**: o alerta toca pelo que o usuário sente, não por cada peça interna.

## Quando usar
- Serviço novo, antes de ir ao ar (premissa do DevOps: monitoramento, alerta e responsável antes do lançamento).
- Serviço que já roda e ninguém olha.
- Alerta que toca tanto que todo mundo ignora.
- Queda descoberta por cliente, e não pelo time.

Para velocidade de página no navegador (tempo de carregamento, Core Web Vitals), use `../../../../skills/velocidade-e-rede/SKILL.md`.

## Regras
- Começar pelo que a hospedagem já oferece. Ferramenta nova só quando a existente não responde às duas perguntas.
- Alertar por sintoma que o usuário sente (erro, lentidão, fora do ar). Sinal de causa (CPU, disco) vira alerta só quando o problema é certo e próximo, como disco quase cheio.
- Todo alerta tem um responsável, um canal que chega a uma pessoa e um texto que diz o que fazer primeiro.
- Escrever logs estruturados (um evento por linha, com campos), sem senha, token, cartão ou dado pessoal desnecessário.
- Definir as metas (SLO) com uma pessoa do negócio. Número sem acordo fica "a definir".
- Testar cada alerta disparando de propósito em ambiente de teste.
- Configurar como código quando a ferramenta permitir (`infra-como-codigo`).

## Passo a passo
1. **Achar a jornada que importa.** Com a pessoa: o que o usuário faz que, se parar, dá prejuízo (comprar, agendar, entrar).
   **Pronto quando:** de 1 a 3 jornadas estão escritas, cada uma com a URL ou rota que a representa.
2. **Definir o que medir e a meta.** Para cada jornada, um indicador (SLI) dos quatro sinais e uma meta (SLO) combinada. Ver [quatro-sinais.md](referencias/quatro-sinais.md).
   **Pronto quando:** cada jornada tem indicador, forma de medir e meta aprovada, ou "meta a definir" com quem vai decidir.
3. **Ver o que já existe.** Painel da hospedagem, logs da plataforma, monitor de disponibilidade, esteira.
   **Pronto quando:** a lista do que existe e do que falta está escrita, com a ferramenta escolhida para cada falta e o motivo.
4. **Ligar os logs.** Formato estruturado, nível (info, aviso, erro), identificador da requisição, tempo de guarda combinado; sem segredo nem dado pessoal desnecessário.
   **Pronto quando:** um erro provocado em teste aparece no log com hora, rota e identificador, e nenhum campo sensível.
5. **Ligar as métricas.** Os quatro sinais para cada jornada: latência, tráfego, erros e saturação. Para instrumentar o código, OpenTelemetry.
   **Pronto quando:** um painel mostra os quatro sinais com dado real dos últimos minutos.
6. **Criar os alertas.** Poucos, por sintoma, cada um no formato de [alertas-que-prestam.md](referencias/alertas-que-prestam.md), com responsável e primeiro passo.
   **Pronto quando:** cada alerta tem limite, janela, canal, responsável e texto de primeiro passo.
7. **Testar os alertas.** Disparar cada um em teste (parar o serviço, forçar erro) e ver a mensagem chegar.
   **Pronto quando:** cada alerta chegou à pessoa certa no teste, com o horário anotado.
8. **Entregar e combinar revisão.** Registrar no inventário e marcar quando revisar ruído e metas.
   **Pronto quando:** inventário atualizado, entrega enviada e data de revisão anotada.

## Entrega
| Jornada | Indicador | Meta | Onde ver | Alerta | Responsável | Testado em |
|---|---|---|---|---|---|---|

Junto: link do painel, onde estão os logs e por quanto tempo ficam, e "o que não conferi" (ex.: alerta de saturação não testado em carga real).

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/quatro-sinais.md](referencias/quatro-sinais.md) | Passos 2 e 5, para escolher indicadores e metas |
| [referencias/alertas-que-prestam.md](referencias/alertas-que-prestam.md) | Passo 6, para escrever alerta e primeiro passo |
| [referencias/ferramentas.md](referencias/ferramentas.md) | Passo 3, para escolher ferramenta por tamanho de projeto |
| [exemplos/monitoramento-ficticio.md](exemplos/monitoramento-ficticio.md) | Para ver uma entrega completa |

## Fora do escopo
- Conduzir a resposta quando o alerta toca: `incidente-e-postmortem`.
- Velocidade de página no navegador: `velocidade-e-rede`.
- Análise de produto (funil, conversão): é do Product Manager.
- Contratar ferramenta paga sem ok de quem paga.

## Fontes
- [Monitoring Distributed Systems, livro de SRE do Google](https://sre.google/sre-book/monitoring-distributed-systems/)
- [Service Level Objectives, livro de SRE do Google](https://sre.google/sre-book/service-level-objectives/)
- [OpenTelemetry, o que é](https://opentelemetry.io/docs/what-is-opentelemetry/) e [sinais](https://opentelemetry.io/docs/concepts/signals/)
- Betsy Beyer e outros, *Site Reliability Engineering*, 2016 ([Open Library](https://openlibrary.org/books/OL27208603M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: jornadas, quatro sinais, metas combinadas, alertas por sintoma testados e com responsável |
