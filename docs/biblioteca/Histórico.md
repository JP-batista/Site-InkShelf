# Histórico

Registro de arquivos concluídos, com data e hora. É uma funcionalidade opt-in — desligada por padrão, ligada explicitamente pelo usuário (no onboarding ou depois em Configurações), consistente com a filosofia de não coletar nada automaticamente sem consentimento (ver [01 - Filosofia do Produto](../01%20-%20Filosofia%20do%20Produto.md)).

## Quando uma entrada é criada

Um registro é adicionado sempre que um arquivo é concluído durante a leitura, mas só se o Histórico estiver ativado no momento da conclusão — a funcionalidade desligada não acumula nada em segundo plano para usar depois se for ligada.

## Cada entrada é uma fotografia, não uma referência viva

Ao gravar uma entrada, o Histórico copia título, caminho da capa, nome da pasta de origem, número de páginas e o instante da conclusão — não guarda só o ID do arquivo para consultar depois. Isso significa que uma entrada de histórico continua íntegra mesmo que o arquivo original seja apagado, renomeado ou movido para outra pasta depois; ela é um retrato do momento da conclusão, não um espelho do estado atual do arquivo.

Reler e concluir o mesmo arquivo novamente cria uma nova entrada, sem substituir a anterior — o histórico pode ter mais de um registro para o mesmo arquivo.

## Gerenciamento

Cada entrada pode ser removida individualmente, ou o histórico inteiro pode ser limpo de uma vez (com confirmação antes de apagar).
