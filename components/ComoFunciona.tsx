import styles from "./ComoFunciona.module.css";

const STEPS = [
  {
    num: "01",
    title: "Adicione uma pasta",
    text: "Escolha uma ou várias pastas raiz pelo seletor do Android. Todas aparecem unificadas na Biblioteca.",
  },
  {
    num: "02",
    title: "Deixe o InkShelf varrer",
    text: "Uma varredura recursiva registra pastas, arquivos, contagens e capas num banco local. Rápida e incremental.",
  },
  {
    num: "03",
    title: "Só ler",
    text: "Capas, progresso, favoritos e marcadores — tudo preservado a cada atualização da biblioteca.",
  },
];

export function ComoFunciona() {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        {STEPS.map((step) => (
          <div key={step.num} className={styles.step}>
            <div className={styles.num}>{step.num}</div>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.text}>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
