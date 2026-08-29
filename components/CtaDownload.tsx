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
          O InkShelf está em teste fechado na Google Play. Sem cadastro, sem
          nuvem obrigatória — só você e o que você já tem. Peça para entrar no
          teste e receba o acesso por e-mail.
        </p>
        <a
          href="mailto:inkshelfapp@gmail.com?subject=Quero%20participar%20do%20teste%20do%20InkShelf%20na%20Play%20Store&body=Ol%C3%A1!%20Gostaria%20de%20participar%20do%20teste%20fechado%20do%20InkShelf%20na%20Google%20Play.%0A%0AMeu%20e-mail%20do%20Google%20(Gmail)%20%C3%A9%3A%20"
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
            <span className={styles.buttonSmall}>Entrar no teste</span>
            <span className={styles.buttonBig}>Google Play (Beta)</span>
          </span>
        </a>
        <p className={styles.hint}>
          O botão abre um e-mail pronto para <strong>inkshelfapp@gmail.com</strong>.
          Se preferir enviar manualmente, informe o e-mail que deseja usar no
          teste e diga que gostaria de participar do teste do InkShelf.
        </p>
      </div>
    </section>
  );
}
