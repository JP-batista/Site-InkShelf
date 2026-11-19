"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { PaperCurlMesh } from "./paperCurlMesh";
import type { PageRef, Spread } from "./pairing";

/**
 * Livro com a dobra de papel do app: a folha vira acompanhando o ponto onde o dedo/mouse a pega
 * (alto, meio ou baixo) e a dobra muda conforme se arrasta. A geometria é a mesma do app
 * (`PaperCurlMesh`, cilindro); aqui só o desenho muda: WebGL com textura + sombreamento por
 * vértice (o equivalente do `drawVertices` do Android) e a sombra projetada nas páginas de baixo.
 */

export interface BookCurlHandle {
  /** Vira uma folha como o app faz num toque/avanço automático (pega a 65% da altura). */
  turn(dir: 1 | -1): void;
}

interface Props {
  spreads: Spread[];
  /** Par mostrado ao abrir. */
  initialSpread?: number;
  /** largura / altura de uma página. */
  aspect: number;
  onSpread: (index: number) => void;
  /** Disparado quando a pessoa interage (arrasta ou toca), para pausar o avanço automático. */
  onInteract?: () => void;
  className?: string;
}

const VS = `
attribute vec2 aPos; attribute vec2 aUv; attribute float aShade;
uniform vec2 uRes; varying vec2 vUv; varying float vShade;
void main(){ vec2 c = aPos / uRes * 2.0 - 1.0; gl_Position = vec4(c.x, -c.y, 0.0, 1.0); vUv = aUv; vShade = aShade; }`;
const FS = `
precision mediump float;
uniform sampler2D uTex; uniform float uSolid; uniform vec4 uColor; uniform vec2 uUv;
varying vec2 vUv; varying float vShade;
void main(){
  if (uSolid > 0.5) { gl_FragColor = uColor; }
  else { vec4 c = texture2D(uTex, vec2(uUv.x + vUv.x * uUv.y, vUv.y)); gl_FragColor = vec4(c.rgb * vShade, 1.0); }
}`;

const SHADE_MAX = 0.24;
const TAP_SLOP = 6;

interface Turn {
  dir: 1 | -1;
  p: number;
  grabY: number;
  dragY: number;
}

interface Anim {
  from: number;
  to: 0 | 1;
  start: number;
  ms: number;
  smooth: boolean;
}

function ease(t: number, smooth: boolean) {
  const c = Math.min(1, Math.max(0, t));
  return smooth ? 0.5 - 0.5 * Math.cos(Math.PI * c) : 1 - (1 - c) ** 3;
}

