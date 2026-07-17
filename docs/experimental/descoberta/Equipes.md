> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Equipes

Classificação e navegação por equipe (Vingadores, X-Men, etc.) — irmã de [Personagens](Personagens.md), mas com classificação e tag próprias, diferente de [Editoras](Editoras.md).

## Classificação independente da de personagem

Equipes têm sua própria tabela de tags e seu próprio passo de reconhecimento — não são derivadas de personagem como [Editoras](Editoras.md) são. Um arquivo é comparado contra os nomes/aliases de equipe do [Catálogo Remoto](Catálogo%20Remoto.md) separadamente da comparação contra personagens, na mesma passagem de classificação (nome do arquivo, com fallback para o nome da pasta-mãe). Isso permite que um arquivo bata numa equipe mesmo sem nenhum personagem específico reconhecível no nome — por exemplo, um arquivo chamado "Vingadores 12" é reconhecido pela equipe mesmo que "Vingadores" sozinho não seja alias de nenhum personagem individual.

O índice de comparação usa os aliases publicados no catálogo (que já cobrem variações comuns, como grafias com/sem hífen) mais o ID técnico e o nome traduzido da equipe como fallback, para o caso de uma equipe nova ainda não ter entrada dedicada em aliases.

## Uma equipe também tem editora

Assim como um personagem, cada equipe do catálogo pode ter uma editora associada — o hub de equipe mostra essa editora, e uma equipe entra na contagem de conteúdo de [Editoras](Editoras.md) da mesma forma que um personagem entraria.

## Navegação

Hub de equipe com banner, nome, editora e a grade de arquivos associados — mesma projeção recursiva de pasta usada em [Personagens](Personagens.md#navegação). Diferente de Personagens e Editoras, Equipes não tem uma seção própria de destaque na tela Início nem uma lista dedicada — o hub de uma equipe é alcançado a partir do hub do personagem membro dela ou da editora correspondente.

## Opt-in

Compartilha o mesmo interruptor de [Personagens](Personagens.md#opt-in).
