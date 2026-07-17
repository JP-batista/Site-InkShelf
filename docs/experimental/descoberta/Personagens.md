> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Personagens

Classifica automaticamente os arquivos da biblioteca por personagem de quadrinho, usando o [Catálogo Remoto](Catálogo%20Remoto.md), e expõe uma navegação de descoberta estilo streaming em cima disso — sem exigir nenhuma marcação manual do usuário.

## Por que personagem, não edição exata

Identificar a edição exata de um arquivo (ex.: "este `Homem-Aranha-3.cbz` é o Homem-Aranha #3 de qual série específica") é frágil — várias séries reaproveitam a mesma numeração, e um match errado é pior que nenhum match. Classificar por personagem é uma pergunta mais fácil de responder com confiança ("esse arquivo é do Homem-Aranha" é quase sempre verdade dado o nome do arquivo) e não depende de acertar metadado bibliográfico nenhum.

## Como a classificação funciona

Roda sob demanda — na primeira vez que a tela de Personagens é aberta, não durante a varredura normal da biblioteca (ver [Scanner](../../biblioteca/Scanner.md)), para manter o custo dessa classificação isolado do resto do app.

Para cada arquivo ainda sem nenhuma tag: o nome do próprio arquivo é normalizado (sem acentos, pontuação, números — hífens e tudo que não é letra viram espaço) e comparado contra o índice de aliases do catálogo, buscando **palavra inteira** (evita que um alias curto como "asm" bata dentro de "chasm", por exemplo). Se o nome do arquivo não bater em nada, o nome da pasta-mãe é tentado — cobre o padrão comum de uma pasta "Homem-Aranha" contendo arquivos `01.cbz`, `02.cbz`, sem o nome do personagem em nenhum deles.

Um arquivo pode bater em mais de um personagem (crossovers) e é comparado contra dois índices em paralelo — o índice de busca legado do catálogo e a lista de aliases publicados — porque os dois nem sempre estão sincronizados no repositório remoto; usar ambos maximiza o que é reconhecido, independente de qual dos dois foi atualizado por último.

Arquivos que já têm alguma tag (mesmo automática) nunca são reclassificados — evita que uma correção futura seja sobrescrita silenciosamente por uma nova passada de classificação automática.

## O que fica salvo

Uma tag por combinação (arquivo, personagem), com origem `AUTO` — a classificação é hoje inteiramente automática; o schema já reserva um campo `origin` para diferenciar tags manuais de automáticas, mas não existe interface no app para o usuário adicionar ou corrigir uma tag manualmente ainda.

## Navegação

- **Lista de personagens**: mostra só os personagens com pelo menos um arquivo detectado na biblioteca do usuário, não o catálogo inteiro — a tela nunca lista um personagem sem nenhum conteúdo correspondente.
- **Hub de personagem**: página de detalhe estilo streaming — banner, nome, editora, biografia/ocupação traduzida (via [Catálogo Remoto](Catálogo%20Remoto.md)) — seguida da grade de arquivos daquele personagem. A grade reaproveita a mesma lógica de projeção recursiva de pasta usada em [Favoritos](../../biblioteca/Favoritos.md): uma pasta com um único arquivo daquele personagem é pulada automaticamente, promovendo o arquivo direto.
- **Busca**: quando a funcionalidade está ativa, personagens (e equipes/editoras) com conteúdo detectado também aparecem como resultado ao buscar pelo nome, junto dos arquivos e pastas normais.
- **Home**: uma seção de destaque na tela Início mostra os personagens com conteúdo suficiente na biblioteca (dois ou mais arquivos), ordenados por quantidade — cada um leva direto ao seu hub.

## Opt-in

Ligada/desligada por um único interruptor em [Opções Avançadas](../Opções%20Avançadas.md), desativada por padrão. Desligar não apaga as tags já calculadas, só some com a navegação e com os resultados de busca/seções da Home associados.
