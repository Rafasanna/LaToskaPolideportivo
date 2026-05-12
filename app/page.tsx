import { CantinaMenu } from "@/components/CantinaMenu";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LocationSection } from "@/components/LocationSection";
import { ProgramSections } from "@/components/ProgramSections";
import { QuickLinks } from "@/components/QuickLinks";
import { SectionCard } from "@/components/SectionCard";
import { TopNav } from "@/components/TopNav";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <TopNav />
      <Header />
      <QuickLinks />

      <section className={styles.sections} aria-label="Espacios del club">
        {siteConfig.featureSections.map((section) => (
          <SectionCard key={section.title} section={section} />
        ))}
      </section>

      <ProgramSections />
      <CantinaMenu />
      <LocationSection />
      <Footer />

      <a
        className={styles.floatingWhatsapp}
        href={siteConfig.links.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir a La Toska por WhatsApp"
      >
        <span aria-hidden="true">☎</span>
      </a>
    </main>
  );
}
