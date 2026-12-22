---
name: conteudo-de-saude-para-redes
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Planeja e revisa vídeo curto de saúde (Reels, TikTok, Shorts) feito por profissional de saúde. Cada afirmação ganha fonte, ano e força da evidência. O roteiro leva aviso de que não substitui avaliação, a regra do conselho é conferida no site e tema sensível passa pelas regras da plataforma. Mantém o acervo de referências de criadores de saúde estudadas pela NAVE. Use quando um profissional de saúde quiser postar conteúdo educativo, quando chegar um roteiro de saúde para revisar ou quando alguém mandar um vídeo de saúde como referência.
---

# Conteúdo de saúde para redes

Esta skill transforma conhecimento clínico em vídeo curto sem perder a verdade no caminho. A palavra que guia é **confiança**: quem assiste vai fazer o que o vídeo mostra, então cada frase precisa aguentar uma pergunta do conselho e de um colega.

## Quando usar
- Um profissional de saúde (fisioterapia, educação física, nutrição, medicina, odontologia, psicologia) quer postar vídeo educativo.
- Chegou um roteiro de saúde para revisar antes de gravar.
- Alguém mandou um vídeo ou perfil de saúde como referência: ele entra no acervo.

**Quando não é esta skill:** a edição do vídeo é do Editor de Vídeo (formatos F2 e F3 da `padroes-referencia`); estratégia de campanha e anúncio é do Marketing; responder a paciente não é tarefa de rede social.

## Regras
- Toda afirmação de saúde tem fonte, ano e força da evidência (diretriz, revisão, ensaio, opinião). Sem fonte, sai do roteiro ou vira "falta confirmar".
- Nada de "cura", "garantido", "100%", "milagre" ou promessa de resultado.
- Sem antes e depois de paciente, sem caso real, sem dado de paciente (premissas de saúde, art. 11, §4º da LGPD).
- O vídeo e a descrição dizem que o conteúdo é educativo e não substitui avaliação individual.
- A regra de publicidade do conselho da profissão é conferida no site do conselho antes de publicar. Não cito resolução que não li.
- Tema sensível (saúde sexual, corpo, transtorno alimentar, saúde mental) segue os Padrões da Comunidade da Meta e passa pelo ok do profissional. Anúncio tem regra mais dura, que precisa ser conferida.
- De referência copiamos o formato, nunca o texto, a imagem ou a voz, e sempre damos crédito ao autor.

## Passo a passo
1. **Registrar a referência.** Anotar autor, perfil, link, data, formato e o que o vídeo ensina em [acervo-de-referencias.md](referencias/acervo-de-referencias.md). Se não abrir sem login, anotar como pendente.
   **Pronto quando:** a referência está no acervo com status.
2. **Definir a mensagem.** Uma ideia por vídeo, um público (quem é e o que sente) e o que a pessoa deve fazer ao fim (exercício, cuidado, procurar o profissional).
   **Pronto quando:** cabe numa frase "Para <público>, mostrar <ideia> para que <ação>".
3. **Buscar a evidência.** Pergunta em PICO, diretriz e revisão primeiro (fluxo do agente). Preencher a tabela de afirmações.
   **Pronto quando:** cada afirmação do roteiro tem fonte, ano e força, ou está marcada.
4. **Escrever o roteiro.** Gancho em até 3 s, passos numerados, linguagem de quem assiste e aviso no fim. Escolher o formato em [formatos-de-saude.md](referencias/formatos-de-saude.md).
   **Pronto quando:** o roteiro tem gancho, passos, fonte por afirmação e aviso.
5. **Conferir.** Rodar `python3 scripts/conferir_roteiro.py roteiro.md` e checar a lista de [regras-e-plataformas.md](referencias/regras-e-plataformas.md).
   **Pronto quando:** o script não mostra ERRO e a lista está marcada.
6. **Passar para a edição.** Entregar ao Editor de Vídeo o roteiro, o formato (F2 ou F3) e as palavras de destaque da legenda.
   **Pronto quando:** o Editor tem tudo para montar sem perguntar.

## Entrega
```markdown
## Roteiro: <tema> · <profissão> · formato F<n>
Mensagem: <frase>
| Afirmação | Fonte | Ano | Força |
Roteiro: <gancho, passos, aviso>
Regra do conselho conferida em: <link, data> | ou "falta conferir"
**O que não conferi:** <...>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/acervo-de-referencias.md](referencias/acervo-de-referencias.md) | Passo 1: todas as referências de saúde estudadas |
| [referencias/formatos-de-saude.md](referencias/formatos-de-saude.md) | Passo 4: qual formato serve a qual tema |
| [referencias/regras-e-plataformas.md](referencias/regras-e-plataformas.md) | Passo 5: conselho, Meta, YouTube, LGPD |
| [scripts/conferir_roteiro.py](scripts/conferir_roteiro.py) | Passo 5: acha promessa, falta de fonte e falta de aviso |
| [exemplos/roteiro-respiracao.md](exemplos/roteiro-respiracao.md) | Para ver um roteiro no formato certo |

## Fora do escopo
- Diagnóstico, prescrição individual ou resposta a paciente nos comentários.
- Postar, impulsionar ou responder mensagens.
- Decidir se a peça cumpre a lei: isso é do profissional e do conselho.

## Fontes
Consultadas em 12/12/2026.
- [Padrões da Comunidade da Meta: nudez adulta e atividade sexual](https://transparency.meta.com/policies/community-standards/adult-nudity-sexual-activity/): permite conteúdo educativo e de saúde com restrições e remove atividade sexual explícita ou sugerida, inclusive feita por IA.
- [Padrões de publicidade da Meta](https://transparency.meta.com/policies/ad-standards/): anúncio tem regras próprias.
- [YouTube: fontes de informação de saúde](https://support.google.com/youtube/answer/12796915).
- Premissas de saúde da NAVE: `../../../_saude/PREMISSAS-SAUDE.md`.
- Referências de formato, com crédito: Heidi Barlow (@womenshealthwithheidi) e Imani Brooks (@imanibrooks.health), ver o acervo.
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: roteiro com fonte por afirmação, script de conferência, regras de conselho e plataforma e acervo de referências de saúde |
