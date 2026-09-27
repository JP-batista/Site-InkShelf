import Link from "next/link";
import { AppIcon } from "./theme/AppIcon";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <AppIcon size={32} className={styles.brandIcon} />
        <span className={styles.wordmark}>
          Ink<span className={styles.wordmarkAccent}>Shelf</span>
        </span>
      </div>
      <div className={styles.links}>
        <a href="#recursos">Recursos</a>
        <a href="#leitor">Leitor</a>
        <a href="#temas">Temas</a>
        <a href="#premium">Premium</a>
        <a href="#faq">FAQ</a>
        <Link href="/docs">Documentação</Link>
        <Link href="/privacidade">Privacidade</Link>
      </div>
      <div className={styles.tagline}>
        Leitor de HQs e livros para Android · CBZ · CBR · CB7 · CBT · PDF ·
        EPUB
      </div>
    </footer>
  );
}
