# Busca

Busca global: não se limita à pasta atual, procura em toda a biblioteca de uma vez.

## Comportamento

- Consulta vazia não retorna nada — a tela de busca começa em branco, sem listar a biblioteca inteira por padrão.
- Cada tecla digitada aguarda um debounce de 300ms antes de disparar a consulta, e consultas repetidas/idênticas são ignoradas — evita refazer a busca a cada caractere durante a digitação.
- Resultados são exibidos no mesmo modo de visualização (Grade/Lista) e número de colunas configurados para a Biblioteca.

## O que é pesquisado

**Arquivos**, por nome do arquivo e pelos campos de `ComicInfo.xml` já persistidos (quando o arquivo tem esse metadado): título, série, número, escritor, desenhista (penciller), arte-finalista (artist), colorista, editora, resumo e ano. Um termo como "1994" encontra tanto um arquivo cujo nome contenha esse ano quanto um cujo `ComicInfo.xml` declare esse ano de publicação, mesmo que o nome do arquivo não mencione nada disso.

**Pastas**, apenas por nome.

Arquivos e pastas ocultos nunca aparecem nos resultados, independente do termo buscado — a busca respeita a mesma regra de visibilidade da Biblioteca fora do filtro "Ocultados" (ver [Filtros](Filtros.md)).
