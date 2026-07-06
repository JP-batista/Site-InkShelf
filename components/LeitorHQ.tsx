import { PhoneMockup } from "./PhoneMockup";
import styles from "./LeitorHQ.module.css";

const FEATURES = [
  {
    title: "Direção de leitura",
    text: "Da esquerda para a direita (LTR) ou da direita para a esquerda (RTL).",
  },
  {
    title: "Orientação",
    text: "Navegação horizontal ou vertical, do seu jeito.",
  },
  {
    title: "Ajuste de imagem",
    text: "Página inteira, altura, largura ou preencher a tela.",
  },
  {
    title: "Página dupla",
    text: "Uma, duas lado a lado, ou dupla com capa isolada.",
  },
  {
    title: "Modo noturno",
    text: "Escala de cinza ou inversão de cores.",
  },
  {
    title: "Correção de cores RGB",
    text: "Balanço de branco, vibrance e gamma por canal.",
  },
  {
    title: "Recorte de bordas",
    text: "Corta margens brancas automaticamente.",
  },
  {
    title: "Zoom e gestos",
    text: "Pinch-to-zoom em qualquer parte da página.",
  },
];

const TRANSITIONS = [
  {
    name: "Translate",
    text: "As páginas se empurram lateralmente — o comportamento clássico.",
  },
  { name: "Page", text: "A próxima página desliza por cima da anterior." },
  {
    name: "In-place",
    text: "Páginas fixas com cross-fade suave, sem deslocamento.",
  },
  {
    name: "Scale",
    text: "A próxima página entra em escala e se encaixa com fade.",
  },
  { name: "Contínuo", text: "Fluxo sem quebras, uma página após a outra." },
];

const CHIPS = [
  "Marcadores com etiqueta",
  "Brilho manual ou automático",
  "Fundo pela cor da página",
  "Manter tela acesa",
  "Arquivo anterior / próximo",
];

export function LeitorHQ() {
  return (
    <section id="leitor" className={styles.section}>
      <div className={styles.phoneWrap}>
        <div className={styles.phoneGlow} aria-hidden="true" />
        <PhoneMockup
          width={288}
          height={596}
          imageSrc="/assets/tela-leitura.png"
          imageAlt="Tela do leitor de HQ do InkShelf com os controles abertos"
        />
      </div>

      <div>
        <p className="eyebrow">Leitor de HQ · CBZ · CBR · PDF</p>
        <h2 className={`h2 ${styles.title}`}>
          Um leitor que leva quadrinhos a sério
        </h2>
        <p className={styles.lead}>
          Abre em modo imersivo, com toda a interface a um toque no centro da
          tela. E daí você ajusta cada detalhe.
        </p>

        <div className={styles.featureGrid}>
          {FEATURES.map((f) => (
            <div key={f.title}>
              <h4 className={styles.featureTitle}>{f.title}</h4>
              <p className={styles.featureText}>{f.text}</p>
            </div>
          ))}
        </div>

        <div className={styles.transitions}>
          <h4 className={styles.transitionsTitle}>Transições de tela</h4>
          <p className={styles.transitionsSub}>
            Cinco jeitos de a página mudar — escolha o que combina com sua
            leitura.
          </p>
          <div className={styles.transitionsGrid}>
            {TRANSITIONS.map((t) => (
              <div key={t.name}>
                <span className={styles.transitionName}>{t.name}</span>
                <p className={styles.transitionText}>{t.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.chips}>
          {CHIPS.map((chip) => (
            <span key={chip} className={styles.chip}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
