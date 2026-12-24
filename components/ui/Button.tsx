import styles from "./Button.module.css";

/** Primary button (design.md section 10): a label and an arrow block joined at a seam. */
export function Button({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={styles.button} href={href}>
      <span className={styles.label}>{children}</span>
      <span className={styles.arrow}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 10h15M11 4l6 6-6 6" />
        </svg>
      </span>
    </a>
  );
}
