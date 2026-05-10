import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TrendScribe AI",
  description: "Autonomous Multi-Agent Trend Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
