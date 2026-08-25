# Sequência e Métricas

**Regra de ouro:** não abrir a fase N+1 de produto enquanto a [Fase 1 — Segurança](fases/01%20-%20Segurança.md) estiver aberta. Hoje o app não pode ser publicado com segurança.

## Sequência recomendada

| Prioridade | Fases | Foco |
|---|---|---|
| Imediato | [Fase 1](fases/01%20-%20Segurança.md) | Segurança / release-readiness |
| Curto prazo | [Fase 2](fases/02%20-%20Observabilidade.md) – [Fase 3](fases/03%20-%20Guardrails%20de%20Qualidade.md) | Observabilidade + testes/CI |
| Médio prazo | [Fase 4](fases/04%20-%20Performance%20e%20Banco.md) – [Fase 5](fases/05%20-%20Refatoração%20Estrutural.md) | Performance + refatoração |
| Contínuo | [Fase 6](fases/06%20-%20Finalizar%20Features%20em%20Andamento.md) – [Fase 7](fases/07%20-%20Backlog%20de%20Produto.md) | Produto |

## Indicadores de saúde a acompanhar

- `catch (_:)` sem log: 78 → 0 nos caminhos críticos.
- Cobertura de testes: 0% → baseline em `SyncEngine`/migrações/`PageExtractor`.
- Segredos no repo: presentes → nenhum.
- Maior arquivo Kotlin: 139 KB → < 40 KB.
- `@Index` no schema: 3 → cobrindo todas as colunas de filtro/join.

## Vigência

Este roadmap deve ser revisado a cada release. O `DIAGNOSTICO.md` (v1.0.5) permanece como referência histórica; [Diagnóstico Técnico](Diagnóstico%20Técnico.md) é o plano vivo, revalidado contra o código atual.
