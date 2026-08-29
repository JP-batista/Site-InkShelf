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
          <a
            href="mailto:inkshelfapp@gmail.com?subject=Quero%20participar%20do%20teste%20do%20InkShelf%20na%20Play%20Store&body=Ol%C3%A1!%20Gostaria%20de%20participar%20do%20teste%20fechado%20do%20InkShelf%20na%20Google%20Play.%0A%0AMeu%20e-mail%20do%20Google%20(Gmail)%20%C3%A9%3A%20"
            className={styles.playButton}
          >
            <svg
              width="22"
              height="22"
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
            <span className={styles.playLabel}>
              <span className={styles.playSmall}>Entrar no teste</span>
              <span className={styles.playBig}>Google Play (Beta)</span>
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
        <p className={styles.hint}>
          Para participar, envie um e-mail para{" "}
          <strong>inkshelfapp@gmail.com</strong> informando o e-mail que
          deseja usar no teste e dizendo que gostaria de participar do teste
          do InkShelf.
        </p>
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
