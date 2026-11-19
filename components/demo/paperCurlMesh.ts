/*
 * Porte para TypeScript do `PaperCurlMesh.kt` do app InkShelf (ui/reader/curl), que por sua vez
 * é um porte das equações do cilindro de harism/android-pagecurl (Apache 2.0, 2012 Harri Smatt).
 *
 * Coordenadas da folha: lombada x=0, borda externa x=1, topo y=0, base y=aspect (altura/largura).
 * Saída em ordem de pintura. Todos os vetores são reaproveitados (nada é alocado por quadro).
 */
export class PaperCurlMesh {
  static readonly SPLITS = 48; // par: a silhueta é fronteira de faixa
  static readonly MAX_TRIANGLES = (PaperCurlMesh.SPLITS + 2) * 6;

  // Três vértices por triângulo, duas coordenadas por vértice.
  readonly positions = new Float32Array(PaperCurlMesh.MAX_TRIANGLES * 6);
  readonly source = new Float32Array(PaperCurlMesh.MAX_TRIANGLES * 6);
  readonly heights = new Float32Array(PaperCurlMesh.MAX_TRIANGLES * 3);
  readonly shade = new Float32Array(PaperCurlMesh.MAX_TRIANGLES);
  readonly back = new Uint8Array(PaperCurlMesh.MAX_TRIANGLES);
  triangleCount = 0;

  private polygon = new Float64Array(24);
  private clipped = new Float64Array(24);
  private band = new Float64Array(24);
  private cx = 0;
  private cy = 0;
  private nx = -1;
  private ny = 0;
  radius = 0;
  private length = 0;
  private sheetHeight = 1;

  /** progress=0: frente à direita; progress=1: verso à esquerda. */
  update(progress: number, aspect: number, grabY = 0.65, dragY = 0) {
    this.triangleCount = 0;
    if (!Number.isFinite(progress) || !Number.isFinite(aspect) || aspect <= 0) return;
    const p = Math.min(1, Math.max(0, progress));
    this.sheetHeight = aspect;
    const startY = Math.min(1, Math.max(0, Number.isFinite(grabY) ? grabY : 0.65)) * aspect;
    const dy = Math.min(0.65, Math.max(-0.65, Number.isFinite(dragY) ? dragY : 0)) * aspect;
    const pointerX = 1 - 2 * p;
    // O deslocamento vertical some nas duas pontas: a folha solta pousa reta.
    const pointerY = startY + dy * Math.sin(Math.PI * p);
    const dx = pointerX - 1;
    const deltaY = pointerY - startY;
    const distance = Math.hypot(dx, deltaY);
    this.nx = -1;
    this.ny = 0;
    this.cx = pointerX;
    this.cy = pointerY;
    this.radius = Math.min(0.09, Math.max(0, 2 - distance) / Math.PI);
    this.length = Math.PI * this.radius;
    if (distance > 1e-7) {
      this.nx = dx / distance;
      this.ny = deltaY / distance;
      if (distance >= this.length) {
        const translation = (distance - this.length) / 2;
        this.cx -= this.nx * translation;
        this.cy -= this.ny * translation;
      } else {
        const angle = Math.PI * Math.sqrt(distance / this.length);
        this.cx += this.nx * this.radius * Math.sin(angle);
        this.cy += this.ny * this.radius * Math.sin(angle);
      }
    } else {
      this.cx = 1;
    }
    this.cx = Math.min(1, Math.max(0, this.cx));
    this.cy = Math.min(this.sheetHeight, Math.max(0, this.cy));
    // Mantém a lombada inteira do lado reto da dobra: nenhum canto "arrancado".
    const lo = -this.cx / Math.max(1e-7, this.sheetHeight - this.cy);
    const hi = this.cx / Math.max(1e-7, this.cy);
    const slope = Math.min(hi, Math.max(lo, this.ny / Math.max(1e-7, -this.nx)));
    this.nx = -1 / Math.sqrt(1 + slope * slope);
    this.ny = slope / Math.sqrt(1 + slope * slope);

    const bound = 4 + this.sheetHeight * 2;
    this.emitBand(0, bound, false);
    if (this.length > 1e-7) {
      const S = PaperCurlMesh.SPLITS;
      for (let i = 0; i < S; i++) {
        this.emitBand((-this.length * (i + 1)) / S, (-this.length * i) / S, i >= S / 2);
      }
    }
    this.emitBand(-bound, -this.length, true);
  }

