import styles from "./ModosVisualizacao.module.css";

const PILLS = [
  "Filtros: Todos · Não lidos · Lidos · Ocultados",
  "Ordenar por nome, quantidade ou data",
  "Busca em todo o acervo",
  "Menu de contexto ao segurar",
];

export function ModosVisualizacao() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Dois modos de visualização</p>
        <h2 className="h2">Grade ou Lista</h2>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.gradePreview}>
            <div className={`${styles.cover} ${styles.coverStack}`} />
            <div className={`${styles.cover} ${styles.coverAccent}`} />
            <div className={`${styles.cover} ${styles.coverDark}`} />
            <div className={`${styles.cover} ${styles.coverDarker}`} />
            <div className={`${styles.cover} ${styles.coverLight}`} />
            <div className={`${styles.cover} ${styles.coverDarker}`} />
          </div>
          <h3 className={styles.cardTitle}>Grade</h3>
          <p className={styles.cardText}>
            Capas em 2:3, pastas com efeito de pilha de quadrinhos. De 2 a 6
            colunas, você escolhe.
          </p>
        </div>

        <div className={styles.card}>
          <div className={styles.listPreview}>
            <div className={styles.listRow}>
              <div className={`${styles.thumb} ${styles.thumbAccent}`} />
              <div className={styles.listLines}>
                <div className={styles.lineTitle} style={{ width: "70%" }} />
                <div className={styles.lineSub} style={{ width: "40%" }} />
              </div>
            </div>
            <div className={styles.listRow}>
              <div className={`${styles.thumb} ${styles.thumbDark}`} />
              <div className={styles.listLines}>
                <div className={styles.lineTitle} style={{ width: "55%" }} />
                <div className={styles.lineSub} style={{ width: "30%" }} />
              </div>
            </div>
            <div className={styles.listRow}>
              <div className={`${styles.thumb} ${styles.thumbLight}`} />
              <div className={styles.listLines}>
                <div className={styles.lineTitle} style={{ width: "65%" }} />
                <div className={styles.lineSub} style={{ width: "35%" }} />
              </div>
            </div>
          </div>
          <h3 className={styles.cardTitle}>Lista</h3>
          <p className={styles.cardText}>
            Linhas horizontais com miniatura, título e informações. Densa e
            rápida de percorrer.
          </p>
        </div>
      </div>

      <div className={styles.pills}>
        {PILLS.map((pill) => (
          <span key={pill} className={styles.pill}>
            {pill}
          </span>
        ))}
      </div>
    </section>
  );
}
