import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Surfer for Hire",
  description: "A boutique surf concierge landing page for finding instructors and coastal experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
