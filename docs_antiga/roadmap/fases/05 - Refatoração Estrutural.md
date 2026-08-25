# Fase 5 — Refatoração Estrutural (P2)

🔵 **Objetivo:** reduzir o custo de manutenção antes que os arquivos gigantes travem o desenvolvimento.

## Ações

1. Quebrar em subcomposables: `TelaLeituraScreen` (139 KB), `EpubLeituraScreen`, `InicioScreen`, `AdvancedSettingsScreen`, `InkNavGraph`.
2. Fatiar o god-object `LibraryRepository` (61 KB) em serviços por domínio (biblioteca, settings, estatísticas) — sem mudar comportamento.
3. Introduzir DI (Hilt) para desacoplar ViewModels dos repositórios e viabilizar mocks nos testes.
   > ⚠️ Cuidado com a regra: `CharacterCatalogRepository` deve permanecer instância única — o cache in-memory fica stale se o classifier usar instância separada.
4. Migrar Accompanist Pager → `androidx.compose.foundation.pager`.

## Entrega

Telas navegáveis, repositório testável, sem dependências deprecadas.
