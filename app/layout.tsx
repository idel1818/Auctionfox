import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Auction Fox — UK Property Auction Intelligence",
  description:
    "Every UK auction lot. Analysed before the gavel drops. AI-powered due diligence for property auction investors.",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-fox-bg-primary font-body text-fox-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
