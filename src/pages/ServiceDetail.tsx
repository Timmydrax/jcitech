import { Link, Navigate, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHeading } from "./PageHeading";
import { Button } from "@/components/ui/button";
import { services } from "@/content/site";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  if (!service) return <Navigate to="/services" replace />;
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <Seo title={service.title} description={service.summary} />
      <PageHeading title={service.title}>{service.summary}</PageHeading>
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="max-w-prose text-lg leading-relaxed">{service.detail}</p>
            <h2 className="mt-10 text-2xl font-semibold">What's included</h2>
            <ul className="mt-5 space-y-3">
              {service.offers.map((o) => (
                <li key={o} className="flex items-start gap-3"><Check className="mt-1 size-5 shrink-0 text-signal" aria-hidden />{o}</li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-10"><Link to="/contact">Discuss this service</Link></Button>
          </div>
          <aside aria-label="Other services">
            <h2 className="font-display text-lg font-semibold text-ink">Other services</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {others.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`} className="block py-3 hover:text-signal">{s.title}</Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
