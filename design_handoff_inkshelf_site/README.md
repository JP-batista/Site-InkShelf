# Handoff: Site promocional do InkShelf (Next.js)

## Visão geral
Landing page promocional de **página única** para o InkShelf — um leitor de HQs e livros digitais para Android (CBZ, CBR, ZIP, RAR, PDF, EPUB). O site apresenta o app, detalha todas as funcionalidades e converte para o download ("Em breve no Google Play"). Idioma: **Português (BR)**. Estética: **dark premium** ("leitor noturno"), com um sistema de **8 temas de cor** que troca o destaque do site e os ícones ao vivo.

## Sobre os arquivos de design
Os arquivos em `design/` são **referências de design feitas em HTML** — um protótipo mostrando aparência e comportamento pretendidos, **não código de produção para copiar direto**. A tarefa é **recriar este design em um projeto Next.js**, usando os padrões da stack (componentes React, CSS Modules / Tailwind / styled-components — o que o time preferir). O HTML usa um runtime de preview proprietário (`<x-dc>`, `support.js`); **ignore esse runtime** — só o markup, os estilos inline e a lógica de tema (documentada abaixo) importam.

- `design/InkShelf.dc.html` — o protótipo completo. Abra no navegador para ver o resultado-alvo.
- `design/assets/` — ícones do app, um por tema (ver "Assets").

## Fidelidade
**Alta fidelidade (hifi).** Cores, tipografia, espaçamentos e interações são finais. Recrie pixel-perfect. Todos os valores exatos estão em "Design Tokens" abaixo.

## Stack sugerida (Next.js)
- **Next.js (App Router)** + React.
- Uma rota principal `/` (`app/page.tsx`), long-page com âncoras (`#recursos`, `#telas`, `#leitor`, `#temas`, `#faq`, `#baixar`). Uma segunda rota `/privacidade` (`app/privacidade/page.tsx`) para a política de privacidade.
- Componentize por seção: `Nav`, `Hero`, `Formatos`, `ComoFunciona`, `CincoTelas`, `ModosVisualizacao`, `LeitorHQ`, `LeitorEpub`, `TelaInicial`, `Temas`, `Faq`, `CtaDownload`, `Footer`.
- **Estado de tema**: um Context (`ThemeProvider`) que guarda o accent atual e escreve as CSS variables `--accent` / `--accent-soft` no elemento raiz, além de trocar o `src` dos ícones. Detalhe completo em "Sistema de temas".
- Fontes via `next/font/google`: **Bebas Neue** (títulos), **DM Sans** (corpo), **Merriweather** (apenas o mock de livro EPUB).
- Imagens via `next/image` (os ícones em `assets/`).
- Nas seções de mockup de celular há placeholders para **screenshots reais do app** (biblioteca e leitor de HQ). No protótipo são um componente de drag-and-drop; no site real, substitua por `<Image>` com os prints definitivos.

## Design Tokens

### Cores base (modo escuro — tema Vermelho é o padrão)
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#0D0D0F` | fundo da página |
| `--bg2` | `#141418` | fundo de seções alternadas |
| `--bg3` | `#1C1C22` | fundo auxiliar |
| `--surface` | `#1E1E26` | cards |
| `--surface2` | `#26262F` | cards elevados / gradientes |
| `--line` | `rgba(255,255,255,0.07)` | bordas sutis |
| `--line2` | `rgba(255,255,255,0.14)` | bordas de destaque |
| `--text` | `#F0F0F5` | texto principal |
| `--muted` | `#9090A8` | texto secundário |
| `--faint` | `#5A5A72` | texto terciário |
| `--accent` | `#E63946` (padrão) | cor de destaque (varia por tema) |
| `--accent-soft` | `rgba(230,57,70,0.14)` | fundo/aura do accent (derivado do accent a 14% alpha) |

### Os 8 temas (nesta ordem — Vermelho é o padrão)
1. Vermelho `#E63946` (padrão)
2. Azul `#3A86FF`
3. Verde `#2FBF71`
4. Laranja `#FF8A3D`
5. Roxo `#9B5DE5`
6. Grafite `#7D8A99`
7. Sépia `#C58A48`
8. Preto e Branco `#6F6F6F`

