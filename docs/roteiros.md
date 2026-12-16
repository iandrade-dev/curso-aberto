# Roteiros e critérios de conclusão

As 53 aulas revisadas mantêm os identificadores da grade. O campo `roteirizada` seleciona a experiência principal. O caderno usa `?modo=texto` e o laboratório complementar usa `?modo=oficina`. Os links de estudo estão em `sources` no catálogo de aulas. As situações, números dos exercícios e personagens foram criados para o curso.

## Materiais consultados

- Web, 25 aulas. Os trechos disponíveis das legendas dos seis primeiros dias e os guias de ambiente embasam a sequência sobre repositório, terminal, ambiente, comunicação e Git. O registro da página inicial estava incompleto e não havia legenda de instalação no Windows. A prática do cinema amplia o percurso com HTML, CSS, formulários, reserva, testes e publicação, apoiada na documentação indicada em cada aula.
- Vídeo, 15 aulas. As notas de estudo de produção de canais orientam pauta, promessa, montagem, distribuição e leitura de audiência. A série da ponte de papel trabalha com dados simulados. A documentação do YouTube serve para conferir as opções da plataforma.
- Produção, 6 aulas. O caderno ilustrado de oficina orienta a passagem da referência para planos, faixas, renderização e piloto. O manual do Kdenlive detalha como repetir o trabalho no editor.
- IA, 7 aulas. Os sete roteiros de oficina orientam a definição da mudança, ambiente, memória, ferramentas, diagnóstico de desempenho, regressão e entrega. O orçamento de partículas é um modelo didático.

## Evidências

Em Web, a primeira aula começa com o cartaz das 18h. A demonstração ensina a editar, registrar e rever uma mudança. A prática liga o perfil ao projeto. Só depois o aluno recebe o caso de Bia. A verificação automática em `tests/cabine.mjs` percorre a primeira visita, o erro, a recuperação e a conclusão sem digitar. Os nomes e horários aparecem como texto HTML sobre o desenho.

A primeira rodada deixa o aluno experimentar e desfazer. A segunda troca o pedido e os dados. A conclusão depende do estado produzido. O primeiro jogo de IA tem percurso próprio.

| Tarefa | Evidência observável |
| --- | --- |
| Recuperar o cartaz | Dois registros de mudança e endereço que inclui perfil e projeto |
| Preparar o commit | Hora correta no remoto e notas fora do histórico |
| Sincronizar voz | Fim da primeira fala e entrada da segunda no mesmo instante |
| Medir alcance | Taxa por origem e total calculado a partir das impressões |
| Manter continuidade | Posição horizontal preservada e deslocamento vertical previsto |
| Renderizar | Dimensões do arquivo e legenda fora da área dos controles |
| Validar a feira | Número da mesa exibida após o clique |
| Proteger a confirmação | Mensagem legível no teste com movimento reduzido e limite de custo respeitado |

## Verificação

Em uma compilação local sem contas, sirva dist e defina ORIGIN para o endereço do servidor. Com Playwright disponível, execute `node tests/roteiros.mjs` para as duas rodadas e `node tests/navegador.mjs` para o percurso da feira e os laboratórios. Com contas habilitadas, use `tests/visitante.mjs` para a fronteira de acesso. Os testes de contas precisam de ambiente e banco descartáveis.

Para observar iniciantes, entregue o primeiro pedido sem instruções adicionais. Registre a primeira ação, o sinal que a pessoa usa para corrigir o erro e se ela consegue resolver o segundo caso explicando a decisão. A automação de navegador não avalia essa compreensão.
