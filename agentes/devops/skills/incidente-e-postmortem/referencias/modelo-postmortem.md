# Modelo de postmortem

Postmortem é o registro escrito do incidente: o que aconteceu, o impacto, o que foi feito, as causas e o que muda para não repetir. É sem culpados: procura falhas de processo e de ferramenta, porque sistemas dá para consertar e pessoas não.

```markdown
# Postmortem: <nome curto> (<AAAA-MM-DD>)
Autores: <quem escreveu> | Revisado por: <pessoa> | Estado: rascunho | revisado | publicado

## Resumo
<3 a 5 linhas para quem não é técnico: o que parou, por quanto tempo, quem sentiu, como voltou>

## Impacto
<usuários ou pedidos afetados, duração, dados perdidos; número com fonte ou "não medido">

## Linha do tempo
<copiada do documento vivo, só os marcos: início, detecção, declaração, ações, restauração, fim>

## Causas que contribuíram
<o encadeamento técnico e de processo; normalmente mais de uma>

## Detecção
<como percebemos; quanto tempo entre o início e a detecção; o alerta que faltou, se faltou>

## O que ajudou
<o que funcionou e deve continuar>

## O que atrapalhou
<onde tivemos sorte ou fomos lentos>

## Ações
| Ação | Tipo (prevenir, detectar, mitigar) | Dono | Prazo | Tarefa |
|---|---|---|---|---|
<dono e prazo definidos por uma pessoa na revisão>

## O que não conferimos
<perguntas que ficaram sem resposta>
```

## Escrever sem culpados
| Em vez de | Escreva |
|---|---|
| "Fulano subiu código quebrado" | "A versão 3.3.0 foi publicada sem teste da rota de pagamento; a esteira não tinha esse teste" |
| "Erro humano" | Qual passo do processo permitiu o erro e qual trava faltou |
| "Deveria ter percebido" | "Não havia alerta para esse sintoma; a detecção veio de um cliente" |

## Revisão antes de publicar
- Os dados principais foram coletados (logs, horários, impacto)?
- O impacto está completo ou o que falta está dito?
- A análise de causa foi funda o bastante (não parou no primeiro "porquê")?
- As ações são adequadas, pequenas e cada uma tem dono e prazo?
- Os interessados foram informados?

## Fontes
- [Postmortem Culture: Learning from Failure](https://sre.google/sre-book/postmortem-culture/)
- [Postmortem Practices for Incident Management](https://sre.google/workbook/postmortem-culture/)
