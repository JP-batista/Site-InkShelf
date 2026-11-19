import styles from "./CincoTelas.module.css";

const iconProps = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CARDS = [
  {
    title: "Biblioteca",
    text: "A tela principal. Navega o acervo em pastas, com breadcrumbs, filtros, ordenação e busca. Fixe pastas e arquivos no topo.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    title: "Continuar Lendo",
    text: "Lista plana do que está em andamento. Terminou a última página? Some daqui automaticamente.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 8v4l3 2" />
        <circle cx="12" cy="12" r="9" />
      </svg>
    ),
  },
  {
    title: "Favoritos",
    text: "Só os itens marcados. Se dois arquivos da mesma pasta são favoritos, a pasta aparece contendo só eles.",
    icon: (
      <svg {...iconProps}>
        <path d="M12 21s-7-4.3-9.3-8.4C1 9.6 2.4 6 6 6c2 0 3.2 1.2 4 2.3C10.8 7.2 12 6 14 6c3.6 0 5 3.6 3.3 6.6C19 16.7 12 21 12 21z" />
      </svg>
    ),
  },
  {
    title: "Tela Inicial",
    badge: "opcional",
    text: "Um hub inteligente com carrossel e trilhos: continuar, sugestões, favoritos e atalhos.",
    icon: (
      <svg {...iconProps}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V20h14V9.5" />
      </svg>
    ),
  },
  {
    title: "Configurações",
    text: "Biblioteca, visualização, aparência, tela inicial, histórico, estatísticas, notificações e cache.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 6.8 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0-1.1-2.7H1a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 2.6 6.8" />
      </svg>
    ),
  },
];

export function CincoTelas() {
  return (
    <section id="telas" className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">A estrutura</p>
        <h2 className="h2">Cinco destinos na barra inferior</h2>
        <p className={styles.sub}>
          Tudo a um toque de distância. A Tela Inicial é opcional — você liga
          nas Configurações.
        </p>
      </div>

      <div className={styles.grid}>
        {CARDS.map((card) => (
          <div key={card.title} className={styles.card}>
            <span className={styles.icon}>{card.icon}</span>
            <h3 className={styles.cardTitle}>
              {card.title}
              {card.badge && <span className={styles.badge}>{card.badge}</span>}
            </h3>
            <p className={styles.cardText}>{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
