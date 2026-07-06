import { PhoneMockup } from "./PhoneMockup";
import styles from "./Hero.module.css";

const FORMATS = ["CBZ", "CBR", "ZIP", "RAR", "PDF", "EPUB"];

export function Hero() {
  return (
    <header id="top" className={styles.hero}>
      <div className={styles.copy}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Leitor de HQs e livros · Android
        </div>
        <h1 className={styles.title}>
          Sua estante.
          <br />
          Do jeito que <em className={styles.titleAccent}>você</em> guardou.
        </h1>
        <p className={styles.lead}>
          O InkShelf organiza os quadrinhos e livros que já estão no seu
          aparelho — com capas, progresso e ferramentas de leitura de verdade.
          Ele não baixa nem procura arquivos. O acervo é seu; ele só mostra do
          melhor jeito.
        </p>
        <div className={styles.actions}>
          <a href="#baixar" className={styles.playButton}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.6 2.2a1 1 0 0 0-.5.87v17.86a1 1 0 0 0 .5.87l10.2-9.8zM15 11.2 5.9 2.5l10.8 6.2zM17.6 13 21 11a1.2 1.2 0 0 0 0-2l-3.4-2-3 2.9zM15 12.8l1.7 1.7-10.8 6.2z" />
            </svg>
            <span className={styles.playLabel}>
              <span className={styles.playSmall}>Em breve no</span>
              <span className={styles.playBig}>Google Play</span>
            </span>
          </a>
          <a href="#recursos" className={styles.secondaryButton}>
            Ver recursos
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>
        <div className={styles.formats}>
          <span className={styles.formatsLabel}>Suporta</span>
          {FORMATS.map((f) => (
            <span key={f} className={styles.formatChip}>
              {f}
            </span>
          ))}
        </div>
      </div>

      <div className={styles.phoneWrap}>
        <div className={styles.phoneGlow} aria-hidden="true" />
        <PhoneMockup
          width={300}
          height={620}
          imageSrc="/assets/tela-biblioteca.jpg"
          imageAlt="Tela da Biblioteca do InkShelf com o acervo em grade"
          notch
          floaty
        />
        <div className={styles.progressCard}>
          <span className={styles.progressIcon}>
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div className={styles.progressText}>
            <div className={styles.progressTitle}>Progresso salvo</div>
            <div className={styles.progressSub}>Volte de onde parou</div>
          </div>
        </div>
      </div>
    </header>
  );
}
