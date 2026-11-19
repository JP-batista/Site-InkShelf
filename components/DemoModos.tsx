"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { PremiumBadge } from "./PremiumBadge";
import { DEMO_PAGES, DOUBLE_PAGES, FILE_PAGES, type DemoPage } from "./demo/demoData";
import { BookCurl, type BookCurlHandle } from "./demo/BookCurl";
import { buildSpreads, spreadOfPage } from "./demo/pairing";
import styles from "./DemoModos.module.css";

/**
 * Demonstração dos modos Painel, Balão e Livro com páginas reais.
 * Os quadros e balões vêm da saída real dos detectores do app (pré-calculada em
 * `demo/demoData.ts`). A reprodução segue o app:
 * - Painel: o quadro atual é ampliado e centralizado, e o resto da tela escurece.
 * - Balão: a página continua inteira, sem zoom e sem escurecer; o balão cresce no lugar,
 *   recortado no próprio formato, com sombra (BalloonHighlightOverlay).
 * - Livro: dobra de papel que segue o ponto onde se pega a folha (PaperCurlMesh, ver BookCurl).
 * Ordem dos modos: Painel, Balão, Livro (regra do produto).
 */

type Mode = "painel" | "balao" | "livro";

const MODES: { id: Mode; label: string; text: string }[] = [
  {
    id: "painel",
    label: "Painel",
    text: "Detecta os quadros da página, amplia o quadro atual no centro da tela e escurece o resto.",
  },
  {
    id: "balao",
    label: "Balão",
    text: "Detecta os balões de fala e destaca um por vez: a página continua inteira e o balão cresce no próprio formato.",
  },
  {
    id: "livro",
    label: "Livro",
    text: "Duas páginas lado a lado e a folha dobra como papel. Arraste uma folha pelo canto, pelo meio ou por baixo.",
  },
];

/**
 * Arquivo exibido: páginas 1 e 10 a 50 do original. O pareamento é o do app (`buildPageGroups`):
 * capa e contracapa sozinhas, páginas duplas (12 e 49) ocupando o livro inteiro.
 */
const SPREADS = buildSpreads(FILE_PAGES, DOUBLE_PAGES);
/** A visualização padrão começa na página 13; Painel e Balão só existem a partir da 11. */
const START_PAGE = 13;
const START_IDX = Math.max(0, DEMO_PAGES.findIndex((p) => p.n === START_PAGE));

const STEP_MS = 2600;
const BOOK_STEP_MS = 3400;
const PAGE_ASPECT = 1499 / 2306;

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

interface Size {
  w: number;
  h: number;
}

type Rect = [number, number, number, number];

/** Onde a imagem da página fica no palco (página inteira, centralizada). */
function pageFrame(stage: Size, page: DemoPage) {
  const aspect = page.w / page.h;
  const pw = Math.min(stage.w, stage.h * aspect);
  const ph = pw / aspect;
  return { pw, ph, left: (stage.w - pw) / 2, top: (stage.h - ph) / 2 };
}

/** Painel: centraliza o quadro e o amplia até caber na tela. Sem rect, mostra a página inteira. */
function cameraFor(rect: Rect | null, stage: Size, page: DemoPage) {
  const { pw, ph } = pageFrame(stage, page);
  let s = 1;
  let cx = 0.5;
  let cy = 0.5;
  if (rect) {
    const [l, t, r, b] = rect;
    const rw = Math.max(r - l, 0.02);
    const rh = Math.max(b - t, 0.02);
    cx = (l + r) / 2;
    cy = (t + b) / 2;
    s = clamp(Math.min((stage.w / (rw * pw)) * 0.96, (stage.h / (rh * ph)) * 0.96), 1, 4);
  }
  // O quadro fica no centro da tela, mesmo perto da borda da página (o escuro cobre o vazio).
  const tx = stage.w / 2 - cx * pw * s;
  const ty = stage.h / 2 - cy * ph * s;
  return { pw, ph, transform: `translate(${tx}px, ${ty}px) scale(${s})` };
}

function rectHolePath(r: Rect) {
  const [l, t, rr, b] = r;
  return `M0 0H1V1H0Z M${l} ${t}H${rr}V${b}H${l}Z`;
}

/** Porte de `smoothBalloonPolygon`: arredonda as quinas (Chaikin) sem cortar arestas longas. */
function smoothPolygon(points: [number, number][], passes = 2, maxCut = 0.03): [number, number][] {
  let cur = points;
  if (cur.length < 3) return cur;
  const xs = cur.map((p) => p[0]);
  const ys = cur.map((p) => p[1]);
  let cut = maxCut * Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
  for (let k = 0; k < passes; k++) {
    const next: [number, number][] = [];
    const n = cur.length;
    for (let i = 0; i < n; i++) {
      const [px, py] = cur[i];
      for (const other of [cur[(i + n - 1) % n], cur[(i + 1) % n]]) {
        const dx = other[0] - px;
        const dy = other[1] - py;
        const len = Math.hypot(dx, dy);
        const t = len <= 0 ? 0 : Math.min(0.25, cut / len);
        next.push([px + dx * t, py + dy * t]);
      }
    }
    cur = next;
    cut /= 2;
  }
  return cur;
}

