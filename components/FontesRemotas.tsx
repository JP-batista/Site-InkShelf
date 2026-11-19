import { PremiumBadge } from "./PremiumBadge";
import styles from "./FontesRemotas.module.css";

const SERVERS = [
  {
    name: "Komga",
    text: "Basic Auth ou API key, organização por pastas ou por série, capas em alta resolução opcionais, e metadados (criadores, gêneros, tags) nas informações e na busca.",
  },
  {
    name: "Kavita",
    text: "Autenticação por chave, mesma organização flexível, progresso e favoritos sincronizados, e metadados nas informações e na busca.",
  },
];

export function FontesRemotas() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Além das pastas do aparelho</p>
        <h2 className={`h2 ${styles.title}`}>
          Já tem um servidor? Conecte também.
        </h2>
        <p className={styles.sub}>
          O InkShelf conversa direto com servidores{" "}
          <strong>Komga</strong> e <strong>Kavita</strong> que você mesmo
          hospeda — nunca uma nuvem do InkShelf, que não existe. As
          bibliotecas remotas aparecem lado a lado com as pastas locais, com
          progresso e favoritos sincronizados nos dois sentidos. Uma fonte
          remota é grátis; a partir da segunda, e a sincronização das suas
          Listas de Leitura com as do servidor, são Premium <PremiumBadge />.
        </p>
      </div>

      <div className={styles.grid}>
        {SERVERS.map((s) => (
          <div key={s.name} className={styles.card}>
            <h3 className={styles.cardTitle}>{s.name}</h3>
            <p className={styles.cardText}>{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
