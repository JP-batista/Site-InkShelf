"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AppIcon } from "@/components/theme/AppIcon";
import type { DocTreeNode } from "@/lib/docs";
import { DocsTree } from "./DocsTree";
import styles from "./DocsNav.module.css";

interface DocsNavProps {
  tree: DocTreeNode[];
  activeKey: string;
}

/**
 * Barra de navegação dos docs + drawer da árvore (mobile).
 *
 * O drawer é irmão do <nav>, nunca filho: o nav usa backdrop-filter, que cria
 * um containing block e faria o position:fixed do drawer se ancorar na altura
 * do nav em vez da viewport.
 */
export function DocsNav({ tree, activeKey }: DocsNavProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.navLeft}>
          <button
            type="button"
            className={styles.hamburger}
            aria-label={open ? "Fechar navegação" : "Abrir navegação"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
          <Link href="/" className={styles.brand}>
            <AppIcon size={36} className={styles.brandIcon} />
            <span className={styles.wordmark}>
              Ink<span className={styles.wordmarkAccent}>Shelf</span>
            </span>
            <span className={styles.navTag}>Docs</span>
          </Link>
        </div>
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
          <span className={styles.backLabel}>Voltar ao site</span>
        </Link>
      </nav>

      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <aside
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        aria-hidden={!open}
        aria-label="Navegação da documentação"
      >
        <div className={styles.drawerBody}>
          <DocsTree
            nodes={tree}
            activeKey={activeKey}
            onLinkClick={() => setOpen(false)}
          />
        </div>
      </aside>
    </>
  );
}
