import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import RegistrarSW from "@/components/RegistrarSW";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gestión de gastos",
  description: "Cartera digital personal que funciona sin conexión",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    title: "Gastos",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icon-192x192.png",
    apple: "/icon-152x152.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#059669",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={bricolage.variable}>
      <body>
        <RegistrarSW />
        {children}
      </body>
    </html>
  );
}