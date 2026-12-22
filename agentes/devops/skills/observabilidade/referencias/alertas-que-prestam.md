# Alertas que prestam

Alerta bom acorda a pessoa certa, pelo motivo certo, e diz o que fazer primeiro. Alerta que toca à toa ensina o time a ignorar todos.

## Perguntas antes de criar
1. O usuário está sentindo isso agora, ou vai sentir em breve?
2. Alguém precisa agir agora? Se não, é item de painel ou de relatório, não alerta.
3. A pessoa que recebe sabe o que fazer? Se não, escreva o primeiro passo antes de ligar.
4. Já existe outro alerta que pega o mesmo problema?

## Formato de cada alerta
```
Nome: <serviço> <sintoma> (ex.: agenda fora do ar)
Condição: <medida> <limite> por <janela> (ex.: checagem falha 3 vezes seguidas)
Gravidade: avisar agora | ver no horário de trabalho
Canal: <onde chega: e-mail, mensagem, telefone>
Responsável: <papel>; reserva: <papel>
Primeiro passo: <o que olhar e o que fazer, em 1 a 3 linhas>
Painel: <link>
Testado em: <data>, <como>
```

## Kit mínimo para um serviço pequeno
| Alerta | Tipo | Por quê |
|---|---|---|
| Endereço principal fora do ar | Sintoma | O usuário não consegue entrar |
| Taxa de erro da jornada acima do combinado | Sintoma | O usuário entra mas não termina |
| Latência da jornada acima do combinado | Sintoma | O usuário desiste |
| Certificado perto de vencer | Causa certa e próxima | Quando vence, o site para para todo mundo |
| Disco perto de encher | Causa certa e próxima | Banco e logs param de gravar |
| Backup não rodou | Causa certa | Sem backup, uma falha vira perda |

Os limites (quantos por cento, quantos dias antes) vêm das metas combinadas no passo 2, não deste arquivo.

## Revisar o ruído
- A cada revisão, contar quantas vezes cada alerta tocou e quantas exigiu ação.
- Alerta que tocou e ninguém precisou agir: subir o limite, aumentar a janela ou rebaixar para painel.
- Queda que nenhum alerta pegou: criar o alerta que faltou e registrar no postmortem.

## Fontes
- [Monitoring Distributed Systems, sintomas e causas](https://sre.google/sre-book/monitoring-distributed-systems/)
