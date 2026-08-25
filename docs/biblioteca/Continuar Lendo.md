# Continuar Lendo

Aba dedicada a arquivos com leitura em andamento — o caso de uso central do produto (ver [01 - Filosofia do Produto](../01%20-%20Filosofia%20do%20Produto.md)), separado da Biblioteca geral para não depender de lembrar em qual pasta o arquivo estava.

## Critério de inclusão

Um arquivo aparece em Continuar Lendo quando, ao mesmo tempo:

- tem página atual maior que zero (já foi aberto e avançou pelo menos uma página), e
- a página atual é menor que o total de páginas (ainda não chegou ao fim), e
- não está marcado como lido.

Um arquivo nunca aberto não aparece aqui (fica em "Não lidos" na Biblioteca); um arquivo concluído sai daqui assim que é marcado como lido, automaticamente ou pelo usuário. Arquivos ocultos nunca aparecem, mesmo que tenham progresso.

## Estrutura: lista plana, sem pastas

Diferente da Biblioteca e de Favoritos, esta aba não reflete a árvore de pastas — é uma lista única com todos os arquivos em progresso da biblioteca inteira, sem agrupamento por pasta de origem.

## Ordenação

A lista é ordenada alfabeticamente por nome, não por qual arquivo foi lido mais recentemente. Não há controle de ordenação nesta tela.

## Ações disponíveis

Um subconjunto das ações do menu de contexto da Biblioteca: marcar como lido/não lido, favoritar/desfavoritar, ocultar/mostrar, atualizar capa. Marcar como não lido aqui também zera o progresso de página do arquivo.

Progresso de leitura de itens Komga/Kavita sincroniza nos dois sentidos com o servidor conforme a leitura acontece (ver [Fontes Remotas](Fontes%20Remotas.md#progresso-de-leitura-bidirecional)). A ação de seleção múltipla ("marcar vários como lido/não lido" nesta tela) é uma exceção: fica só local, não sincroniza com o servidor — mesma decisão aplicada a qualquer ação em massa em qualquer tela do app.

## Modos de visualização

Mesmos modos disponíveis na Biblioteca (Grade/Lista), com a mesma configuração de colunas.