`--accent-soft` é sempre o accent convertido para `rgba(r,g,b,0.14)`.

### Tipografia
- **Bebas Neue** — todos os títulos/headings e o wordmark. Sempre `text-transform:uppercase; letter-spacing:0.02em` (0.04em no wordmark). `font-weight:400`. Tamanhos com `clamp()`: H1 hero `clamp(46px,6.6vw,88px)`, H2 seções `clamp(30px,4.4vw,54px)`, etc.
- **DM Sans** — corpo, parágrafos, labels, botões. Pesos 300/400/500/600.
- **Merriweather** 400 — usado **apenas** no card de amostra do leitor EPUB (título de capítulo, corpo do trecho).

### Raio de borda / sombras
- Cards de seção: `border-radius: 16–22px`.
- Ícone do app (destaque): `border-radius: 22px`, sombra `0 20px 50px rgba(0,0,0,0.5)` + anel `0 0 0 6px var(--accent-soft)`.
- Mockups de celular: moldura `border-radius: 44px`, tela `34px`. Sombra `0 40px 90px rgba(0,0,0,0.55)`.
- Botão primário (Google Play): fundo `var(--text)`, texto `#0a0a0c`, `border-radius: 14–16px`.

### Espaçamento de seção
Padding vertical das seções: `clamp(64px,8vw,110px)`. Padding horizontal: `clamp(20px,5vw,72px)`.

## Sistema de temas (comportamento central)
Ao clicar num swatch de cor na seção "Temas" (ou trocar o tema programaticamente):
1. Define `--accent` = hex do tema.
2. Deriva e define `--accent-soft` = `rgba(r,g,b,0.14)` a partir do hex.
3. Troca **todos** os ícones do app (navbar, destaque na seção Temas, rodapé) para `assets/icon-<HEX_MAIÚSCULO_SEM_#>.png` — ex.: tema azul → `icon-3A86FF.png`.
4. O trecho **"Shelf"** do wordmark usa `color: var(--accent)`, então muda junto automaticamente.
5. O swatch ativo recebe borda `var(--line2)` e `transform: scale(1.12)`.

Persistência: no protótipo o valor padrão é sempre Vermelho no reload (valores fora da lista de 8 temas são ignorados e caem em `#E63946`). Em Next.js, recomendo guardar a escolha em `localStorage` e reidratar no `ThemeProvider` (com fallback para Vermelho), validando contra a lista dos 8 hex válidos.

Implementação de referência (extraída do protótipo):
```js
function applyAccent(hex) {
  const valid = ['#E63946','#3A86FF','#2FBF71','#FF8A3D','#9B5DE5','#7D8A99','#C58A48','#6F6F6F'];
  const accent = valid.includes(hex.toUpperCase()) ? hex : '#E63946';
  root.style.setProperty('--accent', accent);
  const c = accent.replace('#','');
  const [r,g,b] = [0,2,4].map(i => parseInt(c.substr(i,2),16));
  root.style.setProperty('--accent-soft', `rgba(${r},${g},${b},0.14)`);
  const code = accent.replace('#','').toUpperCase();
  document.querySelectorAll('.app-icon').forEach(img => img.src = `/assets/icon-${code}.png`);
}
```

## Seções / Views (em ordem na página)

1. **Nav (sticky)** — wordmark: ícone do app + "Ink" (branco) + "Shelf" (`var(--accent)`). Links: Recursos, Telas, Leitor, Temas, FAQ. Botão "Baixar". Fundo `rgba(10,10,12,0.72)` com `backdrop-filter: blur(14px)`, borda inferior `--line`.

2. **Hero** — grid 2 colunas (`1.05fr 0.95fr`). Esquerda: badge "Leitor de HQs e livros · Android", H1 "Sua estante. Do jeito que *você* guardou." ("você" em `var(--accent)`), parágrafo explicando que **o app não baixa nem procura arquivos**, botão "Em breve no Google Play" + "Ver recursos", e chips dos formatos (CBZ, CBR, ZIP, RAR, PDF, EPUB). Direita: mockup de celular (moldura + notch) com **placeholder para print real da Biblioteca**, e um card flutuante "Progresso salvo". Animações de entrada `riseIn` e `floaty` (flutuação contínua).

