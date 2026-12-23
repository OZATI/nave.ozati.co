# Modelo de relato

O modelo de issue "Erro" da skill `github-estrutura` tem três campos. O relato completo cabe neles assim:

| Campo do modelo | O que escrever |
|---|---|
| **Título** | Até umas 10 palavras: onde, ação e efeito. Ex.: "Busca de pedidos ignora filtro de data no celular" |
| **O que aconteceu** | Obtido, depois esperado, depois frequência, gravidade, prova e palpites (modelo abaixo) |
| **Como reproduzir** | Ponto de partida e passos numerados, um clique ou digitação por linha |
| **Onde (navegador, aparelho, versão)** | Navegador e versão, sistema, computador ou celular, ambiente (teste, homologação), commit ou versão do sistema |

## Texto para "O que aconteceu"
```markdown
**Obtido:** <o que a tela ou o sistema fez, com a mensagem de erro copiada como texto>
**Esperado:** <o que deveria fazer, citando o critério de aceite ou a regra>
**Frequência:** sempre | às vezes (X de Y tentativas) | aconteceu uma vez
**Gravidade:** crítica | alta | média | baixa (ver gravidade.md)
**Prova:** <print, vídeo ou log, já mascarados>
**Onde não acontece:** <outro navegador, outro usuário, outro dado, se testou>

### Palpites (não confirmados)
- <ex.: parece faltar trava contra envio duplo no botão>

### Teste que pegaria isto
- <camada e o que confere, ex.: teste de API que envia o mesmo cadastro duas vezes e espera um só registro>

Achado em: <PR, tarefa ou teste-tela de origem>
```

## Texto para "Como reproduzir"
```markdown
Ponto de partida: logado como <papel> no ambiente de teste, na tela <nome>.
1. <ação>
2. <ação>
3. <ação> → o erro aparece aqui
```

## Conferência antes de enviar
- [ ] Repeti os passos lendo só o relato, e o erro aconteceu.
- [ ] Um erro só neste relato.
- [ ] Fatos e palpites separados.
- [ ] Mensagem de erro em texto, não só no print.
- [ ] Nenhum dado pessoal real, senha, token ou chave no texto, no print ou no log.
- [ ] Busquei duplicado.

## Boas práticas que vêm das diretrizes da Mozilla
- Passos precisos o bastante para outra pessoa seguir sem adivinhar.
- Dizer se acontece sempre, às vezes ou nunca mais.
- Um caso reduzido (o mínimo que ainda mostra o erro) acelera o conserto.
- Se o erro é novo, dizer desde quando: a última versão em que funcionava ajuda a achar a mudança que quebrou.

Fonte: [Mozilla, Bug Writing Guidelines](https://bugzilla.mozilla.org/page.cgi?id=bug-writing.html), conferida em 12/12/2026.
