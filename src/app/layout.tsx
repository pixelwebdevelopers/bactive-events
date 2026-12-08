import type { Metadata } from "next";
import { Barlow_Condensed, Archivo } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";
import {
  MotionProvider,
  ScrollProgressRail,
} from "@/components/MotionPrimitives";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display-face",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body-face",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "B Active Event Management | Precision Event & Traffic Solutions UAE",
    template: "%s | B Active Event Management",
  },
  description:
    "Organizing unforgettable experiences with passion and precision. Traffic management, event staffing, route control, VIP valets, and party planning across Abu Dhabi and the UAE.",
  keywords: [
    "B Active Event Management",
    "Traffic Management Abu Dhabi",
    "Event Management UAE",
    "Route Management Marshals",
    "VIP Valet Services Abu Dhabi",
    "Event Ushers and Crowd Management",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlowCondensed.variable} ${archivo.variable}`}
    >
      <body className="min-h-screen bg-[#09090B] text-white font-sans antialiased flex flex-col">
        <MotionProvider>
          <ScrollProgressRail />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppWidget />
        </MotionProvider>
      </body>
    </html>
  );
}
