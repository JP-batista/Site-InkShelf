> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Isolamento de Dados

Como uma [Biblioteca Salva](Bibliotecas%20Salvas.md) consegue ser uma cópia de verdade, fisicamente separada do banco principal — não uma view, não um filtro, não uma referência.

## Três bancos de dados distintos coexistem

1. **`inkshelf.db`** — o banco ao vivo, único, normal.
2. **Um `snapshot_{id}.db` por biblioteca salva** — uma cópia binária completa e independente do arquivo de banco, cada uma sob seu próprio nome de arquivo. A mesma classe de banco (o mesmo schema Room usado pelo app inteiro) é reaberta apontando para esse arquivo diferente — o código que lê/escreve dados não sabe nem precisa saber se está falando com o banco ao vivo ou com uma cópia congelada; é o mesmo schema, só um arquivo diferente. Essa capacidade de abrir múltiplas instâncias nomeadas do mesmo banco, cacheadas por nome, é uma característica geral da camada de banco do app (ver [Banco de Dados](../../arquitetura/Banco%20de%20Dados.md#arquivo-e-instanciação)) — Bibliotecas Salvas é quem a usa para esse fim.
3. **Um banco de registro separado** (`SnapshotRegistryDatabase`), à parte de tudo isso, guardando só a lista de quais bibliotecas salvas existem (nome, data de criação, qual arquivo de banco e qual pasta de capas cada uma usa) — não guarda nenhum dado da biblioteca em si, só os metadados para localizar cada cópia.

## Como a cópia é criada

1. O banco ao vivo recebe um checkpoint de WAL forçado (`PRAGMA wal_checkpoint(TRUNCATE)`) antes de qualquer cópia — isso grava tudo que ainda estava só no log de escrita para o arquivo principal do banco, para que a cópia seja autossuficiente sem precisar levar junto os arquivos auxiliares `-wal`/`-shm` do SQLite.
2. O arquivo `inkshelf.db` inteiro é copiado byte a byte para o novo `snapshot_{id}.db`.
3. Todas as capas referenciadas nessa cópia (de arquivos e de pastas) são copiadas para uma pasta de capas própria daquela biblioteca salva, e as colunas de caminho de capa **dentro da cópia** são reescritas para apontar para essa nova pasta — a partir daí a cópia não depende mais do cache de capas do app principal; se uma capa for limpa ou sobrescrita no app ao vivo depois, a biblioteca salva não é afetada.
4. Dentro da cópia (nunca no banco ao vivo), duas coisas são deliberadamente apagadas: a configuração de pasta raiz e o cache de paginação de capítulos de EPUB — sem pasta raiz configurada, um rescan dentro da biblioteca salva não teria nada para escanear; o cache de paginação é descartado por ser específico de sessão/viewport e não fazer sentido carregar como "histórico congelado".

Só depois de todos esses passos a biblioteca salva é registrada na lista (banco de registro).

## Por que isso garante isolamento de verdade

Como cada biblioteca salva é um arquivo de banco fisicamente distinto, com sua própria pasta de capas, não existe nenhum caminho de código pelo qual uma escrita dentro de uma biblioteca salva possa alcançar o banco ao vivo ou outra biblioteca salva — não é uma flag de "modo leitura" que poderia ter uma exceção esquecida em algum fluxo; é impossibilidade física, os dados simplesmente não estão no mesmo arquivo.

## Exportação

O mesmo mecanismo que copia o banco para criar uma biblioteca salva também serve para exportação (ação "Exportar banco de dados" em [Opções Avançadas](../Opções%20Avançadas.md)): o arquivo `.db` de qualquer uma das duas (banco ao vivo ou uma biblioteca salva específica) pode ser salvo pelo usuário via SAF, sozinho ou compactado num `.zip` junto com a pasta de capas correspondente, quando aplicável.
