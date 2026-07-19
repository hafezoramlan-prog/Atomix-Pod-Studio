import type { Metadata } from "next";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const jbm = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jbm",
  display: "swap",
});

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atomix Pod Studio — Configure your fulfillment pod",
  description:
    "A brand-side showroom for Atomix Logistics' pod fulfillment model. Configure branding, workflow, and staffing, and generate a live pod spec sheet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${jbm.variable} ${plexSans.variable} font-body bg-void text-mist antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
