import { site } from "@/content/site";
import { Hero, Marquee } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Initiatives";
import { Padrinos } from "@/components/Padrinos";
import { Support } from "@/components/Support";
import { Alliance } from "@/components/Alliance";
import { Faq } from "@/components/Faq";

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
      <Programs />
      <Padrinos />
      <Support />
      <Alliance />
      <Faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
