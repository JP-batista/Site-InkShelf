import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Política de Privacidade — InkShelf",
  description:
    "Como o InkShelf trata as informações do usuário: funcionamento local por padrão, sincronização remota opcional, assinatura via Google Play Billing, sem anúncios e sem venda de dados.",
};

const SECTIONS: {
  num: string;
  title: string;
  body: string;
  list?: string[];
  after?: string;
}[] = [
  {
    num: "01",
    title: "Coleta de dados",
    body: "O InkShelf não exige criação de conta e não possui login próprio. Boa parte do funcionamento do aplicativo é local: os arquivos selecionados pelo usuário são utilizados apenas para organizar a biblioteca e permitir a leitura dentro do próprio app. Para quem optar por conectar uma biblioteca remota (ver seção 03), algumas informações passam a trafegar entre o dispositivo do usuário e o servidor escolhido por ele — nunca com o InkShelf ou com terceiros.",
  },
  {
    num: "02",
    title: "Acesso a arquivos do dispositivo",
    body: "O aplicativo pode acessar arquivos e pastas escolhidos diretamente pelo usuário para permitir a leitura e organização da biblioteca local. Esse acesso é usado exclusivamente para o funcionamento do app.",
  },
  {
    num: "03",
    title: "Conexão com servidores remotos (opcional)",
    body: "O InkShelf permite, de forma totalmente opcional, conectar bibliotecas hospedadas em servidores Komga ou Kavita — em geral, servidores próprios (self-hosted) configurados e controlados pelo próprio usuário. Essa função só é ativada se o usuário decidir usá-la. Ao conectar um servidor remoto:",
    list: [
      "As credenciais informadas (usuário e senha, ou chave de API) são armazenadas de forma criptografada no dispositivo, usando os recursos de segurança do próprio Android;",
      "Essas credenciais são enviadas ao servidor escolhido pelo usuário, exclusivamente para autenticação;",
      "O aplicativo baixa do servidor informações da biblioteca (títulos, capas e arquivos), conforme solicitado pelo usuário;",
      "O progresso de leitura e os favoritos podem ser sincronizados de volta com esse mesmo servidor, para manter a experiência consistente entre dispositivos.",
    ],
    after: "O InkShelf não opera nenhum servidor próprio, não tem acesso a esses dados e não os recebe em nenhum momento — toda a comunicação acontece diretamente entre o dispositivo do usuário e o servidor que ele mesmo escolheu e configurou. A segurança do servidor conectado, incluindo o uso de conexões criptografadas (HTTPS) quando disponíveis, é de responsabilidade do usuário.",
  },
  {
    num: "04",
    title: "Armazenamento local",
    body: "O InkShelf pode armazenar localmente informações como:",
    list: [
      "Progresso de leitura;",
      "Favoritos;",
      "Configurações do aplicativo;",
      "Cache de capas e metadados locais necessários ao funcionamento.",
    ],
    after: "Essas informações permanecem no dispositivo do usuário.",
  },
  {
    num: "05",
    title: "Assinatura (InkShelf Premium)",
    body: "O InkShelf oferece uma assinatura opcional que desbloqueia recursos extras do aplicativo. A compra e a renovação são processadas inteiramente pelo Google Play Billing — o InkShelf nunca recebe nem armazena dados de cartão ou pagamento; isso é tratado diretamente pela Google, conforme a política de privacidade dela.",
    list: [
      "O aplicativo consulta a Google Play para verificar se a assinatura está ativa, e guarda esse status localmente no dispositivo para funcionar offline depois da primeira verificação;",
      "Não é necessário criar conta ou fazer login no InkShelf para assinar — a compra usa a conta Google já configurada no aparelho;",
      "Cancelar a assinatura é feito diretamente pela Google Play, fora do InkShelf.",
    ],
  },
  {
    num: "06",
    title: "Compartilhamento de dados",
    body: "O InkShelf não vende os dados do usuário. Fora da conexão opcional com um servidor remoto escolhido pelo próprio usuário (ver seção 03), o InkShelf não compartilha arquivos ou informações da biblioteca com terceiros.",
  },
  {
    num: "07",
    title: "Anúncios, estatísticas de uso e serviços de terceiros",
    body: "Atualmente, o InkShelf não exibe anúncios. A compra da assinatura Premium é processada pelo Google Play Billing (ver seção 05). O aplicativo usa o Firebase Analytics (Google) para entender como o app é usado e melhorar a experiência — dados agregados, usados para orientar o desenvolvimento do app e acompanhar a assinatura, nunca vendidos ou usados para anúncios personalizados. O que pode ser coletado:",
    list: [
      "Métricas gerais de uso, como número de usuários ativos e de novos usuários;",
      "Ações dentro do aplicativo, como a exibição das telas da assinatura Premium e o resultado de uma compra (iniciada, concluída, cancelada ou com erro);",
      "Os primeiros passos depois de instalar: telas do tutorial vistas, se uma biblioteca foi adicionada, a quantidade de arquivos encontrados em faixas (por exemplo, de 11 a 100), o formato do primeiro arquivo aberto, se ele abriu e se algumas páginas foram lidas;",
      "O valor e a moeda das assinaturas, informados pelo Google Play;",
      "Uma classificação interna da instalação (usuário comum ou instalação de desenvolvimento e teste do próprio desenvolvedor);",
      "Um identificador da instalação do aplicativo, gerado pelo Firebase, e a localização aproximada, deduzida do endereço IP.",
    ],
    after: "O InkShelf não envia nomes de arquivos, títulos de quadrinhos ou livros, caminhos de pastas, endereços de servidores, credenciais, nem o conteúdo de páginas, imagens, anotações ou textos lidos, e não usa o ID de publicidade. Esses dados são mantidos por até 14 meses. Nas versões mais recentes do aplicativo, você pode desativar essa coleta a qualquer momento em Configurações > Sobre > Privacidade. O tratamento desses dados pelo Google segue a política de privacidade da própria Google.",
  },
  {
    num: "08",
    title: "Segurança",
    body: "O desenvolvedor adota medidas razoáveis para reduzir riscos de acesso não autorizado às informações tratadas pelo aplicativo, incluindo o uso de criptografia para credenciais salvas no dispositivo. No entanto, nenhum método de armazenamento ou transmissão é totalmente isento de riscos.",
  },
  {
    num: "09",
    title: "Retenção e exclusão de dados",
    body: "Como regra geral, os dados utilizados pelo InkShelf permanecem localmente no dispositivo do usuário até que sejam removidos pelo próprio usuário, pela desinstalação do aplicativo ou pela limpeza dos dados do app no sistema Android. Credenciais de servidores remotos são removidas do dispositivo quando o usuário desconecta a respectiva biblioteca. Os dados de estatísticas de uso descritos na seção 07 ficam nos servidores do Firebase (Google) por até 14 meses.",
  },
  {
    num: "10",
    title: "Crianças",
    body: "O InkShelf não é direcionado especificamente a crianças e não coleta intencionalmente dados pessoais de crianças.",
  },
  {
    num: "11",
    title: "Alterações nesta política",
    body: "Esta Política de Privacidade pode ser atualizada periodicamente. A versão mais recente estará sempre disponível nesta página.",
  },
];

