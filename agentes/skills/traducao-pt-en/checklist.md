# Checklist antes do PR de tradução

- [ ] Nenhum texto de interface escrito direto no código (busca por aspas em componentes e templates).
- [ ] `alt`, `aria-label`, `placeholder`, `title` e mensagens de erro traduzidos.
- [ ] Nenhuma frase montada por pedaços; variáveis com nome.
- [ ] Plural testado com 0, 1 e 2 nos dois idiomas.
- [ ] Datas, números e moeda pela API de formatação.
- [ ] API devolve código de erro; o cliente traduz.
- [ ] E-mails, push e PDFs no idioma salvo do usuário.
- [ ] Idioma de reserva definido; chave faltando não aparece crua para o usuário.
- [ ] Checagem de chaves no CI passando.
- [ ] Prints das telas em `pt-BR` e `en`; nada estourando o layout.
- [ ] Texto público revisado por pessoa fluente (nome no PR).
