import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Apex Motors · Concierge de Supercoches Exclusivos",
  description:
    "Acceso privado a la colección más exclusiva de supercoches de ultra lujo. Lamborghini, Ferrari, Bugatti, McLaren. Importación internacional. Servicio concierge.",
  openGraph: {
    title: "Apex Motors · Concierge de Supercoches",
    description:
      "No estás viendo coches. Estás entrando en una colección privada.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full`}
      style={{ background: "#080808" }}
    >
      <body
        className="min-h-full flex flex-col"
        style={{ background: "#080808", fontFamily: "Inter, system-ui, sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}
