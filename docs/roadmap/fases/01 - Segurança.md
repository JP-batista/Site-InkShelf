# Fase 1 — Segurança e Release-readiness (P0)

🔴 Bloqueia qualquer publicação. Ordem por risco/dependência: segurança primeiro, depois guardrails, depois produto — ver [Sequência e Métricas](../Sequência%20e%20Métricas.md).

**Objetivo:** o repositório deixar de vazar segredos e o app parar de expor superfícies perigosas.

## Ações

1. Gerar novo keystore, rotacionar senha, revogar o atual (o `091920` já está no histórico Git — considerar comprometido).
2. Mover assinatura para `keystore.properties` local + variáveis de ambiente; remover caminho absoluto do `build.gradle.kts`.
3. `.gitignore`: bloquear `*.jks`, `keystore.properties`. Remover os segredos do histórico (`git filter-repo`/BFG) se o repo for público.
4. WebView EPUB: `allowUniversalAccessFromFileURLs = false`; servir conteúdo via `WebViewAssetLoader`/data URI; adicionar CSP.
5. `AndroidManifest`: definir regras explícitas de backup (`data_extraction_rules.xml`, `backup_rules.xml`) ou `allowBackup="false"`.

## Entrega

Nenhum segredo versionado, build portável, EPUB sem XSS via `file://`.

Ver estado detalhado de cada item em [Diagnóstico Técnico](../Diagnóstico%20Técnico.md#-p0-de-segurança-ainda-aberto-bloqueia-release-público).
