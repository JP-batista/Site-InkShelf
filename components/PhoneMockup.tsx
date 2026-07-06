import Image from "next/image";
import styles from "./PhoneMockup.module.css";

interface PhoneMockupProps {
  width: number;
  height: number;
  /** Print real do app exibido na tela do mockup. */
  imageSrc?: string;
  imageAlt?: string;
  /** Texto exibido quando ainda não há print real. */
  placeholder?: string;
  notch?: boolean;
  floaty?: boolean;
}

/** Moldura de celular com print real do app (ou placeholder até tê-lo). */
export function PhoneMockup({
  width,
  height,
  imageSrc,
  imageAlt = "",
  placeholder,
  notch = false,
  floaty = false,
}: PhoneMockupProps) {
  return (
    <div
      className={`${styles.frame} ${floaty ? styles.floaty : ""}`}
      style={{ width, height }}
    >
      {notch && <div className={styles.notch} />}
      {imageSrc ? (
        <div className={styles.screenImage}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes={`${width}px`}
            className={styles.screenshot}
          />
        </div>
      ) : (
        <div className={styles.screenPlaceholder}>
          <span className={styles.placeholderTag}>Placeholder</span>
          <span className={styles.placeholderText}>{placeholder}</span>
        </div>
      )}
    </div>
  );
}
