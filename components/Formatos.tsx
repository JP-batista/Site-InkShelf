import styles from "./Formatos.module.css";

const ITEMS: { label: string; tone: "faint" | "accent" | "text" }[] = [
  { label: "CBZ", tone: "faint" },
  { label: "CBR", tone: "accent" },
  { label: "ZIP", tone: "faint" },
  { label: "RAR", tone: "text" },
  { label: "PDF", tone: "faint" },
  { label: "EPUB", tone: "accent" },
  { label: "·", tone: "faint" },
];

function MarqueeRow({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className={styles.marqueeRow} aria-hidden={ariaHidden || undefined}>
      {ITEMS.map((item, i) => (
        <span key={i} className={`${styles.marqueeItem} ${styles[item.tone]}`}>
          {item.label}
        </span>
      ))}
    </div>
  );
}

export function Formatos() {
  return (
    <section id="recursos" className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Seis formatos, um só leitor</p>
        <h2 className={styles.title}>Abra qualquer coisa que você já tem</h2>
      </div>
      <div className={styles.marquee}>
        <MarqueeRow />
        <MarqueeRow ariaHidden />
      </div>
      <div className={styles.footer}>
        <p className={styles.footerText}>
          Aponte o InkShelf para as pastas onde seus arquivos já vivem. Ele
          varre tudo recursivamente, monta o acervo com capas e mantém o que
          muda sincronizado —{" "}
          <span className={styles.footerStrong}>
            sem mover, renomear ou baixar nada
          </span>
          .
        </p>
      </div>
    </section>
  );
}
