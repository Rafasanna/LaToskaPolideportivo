"use client";

import { useState } from "react";
import styles from "./ImageCarousel.module.css";
import { Icon } from "./Icons";

type CarouselImage = {
  src: string;
  alt: string;
};

export function ImageCarousel({ images, label }: { images: CarouselImage[]; label: string }) {
  const [active, setActive] = useState(0);

  const goTo = (direction: -1 | 1) => {
    setActive((current) => (current + direction + images.length) % images.length);
  };

  return (
    <div className={styles.carousel} aria-label={label}>
      <div className={styles.viewport}>
        <img src={images[active].src} alt={images[active].alt} />
      </div>

      {images.length > 1 ? (
        <>
          <button className={styles.prev} type="button" onClick={() => goTo(-1)} aria-label="Imagen anterior">
            <Icon name="arrow" />
          </button>
          <button className={styles.next} type="button" onClick={() => goTo(1)} aria-label="Imagen siguiente">
            <Icon name="arrow" />
          </button>
          <div className={styles.dots} aria-label="Seleccionar imagen">
            {images.map((image, index) => (
              <button
                aria-label={`Ver imagen ${index + 1}`}
                aria-current={active === index}
                className={active === index ? styles.active : ""}
                key={image.src}
                onClick={() => setActive(index)}
                type="button"
              />
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