3. **Formatos** (`#recursos`) — marquee horizontal infinito com os 6 formatos em Bebas Neue grande, alternando cores. Título "Abra qualquer coisa que você já tem". Parágrafo reforçando: aponta para as pastas, varre recursivamente, **sem mover/renomear/baixar nada**.

4. **Como funciona** — 3 passos numerados (01/02/03): Adicione uma pasta · Deixe o InkShelf varrer (varredura recursiva incremental em SQLite local) · Só ler (progresso/favoritos/marcadores preservados).

5. **5 telas principais** (`#telas`) — grid de cards (auto-fit, min 240px): Biblioteca, Continuar Lendo, Favoritos, Tela Inicial (badge "opcional"), Configurações. Cada card com ícone SVG (stroke `var(--accent)` sobre `var(--accent-soft)`), título e descrição. Textos exatos no HTML.

6. **Modos de visualização** — fundo `--bg2`. Título "Grade ou Lista" / subtítulo "Dois modos de visualização". **Apenas 2 cards** (Grade e Lista) — o modo Estante foi removido; não reintroduzir. Cada card tem uma mini-ilustração em CSS. Abaixo, pills: filtros (Todos/Não lidos/Lidos/Ocultados), ordenação (nome/quantidade/data), busca, menu de contexto.

7. **Leitor de HQ** (`#leitor`) — grid 2 colunas. Esquerda: mockup de celular com **placeholder para print do leitor de HQ**. Direita: título "Um leitor que leva quadrinhos a sério", grid 2×N de recursos:
   - **Direção de leitura**: LTR ou RTL.
   - **Orientação**: horizontal ou vertical.
   - Ajuste de imagem, Página dupla, Modo noturno, Correção de cores RGB, Recorte de bordas, Zoom e gestos, Controles seus (zonas de toque / botões de volume).
   - **Bloco "Transições de tela"** (card destacado) com 5 modos: **Translate** (páginas se empurram), **Page** (próxima desliza por cima, maior zIndex), **In-place** (páginas fixas, cross-fade via alpha), **Scale** (entra em escala e encaixa com fade), **Contínuo** (fluxo sem quebras).
   - Chips extras: marcadores com etiqueta, brilho manual/automático, fundo pela cor da página, manter tela acesa, arquivo anterior/próximo.

8. **Leitor de EPUB** — fundo `--bg2`, grid 2 colunas. Esquerda: título "Livros com tipografia de verdade", lista com check-icons: texto 20%–300% (passos de 10%), seis fontes (Merriweather, Alice, Comfortaa, Droid Serif, Noto Serif, Roboto), modo escuro via CSS, barra deslizante. Nota sobre tela de preparação (mede páginas por capítulo, cache por zoom/fonte/tela). Direita: **card de amostra de livro** em papel claro (`#f6f1e7`), Merriweather, com barra de progresso.

9. **Tela Inicial** — título "Um hub que entende sua leitura". Grid de cards das seções: Continuar lendo, Continuações imediatas, Pastas iniciadas, Sugestões, Últimos concluídos, Favoritos e Atalhos. Callout "Personalizar" (arrastar/reordenar/ocultar seções).

10. **Temas** (`#temas`) — fundo `--bg2`, centralizado. Ícone do app grande (96px, com anel `--accent-soft`) que **troca com o tema**. Fileira de **8 swatches** (ordem acima; Vermelho ativo por padrão). Dois mini-previews de celular (Escuro e Claro) mostrando a biblioteca com a cor do tema. Texto: ao trocar o tema, **o ícone do app no celular também muda**.

11. **FAQ** (`#faq`) — fundo `--bg2`, acordeão `<details>` com ícone "+" que gira 45° ao abrir. 5 perguntas (baixa/procura arquivos? formatos? múltiplas pastas? progresso preservado? precisa de internet?). Textos exatos no HTML.

