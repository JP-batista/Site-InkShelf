# Leitor EPUB

Leitor dedicado a EPUB, completamente separado do [Leitor HQ](Leitor%20HQ.md): EPUB é texto reflowable, não uma sequência de imagens de página. O leitor usa o Readium, um toolkit de referência para publicações digitais, com um navegador próprio por trás da interface do InkShelf.

## Posição de leitura exata

A posição é guardada como um localizador (capítulo, posição dentro dele e um trecho de texto como âncora). Por isso trocar a fonte, girar a tela ou alternar o modo imersivo mantém o trecho em que você estava — o leitor não depende de um "número de página" fixo, que mudaria com o tamanho do texto.

## Ajustes de leitura

- **Temas** de leitura (os extras são Premium), **fonte e tamanho**, entrelinha, espaçamentos, alinhamento, hifenização e margens.
- **Brilho** e **luz quente** próprios do leitor.
- Três modos de exibição: **Paginado**, **Rolagem** e **Duas colunas**.
- Em Configurações > Leitura, há uma seção só para ebooks, em duas abas: Quadrinhos e Ebooks.

## Navegação

- **Índice**, com uma reserva "Capítulo N" para livros sem sumário.
- **Saltos com "Voltar"**: ao seguir um link interno, um botão leva de volta ao ponto de onde você veio.
- **Notas de rodapé** abrem num popup; imagens podem ser ampliadas.
- **Links externos** só abrem depois de uma confirmação.
- Teclado físico e zonas de toque próprias do EPUB.

## Marcadores e "Sobre o livro"

Marcadores guardam um ponto do livro. "Sobre o livro" reúne série, editora, data, tradução, sinopse e o seu tempo de leitura. Os dados vêm do próprio arquivo (OPF) ou do servidor, quando o livro é do Komga/Kavita.

## Premium no EPUB

- **Destaques coloridos e notas**, desenhados no texto.
- **Busca no livro**, com opções de maiúsculas, palavra inteira e acentos, e histórico de buscas.
- **Ouvir em voz alta**, com a capa do livro na notificação e na tela de bloqueio.
- **Rolagem automática**, **exportar anotações** (Markdown e texto) e **fontes próprias** (TTF, OTF, WOFF e WOFF2).

Quem deixa de assinar continua podendo editar, trocar a cor e apagar os destaques e notas que já criou. Veja [Assinatura](../03%20-%20Assinatura.md).

## Anotações

A tela **Anotações**, dentro do hub Histórico, reúne marcadores, destaques e notas de todos os seus ebooks, com busca, filtros por tipo e cor e ordenação. Tocar numa anotação abre o livro direto no trecho, sem sobrescrever a posição em que você estava lendo.

## Persistência

O progresso é o localizador descrito acima. As mesmas regras de conclusão do [Leitor HQ](Leitor%20HQ.md#persistência) se aplicam: ao terminar o livro, o arquivo é marcado como lido, contribuindo para Histórico, Estatísticas e notificações.
