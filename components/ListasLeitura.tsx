import { PremiumBadge } from "./PremiumBadge";
import styles from "./ListasLeitura.module.css";

const CARDS = [
  {
    title: "Monte do seu jeito",
    text: "Crie listas e adicione pastas ou arquivos por uma tela própria, ou pelo menu de contexto. Reordene arrastando.",
  },
  {
    title: "Continue na sequência",
    text: "Ao ler a partir de uma lista, o próximo arquivo é o da lista, e a Início sugere “Próximo em …”.",
  },
  {
    title: "Sincronize com o servidor",
    premium: true,
    text: "Importe as listas do Komga e do Kavita e envie as suas de volta. Nenhuma lista do servidor é apagada por engano.",
  },
  {
    title: "Grátis para começar",
    text: "Até 2 listas locais, sem sincronização. Listas além do limite nunca são apagadas.",
  },
];

export function ListasLeitura() {
  return (
    <section id="listas" className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Listas de Leitura</p>
        <h2 className={`h2 ${styles.title}`}>Sequências de leitura que você controla</h2>
        <p className={styles.sub}>
          Monte a ordem em que quer ler seus quadrinhos e livros — uma saga, um
          evento, uma estante de leituras do mês — e o InkShelf segue a lista.
        </p>
      </div>
      <div className={styles.grid}>
        {CARDS.map((c) => (
          <div key={c.title} className={styles.card}>
            <h4 className={styles.cardTitle}>
              {c.title} {c.premium && <PremiumBadge />}
            </h4>
            <p className={styles.cardText}>{c.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
