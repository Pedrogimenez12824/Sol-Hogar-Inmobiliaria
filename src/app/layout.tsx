import type { Metadata, Viewport } from "next";
import "@fontsource/jost/300.css";
import "@fontsource/jost/400.css";
import "@fontsource/jost/500.css";
import "@fontsource/jost/600.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/great-vibes/400.css";
import "./globals.css";
import { datos, legal } from "@/components/sites/solyhogar/datos";

const titulo = "Sol & Hogar Inmobiliaria · Más que una inmobiliaria, tu hogar";
const descripcion =
  "Inmobiliaria Sol & Hogar: compra, venta, alquiler y valoración gratuita de viviendas. Te acompañamos en todo el proceso, de la primera visita a la firma.";

export const metadata: Metadata = {
  metadataBase: new URL(datos.url),
  title: { default: titulo, template: "%s" },
  description: descripcion,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Sol & Hogar Inmobiliaria",
    title: titulo,
    description: descripcion,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: titulo, description: descripcion },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1d1a17",
};

// Ficha de empresa para Google (datos estructurados schema.org).
const fichaEmpresa = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  "@id": `${datos.url}/#empresa`,
  name: "Sol & Hogar Inmobiliaria",
  slogan: "Más que una inmobiliaria, tu hogar.",
  url: datos.url,
  logo: `${datos.url}/apple-icon.png`,
  image: `${datos.url}/opengraph-image.jpg`,
  telephone: datos.whatsapp,
  email: datos.email,
  founder: { "@type": "Person", name: datos.fundador },
  address: {
    "@type": "PostalAddress",
    streetAddress: legal.domicilio,
    addressRegion: "Galicia",
    addressCountry: "ES",
  },
  areaServed: "Galicia",
  sameAs: [datos.instagramUrl],
  priceRange: "Valoración gratuita",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full scroll-smooth antialiased">
      <body className="flex min-h-full flex-col bg-ink font-sans text-cream">
        <script
          type="application/ld+json"
          // JSON generado por nosotros (sin datos del usuario): se escapa "<" por seguridad.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(fichaEmpresa).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
