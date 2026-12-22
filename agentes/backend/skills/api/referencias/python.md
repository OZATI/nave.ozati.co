# API em Python

O projeto manda: siga a estrutura e o executor de testes que já existem. Esta página só aponta o cliente de teste de cada framework, para o teste chamar a rota pela porta da frente.

## Cliente de teste por framework
| Framework | Cliente de teste | Documentação oficial |
|---|---|---|
| FastAPI | `TestClient` (`from fastapi.testclient import TestClient`), baseado no HTTPX | [Testing](https://fastapi.tiangolo.com/tutorial/testing/) |
| Django | `self.client` dentro de `TestCase` (classe `Client`) | [Testing tools](https://docs.djangoproject.com/en/stable/topics/testing/tools/) |
| Flask | `app.test_client()` | [Testing Flask Applications](https://flask.palletsprojects.com/en/stable/testing/) |

Projeto com Django REST Framework costuma ter o próprio cliente de teste; use o que os testes vizinhos já usam.

## Forma de um teste (FastAPI, ilustrativo)
```python
def test_cancelar_reserva_de_outra_pessoa_devolve_404(cliente, reserva_da_ana, token_do_bruno):
    resposta = cliente.post(
        f"/reservas/{reserva_da_ana.id}/cancelamento",
        json={"motivo": "teste"},
        headers={"Authorization": f"Bearer {token_do_bruno}"},
    )
    assert resposta.status_code == 404
    assert "motivo" not in resposta.text
```
- O nome do teste diz o comportamento, em português, como o projeto já faz.
- Os dados de teste (`reserva_da_ana`, `token_do_bruno`) vêm de *fixtures* do projeto; não crie dado em banco real.
- O valor esperado vem do contrato, não de rodar o código e copiar o que saiu.

## Onde costuma ficar cada coisa
- Rota: arquivo de rotas ou `views.py` do módulo.
- Regra de negócio: função ou serviço separado, que a rota chama e que pode ter teste próprio.
- Validação de entrada: o modelo da stack (Pydantic no FastAPI, serializer ou form no Django).
- Comando de teste: o que está em `pyproject.toml`, `Makefile` ou no workflow do CI. Sem nada, `pytest` na raiz.

## Rodar só o que importa enquanto trabalha
- `pytest caminho/do/teste.py -k cancelamento` roda os testes cujo nome casa com a expressão.
- `pytest --lf` roda de novo só os que falharam na última vez ([cache](https://docs.pytest.org/en/stable/how-to/cache.html)).
- Antes do PR, rode a suíte inteira.
