---
name: rollback
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Volta um site ou sistema para a última versão que funcionava, pelo caminho mais curto da plataforma, sem apagar histórico, e depois confere que voltou mesmo. Use quando um deploy quebrou algo, quando alguém disser "caiu depois da atualização", "volta como estava" ou quando a conferência do deploy-minimo falhar.
---

# Rollback

Rollback é desfazer uma publicação: o público volta a ver a versão de antes, enquanto o problema é corrigido com calma. A palavra que guia esta skill é **restaurar primeiro**: o serviço volta a funcionar antes de qualquer investigação longa.

## Quando usar
- A conferência do `deploy-minimo` falhou.
- Algo quebrou logo depois de uma publicação e a suspeita é a versão nova.
- O DevOps, no meio de um incidente, pediu para voltar a versão.

Não é esta skill: falha que não tem a ver com publicação (servidor caiu, domínio expirou, banco cheio). Nesse caso chame o DevOps, que conduz o incidente com `incidente-e-postmortem`.

## Regras
- Voltar para uma versão que existe e já funcionou: deploy anterior da plataforma, etiqueta anterior da imagem, tag anterior do Git ou cópia guardada.
- Desfazer no Git com `git revert`, que cria um commit novo e deixa o histórico inteiro à vista. `reset` e `push --force` ficam fora desta skill.
- Pedir o ok de uma pessoa antes de voltar. Em queda total, uma frase basta: "o site caiu depois da 2.3.0; volto para a 2.2.1?".
- Usar o comando de volta escrito no plano do deploy. Sem plano, copiar da documentação da plataforma.
- Tratar dados com cuidado: voltar o código não volta o banco. Mudança de banco na versão nova chama o Tech Lead e o DevOps antes.
- Manter segredo fora do repositório também na pressa: variável de ambiente ou cofre.

## Passo a passo
1. **Confirmar o sintoma.** O que quebrou, desde quando, qual versão está no ar e qual foi a última boa.
   **Pronto quando:** sintoma, versão no ar e versão alvo estão escritos, com a prova do sintoma (saída do `curl`, tela, erro).
2. **Escolher o caminho de volta.** Ler a volta do plano do deploy; sem plano, usar [volta-por-plataforma.md](referencias/volta-por-plataforma.md).
   **Pronto quando:** existe um comando ou ação de volta copiado de fonte confiável, e a versão alvo foi vista existindo.
3. **Olhar os dados.** A versão nova mudou banco, fila ou arquivos enviados por usuários? Ver [dados-na-volta.md](referencias/dados-na-volta.md).
   **Pronto quando:** está escrito "sem mudança de dados" ou o Tech Lead e o DevOps foram chamados e decidiram.
4. **Pedir o ok.** Mostrar sintoma, versão alvo e comando.
   **Pronto quando:** uma pessoa disse ok, e a hora está anotada.
5. **Voltar.** Rodar a volta e guardar a saída.
   **Pronto quando:** o comando terminou sem erro, ou o erro está guardado e o Tech Lead foi chamado.
6. **Conferir que voltou.** Mesmas três conferências do deploy: responde, versão é a alvo, caminho principal funciona (ver `../deploy-minimo/referencias/conferir-no-ar.md`).
   **Pronto quando:** as três passaram e a prova está guardada.
7. **Segurar a volta.** Se a plataforma publica sozinha a partir do Git, abrir PR com `git revert` do commit problemático ou travar a publicação, para o próximo deploy automático não trazer o erro de volta.
   **Pronto quando:** o PR de revert está aberto (ou a publicação travada) e o link está anotado.
8. **Avisar e registrar.** Contar à pessoa e ao DevOps o que aconteceu, com horários, para o postmortem.
   **Pronto quando:** a mensagem foi enviada com a linha do tempo da entrega.

## Entrega
```
Rollback de <projeto>: <versão com problema> -> <versão alvo>: feito | falhou
Sintoma: <o que quebrou>, visto às <hora>
Ok de: <pessoa>, <hora>
Comando: <o que rodou>
Prova: <curl e versão no ar depois da volta>
Segurar a volta: <PR de revert ou trava>
Linha do tempo: <deploy hh:mm, sintoma hh:mm, ok hh:mm, de volta hh:mm>
O que não conferi: <ex.: dados gravados pela versão nova entre 14h10 e 14h25>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/volta-por-plataforma.md](referencias/volta-por-plataforma.md) | Passo 2, para achar a volta certa da plataforma |
| [referencias/dados-na-volta.md](referencias/dados-na-volta.md) | Passo 3, quando a versão mexeu em banco ou arquivos |
| [exemplos/rollback-ficticio.md](exemplos/rollback-ficticio.md) | Para ver uma volta completa no formato certo |

## Fora do escopo
- Investigar a causa e escrever o postmortem: é do DevOps, com `incidente-e-postmortem`.
- Corrigir o código: vai por PR, depois que o serviço voltou.
- Restaurar banco de dados a partir de backup sem o DevOps e o Tech Lead.

## Fontes
- [git revert, documentação do Git](https://git-scm.com/docs/git-revert)
- [Vercel, Instant Rollback](https://vercel.com/docs/instant-rollback) e [vercel rollback](https://vercel.com/docs/cli/rollback)
- [Netlify, gerenciar deploys e rollbacks](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/)
- [Hostinger, deploy pelo GitHub ou GitLab e histórico de deploys](https://www.hostinger.com/support/1583302-how-to-deploy-a-git-repository-in-hostinger/)
- [kubectl rollout undo, Kubernetes](https://kubernetes.io/docs/reference/kubectl/generated/kubectl_rollout/kubectl_rollout_undo/)
- [Managing Incidents, livro de SRE do Google](https://sre.google/sre-book/managing-incidents/)
- Michael T. Nygard, *Release It!*, 2ª ed., 2018 ([Open Library](https://openlibrary.org/books/OL26833660M))
- Formato inspirado nas skills de Matt Pocock, [mattpocock/skills](https://github.com/mattpocock/skills) (MIT), com as nossas palavras; padrão em [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md)

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: restaurar primeiro, volta sem reescrever histórico, cuidado com dados e revert para segurar a volta |
