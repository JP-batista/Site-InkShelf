> Parte de [experimental/](../../experimental/) — recurso implementado mas não exposto na UI padrão, acessível apenas via [Opções Avançadas](../Opções%20Avançadas.md).

# Bibliotecas Salvas

Permite congelar uma cópia completa e independente do estado atual da biblioteca — pastas, arquivos, progresso, favoritos, capas — num ponto no tempo, e voltar a navegar por essa cópia depois, mesmo que a biblioteca "ao vivo" continue mudando. Para o mecanismo técnico por trás, ver [Isolamento de Dados](Isolamento%20de%20Dados.md).

## Criar uma biblioteca salva

Acessível pela lista de Bibliotecas Salvas dentro de [Opções Avançadas](../Opções%20Avançadas.md). Criar uma nova pede um nome e então copia o estado inteiro da biblioteca atual — não é um atalho ou referência, é uma cópia de verdade, fisicamente separada (ver [Isolamento de Dados](Isolamento%20de%20Dados.md)).

## Navegar dentro de uma biblioteca salva

Abrir uma biblioteca salva lança essencialmente o app inteiro de novo, mas apontado para essa cópia: Início, Biblioteca, Continuar Lendo, Favoritos e Configurações funcionam normalmente dentro dela, com a mesma navegação por abas do app principal. Um botão de "sair" volta para a biblioteca ao vivo normal.

Como é uma cópia independente com todos os dados e funcionalidades intactos, interagir com ela — marcar como lido, favoritar, continuar uma leitura — funciona normalmente, mas só afeta essa cópia congelada, nunca a biblioteca real. Não é uma visualização somente-leitura no sentido estrito; é mais como uma ramificação separada que só existe porque tem seu próprio banco de dados, sem nenhum vínculo de escrita de volta para o original.

## O que não faz sentido dentro de uma biblioteca salva, e por quê

Algumas ações somem da interface quando já se está navegando dentro de uma biblioteca salva:

- **Criar outra biblioteca salva a partir dela** — evita encadeamento sem fim de cópias-de-cópias.
- **Exportar banco de dados** (nesse contexto específico) e **rever introdução** — ações administrativas do app principal que não se aplicam a uma cópia já congelada.
- **Rescan / adicionar pasta raiz** não tem efeito útil, porque a cópia nunca guarda uma pasta raiz configurada (ver [Isolamento de Dados](Isolamento%20de%20Dados.md)) — não há nada para escanear.

## Excluir uma biblioteca salva

Remove o registro da lista, apaga o arquivo de banco de dados daquela cópia e todas as capas que foram copiadas junto com ela — não deixa resíduo em disco.
