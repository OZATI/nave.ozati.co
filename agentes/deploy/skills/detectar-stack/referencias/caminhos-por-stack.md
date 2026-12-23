# Caminho mais curto por stack

Cruze a stack (linha) com o que o cliente já usa. O caminho diz *o tipo* de deploy; os comandos exatos ficam em `deploy-minimo` ([comandos-por-plataforma.md](../../deploy-minimo/referencias/comandos-por-plataforma.md)).

| Stack | Caminho mais curto | O que o deploy precisa | Volta mais simples |
|---|---|---|---|
| Site estático (só HTML, CSS, JS) | Copiar os arquivos para a pasta pública | Pasta certa e acesso de envio | Copiar de novo a versão anterior |
| Site com build (Vite, Astro, Gatsby, CRA, Next exportado) | Rodar o build e copiar a pasta gerada | Comando de build e nome da pasta de saída (`dist/`, `build/`, `out/`) | Publicar o build anterior |
| Next.js, Nuxt, SvelteKit com servidor | Plataforma que entende o framework (Vercel, Netlify) ou Node no servidor | Build, start e variáveis de ambiente na plataforma | Rollback da plataforma |
| Node servidor (Express, Fastify, NestJS) | Instalar, build (se houver) e reiniciar o processo | Versão do Node, comando de start, gerenciador de processo | Voltar a versão e reiniciar |
| Python web (Django, Flask, FastAPI) | Instalar dependências e reiniciar o servidor de aplicação | Versão do Python, comando de start, migrações | Voltar a versão e reiniciar; migração pede cuidado |
| PHP (Laravel, Symfony) | Enviar código, `composer install` sem pacotes de desenvolvimento, limpar cache | Versão do PHP, pasta pública, migrações | Voltar a versão; migração pede cuidado |
| WordPress | Atualizar tema ou plugin pelo painel ou enviar só a pasta mudada | Backup do site e do banco antes | Restaurar o backup |
| Projeto com Dockerfile | Construir a imagem com etiqueta da versão e subir | Registro de imagens, etiqueta, `compose` se houver | Subir a etiqueta anterior |
| Esteira já existe (`.github/workflows`) | Usar a esteira: merge ou tag disparam o deploy | Saber o gatilho (branch, tag, manual) | Reverter o commit e deixar a esteira publicar |

## Regras do cruzamento
- Hospedagem que o cliente já paga vem primeiro. Trocar de hospedagem é decisão do Tech Lead e do dono.
- Esteira que já publica vem antes de qualquer comando manual.
- Se a stack tem banco de dados com migração, o deploy passa a ter duas voltas (código e dados): anote isso na ficha.
- Se nenhuma linha serve, a resposta é "caminho a definir com o Tech Lead".