  private emitBand(low: number, high: number, isBack: boolean) {
    this.corner(0, 0, 0);
    this.corner(1, 1, 0);
    this.corner(2, 1, this.sheetHeight);
    this.corner(3, 0, this.sheetHeight);
    const count = this.clip(this.polygon, 4, this.clipped, low, true);
    const finalCount = this.clip(this.clipped, count, this.band, high, false);
    const band = this.band;
    for (let i = 1; i < finalCount - 1; i++) {
      const a = 0;
      const b = i * 2;
      const c = (i + 1) * 2;
      const area =
        (band[b] - band[a]) * (band[c + 1] - band[a + 1]) -
        (band[b + 1] - band[a + 1]) * (band[c] - band[a]);
      if (Math.abs(area) < 1e-10) continue;
      if (this.triangleCount >= PaperCurlMesh.MAX_TRIANGLES) return;
      const t = this.triangleCount++;
      this.back[t] = isBack ? 1 : 0;
      let light = 0;
      for (let j = 0; j < 3; j++) {
        const index = j === 0 ? a : j === 1 ? b : c;
        const u = band[index];
        const v = band[index + 1];
        const theta =
          this.length > 1e-7
            ? Math.min(Math.PI, Math.max(0, -u / this.radius))
            : u < 0
              ? Math.PI
              : 0;
        const curledU =
          u >= 0 ? u : u <= -this.length ? -this.length - u : -this.radius * Math.sin(theta);
        const z = this.radius * (1 - Math.cos(theta));
        const offset = t * 6 + j * 2;
        this.positions[offset] = this.cx + curledU * this.nx - v * this.ny;
        this.positions[offset + 1] = this.cy + curledU * this.ny + v * this.nx;
        this.source[offset] = Math.min(1, Math.max(0, this.cx + u * this.nx - v * this.ny));
        this.source[offset + 1] = Math.min(
          1,
          Math.max(0, (this.cy + u * this.ny + v * this.nx) / this.sheetHeight),
        );
        this.heights[t * 3 + j] = z;
        light += 0.24 * Math.sin(theta) ** 2;
      }
      this.shade[t] = light / 3;
    }
  }

  private corner(i: number, x: number, y: number) {
    this.polygon[i * 2] = (x - this.cx) * this.nx + (y - this.cy) * this.ny;
    this.polygon[i * 2 + 1] = -(x - this.cx) * this.ny + (y - this.cy) * this.nx;
  }

  private clip(
    input: Float64Array,
    count: number,
    output: Float64Array,
    edge: number,
    above: boolean,
  ): number {
    if (count === 0) return 0;
    let result = 0;
    let previous = count - 1;
    for (let i = 0; i < count; i++) {
      const x0 = input[previous * 2];
      const y0 = input[previous * 2 + 1];
      const x1 = input[i * 2];
      const y1 = input[i * 2 + 1];
      const inside0 = above ? x0 >= edge : x0 <= edge;
      const inside1 = above ? x1 >= edge : x1 <= edge;
      if (inside0 !== inside1) {
        const fraction = (edge - x0) / (x1 - x0);
        output[result * 2] = edge;
        output[result * 2 + 1] = y0 + (y1 - y0) * fraction;
        result++;
      }
      if (inside1) {
        output[result * 2] = x1;
        output[result * 2 + 1] = y1;
        result++;
      }
      previous = i;
    }
    return result;
  }
}
