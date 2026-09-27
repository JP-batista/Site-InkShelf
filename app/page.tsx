import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Formatos } from "@/components/Formatos";
import { ComoFunciona } from "@/components/ComoFunciona";
import { FontesRemotas } from "@/components/FontesRemotas";
import { CincoTelas } from "@/components/CincoTelas";
import { ModosVisualizacao } from "@/components/ModosVisualizacao";
import { LeitorHQ } from "@/components/LeitorHQ";
import { LeitorEpub } from "@/components/LeitorEpub";
import { TelaInicial } from "@/components/TelaInicial";
import { Temas } from "@/components/Temas";
import { Premium } from "@/components/Premium";
import { Faq } from "@/components/Faq";
import { CtaDownload } from "@/components/CtaDownload";
import { Footer } from "@/components/Footer";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.site}>
      <div className={styles.ambientGlow} aria-hidden="true" />
      <Nav />
      <Hero />
      <Formatos />
      <ComoFunciona />
      <FontesRemotas />
      <CincoTelas />
      <ModosVisualizacao />
      <LeitorHQ />
      <LeitorEpub />
      <TelaInicial />
      <Temas />
      <Premium />
      <Faq />
      <CtaDownload />
      <Footer />
    </div>
  );
}
