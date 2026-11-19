import styles from "./TelaInicial.module.css";

const SECTIONS = [
  { title: "Continuar lendo", text: "Volte do ponto exato onde parou." },
  {
    title: "Continuações imediatas",
    text: "O próximo arquivo após um concluído na mesma pasta.",
  },
  {
    title: "Pastas iniciadas",
    text: "Filas de arquivos pendentes onde há progresso.",
  },
  { title: "Sugestões", text: "Pastas e arquivos ainda não iniciados." },
  {
    title: "Últimos concluídos",
    text: "Seu histórico recente, quando habilitado.",
  },
  {
    title: "Listas de Leitura",
    text: "Cartões com as suas listas; ao ler a partir de uma, a fila “Na sequência” sugere o próximo da lista.",
  },
  {
    title: "Favoritos e Atalhos",
    text: "Espelham seus favoritos e acessos rápidos.",
  },
];

export function TelaInicial() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Tela Inicial personalizável</p>
        <h2 className={`h2 ${styles.title}`}>Um hub que entende sua leitura</h2>
        <p className={styles.sub}>
          Ative nas Configurações e ela vira o ponto de entrada do app. Um
          carrossel em destaque no topo e trilhos horizontais abaixo — cada
          seção só aparece se tiver conteúdo.
        </p>
      </div>

      <div className={styles.grid}>
        {SECTIONS.map((s) => (
          <div key={s.title} className={styles.card}>
            <h4 className={styles.cardTitle}>{s.title}</h4>
            <p className={styles.cardText}>{s.text}</p>
          </div>
        ))}
      </div>

      <div className={styles.callout}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 6h16M4 12h16M4 18h16" />
          <circle cx="8" cy="6" r="2" fill="var(--bg)" />
          <circle cx="16" cy="12" r="2" fill="var(--bg)" />
          <circle cx="10" cy="18" r="2" fill="var(--bg)" />
        </svg>
        <span className={styles.calloutText}>
          Toque em <strong>Personalizar</strong> para arrastar, reordenar e
          ocultar seções do seu jeito.
        </span>
      </div>
    </section>
  );
}
