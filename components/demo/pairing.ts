/*
 * Porte do `buildPageGroups` do app (data/reader/PageSpreadPairing.kt): pareamento das páginas no
 * Modo Livro. A primeira e a última página ficam sempre sozinhas (a folha que abre e a que fecha
 * o livro); toda página dupla (uma imagem com duas páginas) é uma "parede" e ocupa o livro
 * inteiro; entre paredes, blocos pares viram pares e blocos ímpares ganham um preenchimento.
 */

export type PageRef = { n: number; half?: 0 | 1 };
/** [esquerda, direita] como aparecem na tela (leitura LTR); null = metade vazia. */
export type Spread = [PageRef | null, PageRef | null];

type Slot = { kind: "real"; index: number } | { kind: "virtual"; visible: boolean };

function buildGroups(pageCount: number, doubles: Set<number>): Slot[][] {
  if (pageCount <= 0) return [];
  const real = (index: number): Slot => ({ kind: "real", index });
  const virtual = (visible: boolean): Slot => ({ kind: "virtual", visible });
  if (pageCount === 1) {
    return doubles.has(0) ? [[real(0)]] : [[virtual(false), real(0)]];
  }
  const last = pageCount - 1;
  const groups: Slot[][] = [];
  groups.push(doubles.has(0) ? [real(0)] : [virtual(false), real(0)]);

  const appendBlock = (first: number, lastIdx: number) => {
    if (first > lastIdx) return;
    const slots: Slot[] = [];
    if ((lastIdx - first + 1) % 2 !== 0) slots.push(virtual(true));
    for (let i = first; i <= lastIdx; i++) slots.push(real(i));
    for (let i = 0; i < slots.length; i += 2) groups.push(slots.slice(i, i + 2));
  };
  const walls = [...doubles].filter((i) => i >= 1 && i <= last - 1).sort((a, b) => a - b);
  let blockStart = 1;
  for (const wall of walls) {
    appendBlock(blockStart, wall - 1);
    groups.push([real(wall)]);
    blockStart = wall + 1;
  }
  appendBlock(blockStart, last - 1);

  groups.push(doubles.has(last) ? [real(last)] : [real(last), virtual(false)]);
  return groups;
}

/** Monta os pares do livro para as páginas [pages] (numeração do arquivo) e as duplas [doubles]. */
export function buildSpreads(pages: number[], doubles: number[]): Spread[] {
  const doubleIdx = new Set(pages.map((n, i) => (doubles.includes(n) ? i : -1)).filter((i) => i >= 0));
  return buildGroups(pages.length, doubleIdx).map((group): Spread => {
    if (group.length === 1 && group[0].kind === "real") {
      const n = pages[group[0].index];
      // Dupla real: a imagem inteira, metade em cada lado.
      return [
        { n, half: 0 },
        { n, half: 1 },
      ];
    }
    const ref = (s: Slot): PageRef | null => (s.kind === "real" ? { n: pages[s.index] } : null);
    return [ref(group[0]), ref(group[1])];
  });
}

export function spreadOfPage(spreads: Spread[], n: number): number {
  const i = spreads.findIndex((s) => s.some((p) => p?.n === n));
  return i < 0 ? 0 : i;
}
