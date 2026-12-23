# Donos e níveis

Quem faz cada tipo de tarefa no time de dev da NAVE e em que nível de modelo. O nome do modelo de cada nível, por fornecedor, está em `guias/MODELOS-POR-FORNECEDOR.md`; não repita aqui.

## Quem faz
| Tipo de tarefa | Astronauta | Nível padrão |
|---|---|---|
| Tela, componente, estilo | Frontend | Médio |
| Regra de negócio, API, banco | Backend | Médio |
| Fatia pequena que cruza tela e API | Full stack | Médio |
| Fluxo de tela, texto, acessibilidade | UX | Médio |
| Plano de teste e aprovação | QA | Médio |
| Esteira, testes automáticos no PR | CI/CD | Médio |
| Ambiente, infraestrutura, monitoramento | DevOps | Médio |
| Publicar e voltar versão | Deploy | Simples |
| Quadro e acompanhamento | Scrum Master | Simples |
| Decisão de arquitetura, revisão de risco | Tech Lead | Avançado |

## Quando mudar o nível
| Situação | Nível |
|---|---|
| Tarefa repetida, com regra clara (renomear, ajustar texto, criar arquivo a partir de modelo) | Simples |
| Tarefa comum de construção | Médio |
| Decisão difícil de desfazer, segurança, dados, dinheiro, bug que ninguém achou | Avançado, por pouco tempo |

Regra prática: comece no nível padrão do astronauta. Suba só quando a tarefa falhou uma vez pelo motivo de "faltou raciocínio", não por falta de contexto.

## Marcar para revisão de risco
Marque "revisão de risco" quando a tarefa mexe em:
- login, senha, permissão ou sessão;
- pagamento, preço, cobrança ou nota fiscal;
- dado pessoal (nome com documento, saúde, endereço, contato);
- migração de banco ou apagar dados;
- algo que roda para todos os usuários ao mesmo tempo (fila, tarefa agendada, cache).
