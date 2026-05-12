import { siteConfig } from "@/lib/siteConfig";
import styles from "./Footer.module.css";
import { LogoMark } from "./LogoMark";

export function Footer() {
  const rafaelaWhatsapp =
    "https://wa.me/5493446608118?text=%C2%A1Hola!%20Vi%20una%20p%C3%A1gina%20web%20hecha%20por%20vos%20y%20quer%C3%ADa%20consultar%20por%20un%20presupuesto%20%F0%9F%98%8A";

  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <LogoMark small />
        <p>La Toska — Polideportivo</p>
      </div>

      <nav aria-label="Links rápidos">
        <a href={siteConfig.links.padel} target="_blank" rel="noreferrer">
          Pádel
        </a>
        <a href={siteConfig.links.futbol} target="_blank" rel="noreferrer">
          Fútbol
        </a>
        <a href={siteConfig.links.gym} target="_blank" rel="noreferrer">
          Gym
        </a>
        <a href={siteConfig.links.whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </nav>

      <a className={styles.credit} href={rafaelaWhatsapp} target="_blank" rel="noreferrer">
        Página diseñada y creada por Rafaela Sanna
      </a>
    </footer>
  );
}
