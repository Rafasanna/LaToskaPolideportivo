import { siteConfig } from "@/lib/siteConfig";
import styles from "./QuickLinks.module.css";
import { Icon } from "./Icons";

export function QuickLinks() {
  return (
    <section className={styles.quickLinks} aria-label="Accesos rápidos">
      <div className={styles.sectionIntro}>
        <p>Accesos rápidos</p>
        <h2>Todo La Toska, en un toque.</h2>
      </div>

      <div className={styles.grid}>
        {siteConfig.quickLinks.map((link) => (
          <a
            className={styles.card}
            key={link.title}
            href={link.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className={styles.icon}>
              <Icon name={link.icon as never} />
            </span>
            <span className={styles.copy}>
              <strong>{link.title}</strong>
              <small>{link.description}</small>
            </span>
            <span className={styles.action}>
              {link.action}
              <Icon name="arrow" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
