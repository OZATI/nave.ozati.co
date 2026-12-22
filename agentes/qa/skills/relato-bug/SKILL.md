---
name: relato-bug
versao: 0.1.0
licenca: MIT
idioma: pt-BR
description: Escreve o relato de um erro de um jeito que qualquer pessoa consiga repetir: passos exatos, o que se esperava, o que aconteceu, onde, com que frequência e com prova, e registra como issue no GitHub. Use quando um teste, uma tela ou um cliente revelou algo que não funciona como o combinado.
---

# Relato de bug · skill do QA

Um bom relato de erro é uma receita: quem lê segue os passos e vê o mesmo erro acontecer. A palavra que guia é **reproduzível**: se ninguém além de mim consegue ver o erro, o relato ainda não está pronto.

## Quando usar
- A `bateria` ou o `teste-tela` acharam uma falha.
- Um cliente ou colega contou um problema e é preciso transformar a conversa em algo que dá para consertar.
- Um erro voltou depois de corrigido (regressão).

Não é esta skill: consertar o erro (é de quem cuida do código); investigar a causa no código a fundo (o relato pode trazer pistas, marcadas como palpite).

## Regras
- Reproduzir antes de relatar. Se não reproduz, relatar mesmo assim só com a frequência escrita ("aconteceu 1 vez em 5 tentativas") e tudo o que se sabe.
- Passos exatos, numerados, a partir de um ponto claro (ex.: "logado como recepção, na tela inicial").
- Separar fato de palpite. Fato: o que vi. Palpite: por que acho que aconteceu, numa seção própria.
- Um erro por relato. Dois problemas, dois relatos.
- Procurar se já existe relato igual antes de abrir outro.
- Mascarar dado pessoal real, senha, token e chave em print, log e texto.
- Título curto que diz o problema, não a impressão ("Clique duplo em Salvar cria paciente duplicado", não "Cadastro bugado").
- Gravidade pelo efeito no cliente, usando [gravidade.md](referencias/gravidade.md).

## Passo a passo
1. **Reproduzir.** Repetir o erro desde um começo limpo (aba nova, usuário de teste). Anotar quantas vezes tentou e quantas deu erro.
   **Pronto quando:** o erro aconteceu de novo seguindo os passos anotados, ou a frequência está escrita.
2. **Enxugar.** Tirar passo a passo o que não é necessário até sobrar o mínimo que ainda mostra o erro. Ver se acontece em outro navegador, outro usuário ou outro dado.
   **Pronto quando:** cada passo que sobrou é necessário (tirando qualquer um, o erro some) e está anotado onde ele acontece e onde não.
3. **Juntar a prova.** Print ou gravação, mensagem de erro exata copiada como texto, horário, endereço da página, versão ou commit do ambiente. Mascarar o que for sensível.
   **Pronto quando:** a prova mostra o erro e não tem dado pessoal real nem segredo.
4. **Procurar duplicado.** Buscar nas issues abertas e fechadas por palavras do título e da mensagem de erro.
   **Pronto quando:** não há igual, ou o achado foi somado como comentário na issue que já existe.
5. **Escrever.** No formato de [modelo-relato.md](referencias/modelo-relato.md): título, o que aconteceu e o esperado, como reproduzir, onde, frequência, prova, gravidade e palpites separados.
   **Pronto quando:** uma pessoa que não viu o erro consegue repetir só lendo o relato (ler como se fosse ela).
6. **Registrar.** Abrir a issue no repositório do projeto com o modelo "Erro" da skill [github-estrutura](../../../../skills/github-estrutura/SKILL.md) ([modelos/ISSUE_TEMPLATE/bug.yml](../../../../skills/github-estrutura/modelos/ISSUE_TEMPLATE/bug.yml)), rótulo `bug` e a gravidade. Ligar ao PR ou à tarefa de origem.
   **Pronto quando:** a issue existe, com link, e foi avisada a quem cuida da área.
7. **Sugerir o teste de volta.** Escrever, no relato, o teste automático que pegaria este erro se ele voltar: em que camada (unidade, API, ponta a ponta) e o que ele confere.
   **Pronto quando:** o relato tem a sugestão de teste; ao fechar a issue, conferir que o teste entrou junto com a correção.

## Entrega
- A issue aberta (link), no formato do modelo.
- Para quem pediu: uma linha por relato, `#número · gravidade · título`.
- Depois da correção: reteste com os mesmos passos e "confirmado corrigido" ou "ainda acontece" na issue.

## Arquivos desta skill
| Arquivo | Abrir quando |
|---|---|
| [referencias/modelo-relato.md](referencias/modelo-relato.md) | No passo 5, para escrever o relato e encaixar nos campos do modelo do GitHub |
| [referencias/gravidade.md](referencias/gravidade.md) | Para dar a gravidade e saber quem avisar |
| [exemplos/cadastro-duplicado.md](exemplos/cadastro-duplicado.md) | Para ver um relato completo, do rascunho à issue |

## Fora do escopo
- Corrigir o erro e escolher a solução: Backend, Frontend ou Full-stack.
- Decidir prioridade entre vários erros e o que entra na próxima entrega: Product Manager.
- Incidente em produção com cliente parado: avisar uma pessoa na hora; o relato vem depois.
- Falha de segurança: não abrir issue pública; avisar a pessoa responsável por um canal privado.

## Fontes
Conferidas em 12/12/2026.
- [Mozilla, Bug Writing Guidelines](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html): título curto, passos exatos, esperado e obtido, frequência, separar fato de especulação, caso reduzido.
- [Matt Pocock, skills](https://github.com/mattpocock/skills) (MIT), skill `diagnosing-bugs`: inspirou reproduzir antes, enxugar e o teste de volta. Ideias reescritas com nossas palavras, sem copiar texto.
- [GitHub, sintaxe dos formulários de issue](https://docs.github.com/en/communities/using-templates-to-encourage-useful-issues-and-pull-requests/syntax-for-issue-forms).
- Livros do QA, listados no meu AGENTE.md: [Lessons Learned in Software Testing](https://openlibrary.org/books/OL7611827M) (Kaner, Bach e Pettichord).
- Formato da skill: [guias/PADRAO-DE-SKILL.md](../../../../guias/PADRAO-DE-SKILL.md).

## Versões
| Versão | O que mudou |
|---|---|
| 0.1.0 | Primeira versão: reproduzir, enxugar, prova sem dado sensível, duplicados, modelo de issue, gravidade e teste de volta, exemplo fictício |
