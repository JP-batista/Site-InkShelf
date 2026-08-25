# Fase 4 — Performance e Banco (P1/P2)

🟢 **Objetivo:** manter fluidez conforme a biblioteca cresce.

## Ações

1. Adicionar `@Index` nas colunas quentes: `files.folderId`, `files.isFavorite`, `files.isHidden`, `folders.parentId`, `daily_statistics.dayKey`, além das tabelas novas de tags (`fileId`, `characterId`, `teamId`) — via migration v14→v15.
2. Migrar busca para FTS5 (nome, título/série/autor ComicInfo) — beneficia direto a nova `SearchScreen`.
3. Resolver PDF lento pós-melhoria de qualidade (pré-decode/pré-carregamento configurável no leitor).
4. Zoom com inércia (fling) no `ZoomableBox`.
5. Ajustar `gradle.properties` (remover `workers.max=1` e `ksp.incremental=false`) para build paralelo.

## Entrega

Busca instantânea, leitura fluida, build mais rápido.
