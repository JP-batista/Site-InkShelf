# Filosofia do Produto

A [Visão do Produto](00%20-%20Visão%20do%20Produto.md) descreve o que o InkShelf é. Este documento descreve os princípios que orientam *como* decisões de produto são tomadas — o porquê por trás das escolhas, para que futuras funcionalidades se mantenham coerentes com o que já existe.

## Princípios

### A pasta do usuário é intocável

A biblioteca não é um catálogo próprio do app que o usuário alimenta — é um espelho fiel de uma estrutura de pastas que já existe no aparelho. Nada é copiado, movido ou reorganizado para caber num modelo do InkShelf. Isso significa abrir mão de conveniências comuns em outros apps (coleções virtuais, tags cross-pasta, importação com deduplicação) em troca de uma garantia simples: o usuário nunca perde controle sobre onde seus arquivos realmente estão.

### Local por padrão, sem exceção visível

"Sua biblioteca, do seu jeito" é a frase que o próprio app usa para se apresentar no onboarding. Não existe conta, login ou servidor. Todo dado sobre a biblioteca do usuário — progresso, favoritos, capas, histórico — vive só no aparelho. Essa não é uma limitação técnica temporária; é um compromisso de produto. Uma funcionalidade que exigisse conta ou dependência permanente de rede para o uso básico estaria fora do espírito do app.

### Nada é imposto — tudo relevante é opt-in

Histórico e Estatísticas são funcionalidades opcionais, apresentadas (e escolhidas) já no onboarding, não ligadas silenciosamente por padrão. Notificações de leitura seguem o mesmo padrão: o usuário decide se quer lembretes, com canais dedicados que podem ser desligados independentemente. A filosofia aqui é de consentimento explícito antes de qualquer coleta ou automação, mesmo quando o dado nunca sai do aparelho.

### Continuar de onde parou é o centro de gravidade

Boa parte do produto é organizada em torno de retomar uma leitura em andamento, não só navegar um catálogo estático: a tela Início prioriza continuidade, a aba dedicada "Continuar lendo" existe separada da Biblioteca geral, e notificações lembram o usuário de voltar a um arquivo. Descoberta de conteúdo novo é secundária a não perder o fio do que já foi começado.

### Personalização visual é parte do produto, não um acessório

Temas de cor, tamanho de card, cantos de capa, modo de animação e a disposição das seções da Home são todos ajustáveis. Ler é uma atividade prolongada e pessoal, e o app trata a aparência da leitura com o mesmo peso que trata a funcionalidade — não é um "extra" isolado numa tela de configurações secundária.

### Cada formato de leitura merece um leitor pensado para ele

Quadrinhos e PDFs são conteúdo paginado, onde a fidelidade visual da página original importa (zoom, pan, modos de leitura em par/individual, sentido de leitura ocidental ou mangá). EPUB é texto reflowable, onde o que importa é controle tipográfico e continuidade de leitura sem cortar palavras no meio. Em vez de forçar um leitor genérico para os dois casos, o InkShelf mantém pipelines de extração e telas de leitura inteiramente separadas para cada natureza de conteúdo.

### Não competir pela atenção do usuário

O InkShelf organiza o que o usuário já tem — não tenta ser uma vitrine de descoberta, não sugere onde comprar ou baixar quadrinhos, e as notificações que emite são sobre retomar leitura, não sobre engajamento. O app existe para sair do caminho depois de ajudar a encontrar o próximo arquivo.

## Tensões conscientes

Esses princípios têm custo, e vale nomear o trade-off em vez de escondê-lo:

- **Espelhar a pasta real limita a organização.** Sem uma camada de metadados própria, dois arquivos com nomes de pasta diferentes não têm nenhuma relação automática entre si além do que `ComicInfo.xml` eventualmente descrever. A estrutura de pastas do usuário é, por design, o critério de organização primário — se ela for bagunçada, a biblioteca no app também será.
- **Ser local-only significa abrir mão de sincronizar entre dispositivos.** Trocar de aparelho hoje não carrega progresso, favoritos ou histórico junto. Essa é uma escolha deliberada de escopo, não uma lacuna técnica a ser resolvida — resolvê-la exigiria os elementos que o produto conscientemente evita (conta, servidor).
