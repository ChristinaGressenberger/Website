import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Christina Gressenberger — Room Art",
  description: "Interior Design, Fine Art Painting und Marketing von Christina Gressenberger.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Libre+Caslon+Display&family=Tenor+Sans&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
