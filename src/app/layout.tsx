import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://equinedog.pl"),
  title: {
    default: "Fizjoterapia zwierząt Jelenia Góra | Equinedog",
    template: "%s | Equinedog"
  },
  description: "Mobilna fizjoterapia, osteopatia i rehabilitacja psów, kotów oraz koni na terenie Jeleniej Góry i okolic. Umów wizytę z Equinedog.",
  alternates: { canonical: "https://equinedog.pl/" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: "https://equinedog.pl/",
    siteName: "Equinedog",
    title: "Fizjoterapia zwierząt Jelenia Góra | Equinedog",
    description: "Mobilna fizjoterapia i osteopatia psów, kotów oraz koni. Indywidualne podejście i rehabilitacja na terenie Jeleniej Góry i okolic.",
    images: [{ url: "https://equinedog.pl/images/social-preview.webp", width: 1200, height: 630, alt: "Equinedog — mobilna fizjoterapia zwierząt" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Fizjoterapia zwierząt Jelenia Góra | Equinedog",
    description: "Mobilna fizjoterapia i osteopatia psów, kotów oraz koni.",
    images: ["https://equinedog.pl/images/social-preview.webp"]
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: "Equinedog",
  description: "Mobilna fizjoterapia i osteopatia zwierząt — psy, koty i konie.",
  url: "https://equinedog.pl",
  telephone: "+48 604 350 056",
  email: "equine.dog.anna@gmail.com",
  image: "https://equinedog.pl/images/o-mnie.jpg",
  logo: "https://equinedog.pl/images/logo.jpg",
  areaServed: {
    "@type": "AdministrativeArea",
    name: "Jelenia Góra i okolice"
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jelenia Góra",
    addressRegion: "dolnośląskie",
    addressCountry: "PL"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pl">
    <body>
      {children}
      <Script id="equinedog-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(localBusinessSchema)}
      </Script>
    </body>
  </html>;
}
