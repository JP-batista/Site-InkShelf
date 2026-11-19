import styles from "./LeitorEpub.module.css";

const CHECKS = [
  {
    strong: "Leitura sob medida",
    rest: "temas, fonte e tamanho, entrelinha, espaçamento, alinhamento, hifenização, margens, brilho e luz quente; modos Paginado, Rolagem e Duas colunas.",
  },
  {
    strong: "Índice, marcadores e notas de rodapé",
    rest: "as notas abrem em popup e os saltos têm botão Voltar; “Sobre o livro” mostra série, editora, sinopse e seu tempo de leitura.",
  },
  {
    strong: "Anotações num lugar só",
    rest: "marcadores, destaques e notas de todos os seus livros, com busca e filtros, abrindo o livro direto no trecho.",
  },
  {
    strong: "Recursos Premium",
    rest: "destaques coloridos e notas, busca no livro, ouvir em voz alta, rolagem automática, exportar anotações e fontes próprias.",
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
          Um leitor próprio, com a posição exata: trocar a fonte, girar a
          tela ou alternar o modo imersivo mantém o trecho em que você estava.
          A posição de leitura é salva e restaurada sozinha.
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
          Se a assinatura acabar, você continua podendo editar, trocar a cor e
          apagar os destaques e notas que já criou.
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
