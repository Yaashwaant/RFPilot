import type { Metadata } from "next";
import "./globals.css";

function resolveSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (!raw) return "https://rfpbrain.webbrixs.in";
  const withProto = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withProto).toString().replace(/\/$/, "");
  } catch {
    return "https://rfpbrain.webbrixs.in";
  }
}

const SITE_URL = resolveSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "rfpBRAIN AI — Respond to RFPs in Minutes, Not Weeks",
    template: "%s | rfpBRAIN AI",
  },
  description:
    "rfpBRAIN AI reads raw Excel and PDF solicitations, retrieves cited answers from your company memory layer, and flags gaps instead of guessing.",
  keywords: [
    "rfpBRAIN AI",
    "AI RFP software",
    "Excel security questionnaire automation",
    "proposal assistant",
    "RFP response tool",
    "grounded citations",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "rfpBRAIN AI",
    title: "rfpBRAIN AI — Respond to RFPs in Minutes, Not Weeks",
    description:
      "Every answer is backed by a memory layer holding your company knowledge — citing past work and flagging gaps instead of guessing.",
    images: [
      {
        url: "/media/product-demo-poster.jpg",
        width: 1600,
        height: 894,
        alt: "rfpBRAIN AI live in-situ Excel RFP workspace walkthrough",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "rfpBRAIN AI — Respond to RFPs in Minutes, Not Weeks",
    description:
      "Draft compliance-checked RFP and security questionnaire responses from your company memory layer.",
    images: ["/media/product-demo-poster.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
  manifest: "/manifest.webmanifest",
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "rfpBRAIN AI",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: SITE_URL,
      description:
        "AI proposal and Excel security questionnaire assistant backed by an isolated company memory layer with source citations and gap detection.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free pilot on one live or recent solicitation",
      },
    },
    {
      "@type": "Organization",
      name: "rfpBRAIN AI",
      url: SITE_URL,
      email: "privacy@webbrixs.in",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Does rfpBRAIN AI make things up?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. rfpBRAIN AI drafts only from your own past proposals, policies, and collateral, cites what each answer is built on, and triggers a NO_SOURCE gap flag where your record is thin.",
          },
        },
        {
          "@type": "Question",
          name: "What happens to our data and past proposals?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Files are chunked and indexed into an isolated per-workspace search store, encrypted in transit (TLS 1.3) and at rest (AES-256), never pooled across customers, and deleted when you remove your workspace.",
          },
        },
      ],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body className="min-h-screen bg-[#050507] text-zinc-100 font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
