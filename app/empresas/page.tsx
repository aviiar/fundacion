import type { Metadata } from "next";
import { site } from "@/content/site";
import { Alliance } from "@/components/Alliance";

export const metadata: Metadata = {
  title: "Empresas",
  description: `Alianzas empresariales con ${site.legalName}: una alianza anual con objetivos compartidos, visibilidad e informes de impacto.`,
};

export default function Empresas() {
  return (
    // Deja lugar para el encabezado fijo.
    <div className="pt-[4.75rem] md:pt-[5.5rem]">
      <Alliance />
    </div>
  );
}
