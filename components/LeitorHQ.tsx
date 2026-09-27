import { PhoneMockup } from "./PhoneMockup";
import { PremiumBadge } from "./PremiumBadge";
import styles from "./LeitorHQ.module.css";

const FEATURES = [
  {
    title: "Direção de leitura",
    text: "Da esquerda para a direita (LTR) ou da direita para a esquerda (RTL) — o mesmo interruptor cobre leitura ocidental e mangá.",
  },
  {
    title: "Orientação",
    text: "Navegação horizontal ou vertical, do seu jeito.",
  },
  {
    title: "Ajuste de imagem",
    text: "Página inteira, altura, largura ou tamanho original.",
  },
  {
    title: "Página dupla",
    text: "Uma, duas lado a lado, ou dupla com capa isolada.",
  },
  {
    title: "Avanço com zoom",
    text: "Com a página ampliada, avançar revela o resto dela antes de virar — o tamanho do passo é configurável.",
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
];

const MODES = [
  {
    name: "Normal",
    text: "Paginado, uma virada por vez — cinco estilos de transição visual à escolha.",
  },
  {
    name: "Contínuo",
    text: "Rolagem sem quebra entre páginas, sem virada.",
  },
  {
    name: "Painel",
    premium: true,
    text: "Detecção automática de quadros: foca e amplia painel a painel em vez de página a página.",
  },
  {
    name: "Livro",
    premium: true,
    text: "A página vira como papel de verdade — dobra realista, frente e verso simultâneos, sombra na curva.",
  },
];

const CHIPS = [
  "Rolagem automática (Premium)",
  "Zonas de toque e botões de volume totalmente personalizáveis",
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
        <p className="eyebrow">Leitor de HQ · CBZ · CBR · CB7 · CBT · PDF</p>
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
          <h4 className={styles.transitionsTitle}>Quatro modos de leitura</h4>
          <p className={styles.transitionsSub}>
            Um seletor só, sempre no mesmo lugar — escolha o que combina com
            sua leitura.
          </p>
          <div className={styles.transitionsGrid}>
            {MODES.map((m) => (
              <div key={m.name}>
                <span className={styles.transitionName}>
                  {m.name} {m.premium && <PremiumBadge />}
                </span>
                <p className={styles.transitionText}>{m.text}</p>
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
