# O cartaz na cabine

Em `web-cartaz`, a pessoa cria uma página e testa o botão que revela o local da sessão. Em `web-ambiente`, os arquivos já estão prontos. O problema é descobrir qual programa recebe o pedido do navegador. Em `web-requisicao`, o aluno poderá investigar por que um servidor que respondeu não encontrou a página pedida.

## O que observar

Ao enviar o endereço de Nina ao celular do Davi, o pedido fica no próprio telefone. Ao abrir o mesmo endereço no computador, o cartaz das 19h aparece. A posição do pedido e a presença do servidor explicam a diferença. Os rótulos e a descrição do resultado também dão essa informação sem depender da animação.

Na cabine, o navegador começa na porta 3001. A pasta contém os arquivos, mas o programa está parado. Executar o programa altera o estado do computador. Ele atende na porta 3000. É possível parar, ligar e testar de novo. A prática fora da simulação permite conferir o comportamento com o servidor fornecido.

Na projeção, a posição do computador ligado ao projetor e os números das portas variam. A pessoa precisa consultar a identificação da tela, combinar aparelho e porta e conferir o horário. O outro computador também atende, mas mostra o rascunho das 18h. Alterar a porta invalida o resultado anterior. A conclusão só é enviada quando o cartaz correto vai para a praça.

## Verificação

- O teste [web.mjs](../tests/web.mjs) força o erro de porta, lê os números exibidos, abre o rascunho, verifica que a projeção está indisponível e recupera a prévia correta.
- No Chromium, foram exercitados toque, teclado, redução de movimento, fonte ampliada, recarga na cabine e conclusão em larguras de 320, 390 e 1280 px. O fundo calculado foi `#0a1830`, o texto `#eaf1fb` e o azul de destaque `#6cb8ff`.
- Ainda falta observar uma pessoa iniciante. Pergunte “Como você descobriu onde abrir o cartaz?” e registre qual pista orientou a escolha. Verifique se ela consegue explicar por que o computador da edição pode responder e ainda assim mostrar o horário errado.
