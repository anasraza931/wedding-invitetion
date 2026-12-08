import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suhel Khan & Noshin Bano  · Wedding Invitation",
  description:
    "Nikah & Walima — Wednesday, 06 January 2027 · residence, dabok. With love, the Khan family invites you to celebrate with us.",
  keywords: [
    "Suhel Khan",
    "Noshin ",
    "Wedding Invitation",
    "Nikah",
    "Walima",
    "dabok",
    "residence",
  ],
  openGraph: {
    title: "Suhel Khan & Noshin  · Wedding Invitation",
    description: "06 January 2027 · Residence, dabok — you are invited.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#6e1f2f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Montserrat:wght@300;400;500;600;700&family=Amiri:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="icon"
          href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%236e1f2f'/%3E%3Cpath d='M40 14a18 18 0 1 0 0 36 20 20 0 1 1 0-36z' fill='%23c9a86c'/%3E%3Ccircle cx='46' cy='20' r='3.5' fill='%23e8d5a3'/%3E%3C/svg%3E"
        />
      </head>
      <body className="font-body bg-ivory text-ink antialiased">{children}</body>
    </html>
  );
}
