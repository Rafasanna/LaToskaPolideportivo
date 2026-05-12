import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Toska | Polideportivo",
  description:
    "Accesos rápidos para reservas de pádel, fútbol, gimnasio, cantina, WhatsApp y ubicación de La Toska.",
};

export const viewport: Viewport = {
  themeColor: "#1d2a20",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
