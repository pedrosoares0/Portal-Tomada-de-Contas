import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portaltce.netlify.app"),
  title: "Portal TCE • Tomada de Contas Especial — CAR",
  description:
    "Sistema Executivo de Controle de Tomada de Contas Especial e Levantamento Mensal — CAR / SDR",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/favicon.png?v=2", type: "image/png" }],
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://portaltce.netlify.app/",
    siteName: "Portal TCE",
    title: "Portal TCE — Tomada de Contas Especial",
    description:
      "Sistema Executivo de Controle de Tomada de Contas Especial e Levantamento Mensal — CAR / SDR",
    images: [
      {
        url: "https://portaltce.netlify.app/opengraph.jpg",
        secureUrl: "https://portaltce.netlify.app/opengraph.jpg",
        width: 1200,
        height: 630,
        alt: "Portal TCE — Tomada de Contas Especial",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portal TCE — Tomada de Contas Especial",
    description:
      "Sistema Executivo de Controle de Tomada de Contas Especial e Levantamento Mensal — CAR / SDR",
    images: ["https://portaltce.netlify.app/opengraph.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-emerald-500/15 selection:text-emerald-800">
        {children}
      </body>
    </html>
  );
}
