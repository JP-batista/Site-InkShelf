# Fase 2 — Observabilidade e Estabilidade (P1)

🟠 **Objetivo:** conseguir enxergar falhas em campo antes de crescer mais.

## Ações

1. Padronizar logging: substituir os 78 `catch (_:)` por `catch (e) { Log.e(TAG, msg, e) }` nos caminhos de leitura/capa/cache/epub.
2. Política de cache com limite (LRU + limite configurável, ex. 500 MB) e limpeza automática em background.
3. Corrigir os bugs funcionais de maior impacto: trocar-tema-fecha-app, scroll da biblioteca ao voltar de pasta, histórico/estatísticas ao trocar pasta raiz.
4. Estabilizar a classificação por API (hoje experimental): degradação graciosa offline, rate/erro tratados, respeitar o opt-in desativado por padrão.

## Entrega

Falhas rastreáveis, cache sob controle, features novas confiáveis.
