import styles from "./Faq.module.css";

const QUESTIONS = [
  {
    q: "O InkShelf baixa ou encontra arquivos para mim?",
    a: "Não. O InkShelf é um leitor e organizador. Ele mostra os arquivos que já estão no seu aparelho — você aponta as pastas e ele cuida do resto. Opcionalmente, também conecta a um servidor Komga ou Kavita que você mesmo hospeda; nunca uma nuvem ou catálogo do InkShelf.",
  },
  {
    q: "Quais formatos são suportados?",
    a: "CBZ, CBR (RAR4 e RAR5), CB7 (7-Zip) e CBT (TAR) abrem no leitor de quadrinhos, junto com PDF. Arquivos EPUB abrem no leitor de livros dedicado.",
  },
  {
    q: "O InkShelf é gratuito?",
    a: "Sim — biblioteca local, leitura normal e contínua, favoritos e o tema Vermelho são grátis para sempre. Uma assinatura opcional (InkShelf Premium) desbloqueia os modos Painel, Balão e Livro, rolagem automática, Listas de Leitura ilimitadas e sincronizadas, os recursos extras do leitor de EPUB (destaques, notas, busca, ouvir), os outros 7 temas, várias fontes remotas e histórico/estatísticas completos. Há 7 dias de teste grátis.",
  },
  {
    q: "O Modo Balão manda minhas páginas para a internet?",
    a: "Não. A detecção dos balões roda no próprio aparelho, com um modelo que já vem dentro do app — sem rede e sem chave de API. A detecção é automática e pode errar: há uma tela para corrigir os balões e a ordem de leitura de cada página, e a correção fica guardada.",
  },
  {
    q: "Posso testar o Premium antes de pagar?",
    a: "Sim. Os planos mensal (R$ 5,99) e anual (R$ 59,99) têm 7 dias de teste grátis, uma vez por conta, para quem nunca assinou. Você cancela pela Google Play quando quiser.",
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
    a: "Não, para o uso local: o acervo, as capas em cache e o banco de dados ficam no seu próprio aparelho. Só é preciso rede se você optar por conectar um servidor remoto (Komga/Kavita) ou verificar sua assinatura.",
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
