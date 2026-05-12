import { siteConfig } from "@/lib/siteConfig";
import styles from "./TopNav.module.css";
import { LogoMark } from "./LogoMark";
import { SideMenu } from "./SideMenu";

export function TopNav() {
  return (
    <nav className={styles.navbar} aria-label="Navegación principal">
      <a className={styles.brand} href="#" aria-label="Ir al inicio">
        <LogoMark small />
        <span>La Toska</span>
      </a>

      <div className={styles.links}>
        <a href={siteConfig.links.padel} target="_blank" rel="noreferrer">
          Pádel
        </a>
        <a href={siteConfig.links.futbol} target="_blank" rel="noreferrer">
          Fútbol
        </a>
        <a href={siteConfig.links.gym} target="_blank" rel="noreferrer">
          Gym
        </a>
        <a href={siteConfig.links.salon} target="_blank" rel="noreferrer">
          Salón
        </a>
      </div>

      <a className={styles.cta} href={siteConfig.links.whatsapp} target="_blank" rel="noreferrer">
        WhatsApp
      </a>

      <div className={styles.menu}>
        <SideMenu />
      </div>
    </nav>
  );
}
