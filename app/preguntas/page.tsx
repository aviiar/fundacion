import type { Metadata } from "next";
import { site } from "@/content/site";
import { Faq } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description: `Cómo donar, ser padrino y sumar a tu empresa a ${site.legalName}.`,
};

export default function Preguntas() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: site.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    // Deja lugar para el encabezado fijo.
    <div className="pt-[4.75rem] md:pt-[5.5rem]">
      <Faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
