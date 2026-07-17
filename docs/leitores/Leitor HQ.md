# Leitor HQ

Leitor de conteúdo paginado — CBZ, CBR (RAR4 e RAR5), PDF, ZIP e RAR genéricos — com modo imersivo e controles sobrepostos. EPUB não passa por aqui; tem leitor próprio (ver [Leitor EPUB](Leitor%20EPUB.md)) porque é texto reflowable, não páginas de imagem.

## Direção de leitura: três eixos independentes

O que poderia parecer "vários modos de leitura" é, na verdade, três escolhas independentes combinadas:

| Eixo | Opções |
|---|---|
| Orientação | Horizontal / Vertical |
| Fluxo | Esquerda→Direita (ocidental) / Direita→Esquerda (mangá) |
| Modo de avanço | Paginado / Contínuo (rolagem) |

O fluxo (LTR/RTL) só faz sentido no modo horizontal — orientação vertical sempre rola de cima para baixo, sem noção de "direita para esquerda". Isso cobre tanto quadrinho ocidental quanto mangá sem precisar de uma opção dedicada de "modo mangá": é só orientação horizontal + fluxo RTL.

## Layout de página

Três formas de dispor páginas na tela: **uma por vez**, **duas por vez** (double), ou **duas por vez com a capa sozinha na primeira posição** (double-cover) — para não quebrar o par errado quando a primeira página é uma capa que deveria ficar isolada.

## Ajuste de imagem

Quatro modos: **ajustar à tela** (padrão), **ajustar à altura**, **ajustar à largura**, ou **tamanho original** (sem escalar). Fit height é o único modo em que o gesto de arrastar horizontalmente para trocar de página é temporariamente suprimido quando a imagem está ampliada via zoom — sem essa trava, arrastar para dar zoom/pan brigaria com o gesto de virar página.

## Zoom e navegação por gesto

Pinça para ampliar, duplo toque para alternar entre ajuste padrão e ampliado, pan com um dedo ou multi-toque para se mover pela imagem ampliada.

## Transição entre páginas

Cinco estilos de transição visual ao virar a página: deslizar (translate), efeito de página (page), sem animação (in-place), escala (scale), ou contínuo — este último é na prática a mesma coisa que ligar o modo de avanço "Contínuo" da direção de leitura; as duas configurações estão amarradas.

## Aparência da leitura

- **Modo noturno**: desligado, automático (segue o tema do sistema) ou sempre ligado — inverte/ajusta cores da página para leitura no escuro.
- **Correção de cor**, **cortar bordas** e **borda de página** — ajustes finos de como a imagem da página é exibida.
- **Fundo automático**: adapta a cor de fundo ao redor da página.
- **Brilho automático** ou manual, específico da sessão de leitura.
- **Rotação automática** ou travada.
- **Modo imersivo**: esconde as barras de sistema.
- **Manter tela ligada** durante a leitura.

## Zonas de toque

A área da tela é dividida em zonas customizáveis (avançar, voltar, abrir menu, etc.) — configurável tanto nesta tela de configurações quanto numa tela dedicada. Ver [Zonas de Leitura](Zonas%20de%20Leitura.md).

## Ações no leitor

- Favoritar/desfavoritar o arquivo sem sair da leitura.
- Definir a página atual como capa do arquivo.
- Marcar uma página específica para retomar depois — ver [Marcadores](Marcadores.md).
- Exportar a página atual como imagem — ver [Exportação de Página](Exportação%20de%20Página.md).
- Painel com os metadados de `ComicInfo.xml` do arquivo, quando presentes.
- Navegar direto para o arquivo anterior/próximo dentro da mesma pasta, sem voltar à Biblioteca.
- Ao chegar na última página e continuar arrastando, um prompt lateral oferece ir direto para o próximo arquivo da sequência.

## Persistência

A página atual e o total de páginas são salvos continuamente durante a leitura. Ao concluir um arquivo (chegar à última página): é marcado como lido, uma entrada é adicionada ao [Histórico](../biblioteca/Histórico.md) (se ativado), a sessão contribui para [Estatísticas](../biblioteca/Estatísticas.md) (se ativado), e uma sugestão de próximo arquivo é agendada (se [notificações](../biblioteca/Notificações.md) estiverem ativas). Enquanto a leitura está em andamento (não concluída), um lembrete de retomar leitura é agendado da mesma forma.
