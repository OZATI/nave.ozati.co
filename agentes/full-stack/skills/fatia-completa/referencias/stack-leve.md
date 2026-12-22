# Stack leve (quando o projeto ainda não tem uma)

Primeiro, a stack que a empresa já usa: o que alguém do time sabe manter vale mais que a ferramenta da moda. Esta página só vale quando não existe nada e a pessoa pediu uma sugestão.

## Princípio
Menos peças, menos custo: uma linguagem no servidor, um banco em arquivo, HTML e CSS na tela, JavaScript só onde a tela precisa reagir.

## Combinações mínimas
| Se o time conhece | Servidor | Banco | Tela |
|---|---|---|---|
| Python | [Flask](https://flask.palletsprojects.com/en/stable/) ou [FastAPI](https://fastapi.tiangolo.com/) | SQLite | HTML gerado no servidor (templates) e CSS |
| JavaScript | [Express](https://expressjs.com/) no Node | SQLite | HTML e CSS; JavaScript no navegador só onde precisa |
| Nenhum dos dois | Perguntar à pessoa quem vai manter depois, antes de escolher | | |

## Quando o SQLite deixa de servir
A própria página do SQLite, "Appropriate Uses For SQLite", diz que ele atende bem sites de tráfego baixo a médio e recomenda um banco cliente-servidor quando há muitas escritas ao mesmo tempo, vários servidores acessando o mesmo banco pela rede, ou volume de dados muito grande. Nesses casos, PostgreSQL ou MySQL, e chamar o Tech Lead.

## Antes de escolher, anotar no PR
- Quem vai manter o sistema e o que essa pessoa conhece.
- Onde vai rodar (hospedagem que a empresa já paga, se houver).
- Que a escolha foi uma sugestão e a pessoa aprovou.

## Fontes
Conferidas em 12/12/2026: [SQLite, Appropriate Uses](https://www.sqlite.org/whentouse.html), sites oficiais de Flask, FastAPI e Express acima.
