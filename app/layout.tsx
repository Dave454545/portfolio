import type { Metadata } from "next";
import { Bricolage_Grotesque, IBM_Plex_Mono, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-display", subsets: ["latin"] });
const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono", subsets: ["latin"], weight: ["400", "500"] });

const title = "David Coulibaly | Ingénieur Cloud, Réseaux & Cybersécurité";
const description =
  "Ingénieur diplômé de l'ENSA Khouribga, à Casablanca. Kubernetes, DevOps, SOC et réseaux. Disponible immédiatement.";

export const metadata: Metadata = {
  metadataBase: new URL("https://davidportfolio.kreativacademy.com"),
  title,
  description,
  openGraph: { title, description, url: "/", locale: "fr_FR", type: "website", images: ["/david-coulibaly.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
