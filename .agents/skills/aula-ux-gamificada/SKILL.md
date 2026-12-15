---
name: aula-ux-gamificada
description: Projete, implemente ou revise direção de arte, pixel art, animações, controles e UX gamificada de uma aula interativa. Use para transformar roteiro em cena jogável, corrigir atrito no celular ou dar sentido visual à prática. Para planejar currículo ou escrever uma aula sem interface, use aula-pixel-guiada.
---

# Desenhar uma experiência jogável

Extraia do roteiro ou da tela atual o objetivo, a primeira ação, o objeto que muda, a evidência de sucesso e um erro recuperável. Se faltarem, derive do contexto e declare a hipótese relevante. Para uma aula completa, combine com aula-pixel-guiada quando disponível. Para um ajuste visual preserve a didática aprovada. Se pediram implementação, entregue o fluxo funcionando.

## Dirija o olhar

Inspecione a rota, os tokens, fontes, ativos, componentes e a tela vizinha. Preserve identidade, rotas, progresso e acesso. Escolha um motivo visual do próprio assunto e esboce mentalmente a abertura, o momento da decisão e a consequência. Em cada um, identifique o primeiro ponto que o olhar encontra, a ação disponível e o que precisa ficar legível depois dela.

- Na abertura, situe a pessoa com uma imagem e um motivo para agir. Dê destaque à primeira ação útil. Deixe opções avançadas para quando houver algo a comparar. Permita retornar sem refazer a introdução.
- Mantenha a informação decisiva perto do objeto e do controle. No celular, reenquadre a cena para manter causa e efeito juntos. Não reduza uma tela de desktop inteira até caber. Tire instruções essenciais de tooltips e painéis escondidos.
- Em pixel art, desenhe na grade com silhuetas distintas, iluminação coerente e camadas de profundidade. Separe fundo, objetos manipuláveis, efeitos e texto. Teste a escala e a nitidez no aparelho. Use texto de interface legível fora do bitmap. Reserve contraste e movimento mais fortes para a pista relevante.
- Faça uma revisão sem acabamento. Se remover a cena e deixar só os botões preserva toda a tarefa, coloque a evidência no objeto. Ofereça representação acessível equivalente.

## Faça a ação ensinar

Use o [guia de direção e estados](references/direcao.md) para escolher a mecânica. Os comandos devem nomear ações que o aluno reconheceria no mundo real. A metáfora pode mostrar o efeito. Dê liberdade para comparar, desfazer, repetir e investigar por outra ordem. Mostre o que ficou diferente da última tentativa.

Modele o estado antes de animar. Para cada evento, defina começo, alteração, fim e interrupções possíveis. Derive desenho, resultado, histórico e anúncio acessível da mesma fonte. Se o tempo altera a decisão, ofereça pausa ou avanço manual por eventos com a mesma oportunidade de decidir. Preserve a evidência após o movimento. Evite prender a pessoa em transições obrigatórias.

Faça o progresso corresponder a algo aprendido ou produzido. Revele novas ferramentas quando resolvem uma necessidade. Torne o erro informativo e barato de corrigir. Se houver moedas, conquistas ou vidas, confira o comportamento da conta e evite recompensar cliques vazios ou penalizar exploração. Dê ao resultado final um uso na história.

## Produza e verifique

Use a tecnologia do projeto e recursos originais ou autorizados. Se pediram só direção, entregue enquadramentos, textos finais, estados, gestos e critérios de teste específicos. Se pediram a aula, incorpore essas decisões ao código e percorra o [roteiro de inspeção](references/inspecao.md) no navegador. Registre o que mudou, evidências e limitações. Não declare sucesso pedagógico com base em capturas ou testes automatizados.
