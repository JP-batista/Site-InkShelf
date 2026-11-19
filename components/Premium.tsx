import styles from "./Premium.module.css";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.jotape.inkshelf";

const FREE_ITEMS = [
  "Biblioteca local (SAF), sem limite de pastas ou de tamanho",
  "Leitura normal e contínua de HQs e EPUB",
  "Zoom, gestos, zonas de toque e botões de volume",
  "Avanço com zoom configurável",
  "Tema Vermelho, claro e escuro",
  "Favoritos, marcadores e Tela Inicial",
  "1 fonte remota (Komga ou Kavita)",
  "Até 2 Listas de Leitura, sem sincronizar com servidor",
];

const PREMIUM_ITEMS = [
  "Modo Painel — o quadro atual ampliado no centro da tela",
  "Modo Balão — balão a balão, ampliado, na ordem de leitura",
  "Modo Livro — dobra de papel realista",
  "Rolagem automática das páginas",
  "Listas de Leitura ilimitadas, sincronizadas com Komga e Kavita",
  "EPUB: destaques e notas, busca, ouvir em voz alta, exportar anotações e fontes próprias",
  "As outras 7 cores de tema",
  "Várias fontes remotas Komga e Kavita",
  "Histórico completo de leitura",
  "Estatísticas detalhadas",
];

function CheckIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Premium() {
  return (
    <section id="premium" className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Grátis para começar</p>
        <h2 className="h2">InkShelf Premium</h2>
        <p className={styles.sub}>
          O essencial é grátis, sem pegadinha. Uma assinatura opcional
          desbloqueia os recursos mais avançados de leitura e organização.
        </p>
      </div>

      <div className={styles.grid}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Grátis</h3>
            <span className={styles.price}>R$ 0</span>
          </div>
          <ul className={styles.list}>
            {FREE_ITEMS.map((item) => (
              <li key={item}>
                <span className={styles.checkFree}>
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={`${styles.card} ${styles.cardPremium}`}>
          <div className={styles.cardHeader}>
            <h3 className={styles.cardTitle}>Premium</h3>
            <span className={styles.price}>
              R$ 5,99<span className={styles.priceSuffix}>/mês</span>
            </span>
          </div>
          <p className={styles.priceNote}>
            ou R$ 59,99/ano · 7 dias de teste grátis
          </p>
          <ul className={styles.list}>
            {PREMIUM_ITEMS.map((item) => (
              <li key={item}>
                <span className={styles.checkPremium}>
                  <CheckIcon />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noreferrer"
            className={styles.cta}
          >
            Assinar pelo app
          </a>
        </div>
      </div>

      <p className={styles.footnote}>
        Assinatura recorrente via Google Play, cancele quando quiser. O teste
        grátis de 7 dias vale uma vez por conta, para quem nunca assinou. Preço
        convertido automaticamente pelo Play na moeda local. Sem conta ou
        cadastro no InkShelf — só o login que já existe na Google Play.
      </p>
    </section>
  );
}
