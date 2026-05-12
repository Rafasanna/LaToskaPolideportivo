import { siteConfig } from "@/lib/siteConfig";
import styles from "./Header.module.css";
import { Icon } from "./Icons";
import { LogoMark } from "./LogoMark";
import { SideMenu } from "./SideMenu";
import { ClubMoments } from "./ClubMoments";

export function Header() {
  return (
    <header className={styles.header}>
      <SideMenu />
      <div className={styles.heroVisual} aria-hidden="true" />
      <div className={styles.energyLines} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className={styles.content}>
        <div className={styles.profile}>
          <LogoMark />
          <div>
            <p className={styles.kicker}>Polideportivo</p>
            <h1>{siteConfig.name}</h1>
            <p className={styles.handle}>@latoskacdu</p>
          </div>
        </div>

        <p className={styles.subtitle}>{siteConfig.subtitle}</p>

        <div className={styles.tags} aria-label="Actividades">
          {siteConfig.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <a
          className={styles.address}
          href={siteConfig.links.maps}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="pin" />
          {siteConfig.address}
        </a>

        <ClubMoments />
      </div>
    </header>
  );
}
