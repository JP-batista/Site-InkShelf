> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Catálogo Remoto

A base de dados por trás de [Personagens](Personagens.md), [Editoras](Editoras.md) e [Equipes](Equipes.md): um catálogo estático de super-heróis/quadrinhos, hospedado como JSON público num repositório GitHub próprio do projeto (`JP-batista/comic-metadata`, servido via `raw.githubusercontent.com`, sem autenticação). Esta é a **primeira e única chamada de rede que o InkShelf faz** — todo o resto do app é 100% local (ver [01 - Filosofia do Produto](../../01%20-%20Filosofia%20do%20Produto.md)).

## Estrutura dos dados remotos

- `version.json` — número de versão do catálogo publicado.
- `data/characters.json`, `data/publishers.json`, `data/teams.json` — dados estruturais (IDs, relações entre personagem/editora/equipe, caminhos de imagem), sem nenhum texto em idioma nenhum.
- `data/search_index.json` e `data/aliases.json` — índices de apelidos usados para reconhecer nomes de arquivo (ex.: "homem-aranha", "homem aranha" → mesmo personagem).
- `i18n/{locale}/characters.json`, `i18n/{locale}/publishers.json`, `i18n/{locale}/teams.json` — nome, descrição e demais textos, um conjunto por idioma (`pt-BR`, `en-US`, `es-ES`).

## Quando busca atualização

Ao entrar na tela de Personagens (ou qualquer fluxo que dependa do catálogo), o app consulta `version.json` remoto e decide se baixa uma versão nova comparando com a versão já instalada localmente (guardada em `SharedPreferences`, não no Room). Além do gatilho normal de "versão mudou", também redispara o download se:

- o idioma ativo do app mudou e ainda não existe tradução em cache para esse idioma (evita ficar preso em inglês depois de trocar o idioma no meio do caminho);
- `teams.json` ou `aliases.json` nunca foram baixados — cobre instalações antigas que já tinham a versão "mais recente" instalada antes desses dois arquivos existirem no catálogo remoto, e que de outra forma nunca disparariam um novo download.

Um download só é considerado bem-sucedido se **todos** os arquivos essenciais daquela leva vierem — uma atualização parcial nunca é persistida, para não deixar o cache local num estado inconsistente (ex.: personagens novos sem a tradução correspondente).

## Degradação sem rede

Qualquer falha de rede (timeout de 10s, HTTP diferente de 200, exceção de qualquer natureza) é tratada como "sem novidade" — o cliente HTTP nunca propaga exceção, apenas retorna nulo. O catálogo simplesmente continua usando o que já tiver em cache local, ou fica vazio se nunca baixou nada. Não há retry automático nem mensagem de erro — a próxima tentativa acontece na próxima vez que a tela relevante for aberta.

## Idioma segue o idioma do app, com fallback

O locale usado para buscar as traduções segue o idioma ativo do InkShelf (ver [Idioma](../../interface/configuracoes/Idioma.md)), incluindo "Padrão do sistema" resolvido para o idioma do aparelho no momento. Qualquer idioma fora de `pt`/`en`/`es` cai para inglês (`en-US`) por padrão.
