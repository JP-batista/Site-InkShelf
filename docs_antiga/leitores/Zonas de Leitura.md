# Zonas de Leitura

Mapa de toque customizável do [Leitor HQ](Leitor%20HQ.md): a tela do leitor é dividida numa grade invisível de 3×3, e cada uma das 9 zonas pode ser configurada para disparar uma ação diferente ao toque simples e outra ao toque longo — até 18 atribuições possíveis ao todo.

## Ações disponíveis por zona

Cada zona pode ser configurada para: nada, página anterior, próxima página, mostrar/ocultar interface, mostrar/ocultar miniaturas, marcar/desmarcar página (ver [Marcadores](Marcadores.md)), exportar página (ver [Exportação de Página](Exportação%20de%20Página.md)), abrir painel de cor, ir para o próximo arquivo, ir para o arquivo anterior, ir para a primeira página, ir para a última página, ampliar zoom, ou reduzir zoom.

## Configuração padrão

Sem nenhuma customização, o mapa padrão é:

```
[anterior] [ nada  ] [próximo]
[anterior] [tog. UI] [próximo]
[anterior] [ nada  ] [próximo]
```

Coluna esquerda inteira volta uma página, coluna direita inteira avança, centro-meio alterna a interface, e o restante não faz nada — a configuração mínima para navegar por toque nas bordas sem gestos de arrasto.

## Espelhamento automático em leitura direita-para-esquerda

Quando a direção de leitura está configurada como direita-para-esquerda (fluxo mangá) e a opção de inverter controles está ativa, o mapa de zonas é espelhado horizontalmente antes de ser aplicado: a coluna da esquerda e a da direita trocam de posição, mantendo a coluna central intacta. Isso é opcional — só ocorre com a combinação de fluxo RTL **e** essa opção ligada, não é um comportamento forçado sempre que o fluxo é RTL.

## Persistência e recuperação de falhas

O mapa configurado é salvo como JSON versionado nas configurações. Se o dado salvo estiver corrompido, incompleto ou de uma versão de formato incompatível, o app cai de volta ao mapa padrão automaticamente em vez de falhar.

## Onde é configurado

Tanto na tela de configurações de leitura quanto numa tela dedicada de edição de zonas.

## As mesmas ações, para as teclas de volume

O vocabulário de ações de zona é reaproveitado para um mapeamento à parte: tecla de volume para cima e tecla de volume para baixo podem cada uma ser atribuída a qualquer uma das mesmas ações — normalmente usadas para virar página sem precisar tocar na tela. Ver [Leitura](../interface/configuracoes/Leitura.md) na tela de configurações.
