---
name: deploy-minimo
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Coloca no ar uma versão aprovada rodando só os poucos comandos que aquela stack precisa, com o plano de volta escrito antes e a prova de que o site responde depois. Use quando um deploy foi aprovado por uma pessoa, quando pedirem "sobe essa versão", "publica o site" ou "manda para produção".
---

# Deploy mínimo

Publicar é trocar a versão que o público vê por uma nova. A palavra que guia esta skill é **volta antes da ida**: nenhum comando de publicação roda antes de o caminho de volta estar escrito e de uma pessoa dizer ok.

## Quando usar
- Uma versão foi aprovada pelo QA e liberada por uma pessoa.
- Pedido de "subir", "publicar" ou "mandar para produção" um projeto cuja stack já é conhecida.
- Deploy repetido que o DevOps desenhou e deixou documentado.

Não é esta skill: desenhar a infraestrutura ou montar a esteira (DevOps e CI/CD); voltar uma versão que quebrou (use `rollback`).

## Regras
- Publicar só a versão que o QA aprovou e que uma pessoa liberou nesta conversa, com o nome da versão (tag ou commit).
- Escrever o plano de volta antes do primeiro comando, com o comando exato de volta.
- Rodar o menor conjunto de comandos da stack, na ordem do plano, e guardar a saída real de cada um.
- Usar a esteira do projeto quando ela já publica; comando manual só quando não existe esteira.
- Guardar segredo (senha, token, chave) em variável de ambiente da plataforma ou em cofre. O repositório recebe só o nome da variável, num `.env.example`.
- Voltar pela versão anterior ou por `git revert`. O histórico do Git fica como está: `reset` e `push --force` ficam fora do deploy.
- Se o deploy falhar duas vezes, parar, guardar o erro e chamar o Tech Lead.

## Passo a passo
1. **Conferir a liberação.** Ver o ok do QA, o ok da pessoa e qual versão sobe.
   **Pronto quando:** versão, quem aprovou no QA e quem liberou estão anotados no plano.
2. **Saber a stack.** Usar a ficha de `detectar-stack` (ou rodá-la agora).
   **Pronto quando:** a ficha da versão a publicar existe e não tem dúvida aberta.
3. **Escrever o plano.** Preencher [modelo-plano.md](referencias/modelo-plano.md): comandos de ida, versão no ar hoje, comando de volta (de `rollback`), como conferir e quem acompanha.
   **Pronto quando:** o plano tem os comandos de ida e de volta copiados de [comandos-por-plataforma.md](referencias/comandos-por-plataforma.md) ou da documentação do projeto.
4. **Pedir o ok.** Mostrar o plano à pessoa e esperar a resposta. Se a plataforma tem modo de ensaio (`--dry-run`, prévia), rodar antes e mostrar.
   **Pronto quando:** a pessoa respondeu "ok" para este plano; a resposta está anotada.
5. **Publicar.** Rodar os comandos do plano, um por vez, guardando a saída.
   **Pronto quando:** todos os comandos terminaram sem erro, ou o erro está guardado e o passo 7 começou.
6. **Conferir no ar.** Seguir [conferir-no-ar.md](referencias/conferir-no-ar.md): endereço responde, versão nova aparece, caminho principal funciona.
   **Pronto quando:** as três conferências passaram e a prova está guardada (saída do `curl`, tela ou URL).
7. **Fechar ou voltar.** Passou: entregar. Falhou: avisar a pessoa e rodar a volta escrita no plano pela skill `rollback`.
   **Pronto quando:** o site está na versão nova conferida, ou de volta na anterior conferida, e a pessoa foi avisada.

## Entrega
```
Deploy de <projeto> <versão> em <plataforma>: feito | voltado
Aprovado por: QA <nome do papel> | liberado por <pessoa>, <data e hora>
Comandos rodados: <lista curta, sem segredo>
Prova: <saída do curl -sI com o status>, <onde aparece a versão nova>
Volta pronta: <comando de volta do plano>
O que não conferi: <ex.: só testei a página inicial e o formulário de contato>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/modelo-plano.md](referencias/modelo-plano.md) | Passo 3, para escrever o plano |
| [referencias/comandos-por-plataforma.md](referencias/comandos-por-plataforma.md) | Passo 3, para copiar os comandos de ida e volta |
| [referencias/conferir-no-ar.md](referencias/conferir-no-ar.md) | Passo 6, para conferir e guardar a prova |
| [exemplos/deploy-ficticio.md](exemplos/deploy-ficticio.md) | Para ver um plano e uma entrega no formato certo |

Para repositório, branch protegida e esteira, veja `../../../../skills/github-estrutura/SKILL.md`. Para velocidade da página depois do deploy, `../../../../skills/velocidade-e-rede/SKILL.md`.

## Fora do escopo
- Criar servidor, domínio, banco ou esteira nova (DevOps e CI/CD).
- Migração de banco de dados complexa ou irreversível: o plano é do Tech Lead com o DevOps.
- Corrigir o código que falhou: volta primeiro, correção vem por PR.
- Escolher ou contratar hospedagem.

## Fontes
- [Hostinger API CLI, comando `hostinger up`](https://github.com/hostinger/api-cli) (MIT)
- [Deploy a partir do GitHub ou GitLab na Hostinger](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)
- [Vercel CLI, `vercel deploy`](https://vercel.com/docs/cli/deploy)
- [Netlify CLI, `netlify deploy`](https://cli.netlify.com/commands/deploy/)
- [Docker Compose, `docker compose up`](https://docs.docker.com/reference/cli/docker/compose/up/)
- [Config no ambiente, The Twelve-Factor App](https://12factor.net/config)
- Michael T. Nygard, *Release It!*, 2ª ed., 2018 ([Open Library](https://openlibrary.org/books/OL26833660M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: plano com volta antes da ida, ok humano, comandos por plataforma e conferência no ar |
