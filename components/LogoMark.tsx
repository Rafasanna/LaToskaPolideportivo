import styles from "./LogoMark.module.css";

export function LogoMark({ small = false }: { small?: boolean }) {
  return (
    <span className={`${styles.logo} ${small ? styles.small : ""}`} aria-label="Logo La Toska">
      <svg viewBox="0 0 120 120" role="img">
        <path d="M33 34v54c0 11 10 16 18 8l46-45" />
        <path d="M53 80 95 39v47" />
      </svg>
    </span>
  );
}
