import Link from "next/link";
import { site } from "@/content/site";
import { Isotipo, Wordmark } from "./ui";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark grain grain-dark relative overflow-hidden bg-bosque text-papel">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 md:px-10 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Isotipo className="size-14" bg="var(--color-lima)" ink="var(--color-bosque)" leaf="var(--color-verde)" />
            <p className="mt-6 max-w-[34ch] text-lg leading-snug text-papel/75">{site.description}</p>
          </div>

          <nav aria-label="Pie de página" className="md:col-span-2 md:col-start-6">
            <p className="label text-papel/40">Navegá</p>
            <ul className="mt-5 space-y-2.5">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="ulink">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#donar" className="ulink text-lima">
                  Donar
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="label text-papel/40">Contacto</p>
            <ul className="mt-5 space-y-2.5">
              <li>
                <a href={`mailto:${site.contact.email}`} className="ulink">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.contact.phone.replace(/[^+\d]/g, "")}`} className="ulink">
                  {site.contact.phone}
                </a>
              </li>
              <li className="text-papel/70">{site.contact.address}</li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="label text-papel/40">Seguinos</p>
            <ul className="mt-5 space-y-2.5">
              {site.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="ulink">
                    {s.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-papel/15 py-6 text-sm text-papel/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legal.legalName} · CUIT {site.legal.cuit} · {site.legal.registry}
          </p>
          <div className="flex gap-6">
            <Link href="/marca" className="ulink">
              Manual de marca
            </Link>
            <a href="#top" className="ulink">
              Volver arriba ↑
            </a>
          </div>
        </div>
      </div>

      <div className="pointer-events-none select-none px-3 md:px-6" aria-hidden="true">
        <Wordmark className="-mb-[2.2%] w-full" ink="rgb(245 243 236 / 0.07)" leaf="var(--color-lima)" swayLeaf />
      </div>
    </footer>
  );
}

export function DraftBadge() {
  if (!site.draft) return null;
  return (
    <p className="no-print label fixed bottom-4 left-4 z-30 flex items-center gap-2 rounded-full bg-tinta px-3.5 py-2 !text-[0.62rem] text-lima shadow-lg">
      <span className="size-1.5 rounded-full bg-lima" />
      Borrador · contenido de ejemplo
    </p>
  );
}
