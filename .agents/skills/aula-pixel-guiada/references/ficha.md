# Ficha de uma aula

Origem conferida ___ · posição ___ · ação ensinada ___ · evidência de conclusão ___ · limites da adaptação ___. Mantenha referências privadas fora da entrega pública.

Dado ___, o aluno consegue ___ e confere o resultado por ___.

| Momento | O que já foi ensinado | Ação do aluno | Mudança que ele percebe |
|---|---|---|---|
| Demonstração | | | |
| Prática com ajuda | | | |
| Erro e recuperação | | | |
| Caso novo sem pista | | | |

- Qual erro revela uma interpretação plausível? Como o aluno pode corrigi-lo?
- Qual parte da cena precisa ser observada para resolver o caso novo?
- Fontes públicas, dados simulados e limites da demonstração. Guarde a proveniência privada separadamente.
- Para cada teste, registre ambiente, ação, resultado esperado e observado, evidência e lacunas. Separe previsão, teste automatizado e observação de aluno.

## Revisão da primeira visita

Abra a aula sem progresso salvo. Registre o objeto que a pessoa vê, o que já sabe antes do primeiro toque e o efeito desse toque. Recuse uma abertura que exija digitar, acertar ou conhecer um termo sem demonstração. Para cada ação avaliada no fim, indique a demonstração e a prática correspondentes. Confirme que é possível voltar à explicação.

## Passagem para a direção de arte

Entregue o texto de abertura, o objeto manipulável, o que pode variar, o que permanece constante, o sinal de cada resultado, o erro plausível, a recuperação e o critério de conclusão. Inclua o que precisa continuar visível sem animação. Deixe enquadramento, estilo e controles para a produção.

## Exemplo preenchido · O cartaz de ontem

**Objetivo.** Diante de duas tentativas de abrir um link, distinguir uma resposta HTTP de uma falha sem resposta registrada e apontar a evidência. Saber a causa exata de toda falha de rede fica fora desta aula.

**Abertura.** “Você e Nina cuidam do site do cinema. Hoje estreia o curta do Davi. Ele escreve ‘O link do cartaz parou de abrir. O site caiu?’” Primeira ação “Abrir o link do Davi”.

**Demonstração.** O navegador envia o pedido e recebe 404. Nina explica “Repara na volta. O servidor respondeu que não encontrou essa página. Vamos procurar o cartaz no mesmo site.” Apresente servidor como o programa que atende o pedido. O catálogo permite comparar /cartaz e /estreia. Ao abrir /estreia, exiba o cartaz e o 200 juntos.

**Experimento.** Repita /estreia sem conexão e sem cache na simulação. Preserve o endereço. Se o aluno trocar o caminho, mostre em que ponto o pedido parou e mantenha o histórico. Pista “Apareceu algum código desta vez?” Permita reconectar e repetir.

**Caso novo.** Duas pessoas relatam que o programa do festival não abre. Uma recebeu 404, a outra ficou sem resposta. Permita examinar os registros em qualquer ordem e escolher que endereço investigar primeiro por ter evidência de resposta. Inverta a ordem numa nova tentativa. Aceite a decisão fundamentada no código recebido. Ausência de resposta sozinha não identifica qual componente falhou.

**Fecho.** Davi recebe o endereço que abriu o cartaz. Para levar à Web real, compare na aba Rede do navegador duas requisições conhecidas do ambiente de teste. Identifique caminhos, códigos e limites da simulação.
