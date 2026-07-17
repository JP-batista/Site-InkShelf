# Diagnóstico Técnico

O `DIAGNOSTICO.md` original foi escrito na v1.0.5. Este documento revalida cada item contra o código da v1.0.8 — é o estado real da dívida técnica, não um retrato congelado no tempo. Ver [Fases de execução](fases/) para o plano de resolução.

## ✅ Já resolvido desde o diagnóstico original

- `fallbackToDestructiveMigration()` — removido (não há mais ocorrência em `data/db/`).
- `sessionPersistenceScope.cancel()` — adicionado em `onCleared()` de `LeitorViewModel` e `EpubLeitorViewModel`.
- i18n — feita (era P2 #17: "textos hardcoded"). Regra ativa: todo texto novo vai para os 3 idiomas.
- `org.gradle.jvmargs` com heap 2g — ajustado (ajuda no OOM do lint).

## ❌ P0 de segurança ainda aberto (bloqueia release público)

| Item | Local | Status |
|---|---|---|
| Keystore + senhas hardcoded | `app/build.gradle.kts:23-26` | ❌ ainda exposto (`storePassword = "091920"`) |
| Caminho absoluto do `.jks` | `app/build.gradle.kts:23` | ❌ `C:/Users/jpedr/...` — build não portável |
| `.gitignore` não protege segredos | `.gitignore` | ❌ não ignora `*.jks` nem `keystore.properties` |
| WebView EPUB `allowUniversalAccessFromFileURLs = true` | `EpubLeituraScreen.kt:989,1313` | ❌ ainda `true` (agora em 2 lugares) |
| `allowBackup="true"` sem regras | `AndroidManifest.xml:16` | ❌ regras ainda em TODO |

## ⚠️ P1/P2 ainda pendentes

- **Sem testes** — `app/src/test` e `app/src/androidTest` continuam inexistentes.
- **Sem CI** — nenhum workflow em `.github`.
- **Sem DI** — nenhum Hilt/Koin/Dagger; ViewModels ainda instanciam repositórios direto.
- **Exceções silenciosas** — 78 `catch (_:)` contra apenas 15 `Log.e()`. Piorou em números absolutos.
- **Índices Room** — apenas 3 `@Index` no schema (era 0); `folderId`/`parentId`/favoritos ainda majoritariamente sem índice.
- **Busca sem FTS** — nenhuma entidade FTS4/FTS5; ainda `LIKE '%...%'`.
- **Build single-thread** — `org.gradle.workers.max=1` e `ksp.incremental=false` ainda presentes.
- **Arquivos gigantes** — pioraram: `TelaLeituraScreen.kt` 139 KB, `EpubLeituraScreen.kt` 85 KB, `InicioScreen.kt` 75 KB, `InkNavGraph.kt` 64 KB, `LibraryRepository.kt` 61 KB (god-object).
- **Cache sem limite automático** — só limpeza manual (verificar se mudou em `ReaderCacheStore`).
- **Accompanist Pager deprecado** — migração para `foundation.pager` pendente.

## 🐛 Bugs funcionais reportados (verificar quais persistem)

Trocar tema fecha o app · scroll da biblioteca reseta ao voltar de pasta · PDF lento após melhoria de qualidade · zoom sem inércia · histórico/estatísticas perdidos ao trocar pasta raiz · versão no "Sobre" às vezes fixa · encoding quebrado (mojibake) em textos.
