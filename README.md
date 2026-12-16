# Curso aberto do iandrade

[Experimentar sem cadastro](https://iandrade-curso-aberto.vercel.app/curso/aulas/ia-missao/) · [Sugerir uma melhoria](https://github.com/iandrade-dev/curso-aberto/issues/new) · [Contribuir](#como-contribuir)

77 aulas em português brasileiro sobre Vídeo, Produção, Web e Código com IA. No site oficial, as três primeiras aulas de cada trilha, a feira e os pilotos são livres. O progresso de visitante fica no navegador. Para continuar, [entre na conta gratuita](https://iandrade-curso-aberto.vercel.app/curso/conta/) com Google ou com o mesmo usuário e senha do curso original. Quem já tem uma conta pode entrar por senha e escolher **Vincular minha conta Google** para preservar o progresso. Você pode importar conclusões deste navegador e retomar em outro dispositivo.

Ao clonar, todas as aulas funcionam com progresso local. Para hospedar sua própria plataforma com contas, siga o [guia de instalação da API e do banco](infra/curso/README.md).

Experimente [investigar a taxa de cliques da Bia](https://iandrade-curso-aberto.vercel.app/curso/aulas/tube-analytics/), [corrigir uma legenda e baixar o SRT](https://iandrade-curso-aberto.vercel.app/curso/aulas/tube-escala/) ou [acompanhar uma requisição HTTP](https://iandrade-curso-aberto.vercel.app/curso/ponte/).

## Cinema na Praça

A [trilha Web](https://iandrade-curso-aberto.vercel.app/curso/#trilha-web) tem nove módulos e 37 aulas. A primeira sessão vai da pasta do projeto ao site publicado. A segunda inclui acesso por teclado, programação da bilheteria, leitura de JSON, persistência local, testes, consultas SQL e recuperação de uma reserva. A [API de exemplo](public/curso/kit/bilheteria.mjs) roda em uma única máquina com Node.js e mantém os dados em memória até encerrar o programa.

Consulte o [roteiro das quatro trilhas](docs/grade.md). As experiências do cinema estão em [src/curso/praca](src/curso/praca). Para adicionar uma, registre o roteiro no catálogo com o formato `praca`, associe seu ID em [index.ts](src/curso/praca/index.ts) e inclua a sequência de teste em [tests/praca.mjs](tests/praca.mjs).

## Rodar no computador

Use Node.js 24 e npm. Nenhuma chave de API ou banco é necessário.

```sh
git clone https://github.com/iandrade-dev/curso-aberto.git
cd curso-aberto
npm ci
npm run dev
```

Abra o endereço indicado pelo Astro. Para conferir o projeto, execute `npm test` e `npm run build`. Para testar as rotas no Chromium, instale Playwright com `npm install --no-save --package-lock=false playwright` e `npx playwright install chromium`. Com o site rodando, execute `node tests/navegador.mjs`. Execute também `node tests/labs.mjs` para percorrer os experimentos e `node tests/web.mjs` para o projeto do cinema e `node tests/praca.mjs` para os fundamentos e a segunda sessão. Use `node tests/gestos.mjs` para os controles no quadro e `node tests/grade.mjs` para a retomada e a busca. Use a variável `ORIGIN` para escolher outra origem.

## Como contribuir

Ao estudar, use **Sugerir melhoria** no topo da aula. Informe onde travou, o que tentou e qual resultado esperava. Evite expor dados pessoais nas capturas.

Para enviar código ou conteúdo, faça um fork, crie uma branch e abra uma pull request. Conte o que mudou para o aluno e como você verificou. Os testes automáticos rodam nas propostas. A equipe revisa a mudança antes da publicação.

| Quero melhorar | Por onde começar |
|---|---|
| Textos, fontes e práticas | [Catálogo](src/data/curso-aulas.json) e [ordem das trilhas](src/data/curso.ts) |
| Experimentos em duas rodadas | [Roteiros, controles e arte](src/curso/labs) e [testes de cada pedido](tests/labs.mjs) |
| Cinema na Praça | [Ensaios](src/scripts/sala-web.ts), [projeto](src/scripts/projeto-web.ts) e [testes](tests/web.mjs) |
| Cenas e controles | [Componentes](src/components/curso), [cenas](src/curso) e [seleção da prática](src/scripts/curso-leitura.ts) |
| Aula de análise da Bia | [Roteiro e dados](src/curso/cliques) e [interação](src/scripts/relatorio-cliques.ts) |
| Entrega de legenda | [Cena](src/components/curso/Entrega.astro) e [lógica](src/curso/entrega.ts) |
| Didática da criação de aulas | [aula-pixel-guiada](.agents/skills/aula-pixel-guiada/SKILL.md) |
| Pixel art, movimento e usabilidade | [aula-ux-gamificada](.agents/skills/aula-ux-gamificada/SKILL.md) |

Contribua com material autoral ou compatível e indique as fontes. Ao enviar uma contribuição, concorde com as [licenças de cada tipo de material](CONTEUDO.md). O código e as skills usam MIT. As aulas e a arte autoral usam CC BY 4.0.
