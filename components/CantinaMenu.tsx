import { siteConfig } from "@/lib/siteConfig";
import styles from "./CantinaMenu.module.css";
import { Icon } from "./Icons";

export function CantinaMenu() {
  const menuWhatsapp =
    "https://wa.me/5493442311384?text=Hola%20La%20Toska%2C%20quiero%20consultar%20el%20men%C3%BA%20completo%20de%20cantina.";

  return (
    <section className={styles.menuSection} aria-labelledby="cantina-title">
      <div className={styles.frame}>
        <span className={styles.script} aria-hidden="true">
          menú
        </span>
        <div className={styles.heading}>
          <span>
            <Icon name="menu" />
          </span>
          <p>Comidas rápidas</p>
          <h2 id="cantina-title">Cantina</h2>
        </div>

        <ul className={styles.menuList}>
          {siteConfig.menu.map((item) => (
            <li key={item}>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <a className={styles.whatsappMenu} href={menuWhatsapp} target="_blank" rel="noreferrer">
          <Icon name="phone" />
          Consultar menú completo
        </a>
      </div>
    </section>
  );
}
