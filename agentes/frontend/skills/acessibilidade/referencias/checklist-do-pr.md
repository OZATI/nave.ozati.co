# Checklist do PR

Só o que se confere **no código**. Contraste, cores e tamanho de toque foram decididos pelo UX na skill `acessibilidade-wcag`; aqui se confere que o código usa o que foi aprovado. Número entre parênteses: critério da WCAG 2.2.

## Página
- [ ] `<html lang="pt-BR">` (ou o idioma da página); trecho em outro idioma com `lang` próprio (3.1.1).
- [ ] `<title>` que diz o assunto da página, e muda em cada rota de aplicação de página única (2.4.2).
- [ ] Regiões com elementos de marcação (`header`, `nav`, `main`, `footer`) e um link "Pular para o conteúdo" quando há menu longo repetido (2.4.1).
- [ ] Títulos `h1` a `h6` na ordem das anotações do UX, sem usar título só para deixar a letra grande (1.3.1).
- [ ] `meta viewport` sem bloquear o zoom (sem `user-scalable=no`).

## Imagens e ícones
- [ ] Toda `<img>` tem `alt`: o texto do UX, ou `alt=""` quando é decorativa (1.1.1).
- [ ] Ícone decorativo em SVG com `aria-hidden="true"`.
- [ ] Imagem com `width` e `height` (evita pulo de layout; ver `desempenho-web`).

## Formulários
- [ ] Cada campo com `<label>` ligado (`for` e `id`, ou campo dentro do label); texto de exemplo não substitui rótulo (3.3.2).
- [ ] Grupos de opção com `<fieldset>` e `<legend>`.
- [ ] Mensagem de erro em texto, ligada ao campo com `aria-describedby`, e o campo marcado com `aria-invalid="true"` quando errado (3.3.1).
- [ ] `autocomplete` nos campos de dados da pessoa (nome, e-mail, CEP) (1.3.5).
- [ ] O envio com erro leva o foco ao primeiro campo errado ou a um resumo dos erros.

## Controles
- [ ] Ação é `<button>`; navegação é `<a href>`. Nada de `div` clicável (4.1.2).
- [ ] Botão só com ícone tem nome (`aria-label` ou texto escondido visualmente).
- [ ] Estado comunicado no código: `aria-expanded` em quem abre e fecha, `aria-pressed` em botão de alternar, `aria-current="page"` no item de menu atual.
- [ ] Componentes sem equivalente nativo (abas, menu, caixa de combinação) seguem o padrão do ARIA Authoring Practices Guide.

## Foco e teclado
- [ ] Nenhum `outline: none` sem substituto; foco estilizado com `:focus-visible` na cor aprovada (2.4.7).
- [ ] Ordem do código igual à ordem visual; sem `tabindex` maior que 0 (2.4.3).
- [ ] Modal: foco entra ao abrir, fica dentro enquanto aberto, `Esc` fecha, foco volta para quem abriu (`<dialog>` com `showModal()` ajuda) (2.1.2).
- [ ] Nada fica escondido atrás de barra fixa ao receber foco (2.4.11).

## Avisos e movimento
- [ ] Mensagem que aparece sem mudar de página ("Salvo", "3 resultados") anunciada com `role="status"` ou `aria-live="polite"` (4.1.3).
- [ ] Animação não essencial desligada ou suavizada em `@media (prefers-reduced-motion: reduce)`.
- [ ] Carrossel ou conteúdo que se move sozinho tem botão de pausar (2.2.2).
