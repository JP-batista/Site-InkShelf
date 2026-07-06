import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    q: "O InkShelf baixa ou encontra arquivos para mim?",
    a: "Não. O InkShelf é apenas um leitor e organizador. Ele mostra os arquivos que já estão no seu aparelho — você aponta as pastas e ele cuida do resto.",
  },
  {
    q: "Quais formatos são suportados?",
    a: "CBZ, CBR, ZIP e RAR abrem no leitor de quadrinhos, junto com PDF. Arquivos EPUB abrem no leitor de livros dedicado.",
  },
  {
    q: "Posso adicionar mais de uma pasta?",
    a: "Sim. Você pode adicionar quantas pastas raiz quiser, e o conteúdo de todas aparece unificado na Biblioteca, com a hierarquia preservada exatamente como no dispositivo.",
  },
  {
    q: "Meu progresso e favoritos são preservados ao atualizar?",
    a: "Sempre. A varredura é incremental: ela adiciona, remove ou atualiza só o que mudou em disco, mantendo progresso, favoritos e capas já definidas.",
  },
  {
    q: "Preciso de internet?",
    a: "Não. Tudo funciona localmente: o acervo, as capas em cache e o banco de dados SQLite ficam no seu próprio aparelho.",
  },
];

export function Faq() {
  return (
    <section id="faq" className={styles.section}>
      <div className={styles.inner}>
        <h2 className={styles.title}>Perguntas frequentes</h2>
        <div className={styles.list}>
          {QUESTIONS.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary className={styles.summary}>
                {item.q}
                <span className={styles.plus}>+</span>
              </summary>
              <p className={styles.answer}>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
