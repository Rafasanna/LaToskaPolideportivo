import { siteConfig } from "@/lib/siteConfig";
import styles from "./ClubMoments.module.css";
import { Icon } from "./Icons";

export function ClubMoments() {
  return (
    <div className={styles.moments} aria-label="Espacios destacados">
      {siteConfig.highlights.map((item) => (
        <a
          className={styles.moment}
          key={item.label}
          href={item.href}
          aria-label={item.label}
          title={item.label}
        >
          <span className={styles.photo}>
            <Icon name={item.icon as never} />
          </span>
        </a>
      ))}
    </div>
  );
}
