# Histórico do Projeto

Como o InkShelf evoluiu do primeiro commit ao estado atual, em ~7 grandes ondas. Cada onda entregou valor real, mas a dívida técnica de segurança e qualidade nunca foi paga — ver [Diagnóstico Técnico](Diagnóstico%20Técnico.md) para o estado atual dessa dívida.

## Onda 0 — Fundação (commits `e60ab6d` → `4981bac`)

- Initial commit, estilização inicial, correção das barras do sistema, fontes customizadas.
- Compose Navigation + primeiros ViewModels (ainda com mocks).
- Room adicionado; ViewModels migrados de mocks para `LibraryRepository`.
- Base MVVM + Compose + Room sem DI estabelecida — decisão que ecoa até hoje.

## Onda 1 — Biblioteca e Leitura (commits `90d31f2` → `bcc4245`)

- Acesso a pastas via SAF, extração de capas CBZ/ZIP → CBR → PDF → capas de pasta.
- Primeiro leitor funcional; correção de bordas no zoom.
- Rebranding de pacote: `com.example.inkshelf` → `com.jotape.inkshelf`.

## Onda 2 — Formatos e Cache

- Suporte real a RAR4 (junrar), RAR5 (7-Zip-JBinding), PDF (`PdfRenderer`).
- EPUB por caminho separado (`EpubExtractor` + WebView).
- `ReaderCacheStore` (cache em disco de páginas/arquivos/epub).

## Onda 3 — Personalização visual

- 8 presets de tema, densidade, escala de fonte, tamanho de card, espaçamento, cantos, animações.
- `InterfacePreferences` + `CompositionLocal` (`LocalInkTheme`, `LocalInterfacePreferences`).
- Troca de ícone do launcher via `AppIconManager` (introduziu o bug "trocar tema fecha o app").

## Onda 4 — Dados de uso (Histórico, Estatísticas, Notificações)

- `reading_history`, `daily_statistics`, `reading_sessions` (migrações Room v3→v6).
- Notificações com WorkManager (retomar leitura, próximo arquivo).
- Exportar banco de dados; estatísticas; remover item do histórico.

## Onda 5 — Polimento de UX

- Skeletons de carregamento, novo card hero, novos cards de pasta, modal de itens.
- Melhorias de transições de tela, contador "X itens" abrangente, otimização da tela de leitura.
- Documentação das telas (`docs/`).

## Onda 6 — Onboarding + Internacionalização

- Onboarding inicial (flag em SharedPreferences, fora do Room — sobrevive a limpezas internas).
- i18n PT/EN/ES completa (`values/`, `values-en/`, `values-es/`) — infra + todas as telas migradas.

## Onda 7 — Descoberta e Organização (em andamento agora)

- Snapshots / Bibliotecas salvas (`data/snapshot/`, DB de registro próprio).
- Marcadores por página (`BookmarkEntity`, `MarcadoresScreen`).
- Classificação por Personagens / Editoras / Equipes via API externa (`data/character/`) — marcada como experimental / em desenvolvimento. Introduziu a primeira chamada de rede do app e a permissão `INTERNET`.
- Novas telas: `SearchScreen` (estado vazio novo), hubs de Personagem/Editora/Equipe, `AdvancedSettingsScreen`, settings modularizadas.
- Banco saltou de v6 → v14 (bookmarks, tags de personagem/equipe, cache de paginação de capítulo).
