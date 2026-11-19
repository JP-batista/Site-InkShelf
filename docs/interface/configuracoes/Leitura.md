# Leitura

A tela de configuração mais extensa do app — reúne tudo relacionado a como o conteúdo é lido, tanto do [Leitor HQ](../../leitores/Leitor%20HQ.md) quanto do [Leitor EPUB](../../leitores/Leitor%20EPUB.md), com uma prévia visual ao vivo no topo que reflete as escolhas conforme são feitas.

## Seções

1. **Navegação** — orientação, fluxo e modo de avanço (ver [Leitor HQ](../../leitores/Leitor%20HQ.md#direção-de-leitura-três-eixos-independentes)) e layout de página (single/double/double-cover); orientação e modo de avanço ficam travados enquanto o Modo Painel está ligado.
2. **Visualização** — ajuste de imagem, brilho automático, rotação automática, modo imersivo, modo noturno.
3. **Páginas** — tipo de transição entre páginas, avanço com zoom (tamanho do passo), cortar bordas, borda de página, fundo automático, correção de cor.
4. **Tela** — manter a tela ligada durante a leitura.
5. **Modos de leitura** — 4 toggles (Contínuo, Painel, Balão, Livro — nessa ordem) mutuamente exclusivos: ativar um desativa os outros; desativar o ativo volta ao Normal. Painel, Balão e Livro exigem assinatura (ver [Assinatura](../../03%20-%20Assinatura.md)) e mostram um selo de premium. O Balão também tem o ajuste do tamanho do balão em destaque (ver [Leitor HQ](../../leitores/Leitor%20HQ.md#modo-balão--premium)).
6. **Rolagem automática** — Premium; toggle + velocidade (10 níveis) + esperas configuráveis no início/fim de página e tempo de leitura para páginas que cabem inteiras na tela. Ver [Leitor HQ](../../leitores/Leitor%20HQ.md#rolagem-automática--premium).
7. **Zonas de toque** — editor embutido do mapa de zonas, mesma funcionalidade da tela dedicada (ver [Zonas de Leitura](../../leitores/Zonas%20de%20Leitura.md)).
8. **Volume** — atribui uma ação (do mesmo conjunto usado nas zonas de toque) para a tecla de volume para cima e outra para a tecla de volume para baixo, tipicamente para virar página sem tocar na tela.
9. **EPUB — Tipografia** — seleção de fonte entre as 6 disponíveis (ver [Leitor EPUB](../../leitores/Leitor%20EPUB.md#seleção-de-fonte-tipográfica)).
10. **EPUB — Aparência** — alternância claro/escuro específica do leitor EPUB, independente do tema geral do app.

### Fundo automático no leitor HQ

A cor das bordas de cada página é amostrada e guardada mesmo enquanto a opção está desligada.
Por isso, ligar ou desligar o fundo automático dentro de um arquivo tem efeito imediato. No modo
paginado, o fundo acompanha a página visualmente atual com uma transição suave; se a próxima cor
ainda estiver sendo calculada, a anterior permanece até o resultado chegar, sem piscar em preto.
Nos modos contínuos, cada página usa sua própria cor de fundo.
