"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./SideMenu.module.css";
import { Icon } from "./Icons";
import { LogoMark } from "./LogoMark";

const menuItems = [
  {
    title: "Reservar Pádel",
    description: "Turnos online",
    href: siteConfig.links.padel,
    icon: "racket",
  },
  {
    title: "Reservar Fútbol",
    description: "Cancha y disponibilidad",
    href: siteConfig.links.futbol,
    icon: "ball",
  },
  {
    title: "Registro Gym",
    description: "Inscripción al gimnasio",
    href: siteConfig.links.gym,
    icon: "dumbbell",
  },
  {
    title: "Cómo llegar",
    description: "Abrir Google Maps",
    href: siteConfig.links.maps,
    icon: "pin",
  },
  {
    title: "Reservas Salón",
    description: "Cumpleaños y eventos",
    href: siteConfig.links.salon,
    icon: "menu",
  },
  {
    title: "WhatsApp",
    description: "Escribinos directo",
    href: siteConfig.links.whatsapp,
    icon: "phone",
  },
];

export function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <button
        className={styles.trigger}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Abrir menú de accesos"
        aria-expanded={isOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <div className={`${styles.overlay} ${isOpen ? styles.open : ""}`}>
        <button
          className={styles.backdrop}
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Cerrar menú"
        />

        <aside className={styles.panel} aria-label="Accesos de La Toska">
          <div className={styles.panelHeader}>
            <LogoMark small />
            <div>
              <strong>La Toska</strong>
              <span>Accesos rápidos</span>
            </div>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Cerrar menú">
              ×
            </button>
          </div>

          <nav className={styles.nav}>
            {menuItems.map((item) => (
              <a key={item.title} href={item.href} target="_blank" rel="noreferrer">
                <i>
                  <Icon name={item.icon as never} />
                </i>
                <span>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </span>
                <Icon name="arrow" />
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
