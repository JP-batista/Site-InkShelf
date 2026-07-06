import styles from "./LeitorEpub.module.css";

const CHECKS = [
  {
    strong: "Texto de 20% a 300%",
    rest: "em passos de 10%, preservando o ponto de leitura.",
  },
  {
    strong: "Seis fontes",
    rest: "Merriweather, Alice, Comfortaa, Droid Serif, Noto Serif e Roboto.",
  },
  {
    strong: "Modo escuro",
    rest: "inverte o conteúdo via CSS, sem forçar a vista.",
  },
  {
    strong: "Barra deslizante",
    rest: "salta para qualquer ponto; a paginação conta todos os capítulos.",
  },
];

export function LeitorEpub() {
  return (
    <section className={styles.section}>
      <div>
        <p className="eyebrow">Leitor de EPUB</p>
        <h2 className={`h2 ${styles.title}`}>
          Livros com tipografia de verdade
        </h2>
        <p className={styles.lead}>
          Cada capítulo vira páginas reais com paginação por colunas — a
          largura exata da tela, sem rolagem infinita. A posição de leitura é
          salva e restaurada sozinha.
        </p>
        <div className={styles.checks}>
          {CHECKS.map((item) => (
            <div key={item.strong} className={styles.checkRow}>
              <span className={styles.checkIcon}>
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <div>
                <span className={styles.checkStrong}>{item.strong}</span>{" "}
                <span className={styles.checkRest}>{item.rest}</span>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.note}>
          Na primeira abertura, uma tela de preparação mede as páginas de cada
          capítulo — e guarda esse cálculo em cache para cada combinação de
          zoom, fonte e tela.
        </p>
      </div>

      <div className={styles.bookWrap}>
        <div className={styles.bookCard}>
          <div className={styles.chapterLabel}>Capítulo IV</div>
          <div className={styles.chapterTitle}>
            O peso silencioso das páginas
          </div>
          <p className={styles.bookText}>
            A luz entrava pela janela como quem pede licença, e as letras
            pareciam respirar no papel. Cada coluna se encaixava na largura
            exata da tela, transformando o texto contínuo em páginas nítidas —
            sem rolagem, sem sobressaltos, apenas o gesto simples de deslizar
            para a próxima folha.
          </p>
          <div className={styles.bookMeta}>
            <span>Merriweather · 120%</span>
            <span>142 / 318</span>
          </div>
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} />
          </div>
        </div>
      </div>
    </section>
  );
}
