import { AppIcon } from "./theme/AppIcon";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <nav className={styles.nav}>
      <a href="#top" className={styles.brand}>
        <AppIcon size={36} className={styles.brandIcon} />
        <span className={styles.wordmark}>
          Ink<span className={styles.wordmarkAccent}>Shelf</span>
        </span>
      </a>
      <div className={styles.right}>
        <div className={styles.links}>
          <a href="#recursos">Recursos</a>
          <a href="#telas">Telas</a>
          <a href="#leitor">Leitor</a>
          <a href="#demo">Modos</a>
          <a href="#temas">Temas</a>
          <a href="#premium">Premium</a>
          <a href="#faq">FAQ</a>
        </div>
        <a href="#baixar" className={styles.cta}>
          Baixar
        </a>
      </div>
    </nav>
  );
}
