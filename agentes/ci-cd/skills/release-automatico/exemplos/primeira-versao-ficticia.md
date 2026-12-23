# Exemplo: primeira versão automática

> **Exemplo fictício.** O projeto "agenda-exemplo", os commits, as versões, as datas e os links abaixo são inventados para mostrar a forma. Não são saída real da ferramenta.

## Passo 1, histórico
- Última tag: `v1.2.0`. CHANGELOG parado na 1.1.0.
- Amostra de 20 commits: 6 no padrão, 14 fora ("ajustes", "wip").

## Passo 2, padrão combinado
Título de PR no padrão Conventional Commits e merge por squash. Escrito no CONTRIBUTING; Tech Lead aprovou.

## Passos 3 e 4
release-please, tipo `node`. `.release-please-manifest.json` com `"." : "1.2.0"` para partir da versão atual.

## Passo 5, PR de versão
Depois de dois merges, `feat(agenda): repetir evento toda semana` e `fix: horário de verão no lembrete`, a ferramenta abre o PR "chore(main): release 1.3.0":

```
## 1.3.0

### Features
* agenda: repetir evento toda semana

### Bug Fixes
* horário de verão no lembrete
```
Conferência: tem `feat`, então MINOR: 1.2.0 → 1.3.0. Bate.

## Entrega
```
Ferramenta: release-please · tipo node
Padrão de commit: combinado em CONTRIBUTING (link)
Versão atual: 1.2.0 → proposta: 1.3.0 (motivo: feat)
PR de versão: (link) · aprovado por Ana
Release: tag v1.3.0 · (link da release) · CHANGELOG (link)
O que não conferi: publicação no npm (projeto não publica)
```
