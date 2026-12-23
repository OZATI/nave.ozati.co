# Integração em Python

## Ler a chave
```python
import os

FRETE_API_KEY = os.environ["FRETE_API_KEY"]          # falta a variável: erro na partida, que é o que queremos
FRETE_API_URL = os.environ.get("FRETE_API_URL", "")  # .get só para o que é opcional de verdade
```
- `os.environ` e `os.getenv` estão na [documentação do módulo os](https://docs.python.org/3/library/os.html).
- Se o projeto carrega o `.env` com uma biblioteca (python-dotenv, configurações do Django, `BaseSettings` do Pydantic), use a mesma; o código continua lendo pelo nome.
- Nunca dê `print` ou log no valor. Para conferir que carregou, registre só "FRETE_API_KEY carregada: sim".

## Tempo limite
| Biblioteca | Comportamento sem configurar | O que fazer |
|---|---|---|
| requests | Não tem tempo limite: a documentação avisa que, sem `timeout`, a chamada pode ficar parada | Passar `timeout=` em toda chamada |
| HTTPX | Tem tempo limite padrão (5 segundos, pela documentação) | Ajustar ao que a tela aguenta, explícito no código |

Fontes: [requests, Advanced Usage, Timeouts](https://requests.readthedocs.io/en/latest/user/advanced/) e [HTTPX, Timeouts](https://www.python-httpx.org/advanced/timeouts/).

## Simular o serviço no teste
- Simule na borda do **nosso** módulo de integração (ex.: `frete.cotar()`), não dentro da biblioteca HTTP.
- `unittest.mock.patch` serve para trocar a função do módulo no teste ([unittest.mock](https://docs.python.org/3/library/unittest.mock.html)). Se o projeto já usa outra ferramenta para simular HTTP, siga o projeto.
- A resposta simulada copia a forma da documentação oficial do serviço, não a imaginação. Simulação que se comporta diferente do serviço real esconde erro: confira com uma chamada no modo de teste.

## Esqueleto do módulo isolado (ilustrativo)
```python
class FreteIndisponivel(Exception):
    """O serviço de frete não respondeu a tempo ou respondeu com erro."""

def cotar(cep_destino: str, peso_gramas: int) -> list[dict]:
    """Única função que o resto do sistema chama para cotar frete."""
    ...  # chamada HTTP com timeout, nova tentativa só onde é seguro, validação da resposta
```
