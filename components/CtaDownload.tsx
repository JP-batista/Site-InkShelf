import styles from "./CtaDownload.module.css";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.jotape.inkshelf";

export function CtaDownload() {
  return (
    <section id="baixar" className={styles.section}>
      <div className={styles.aura} aria-hidden="true" />
      <div className={styles.inner}>
        <h2 className={styles.title}>
          Sua biblioteca merece um leitor de verdade
        </h2>
        <p className={styles.sub}>
          Já disponível na Google Play. Sem cadastro, sem nuvem obrigatória —
          só você e o que você já tem. Gratuito para começar, com uma
          assinatura opcional para os recursos avançados.
        </p>
        <a
          href={PLAY_STORE_URL}
          target="_blank"
          rel="noreferrer"
          className={styles.button}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
          <span className={styles.buttonLabel}>
            <span className={styles.buttonSmall}>Baixar na</span>
            <span className={styles.buttonBig}>Google Play</span>
          </span>
        </a>
      </div>
    </section>
  );
}
