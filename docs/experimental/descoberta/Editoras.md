> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Editoras

Navegação de descoberta por editora (Marvel, DC, etc.), usando o mesmo [Catálogo Remoto](Catálogo%20Remoto.md) de [Personagens](Personagens.md).

## Não existe classificação própria de editora

Diferente de Personagens e [Equipes](Equipes.md), não há uma tabela de tags de arquivo por editora nem um passo de classificação dedicado a editoras. A associação é inteiramente **derivada**: cada personagem do catálogo já tem uma editora declarada (`publisherId`), então "quais arquivos pertencem à editora X" é respondido perguntando primeiro "quais personagens pertencem à editora X" e depois "quais arquivos foram classificados para algum desses personagens" — ver [Personagens](Personagens.md#como-a-classificação-funciona). Um arquivo nunca é associado a uma editora diretamente pelo nome do arquivo.

Isso significa que a cobertura de Editoras depende inteiramente da cobertura de Personagens: um arquivo cujo personagem não foi reconhecido (nome de arquivo sem alias conhecido) também não aparece em nenhuma editora, mesmo que a editora em si esteja no catálogo.

## Navegação

- **Hub de editora**: banner com o logo/identidade visual da editora, seguido da grade de todos os arquivos associados a qualquer personagem daquela editora — mesma projeção recursiva de pasta usada em [Personagens](Personagens.md#navegação).
- **Home**: assim como Personagens, uma seção mostra editoras com conteúdo suficiente detectado, cada uma levando ao seu hub.

## Opt-in

Compartilha o mesmo interruptor de [Personagens](Personagens.md#opt-in) — não há um toggle separado para Editoras.
