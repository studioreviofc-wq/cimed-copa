import type { Metadata } from "next";
import { Anton, Archivo } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Cimed em Dobro · Brasil jogou, sua compra dobrou",
  description:
    "A cada jogo do Brasil na Copa, leve 2 e pague 1 em Lavitan, Carmed, Super e João & Maria. Encontre a farmácia parceira mais perto de você.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${anton.variable} ${archivo.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
