import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAITS Content Engine",
  description: "Multi-Agent Content Engine für B2B Content Operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
