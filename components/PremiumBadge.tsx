import styles from "./PremiumBadge.module.css";

export function PremiumBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`${styles.badge} ${className}`}>
      <svg
        className={styles.icon}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M5 8.5 2 6l2 12h16l2-12-3 2.5-4-5-3 3.5-3-3.5-4 5Z" />
      </svg>
      Premium
    </span>
  );
}
