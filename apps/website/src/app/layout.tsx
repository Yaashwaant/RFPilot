import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "rfpCOPILOT — Answer Every RFP In-Situ",
  description:
    "Autonomous AI proposal & security questionnaire assistant. Embed real Excel spreadsheets, retrieve grounded citations, and fill cells with 100% formatting fidelity.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#050507] text-zinc-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