/**
 * Destaque do balão (porte do BalloonHighlightOverlay + computeBalloonHighlightInFrame): o recorte
 * cresce até 2,5x (limitado ao que cabe na tela), centrado no próprio balão, recortado no formato
 * dele e com sombra. A página atrás não escurece e não muda de zoom.
 */
function BalloonPop({
  page,
  balloon,
  stage,
  reduced,
}: {
  page: DemoPage;
  balloon: DemoPage["balloons"][number];
  stage: Size;
  reduced: boolean;
}) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    if (reduced) {
      setGo(true);
      return;
    }
    let id2 = 0;
    const id1 = requestAnimationFrame(() => {
      id2 = requestAnimationFrame(() => setGo(true));
    });
    return () => {
      cancelAnimationFrame(id1);
      cancelAnimationFrame(id2);
    };
  }, [reduced]);

  const { pw, ph, left, top } = pageFrame(stage, page);
  const pad = 0.012;
  const [bl, bt, br, bb] = balloon.rect;
  const cl = clamp(bl - pad, 0, 1);
  const ct = clamp(bt - pad, 0, 1);
  const cr = clamp(br + pad, 0, 1);
  const cb = clamp(bb + pad, 0, 1);
  const cw = cr - cl;
  const ch = cb - ct;

  const sw = cw * pw;
  const sh = ch * ph;
  const sl = left + cl * pw;
  const st = top + ct * ph;
  const margin = clamp(16, 0, Math.min(stage.w, stage.h) / 4);
  const mag = Math.min(2.5, (stage.w - margin * 2) / sw, (stage.h - margin * 2) / sh);
  const tw = sw * mag;
  const th = sh * mag;
  const tl = clamp(sl + sw / 2 - tw / 2, margin, Math.max(margin, stage.w - margin - tw));
  const tt = clamp(st + sh / 2 - th / 2, margin, Math.max(margin, stage.h - margin - th));

  const box = go ? { l: tl, t: tt, w: tw, h: th } : { l: sl, t: st, w: sw, h: sh };

  const clipPath =
    balloon.poly.length >= 3
      ? `polygon(${smoothPolygon(balloon.poly)
          .map(([x, y]) => `${(((x - cl) / cw) * 100).toFixed(2)}% ${(((y - ct) / ch) * 100).toFixed(2)}%`)
          .join(",")})`
      : undefined;
  const radius = clipPath ? 0 : Math.min(box.w, box.h) * 0.14;

  return (
    <div
      className={styles.pop}
      style={{
        left: box.l,
        top: box.t,
        width: box.w,
        height: box.h,
        transitionDuration: reduced ? "0ms" : "220ms",
      }}
    >
      <div
        className={styles.popInner}
        style={{
          backgroundImage: `url(/demo/p${page.n}.webp)`,
          backgroundSize: `${(100 / cw).toFixed(3)}% ${(100 / ch).toFixed(3)}%`,
          backgroundPosition: `${cw >= 1 ? 0 : (cl / (1 - cw)) * 100}% ${ch >= 1 ? 0 : (ct / (1 - ch)) * 100}%`,
          clipPath,
          borderRadius: radius,
        }}
      />
    </div>
  );
}

