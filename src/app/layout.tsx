import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Comunidade Batista em Barcelos",
    template: "%s | Comunidade Batista em Barcelos",
  },
  description:
    "Comunidade Batista em Barcelos: cultos, pequenos grupos e missões. Uma igreja com história, fé e propósito.",
  applicationName: "Comunidade Batista em Barcelos",
  openGraph: {
    title: "Comunidade Batista em Barcelos",
    description:
      "Cultos, pequenos grupos e missões em Barcelos. Venha fazer-nos uma visita!",
    siteName: "Comunidade Batista em Barcelos",
    locale: "pt_PT",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}