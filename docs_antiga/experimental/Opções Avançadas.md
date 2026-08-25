> Este documento e tudo dentro de `experimental/` descrevem capacidades reais do InkShelf que não fazem parte do fluxo de uso padrão. Nenhum outro documento desta pasta `docs/` referencia o conteúdo aqui descrito — trate esta pasta como um apêndice à parte, não como uma extensão da documentação de produto.

# Opções Avançadas

Uma tela de configurações não listada em nenhum menu visível do app. Reúne um conjunto de ajustes finos de interface e atalhos que não foram considerados prontos (ou necessários) para o usuário comum, mas que existem e funcionam no código de produção.

## Como é acessada

Não há entrada de menu para ela. É destravada por um gesto do tipo "easter egg", no mesmo espírito das Opções do Desenvolvedor do Android: tocar 7 vezes seguidas no número da versão, dentro de Configurações → Sobre. Ao atingir a contagem, um toast confirma o desbloqueio e uma nova linha "Avançado" passa a aparecer em Sobre, abrindo esta tela.

O desbloqueio pode ser revertido: dentro da própria tela, desativar a seção "Avançado" volta o app ao estado padrão — a linha some de Sobre e é preciso repetir os 7 toques para acessar de novo.

## O que só existe aqui

Várias customizações não têm nenhuma outra porta de entrada no app — não aparecem nas telas públicas de Configurações (Aparência, Tema, etc.):

- **Modo Estante** — um terceiro modo de visualização da biblioteca, além de Grade e Lista: capas exibidas como lombadas inclinadas em uma prateleira. Quando ativado, expõe também o ângulo de inclinação (slider em graus) e um seletor de modo de pré-visualização.
- **Densidade da interface** — espaçamento geral entre elementos (compacta/confortável/etc.).
- **Escala de tipografia** — tamanho do texto em toda a interface, independente do sistema.
- **Espaçamento entre itens** — separação entre cards nas grades/listas.
- **Estilo de cabeçalho** — variação visual dos headers de tela.
- **Estilo do card em destaque (Hero)** — dois layouts para os cards do carrossel da Home (`Spine`, com lombada simulada, ou `Classic`).
- **Estilo do card de pasta** — variações visuais para os cards de pasta na biblioteca.
- **Estilo de transição** — como as telas animam ao navegar entre si.
- **Curvatura manual dos cantos da capa** — um slider percentual fino, complementar aos presets fixos que já existem na tela pública de Aparência (que só oferece um conjunto pequeno de opções pré-definidas).
- **Ícone do aplicativo, escolha manual** — permite fixar qualquer variante de ícone (claro/escuro, de qualquer um dos temas de cor) independente do tema ativo no momento. A tela pública "Ícone" apenas informa que o ícone segue o tema automaticamente; não oferece essa escolha manual.

## Atalhos para as outras duas funções ocultas

Esta tela também é o único ponto de entrada para as duas funções documentadas separadamente nesta mesma pasta:

- Alternar a funcionalidade de personagens/editoras/equipes (liga/desliga o catálogo remoto) — ver [descoberta/](descoberta/)
- Acessar a lista de bibliotecas salvas — ver [bibliotecas-salvas/](bibliotecas-salvas/)

## Utilitários administrativos

- **Exportar banco de dados** — grava uma cópia do banco Room ativo em armazenamento externo.
- **Rever introdução** — limpa a flag de onboarding e reinicia a Activity, fazendo o app mostrar o fluxo de primeiro uso novamente.
- **Restaurar padrões** — reseta todas as customizações desta tela (interface, cards, transições, cantos, estante) para os valores padrão, com confirmação.

## O que não é exclusivo daqui

Vale notar que dois ajustes já existem, de forma mais limitada, nas telas públicas de Configurações — não são exclusivos desta tela, só têm aqui uma versão mais fina:

- Cantos da capa: a tela pública "Aparência" já oferece presets; aqui existe o controle manual percentual.
- Modo de visualização: a tela pública já alterna entre Grade e Lista; aqui é onde o terceiro modo (Estante) é ligado.
