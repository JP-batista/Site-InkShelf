import styles from "./CtaDownload.module.css";

export function CtaDownload() {
  return (
    <section id="baixar" className={styles.section}>
      <div className={styles.aura} aria-hidden="true" />
      <div className={styles.inner}>
        <h2 className={styles.title}>
          Sua biblioteca merece um leitor de verdade
        </h2>
        <p className={styles.sub}>
          O InkShelf chega em breve ao Google Play. Sem cadastro, sem nuvem
          obrigatória — só você e o que você já tem.
        </p>
        <a href="#top" className={styles.button}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.6 2.2a1 1 0 0 0-.5.87v17.86a1 1 0 0 0 .5.87l10.2-9.8zM15 11.2 5.9 2.5l10.8 6.2zM17.6 13 21 11a1.2 1.2 0 0 0 0-2l-3.4-2-3 2.9zM15 12.8l1.7 1.7-10.8 6.2z" />
          </svg>
          <span className={styles.buttonLabel}>
            <span className={styles.buttonSmall}>Em breve no</span>
            <span className={styles.buttonBig}>Google Play</span>
          </span>
        </a>
      </div>
    </section>
  );
}
