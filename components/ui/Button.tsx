import styles from "./Button.module.css";

type Props = { children: React.ReactNode; size?: "large" } & (
  | { href: string; busy?: never }
  /** Without a link it submits the form around it. While busy it keeps its width and ignores presses. */
  | { href?: never; busy?: boolean }
);

/** Primary button (design.md section 10): a label and an arrow block joined at a seam. */
export function Button({ href, busy, size, children }: Props) {
  const content = (
    <>
      <span className={styles.label}>
        {busy === undefined ? (
          children
        ) : (
          <>
            <span className={styles.name} data-hidden={busy}>
              {children}
            </span>
            <span className={styles.name} data-hidden={!busy}>
              Sending…
            </span>
          </>
        )}
      </span>
      <span className={styles.arrow}>
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path d="M2 10h15M11 4l6 6-6 6" />
        </svg>
      </span>
    </>
  );
  return href === undefined ? (
    <button className={styles.button} data-size={size} type="submit" aria-disabled={busy || undefined}>
      {content}
    </button>
  ) : (
    <a className={styles.button} data-size={size} href={href}>
      {content}
    </a>
  );
}
