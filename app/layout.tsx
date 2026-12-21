import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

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
    <html lang="fr" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
