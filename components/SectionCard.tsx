import type { FeatureSection } from "@/lib/siteConfig";
import styles from "./SectionCard.module.css";
import { Icon } from "./Icons";

export function SectionCard({ section }: { section: FeatureSection }) {
  return (
    <article className={`${styles.card} ${styles[section.tone]}`}>
      <div className={styles.visual} aria-hidden="true">
        <span className={styles.symbol}>
          <Icon name={section.icon as never} />
        </span>
      </div>

      <div className={styles.content}>
        <p>{section.eyebrow}</p>
        <h2>{section.title}</h2>
        <span>{section.text}</span>
        <a href={section.href} target="_blank" rel="noreferrer">
          {section.button}
          <Icon name="arrow" />
        </a>
      </div>
    </article>
  );
}