const RESUMO = [
  <>
    Funciona <strong>localmente</strong> no seu dispositivo — a sincronização
    remota é <strong>100% opcional</strong>.
  </>,
  <>
    Sem conta própria, sem login obrigatório e <strong>sem anúncios</strong>.
  </>,
  <>
    Seus arquivos só saem do dispositivo se você conectar, por escolha
    própria, um servidor remoto — e, mesmo assim,{" "}
    <strong>só trafegam com o servidor que você mesmo escolheu</strong>.
  </>,
  <>
    Usa o <strong>Firebase Analytics</strong> para estatísticas de uso e da
    assinatura — sem nomes de arquivos, títulos ou conteúdo da sua biblioteca,
    e nunca para anúncios personalizados. Você pode desativar essa coleta nas
    configurações do app.
  </>,
];

function CheckIcon() {
  return (
    <svg
      width="18"
      height="18"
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

export default function Privacidade() {
  return (
    // Tema Vermelho fixo nesta página (sem troca de tema) — o wrapper
    // sobrescreve --accent/--accent-soft localmente, ignorando o tema salvo.
    <div className={styles.page}>
      <div className={styles.ambientGlow} aria-hidden="true" />

      <nav className={styles.nav}>
        <Link href="/" className={styles.brand}>
          <Image
            src="/assets/icon-E63946.png"
            alt="InkShelf"
            width={36}
            height={36}
            className={styles.brandIcon}
          />
          <span className={styles.wordmark}>
            Ink<span className={styles.wordmarkAccent}>Shelf</span>
          </span>
        </Link>
        <Link href="/" className={styles.backLink}>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
          Voltar ao site
        </Link>
      </nav>

      <main className={styles.main}>
        <p className={styles.kicker}>Política de Privacidade</p>
        <h1 className={styles.title}>Sua leitura fica com você</h1>
        <p className={styles.intro}>
          O InkShelf é um aplicativo de leitura e organização de arquivos
          digitais — como CBZ, CBR, CB7, CBT, PDF e EPUB — que funciona
          localmente no dispositivo, com suporte opcional a sincronização com
          um servidor remoto escolhido pelo próprio usuário e a uma assinatura
          opcional (InkShelf Premium). Esta política explica, em termos
          simples, como o app trata as informações do usuário.
        </p>
        <div className={styles.updatePill}>
          <span className={styles.pillDot} />
          Última atualização: 26/12/2026
        </div>

        <div className={styles.summaryCard}>
          <h2 className={styles.summaryTitle}>Em resumo</h2>
          <div className={styles.summaryList}>
            {RESUMO.map((item, i) => (
              <div key={i} className={styles.summaryRow}>
                <span className={styles.summaryCheck}>
                  <CheckIcon />
                </span>
                <span className={styles.summaryText}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.sections}>
          {SECTIONS.map((section, i) => (
            <section
              key={section.num}
              className={`${styles.policySection} ${i > 0 ? styles.policySectionDivided : ""}`}
            >
              <h2 className={styles.sectionTitle}>
                <span className={styles.sectionNum}>{section.num}</span>
                {section.title}
              </h2>
              <p className={styles.sectionBody}>{section.body}</p>
              {section.list && (
                <ul className={styles.sectionList}>
                  {section.list.map((item) => (
                    <li key={item} className={styles.sectionListItem}>
                      <span className={styles.listDot} />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {section.after && (
                <p className={styles.sectionAfter}>{section.after}</p>
              )}
            </section>
          ))}
        </div>

        <section className={styles.contactCard}>
          <div className={styles.contactGlow} aria-hidden="true" />
          <div className={styles.contactInner}>
            <h2 className={styles.sectionTitle}>
              <span className={styles.sectionNum}>12</span>Contato
            </h2>
            <p className={styles.contactIntro}>
              Em caso de dúvidas sobre esta Política de Privacidade, entre em
              contato:
            </p>
            <div className={styles.contactRows}>
              <div className={styles.contactRow}>
                <span className={styles.contactIcon}>
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                </span>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>Desenvolvedor</div>
                  <div className={styles.contactValue}>
                    João Pedro Batista Araújo
                  </div>
                </div>
              </div>
              <div className={styles.contactRow}>
                <span className={styles.contactIcon}>
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>E-mail</div>
                  <a
                    href="mailto:inkshelfapp@gmail.com"
                    className={styles.contactValue}
                  >
                    inkshelfapp@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <Link href="/" className={styles.brand}>
          <Image
            src="/assets/icon-E63946.png"
            alt="InkShelf"
            width={30}
            height={30}
            className={styles.footerIcon}
          />
          <span className={styles.footerWordmark}>
            Ink<span className={styles.wordmarkAccent}>Shelf</span>
          </span>
        </Link>
        <div className={styles.tagline}>
          Leitor de HQs e livros para Android · CBZ · CBR · CB7 · CBT · PDF ·
          EPUB
        </div>
      </footer>
    </div>
  );
}
