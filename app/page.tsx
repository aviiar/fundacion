import { site } from "@/content/site";
import { Hero } from "@/components/Hero";
import { Manifesto } from "@/components/Manifesto";
import { LiveImpact } from "@/components/LiveImpact";
import { Programs } from "@/components/Programs";
import { Donate } from "@/components/Donate";
import { Faq, FinalCta, Quote, Transparency } from "@/components/Sections";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.legal.legalName,
    alternateName: site.name,
    url: site.url,
    description: site.description,
    foundingDate: String(site.founded),
    email: site.contact.email,
    address: { "@type": "PostalAddress", addressLocality: site.contact.address, addressCountry: "AR" },
    sameAs: site.social.map((s) => s.href),
  };

  return (
    <>
      <Hero />
      <Manifesto />
      <LiveImpact />
      <Programs />
      <Donate />
      <Quote />
      <Transparency />
      <Faq />
      <FinalCta />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
