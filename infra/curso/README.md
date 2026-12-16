# Contas na sua instalação

O site funciona sem API por padrão. Para oferecer contas, use seu próprio PostgreSQL, domínio e segredos. No modo com contas, as três primeiras aulas de cada trilha, a feira e os pilotos ficam abertos. A API valida a sessão para entregar as aulas e registra dez moedas por conclusão única. O código e os roteiros continuam públicos.

## Desenvolvimento

Depois de `npm ci`, use Docker Compose e Node 24 ou superior. Na raiz, crie um arquivo local `.env` ignorado pelo Git. Gere uma senha com `openssl rand -hex 24` e substitua as duas ocorrências de SENHA.

```dotenv
COURSE_DB_PASSWORD=SENHA
DATABASE_URL=postgres://curso:SENHA@127.0.0.1:55431/curso
COURSE_ORIGIN=http://127.0.0.1:4321
PUBLIC_CURSO_CONTAS=1
```

```sh
docker compose -p curso-local --env-file .env -f infra/curso/compose.yaml -f infra/curso/compose.dev.yaml up -d --wait postgres
node --env-file=.env apps/api/src/cli.js migrate
node --env-file=.env apps/api/src/server.js
```

Em outro terminal, rode `npm run dev -- --host 127.0.0.1`. Abra http://127.0.0.1:4321/curso/conta/ e crie uma conta. A origem deve coincidir inclusive na porta. Para habilitar o painel, execute `node --env-file=.env apps/api/src/cli.js admin:grant USUARIO`. O painel em `/curso/painel/` mostra totais por aula.

Use uma base descartável para testar. Defina `COURSE_TEST_DATABASE_URL` e rode `npm run test:api`. O teste de integração usa contas sintéticas. Com o Playwright instalado e o site conectado a essa base, rode `ORIGIN=http://127.0.0.1:4321 node tests/contas.mjs`. Os outros testes de navegador usam o modo sem API.

## Publicação

No servidor, defina `COURSE_ORIGIN` com a origem HTTPS do site, sem barra final, e uma nova `COURSE_DB_PASSWORD`. Mantenha o arquivo fora do repositório. Use um projeto Compose exclusivo e o mesmo nome em todas as atualizações. Faça e teste backups antes de migrar bases existentes.

```sh
docker compose -p meu-curso --env-file /etc/meu-curso.env -f infra/curso/compose.yaml up -d --wait postgres
docker compose -p meu-curso --env-file /etc/meu-curso.env -f infra/curso/compose.yaml build api
docker compose -p meu-curso --env-file /etc/meu-curso.env -f infra/curso/compose.yaml run --rm api node apps/api/src/cli.js migrate
docker compose -p meu-curso --env-file /etc/meu-curso.env -f infra/curso/compose.yaml up -d --wait api
```

Encaminhe apenas `/api/curso/v1/` por um proxy HTTPS até `127.0.0.1:4311`. Preserve o caminho, Origin e cookies. Se usar `COURSE_TRUST_PROXY`, limite-o aos proxies confiáveis. Só configure `COURSE_EXTRA_ORIGINS` para sites seus que compartilhem as mesmas contas, com origens exatas separadas por vírgulas.

No build do site, use `PUBLIC_CURSO_CONTAS=1` e `PUBLIC_SITE_URL` igual à origem pública do site. Na Vercel, configure também `COURSE_API_ORIGIN` com a origem HTTPS da sua API sem caminho nem barra final. Em outro provedor, configure o mesmo encaminhamento de [vercel.ts](../../vercel.ts). O navegador deve acessar a API pelo domínio do site. Confira `/api/curso/v1/health`, cadastro, login, tentativa de salvar duas vezes, retomada e saída.

Cada origem tem cookies e armazenamento próprios. Para migrar conclusões locais, entre na conta no mesmo navegador e domínio onde estudou e escolha **Guardar conclusões deste navegador**. A importação leva também o bônus da feira e os tempos de recarga associados à conclusão. Rascunhos de atividades continuam no dispositivo.

## Login opcional com Google

Crie um cliente OAuth para aplicativo da Web em um projeto próprio, adicione a origem JavaScript exata da instalação e configure o público, a página inicial e a política de privacidade. Ajuste os dados de contato e a política à sua instalação antes de publicar. Consulte os guias do Google sobre [configuração](https://developers.google.com/identity/gsi/web/guides/get-google-api-clientid) e [validação](https://developers.google.com/identity/gsi/web/guides/verify-google-id-token).

Defina `COURSE_GOOGLE_CLIENT_ID` na API com o ID público do cliente. O botão usa o fluxo de credencial em pop-up. O segredo OAuth não é usado. Execute a migração e recrie a API. Sem o ID, o site conserva a entrada por senha e não carrega o script do Google.

O primeiro acesso pelo Google cria uma conta de aluno com nome aleatório. Para manter uma conta existente, entre com a senha, escolha **Vincular minha conta Google**, confirme a senha do curso e selecione o Google. Cada identidade pode estar vinculada a uma única conta. O vínculo usa o campo `sub` verificado. O curso não usa nomes ou endereços de e-mail para unir contas.

Para testar com dados fictícios, compile com contas, sirva a pasta `dist` localmente e execute `node tests/google.mjs` com `ORIGIN` e `COURSE_TEST_DATABASE_URL` apontando para o site local e um banco descartável. O teste usa uma chave efêmera e substitui o botão somente no navegador de teste.