export const BookCurl = forwardRef<BookCurlHandle, Props>(function BookCurl(
  { spreads, initialSpread = 0, aspect, onSpread, onInteract, className },
  ref,
) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);
  const [fallbackSpread, setFallbackSpread] = useState(initialSpread);

  // Estado mutável do desenho: nada disso passa por render do React (60 quadros por segundo).
  const api = useRef<{ turn: (dir: 1 | -1) => void } | null>(null);
  const cb = useRef({ onSpread, onInteract });
  cb.current = { onSpread, onInteract };

  useImperativeHandle(
    ref,
    () => ({
      turn(dir) {
        if (api.current) {
          api.current.turn(dir);
          return;
        }
        // Sem WebGL: troca direta, sem dobra.
        setFallbackSpread((s) => {
          const n = dir === 1 ? (s + 1 >= spreads.length ? 0 : s + 1) : Math.max(0, s - 1);
          cb.current.onSpread(n);
          return n;
        });
      },
    }),
    [spreads.length],
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: true });
    if (!gl) {
      setFailed(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VS));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFailed(true);
      return;
    }
    gl.useProgram(program);
    const aPos = gl.getAttribLocation(program, "aPos");
    const aUv = gl.getAttribLocation(program, "aUv");
    const aShade = gl.getAttribLocation(program, "aShade");
    const uRes = gl.getUniformLocation(program, "uRes");
    const uSolid = gl.getUniformLocation(program, "uSolid");
    const uColor = gl.getUniformLocation(program, "uColor");
    const uUv = gl.getUniformLocation(program, "uUv");
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    const STRIDE = 5 * 4;
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, STRIDE, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, STRIDE, 8);
    gl.enableVertexAttribArray(aShade);
    gl.vertexAttribPointer(aShade, 1, gl.FLOAT, false, STRIDE, 16);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    // ---- texturas ----
    const makeTexture = () => {
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return t;
    };
    const blank = makeTexture();
    gl.texImage2D(
      gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE,
      new Uint8Array([23, 23, 27, 255]),
    );
    const loaded = new Map<number, WebGLTexture>();
    const loading = new Set<number>();
    let disposed = false;
    const load = (n: number) => {
      if (loaded.has(n) || loading.has(n)) return;
      loading.add(n);
      const img = new Image();
      img.onload = () => {
        if (disposed || !loading.has(n)) return; // descartada enquanto carregava
        loading.delete(n);
        const t = makeTexture();
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        loaded.set(n, t);
        request();
      };
      img.onerror = () => loading.delete(n);
      img.src = `/demo/p${n}.webp`;
    };
    /** Só as páginas perto do par atual ficam carregadas (o arquivo tem 42 páginas). */
    const keepWindow = (center: number) => {
      const keep = new Set<number>();
      for (let k = center - 2; k <= center + 2; k++) {
        spreads[k]?.forEach((ref) => ref && keep.add(ref.n));
      }
      keep.forEach(load);
      for (const [n, t] of loaded) {
        if (!keep.has(n)) {
          gl.deleteTexture(t);
          loaded.delete(n);
        }
      }
      for (const n of [...loading]) if (!keep.has(n)) loading.delete(n);
    };
    const bindPage = (ref: PageRef | null) => {
      const t = ref ? loaded.get(ref.n) : undefined;
      gl.bindTexture(gl.TEXTURE_2D, t ?? blank);
      if (ref?.half === 0) gl.uniform2f(uUv, 0, 0.5);
      else if (ref?.half === 1) gl.uniform2f(uUv, 0.5, 0.5);
      else gl.uniform2f(uUv, 0, 1);
    };

    // ---- estado ----
    const mesh = new PaperCurlMesh();
    let spread = Math.min(Math.max(0, initialSpread), spreads.length - 1);
    keepWindow(spread);
    let turn: Turn | null = null;
    let anim: Anim | null = null;
    let raf = 0;
    let cssW = 1;
    let cssH = 1;
    const MAX_VERTS = PaperCurlMesh.MAX_TRIANGLES * 3;
    const scratch = new Float32Array(MAX_VERTS * 5);

    const geometry = () => {
      const halfW = Math.min((cssW * 0.96) / 2, cssH * 0.96 * aspect);
      const bookH = halfW / aspect;
      const ox = (cssW - 2 * halfW) / 2;
      const oy = (cssH - bookH) / 2;
      return { halfW, bookH, ox, oy, spine: ox + halfW };
    };

    const upload = (data: Float32Array, count: number) => {
      gl.bufferData(gl.ARRAY_BUFFER, data.subarray(0, count * 5), gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, count);
    };

    const quad = (n: PageRef | null, x: number, y: number, w: number, h: number) => {
      const q = new Float32Array([
        x, y, 0, 0, 1, x + w, y, 1, 0, 1, x + w, y + h, 1, 1, 1,
        x, y, 0, 0, 1, x + w, y + h, 1, 1, 1, x, y + h, 0, 1, 1,
      ]);
      bindPage(n);
      gl.uniform1f(uSolid, 0);
      upload(q, 6);
    };

    const draw = () => {
      const { halfW, bookH, ox, oy, spine } = geometry();
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uRes, cssW, cssH);
      const cur = spreads[spread];
      let baseL = cur[0];
      let baseR = cur[1];
      let front: PageRef | null = null;
      let back: PageRef | null = null;
      if (turn) {
        if (turn.dir === 1) {
          const nx = spreads[spread + 1];
          baseR = nx[1];
          front = cur[1];
          back = nx[0];
        } else {
          const pv = spreads[spread - 1];
          baseL = pv[0];
          front = cur[0];
          back = pv[1];
        }
      }
      quad(baseL, ox, oy, halfW, bookH);
      quad(baseR, spine, oy, halfW, bookH);
      if (!turn) return;

      const rtl = turn.dir === -1;
      const sign = rtl ? -1 : 1;
      if (turn.p <= 0) {
        quad(front, rtl ? ox : spine, oy, halfW, bookH);
        return;
      }
      if (turn.p >= 1) {
        quad(back, rtl ? spine : ox, oy, halfW, bookH);
        return;
      }
      mesh.update(turn.p, bookH / halfW, turn.grabY, turn.dragY);
      const fade = Math.sin(Math.PI * turn.p);

      // Sombra do verso levantado, projetada nas páginas de baixo (penumbra em 3 passos).
      let n = 0;
      for (let t = 0; t < mesh.triangleCount; t++) {
        if (!mesh.back[t]) continue;
        for (let j = 0; j < 3; j++) {
          const i = t * 6 + j * 2;
          const z = mesh.heights[t * 3 + j];
          scratch[n * 5] = spine + sign * (mesh.positions[i] + z * 0.22) * halfW;
          scratch[n * 5 + 1] = oy + (mesh.positions[i + 1] + z * 0.12) * halfW;
          n++;
        }
      }
      if (n >= 3) {
        gl.uniform1f(uSolid, 1);
        const shadowVerts = new Float32Array(n * 5);
        const cy = oy + bookH / 2;
        const pass = (alpha: number, k: number) => {
          const s = 1 + 0.004 * k;
          const tx = sign * halfW * 0.003 * k;
          const ty = halfW * 0.002 * k;
          for (let v = 0; v < n; v++) {
            shadowVerts[v * 5] = spine + (scratch[v * 5] - spine) * s + tx;
            shadowVerts[v * 5 + 1] = cy + (scratch[v * 5 + 1] - cy) * s + ty;
          }
          gl.uniform4f(uColor, 0, 0, 0, alpha);
          upload(shadowVerts, n);
        };
        for (let k = 3; k >= 1; k--) pass((8 / 255) * fade, k);
        pass((34 / 255) * fade, 0);
      }

      // Frente primeiro; o verso (parte levantada) por cima.
      gl.uniform1f(uSolid, 0);
      const shaded = mesh.radius > 1e-6;
      for (let face = 0; face < 2; face++) {
        const isBack = face === 1;
        let c = 0;
        for (let t = 0; t < mesh.triangleCount; t++) {
          if (!!mesh.back[t] !== isBack) continue;
          for (let j = 0; j < 3; j++) {
            const i = t * 6 + j * 2;
            const su = mesh.source[i];
            let shade = 1;
            if (shaded) {
              const cos = Math.min(1, Math.max(-1, 1 - mesh.heights[t * 3 + j] / mesh.radius));
              shade = 1 - SHADE_MAX * (1 - cos * cos);
            }
            const o = c * 5;
            scratch[o] = spine + sign * mesh.positions[i] * halfW;
            scratch[o + 1] = oy + mesh.positions[i + 1] * halfW;
            // Geometria e UV refletidos de forma independente: o texto nunca espelha.
            scratch[o + 2] = isBack !== rtl ? 1 - su : su;
            scratch[o + 3] = mesh.source[i + 1];
            scratch[o + 4] = shade;
            c++;
          }
        }
        if (c < 3) continue;
        bindPage(isBack ? back : front);
        upload(scratch, c);
      }
    };

    const finishAnim = () => {
      if (!anim || !turn) return;
      if (anim.to === 1) {
        spread += turn.dir;
        keepWindow(spread);
        cb.current.onSpread(spread);
      }
      turn = null;
      anim = null;
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      if (anim && turn) {
        const t = (now - anim.start) / anim.ms;
        turn.p = anim.from + (anim.to - anim.from) * ease(t, anim.smooth);
        if (t >= 1) {
          turn.p = anim.to;
          finishAnim();
        }
      }
      draw();
      if (anim || dragging) request();
    };
    function request() {
      if (!raf && !disposed) raf = requestAnimationFrame(frame);
    }

    const animateTo = (to: 0 | 1, ms: number, smooth: boolean) => {
      if (!turn) return;
      anim = { from: turn.p, to, start: performance.now(), ms, smooth };
      request();
    };

    const canGo = (dir: 1 | -1) => (dir === 1 ? spread < spreads.length - 1 : spread > 0);

    api.current = {
      turn(dir) {
        if (turn || anim) return;
        if (dir === 1 && !canGo(1)) {
          spread = 0; // fim do exemplo: volta à capa
          keepWindow(spread);
          cb.current.onSpread(spread);
          request();
          return;
        }
        if (!canGo(dir)) return;
        turn = { dir, p: 0, grabY: 0.65, dragY: 0 };
        animateTo(1, 1000, true);
      },
    };

    // ---- arrasto ----
    let dragging = false;
    let pointerId = -1;
    let startX = 0;
    let startY = 0;
    let startDir: 1 | -1 = 1;
    let fx0 = 1;
    let moved = false;
    let lastP = 0;
    let lastT = 0;
    let velocity = 0;

    const local = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const outward = (x: number, dir: 1 | -1) => {
      const { halfW, spine } = geometry();
      return (dir === 1 ? x - spine : spine - x) / halfW;
    };

    const onDown = (e: PointerEvent) => {
      if (turn || anim || e.button > 0) return;
      const { x, y } = local(e);
      const { halfW, bookH, ox, oy, spine } = geometry();
      if (x < ox || x > ox + 2 * halfW || y < oy || y > oy + bookH) return;
      const dir: 1 | -1 = x >= spine ? 1 : -1;
      dragging = true;
      moved = false;
      pointerId = e.pointerId;
      startX = x;
      startY = y;
      startDir = dir;
      fx0 = Math.min(1, Math.max(0.05, outward(x, dir)));
      lastP = 0;
      lastT = performance.now();
      velocity = 0;
      canvas.setPointerCapture(e.pointerId);
      cb.current.onInteract?.();
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      const { x, y } = local(e);
      const { bookH } = geometry();
      if (!moved) {
        if (Math.hypot(x - startX, y - startY) < TAP_SLOP) return;
        if (!canGo(startDir)) return;
        moved = true;
        turn = {
          dir: startDir,
          p: 0,
          grabY: Math.min(1, Math.max(0, (startY - geometry().oy) / bookH)),
          dragY: 0,
        };
      }
      if (!turn) return;
      // A folha acompanha o dedo: da borda pegada até a borda oposta do livro.
      const fx = outward(x, startDir);
      const p = Math.min(1, Math.max(0, (fx0 - fx) / (fx0 + 1)));
      const now = performance.now();
      if (now > lastT) velocity = (p - lastP) / (now - lastT);
      lastP = p;
      lastT = now;
      turn.p = p;
      turn.dragY = Math.min(0.65, Math.max(-0.65, (y - startY) / bookH));
      request();
    };

    const onUp = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (!moved || !turn) {
        // Toque: vira como no avanço automático.
        const dir = startDir;
        if (!turn && !anim) api.current?.turn(dir);
        return;
      }
      const flick = velocity > 0.0012; // soltou em movimento para frente
      const complete = turn.p > 0.4 || (flick && turn.p > 0.08);
      const target: 0 | 1 = complete ? 1 : 0;
      animateTo(target, 180 + 380 * Math.abs(target - turn.p), false);
    };

    const onCancel = (e: PointerEvent) => {
      if (!dragging || e.pointerId !== pointerId) return;
      dragging = false;
      if (turn) animateTo(0, 300, false);
    };

    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onCancel);

    // ---- tamanho ----
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cssW = Math.max(1, wrap.clientWidth);
      cssH = Math.max(1, wrap.clientHeight);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      request();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();
    cb.current.onSpread(spread);

    return () => {
      disposed = true;
      api.current = null;
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onCancel);
    };
  }, [spreads, aspect, initialSpread]);

  if (failed) {
    const cur = spreads[fallbackSpread];
    return (
      <div ref={wrapRef} className={className} style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 2 }}>
        {cur.map((ref, i) =>
          ref == null ? (
            <div key={i} style={{ width: "40%", aspectRatio: String(aspect), background: "#17171b" }} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={`/demo/p${ref.n}.webp`} alt="" style={{ height: "92%", maxWidth: "47%", objectFit: "contain" }} />
          ),
        )}
      </div>
    );
  }

  return (
    <div ref={wrapRef} className={className}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", display: "block", touchAction: "none", cursor: "grab" }}
        aria-hidden="true"
      />
    </div>
  );
});
