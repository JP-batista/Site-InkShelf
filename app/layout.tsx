import type { Metadata } from "next";
import { Bebas_Neue, DM_Sans, Merriweather } from "next/font/google";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
  display: "swap",
});

const dmSans = DM_Sans({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

const merriweather = Merriweather({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-merri",
  display: "swap",
});

export const metadata: Metadata = {
  title: "InkShelf — Leitor de HQs e livros para Android",
  description:
    "O InkShelf organiza os quadrinhos e livros que já estão no seu aparelho — CBZ, CBR, CB7, CBT, PDF e EPUB — com os modos Painel, Balão e Livro, Listas de Leitura, servidores Komga/Kavita e ferramentas de leitura de verdade. Grátis para começar.",
};

// Reidrata o accent do localStorage antes do primeiro paint (evita flash do tema padrão).
const themeInitScript = `(function(){try{var v=['#E63946','#3A86FF','#2FBF71','#FF8A3D','#9B5DE5','#7D8A99','#C58A48','#6F6F6F'];var s=(localStorage.getItem('inkshelf-accent')||'').toUpperCase();var a=v.indexOf(s)>=0?s:'#E63946';var r=document.documentElement;r.style.setProperty('--accent',a);r.style.setProperty('--accent-soft','rgba('+parseInt(a.slice(1,3),16)+','+parseInt(a.slice(3,5),16)+','+parseInt(a.slice(5,7),16)+',0.14)');}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: o script de tema escreve --accent/--accent-soft
    // no <html> antes da hidratação, divergindo do HTML do servidor por design.
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${bebas.variable} ${dmSans.variable} ${merriweather.variable}`}>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
