import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHeading } from "./PageHeading";
import { services } from "@/content/site";
import { CtaBand } from "@/components/home/Sections";

export default function Services() {
  return (
    <>
      <Seo title="Services" description="Custom software, web and mobile, cloud, cybersecurity, data and AI, and IT consulting from JCITech Platform." />
      <PageHeading title="Services">Technology work across the full lifecycle: design, build, secure and run.</PageHeading>
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-x-12 gap-y-12 md:grid-cols-2">
          {services.map((s) => (
            <article key={s.slug} className="border-t-2 border-ink pt-5">
              <h2 className="text-2xl font-semibold">{s.title}</h2>
              <p className="mt-3 leading-relaxed">{s.summary}</p>
              <Link to={`/services/${s.slug}`} className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-signal hover:text-signal-deep">
                Details <ArrowRight className="size-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
