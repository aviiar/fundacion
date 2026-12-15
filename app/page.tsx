import { site } from "@/content/site";
import { Hero, Marquee } from "@/components/Hero";
import { About, Mission } from "@/components/About";
import { More, Unique } from "@/components/Initiatives";
import { LiveImpact } from "@/components/LiveImpact";
import { Donate } from "@/components/Donate";
import { Alliance, Transparency } from "@/components/Alliance";
import { Closing, Faq } from "@/components/Closing";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.legalName,
    url: site.url,
    description: site.description,
    email: site.contact.email,
    telephone: site.contact.phone,
    taxID: site.legal.cuit,
    logo: `${site.url}/brand/logo-sonrisas-del-corazon.png`,
    sameAs: [`https://www.instagram.com/${site.contact.instagram}/`],
  };

  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Mission />
      <Unique />
      <More />
      <LiveImpact />
      <Donate />
      <Alliance />
      <Transparency />
      <Closing />
      <Faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
