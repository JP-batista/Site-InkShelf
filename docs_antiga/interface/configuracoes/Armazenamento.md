# Armazenamento

Visão e controle do espaço em disco usado pelo cache do app (capas, páginas extraídas, arquivos de leitura reaproveitáveis — ver [Sistema de Capas](../../biblioteca/Sistema%20de%20Capas.md) e a arquitetura do leitor).

## Medidor de uso

Uma barra de progresso mostra o espaço usado em relação a um limite configurável, com detalhamento por categoria (capas, páginas, total).

## Limite de cache com remoção automática

O usuário pode definir um limite de armazenamento (padrão: 2 GB) ou deixar sem limite. Quando um limite está ativo, o app aplica remoção automática por LRU (menos recentemente lido primeiro) só sobre o cache do leitor — páginas extraídas e arquivos de leitura reaproveitáveis — sempre que o total de armazenamento do app ultrapassa o limite configurado. Capas, banco de dados e configurações não são removidos por essa política (não fazem parte do cache reaproveitável do leitor), mas o cálculo do limite já desconta esse espaço não-removível do orçamento, então o número mostrado na tela reflete o consumo total real, não só a parte que pode ser reduzida automaticamente.

## Ações de limpeza manual

Três ações destrutivas, cada uma com confirmação: limpar apenas capas, limpar apenas páginas extraídas, ou limpar todo o cache de uma vez.

## Redefinir configurações

Uma ação separada, também com confirmação, que restaura todas as preferências do app para os valores padrão — diferente das ações de limpeza de cache, essa não apaga nenhum arquivo, só as configurações salvas.