12. **CTA Download** (`#baixar`) — centralizado, aura radial no accent. H1 "Sua biblioteca merece um leitor de verdade", botão grande "Em breve no Google Play".

13. **Footer** — wordmark (ícone + Ink/Shelf), links (Recursos, Leitor, Temas, FAQ, **Privacidade**), tagline com a lista de formatos. O link "Privacidade" leva à página de política de privacidade (rota `/privacidade`).

---

### Página de Política de Privacidade (`/privacidade`)
Página separada, mesmo visual dark (tema Vermelho fixo, sem troca de tema). Ver `design/Privacidade.dc.html`.
- **Nav** simplificada: wordmark (linka para `/`) + botão "Voltar ao site".
- **Cabeçalho**: kicker "Política de Privacidade", H1 "Sua leitura fica com você", parágrafo introdutório e pill "Última atualização: 06/07/2026".
- **Bloco "Em resumo"** (card destacado): 3 bullets com check — funciona 100% local; sem conta/login/anúncios; arquivos nunca enviados/compartilhados.
- **10 seções numeradas** (01–10), separadas por borda `--line`: Coleta de dados · Acesso a arquivos do dispositivo · Armazenamento local (com lista: progresso, favoritos, configurações, cache de capas/metadados) · Compartilhamento de dados · Anúncios e serviços de terceiros · Segurança · Retenção e exclusão · Crianças · Alterações · Contato.
- **Contato** (card com gradiente): Desenvolvedor **João Pedro Batista Araújo**, e-mail **inkshelfapp@gmail.com** (link `mailto:`).
- **Footer** com wordmark e tagline de formatos.
- Nota de conteúdo: os formatos citados incluem CBZ, CBR, ZIP, RAR, PDF e EPUB (o texto-fonte original mencionava só CBZ/CBR/PDF — foi corrigido para bater com o app).

## Interações & comportamento
- **Troca de tema**: ver "Sistema de temas". Instantâneo, sem reload.
- **Swatch ativo**: borda + `scale(1.12)`.
- **FAQ**: `<details>/<summary>` nativo; "+" rotaciona para "×" quando aberto.
- **Marquee de formatos**: animação CSS `marquee` (translateX 0 → -50%, ~26s linear infinite), conteúdo duplicado para loop contínuo.
- **Hero**: `riseIn` (entrada) + `floaty` (celular flutua, 6s ease-in-out infinite).
- **Âncoras**: `scroll-behavior: smooth` no root; links de nav apontam para os `id` das seções.
- **Responsivo**: os grids de 2 colunas devem empilhar no mobile; cards usam `auto-fit`/`minmax`. Todos os tamanhos de fonte já usam `clamp()`.

## Assets
Em `design/assets/` — ícones do app (PNG, ~340px, cantos arredondados), **um por tema**. Nomeados por hex para o swap automático:
- `icon-E63946.png` (Vermelho), `icon-3A86FF.png` (Azul), `icon-2FBF71.png` (Verde), `icon-FF8A3D.png` (Laranja), `icon-9B5DE5.png` (Roxo), `icon-7D8A99.png` (Grafite), `icon-C58A48.png` (Sépia), `icon-6F6F6F.png` (Preto e Branco).
- `inkshelf-icon.png` — ícone legado (não usar; mantido só por referência).

No Next.js, coloque-os em `public/assets/` e referencie como `/assets/icon-<HEX>.png`.

**Faltando (fornecidos pelo usuário depois):** os screenshots reais das telas do app (Biblioteca e Leitor de HQ) que vão nos dois mockups de celular. Até lá, use placeholders.

## Arquivos
- `design/InkShelf.dc.html` — protótipo da landing completa (abrir no navegador para o alvo visual).
- `design/Privacidade.dc.html` — protótipo da página de política de privacidade.
- `design/assets/` — ícones por tema.
- `screenshots/` — capturas de cada seção (referência visual): 01-hero, 02-formatos, 03-cinco-telas, 04-modos-visualizacao, 05-leitor-hq, 06-leitor-epub, 07-tela-inicial, 08-temas, 09-faq, 10-cta-download, 11-privacidade.
