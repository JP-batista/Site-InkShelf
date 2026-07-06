"use client";

import { AppIcon } from "./theme/AppIcon";
import { THEMES, useTheme } from "./theme/ThemeProvider";
import styles from "./Temas.module.css";

function MiniPreview({ variant }: { variant: "dark" | "light" }) {
  const dark = variant === "dark";
  return (
    <div className={dark ? styles.previewDark : styles.previewLight}>
      <div className={styles.previewScreen}>
        <div className={styles.previewHeader}>
          <div
            className={styles.previewTitle}
            style={{ color: dark ? "#f4f1ea" : "#2a2620" }}
          >
            Biblioteca
          </div>
        </div>
        <div className={styles.previewGrid}>
          <div className={styles.previewCoverAccent} />
          <div className={dark ? styles.previewCoverDark : styles.previewCoverLight} />
          <div className={dark ? styles.previewCoverDark : styles.previewCoverLight} />
          <div className={dark ? styles.previewCoverDark : styles.previewCoverLight} />
          <div className={styles.previewCoverAccentDim} />
          <div className={dark ? styles.previewCoverDark : styles.previewCoverLight} />
        </div>
        <div
          className={styles.previewTabs}
          style={{
            borderTop: `1px solid ${dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)"}`,
          }}
        >
          <span className={styles.previewDotActive} />
          <span
            className={styles.previewDot}
            style={{ background: dark ? "#3a3a42" : "#c8c2b6" }}
          />
          <span
            className={styles.previewDot}
            style={{ background: dark ? "#3a3a42" : "#c8c2b6" }}
          />
        </div>
      </div>
      <div className={styles.previewLabel}>{dark ? "Escuro" : "Claro"}</div>
    </div>
  );
}

export function Temas() {
  const { accent, setAccent } = useTheme();

  return (
    <section id="temas" className={styles.section}>
      <div className={styles.header}>
        <p className="eyebrow">Aparência</p>
        <h2 className={`h2 ${styles.title}`}>Oito cores. Claro e escuro.</h2>
        <p className={styles.sub}>
          Escolha um tema — e o próprio ícone do app na tela inicial do celular
          muda para combinar. Toque numa cor abaixo para ver este site mudar
          junto.
        </p>
      </div>

      <div className={styles.iconWrap}>
        <AppIcon size={96} className={styles.bigIcon} alt="Ícone do InkShelf" />
      </div>

      <div className={styles.swatches}>
        {THEMES.map((theme) => (
          <button
            key={theme.hex}
            type="button"
            aria-label={theme.name}
            aria-pressed={accent === theme.hex}
            onClick={() => setAccent(theme.hex)}
            className={`${styles.swatch} ${accent === theme.hex ? styles.swatchActive : ""}`}
            style={{ background: theme.hex }}
          />
        ))}
      </div>

      <div className={styles.previews}>
        <MiniPreview variant="dark" />
        <MiniPreview variant="light" />
      </div>
    </section>
  );
}
