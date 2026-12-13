import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Engineer.PU CMMS",
  description: "Computerized Maintenance Management System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}