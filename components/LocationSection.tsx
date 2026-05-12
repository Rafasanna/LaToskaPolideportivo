import { siteConfig } from "@/lib/siteConfig";
import styles from "./LocationSection.module.css";
import { Icon } from "./Icons";

export function LocationSection() {
  return (
    <section className={styles.location} aria-labelledby="location-title">
      <div className={styles.copy}>
        <p>Ubicación</p>
        <h2 id="location-title">¿Dónde estamos?</h2>
        <span>{siteConfig.address}</span>
        <a href={siteConfig.links.maps} target="_blank" rel="noreferrer">
          Abrir en Google Maps
          <Icon name="arrow" />
        </a>
      </div>

      <div className={styles.mapCard} aria-label="Referencia visual de ubicación">
        <div className={styles.mapPin}>
          <Icon name="pin" />
        </div>
        <strong>Alberdi 3800</strong>
        <span>Concepción del Uruguay</span>
      </div>
    </section>
  );
}
