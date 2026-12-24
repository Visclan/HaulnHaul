import styles from "./Button.module.css";

/**
 * Primary button (design.md section 10): a label and an arrow block joined at a seam.
 * With no `href` yet it is shown but announced as unavailable.
 */
export function Button({ href, children }: { href: string | null; children: React.ReactNode }) {
  const content = (
    <>
      <span className={styles.label}>{children}</span>
      <span className={styles.arrow}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 10h15M11 4l6 6-6 6" />
        </svg>
      </span>
    </>
  );
  return href ? (
    <a className={styles.button} href={href}>
      {content}
    </a>
  ) : (
    <button className={styles.button} type="button" aria-disabled="true">
      {content}
    </button>
  );
}
