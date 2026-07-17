# Visão do Produto

## O que é o InkShelf

InkShelf é um leitor e organizador local de quadrinhos, PDFs e EPUBs para Android. Ele transforma uma pasta de arquivos já existente no dispositivo do usuário — sem exigir reorganização, upload ou cadastro — em uma biblioteca navegável, com capas, progresso de leitura, favoritos, histórico e estatísticas.

Não existe conta, nuvem ou servidor. Tudo o que o app sabe sobre a biblioteca do usuário vive no próprio aparelho.

## Para quem é

Para quem já tem um acervo pessoal de quadrinhos/PDFs/EPUBs organizado em pastas — baixado, digitalizado ou comprado avulso de fontes variadas — e quer uma forma agradável de navegar, continuar leituras de onde parou e redescobrir o que já tem, sem depender de um serviço externo para isso.

## Proposta de valor central

- **A pasta do usuário é a fonte da verdade.** A estrutura da biblioteca no app espelha a estrutura real de pastas no armazenamento. Não há importação que duplica arquivos nem uma hierarquia própria do app para manter sincronizada.
- **100% local.** Nenhuma funcionalidade depende de rede. O app funciona inteiramente offline.
- **Continuar de onde parou é o caso de uso mais importante.** Progresso de leitura, sugestões de próximo arquivo e a tela Início inteira são construídos em torno de retomar a leitura, não só de navegar um catálogo.
- **Personalização visual como funcionalidade de primeira classe**, não um extra: temas, tamanho de card, cantos de capa, animações e disposição das seções da Home são todos configuráveis.

## Panorama de funcionalidades

| Área | O que cobre | Documentação |
|---|---|---|
| Biblioteca | Escaneamento de pastas, capas, filtros, ordenação, busca, favoritos, continuar lendo, histórico, estatísticas, notificações de leitura | [biblioteca/](biblioteca/) |
| Leitores | Leitor de páginas (CBZ/CBR/PDF) e leitor EPUB dedicado, marcadores, zonas de toque, exportação de página | [leitores/](leitores/) |
| Interface | Telas principais, onboarding, temas e configurações | [interface/](interface/) |
| Arquitetura | Modelo de dados, banco, cache e demais decisões técnicas | [arquitetura/](arquitetura/) |

## Formatos suportados

`CBZ`, `CBR` (RAR4 e RAR5), `PDF`, `EPUB`, além de `ZIP`/`RAR` genéricos tratados como arquivos de página. Metadados de `ComicInfo.xml`, quando presentes no arquivo, são lidos e aproveitados na busca e nas telas de detalhe.

## O que o InkShelf não é

Delimitar o escopo é tão parte da visão de produto quanto descrever o que existe:

- Não é um serviço de descoberta ou aquisição de conteúdo — o app não baixa, vende ou indica onde obter quadrinhos.
- Não é uma solução de sincronização entre dispositivos ou backup em nuvem.
- Não depende de conta de usuário, login ou identidade de rede.

## Estado atual

App nativo Android (Kotlin + Jetpack Compose), em desenvolvimento ativo, versão `1.0.5`. Arquitetura e decisões técnicas em detalhe estão em [02 - Arquitetura Geral](02%20-%20Arquitetura%20Geral.md).
