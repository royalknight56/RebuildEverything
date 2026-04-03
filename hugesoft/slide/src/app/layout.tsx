import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hugesoft Slide",
  description: "Presentation editor by Hugesoft",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
