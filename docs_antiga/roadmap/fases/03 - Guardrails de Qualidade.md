# Fase 3 — Guardrails de Qualidade (P1)

🟡 **Objetivo:** impedir regressão silenciosa — hoje qualquer mudança pode quebrar tudo sem aviso.

## Ações

1. Criar `app/src/test/` e `app/src/androidTest/`. Cobrir os caminhos críticos: `SyncEngine` (diff preservando favoritos/progresso), migrações Room v2→v14, `PageExtractor` por formato, persistência de progresso, `CharacterMatcher` (falsos positivos de alias).
2. CI (GitHub Actions): `compileDebugKotlin` + testes + lint em cada PR.
3. Estabilizar `lintDebug` (OOM); adicionar ktlint/detekt como gate.

## Entrega

Pipeline verde obrigatório em PR; baseline de testes nos módulos frágeis.
