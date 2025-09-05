import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kandid Assignment",
  description: "Linkbird-like Leads & Campaigns",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
