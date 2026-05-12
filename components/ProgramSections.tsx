import { siteConfig } from "@/lib/siteConfig";
import styles from "./ProgramSections.module.css";
import { Icon } from "./Icons";
import { ImageCarousel } from "./ImageCarousel";

export function ProgramSections() {
  const { footballSchool, padelClasses, salon } = siteConfig.programs;

  return (
    <section className={styles.programs} aria-label="Actividades y reservas">
      <article className={styles.program}>
        <ImageCarousel images={footballSchool.images} label="Imágenes de la escuelita de fútbol" />
        <div className={styles.copy}>
          <p>{footballSchool.eyebrow}</p>
          <h2>{footballSchool.title}</h2>
          <span>{footballSchool.text}</span>
          <dl>
            <div>
              <dt>Profesor</dt>
              <dd>{footballSchool.professor}</dd>
            </div>
            <div>
              <dt>Contacto</dt>
              <dd>{footballSchool.contact}</dd>
            </div>
          </dl>
          <a href={footballSchool.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="phone" />
            Consultar escuelita
          </a>
        </div>
      </article>

      <article className={`${styles.program} ${styles.reverse}`}>
        <ImageCarousel images={padelClasses.images} label="Imágenes de clases de pádel" />
        <div className={styles.copy}>
          <p>{padelClasses.eyebrow}</p>
          <h2>{padelClasses.title}</h2>
          <span>{padelClasses.text}</span>
          <ul>
            {padelClasses.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <dl>
            <div>
              <dt>Profesor</dt>
              <dd>{padelClasses.professor}</dd>
            </div>
            <div>
              <dt>Contacto</dt>
              <dd>{padelClasses.contact}</dd>
            </div>
          </dl>
          <a href={padelClasses.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="phone" />
            Consultar clases
          </a>
        </div>
      </article>

      <article className={styles.salon}>
        <div className={styles.salonIntro}>
          <p>{salon.eyebrow}</p>
          <h2>{salon.title}</h2>
          <span>{salon.text}</span>
          <ul>
            {salon.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <a href={salon.whatsapp} target="_blank" rel="noreferrer">
            <Icon name="phone" />
            Consultar disponibilidad
          </a>
        </div>
        <ImageCarousel images={salon.images} label="Carrusel del salón para eventos" />
      </article>
    </section>
  );
}