export function DemoModos() {
  const [mode, setMode] = useState<Mode>("painel");
  const [pageIdx, setPageIdx] = useState(START_IDX);
  const [step, setStep] = useState(0);
  const [spread, setSpread] = useState(() => spreadOfPage(SPREADS, START_PAGE));
  const [bookStart, setBookStart] = useState(() => spreadOfPage(SPREADS, START_PAGE));
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [stage, setStage] = useState<Size>({ w: 300, h: 620 });
  const [reduced, setReduced] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<BookCurlHandle>(null);

  const page = DEMO_PAGES[pageIdx];
  const items = mode === "painel" ? page.panels.length : mode === "balao" ? page.balloons.length : 0;

  // Mede o palco (muda de retrato para paisagem entre os modos).
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mode]);

  // Reproduz sozinho só quando está na tela e o sistema não pede menos movimento.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    setPlaying(!mq.matches);
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (mode === "livro") {
        bookRef.current?.turn(dir);
        return;
      }
      const next = step + dir;
      if (next >= 0 && next < items) {
        setStep(next);
      } else if (dir === 1) {
        setPageIdx((p) => (p + 1) % DEMO_PAGES.length);
        setStep(0);
      } else {
        const prevIdx = (pageIdx - 1 + DEMO_PAGES.length) % DEMO_PAGES.length;
        const prev = DEMO_PAGES[prevIdx];
        setPageIdx(prevIdx);
        setStep(Math.max(0, (mode === "painel" ? prev.panels.length : prev.balloons.length) - 1));
      }
    },
    [mode, step, items, pageIdx],
  );

  // Pré-carrega a página seguinte (Painel/Balão), para a troca não piscar.
  useEffect(() => {
    if (mode === "livro") return;
    const img = new Image();
    img.src = `/demo/p${DEMO_PAGES[(pageIdx + 1) % DEMO_PAGES.length].n}.webp`;
  }, [mode, pageIdx]);

  // Avanço automático.
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    if (!playing || !visible) return;
    const id = window.setInterval(() => goRef.current(1), mode === "livro" ? BOOK_STEP_MS : STEP_MS);
    return () => window.clearInterval(id);
  }, [playing, visible, mode]);

  const chooseMode = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
    setStep(0);
    if (m === "livro") {
      const start = spreadOfPage(SPREADS, page.n);
      setBookStart(start);
      setSpread(start);
    }
  };

  const manual = (dir: 1 | -1) => {
    setPlaying(false);
    go(dir);
  };

  // ----- palco de Painel / Balão -----
  const panel = mode === "painel" ? page.panels[step] : undefined;
  const balloon = mode === "balao" ? page.balloons[step] : undefined;

  const camera = useMemo(() => {
    if (mode === "livro") return null;
    return cameraFor(mode === "painel" ? (page.panels[step] ?? null) : null, stage, page);
  }, [mode, page, step, stage]);

  const cur = SPREADS[spread] ?? SPREADS[0];
  const status =
    mode === "painel"
      ? `Quadro ${step + 1} de ${items} · página ${page.n}`
      : mode === "balao"
        ? `Balão ${step + 1} de ${items} · página ${page.n}`
        : `Página${new Set(cur.map((r) => r?.n).filter(Boolean)).size > 1 ? "s" : ""} ${[...new Set(cur.map((r) => r?.n).filter(Boolean))].join(" e ")}`;

  const modeLabel = MODES.find((m) => m.id === mode)?.label;

  return (
    <section id="demo" className={styles.section} ref={rootRef}>
      <div className={styles.header}>
        <p className="eyebrow">Veja funcionando</p>
        <h2 className={`h2 ${styles.title}`}>Os modos de leitura em uma página de verdade</h2>
        <p className={styles.lead}>
          Escolha um modo e acompanhe. A detecção de quadros e balões é automática e nem
          sempre acerta tudo.
        </p>
      </div>

      <div className={styles.tabs} role="tablist" aria-label="Modo de leitura">
        {MODES.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={mode === m.id}
            className={`${styles.tab} ${mode === m.id ? styles.tabActive : ""}`}
            onClick={() => chooseMode(m.id)}
          >
            {m.label}
            <PremiumBadge className={styles.tabBadge} />
          </button>
        ))}
      </div>
      <p className={styles.modeText}>{MODES.find((m) => m.id === mode)?.text}</p>

      <div className={styles.frameWrap}>
        <div className={styles.glow} aria-hidden="true" />
        <div className={`${styles.frame} ${mode === "livro" ? styles.frameLandscape : ""}`}>
          <div
            ref={stageRef}
            className={`${styles.stage} ${mode === "livro" ? styles.stageBook : ""}`}
            onClick={mode !== "livro" ? () => manual(1) : undefined}
            role="img"
            aria-label={`Demonstração do modo ${modeLabel}. ${status}`}
          >
            {mode !== "livro" && camera && (
              <div
                key={page.n}
                className={`${styles.world} ${reduced ? styles.noMotion : ""}`}
                style={{ width: camera.pw, height: camera.ph, transform: camera.transform }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/demo/p${page.n}.webp`}
                  alt=""
                  className={styles.worldImg}
                  draggable={false}
                />
                {panel && (
                  <svg
                    key={`${page.n}-${step}`}
                    className={styles.dim}
                    viewBox="0 0 1 1"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path d={rectHolePath(panel)} fillRule="evenodd" className={styles.dimPanel} />
                  </svg>
                )}
              </div>
            )}

            {balloon && (
              <BalloonPop
                key={`${page.n}-${step}`}
                page={page}
                balloon={balloon}
                stage={stage}
                reduced={reduced}
              />
            )}

            {mode === "livro" && (
              <>
                <BookCurl
                  ref={bookRef}
                  className={styles.book}
                  spreads={SPREADS}
                  initialSpread={bookStart}
                  aspect={PAGE_ASPECT}
                  onSpread={setSpread}
                  onInteract={() => setPlaying(false)}
                />
                <div className={styles.spineShade} aria-hidden="true" />
              </>
            )}
          </div>
        </div>
      </div>

      <div className={styles.controls}>
        <button className={styles.ctrl} onClick={() => manual(-1)} aria-label="Anterior">
          ‹
        </button>
        <button
          className={`${styles.ctrl} ${styles.ctrlPlay}`}
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pausar" : "Reproduzir"}
        >
          {playing ? "Pausar" : "Reproduzir"}
        </button>
        <button className={styles.ctrl} onClick={() => manual(1)} aria-label="Próximo">
          ›
        </button>
      </div>
      <p className={styles.status} aria-live="polite">
        {status}
      </p>
      <p className={styles.credit}>
        Páginas de Absolute Batman #1 (DC), usadas só para demonstrar a leitura. O InkShelf não
        fornece quadrinhos.
      </p>
    </section>
  );
}
