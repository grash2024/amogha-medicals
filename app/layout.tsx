import type { Metadata, Viewport } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const sans = DM_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amogha Medicals | Pharmacy in Shivaji Nagar, Davangere",
  description: "Prescription medicines, everyday health essentials and local pickup or delivery enquiries on Budihal Road in Davangere.",
  openGraph: { locale: "en_IN", type: "website", siteName: "Amogha Medicals" },
};

export const viewport: Viewport = { themeColor: "#0F3D2E" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${sans.variable} ${mono.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
        <noscript><style>{".headline-line { transform: none !important; }"}</style></noscript>
      </body>
    </html>
  );
}
