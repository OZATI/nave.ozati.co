---
name: paleta-de-cores
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Monta ou revisa a paleta de cores de um produto, dando a cada cor uma função (texto, fundo, ação, sucesso, erro) e conferindo o contraste de cada par pela fórmula da WCAG. Use quando chegar uma marca nova, quando uma tela estiver com cor confusa, quando alguém pedir "modo escuro" ou antes de passar as cores para o Frontend.
---

# Paleta de cores

Esta skill organiza as cores de um produto para que cada uma tenha um trabalho claro e todo texto seja legível. A palavra que guia é **função**: uma cor só entra na paleta se disser o que faz (texto, fundo, ação, aviso) e com quais outras cores pode aparecer.

## Quando usar
- Marca nova ou mudança de identidade visual.
- Tela com cores demais, botão que não parece botão, aviso que ninguém vê.
- Pedido de modo escuro ou de tema novo.
- Antes de entregar as cores ao Frontend como variáveis (tokens).

**Quando não é esta skill:** revisar uma tela inteira pela WCAG (foco, teclado, alvo de toque) é a `acessibilidade-wcag`; ordem e tamanho dos textos é a `hierarquia-de-texto`.

## Regras
- Partir da marca e do guia que o cliente já tem; criar cor nova só quando faltar uma função.
- Dar nome pela função (`texto-principal`, `acao`, `erro`), não pela aparência (`azul-2`).
- Conferir cada par que vai aparecer junto com `python3 scripts/contraste.py`: texto 4,5:1, texto grande 3:1, borda, ícone e foco 3:1.
- Usar sempre um segundo sinal junto da cor (texto, ícone, forma), porque cor sozinha não basta para quem não distingue cores.
- Testar a paleta numa tela de verdade, não só em quadradinhos soltos: cor muda conforme a vizinha (lição de Josef Albers).
- Ver a tela no simulador de daltonismo do navegador antes de entregar.
- Seguir o guia da plataforma quando o produto for app (Material no Android, Human Interface Guidelines no iOS).

## Passo a passo
1. **Levantar o que existe.** Juntar as cores da marca, do código atual e do design. Anotar onde cada uma aparece.
   **Pronto quando:** há uma lista com o código de cada cor (hexadecimal) e onde é usada hoje.
2. **Definir as funções.** Montar a tabela de funções de [funcoes-e-tokens.md](referencias/funcoes-e-tokens.md): fundo, superfície, texto principal, texto secundário, borda, ação, foco, sucesso, alerta, erro, informação. Ligar cada função a uma cor da lista ou marcar "falta".
   **Pronto quando:** toda função tem uma cor ou a marca "falta", e cores que sobraram estão listadas para sair.
3. **Completar o que falta.** Para cada função sem cor, criar tons a partir da marca (mais claro ou mais escuro) até passar no contraste. Mostrar 2 opções quando houver dúvida.
   **Pronto quando:** toda função tem cor proposta.
4. **Conferir os pares.** Escrever os pares que aparecem juntos num arquivo (um par por linha: texto, fundo e nome) e rodar `python3 scripts/contraste.py --arquivo pares.txt`. Ajustar e rodar de novo até passar. Regras de leitura em [contraste-na-pratica.md](referencias/contraste-na-pratica.md).
   **Pronto quando:** a saída do script mostra "passa" na coluna certa para cada par (texto normal, texto grande ou não texto) e está colada na entrega.
5. **Testar numa tela.** Aplicar a paleta numa tela real ou rascunho em HTML simples, com estados (normal, foco, desabilitado, erro). Ver no simulador de daltonismo.
   **Pronto quando:** há captura da tela com a paleta e, no simulador, os avisos de erro e sucesso continuam distinguíveis por texto ou ícone.
6. **Modo escuro (se pedido).** Repetir os passos 2 a 5 com fundos escuros. Não basta inverter as cores.
   **Pronto quando:** os pares do tema escuro também passaram no script.
7. **Entregar ao Frontend.** Tabela de tokens com nome, cor e uso, a saída do script e as capturas. Pedir o ok da pessoa responsável pela marca.
   **Pronto quando:** a pessoa aprovou ou pediu ajuste, e a resposta está anotada.

## Entrega
```markdown
## Paleta: <produto>, <data>
| Token | Cor | Uso | Pode ficar sobre |
|---|---|---|---|

Contraste (saída de scripts/contraste.py):
<colar a saída>

**Capturas:** <tela normal, simulador de daltonismo, modo escuro>
**O que não conferi:** <ex.: telas impressas; cores em vídeo e imagem; aparelho real>
```

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/funcoes-e-tokens.md](referencias/funcoes-e-tokens.md) | No passo 2, para a lista de funções e o jeito de nomear |
| [referencias/contraste-na-pratica.md](referencias/contraste-na-pratica.md) | No passo 4, para ler a saída do script e decidir |
| [scripts/contraste.py](scripts/contraste.py) | No passo 4, para medir a razão de contraste |
| [exemplos/paleta-de-uma-clinica.md](exemplos/paleta-de-uma-clinica.md) | Para ver uma entrega completa (caso fictício) |

## Fora do escopo
- Criar logotipo ou identidade de marca do zero.
- Cores em material impresso (CMYK) e em vídeo.
- Gradientes e imagens de fundo: o script mede só cores sólidas; texto sobre imagem pede medida no pior ponto e anotação.
- Escrever o CSS ou o arquivo de tokens (é do Frontend).

## Fontes
Consultadas em 12/12/2026.
- [WCAG 2.2, W3C](https://www.w3.org/TR/WCAG22/): fórmula de luminância relativa (limite 0,04045) e de razão de contraste usada no script; critérios 1.4.1, 1.4.3, 1.4.6 e 1.4.11.
- [Understanding SC 1.4.3 Contrast (Minimum), W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): texto grande e razão sem arredondar.
- [Understanding SC 1.4.11 Non-text Contrast, W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [Understanding SC 1.4.1 Use of Color, W3C](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- [Chrome DevTools: emular deficiências de visão](https://developer.chrome.com/docs/devtools/rendering/apply-effects)
- Livro do AGENTE.md do UX: *Interaction of Color* (Josef Albers).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md), inspirado em [mattpocock/skills](https://github.com/mattpocock/skills) (MIT).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: cores por função, script de contraste pela fórmula da WCAG, teste em tela real |
