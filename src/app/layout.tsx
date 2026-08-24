import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bodhalelaw.com";

export const metadata: Metadata = {
  title: "Bodhale | Law, Advocacy & Representation | Pune, Maharashtra",
  description:
    "Focused legal representation and counsel across litigation, property, land-related matters, and regulatory issues in Pune and Maharashtra. Contact Bodhale Advocates for a confidential consultation.",
  keywords: [
    "Bodhale Law Firm",
    "Advocate Pune",
    "Lawyers Pune",
    "Land Dispute Lawyer Pune",
    "Property Dispute Lawyer Pune",
    "Civil Litigation Lawyer Maharashtra",
    "Land Acquisition Lawyer Pune",
    "Land Acquisition Advocate Maharashtra",
    "Bombay High Court Advocate",
    "Shivajinagar Law Practice",
  ],
  authors: [{ name: "Bodhale Advocates" }],
  robots: "index, follow",
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Bodhale | Law, Advocacy & Representation | Pune",
    description:
      "Focused legal representation across litigation, property, and land-related matters in Pune & Maharashtra.",
    url: siteUrl,
    siteName: "Bodhale Advocates",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bodhale | Law, Advocacy & Representation | Pune",
    description:
      "Focused legal representation across litigation, property, and land-related matters in Pune & Maharashtra.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-[#F7F3EC] text-[#1F1F1F] font-sans antialiased selection:bg-[#14213D] selection:text-[#F7F3EC]">
        {children}
      </body>
    </html>
  );
}
