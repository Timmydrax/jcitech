import { Seo } from "@/components/Seo";
import { PageHeading } from "./PageHeading";
import { qualities, reasons, site } from "@/content/site";
import { CtaBand } from "@/components/home/Sections";

export default function About() {
  return (
    <>
      <Seo title="About" />
      <PageHeading title="About JCITech Platform">{site.description}</PageHeading>
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div className="space-y-5 leading-relaxed">
            {/* PLACEHOLDER: replace with the approved company story, founding year and team details */}
            <p>JCITech Platform helps organisations adopt technology with confidence, building systems that are scalable, secure and intelligent.</p>
            <p>We work across software development, cloud, security and data, and we focus on solutions your team can run and extend without us.</p>
          </div>
          <dl className="divide-y divide-line border-y border-line">
            {[...qualities, ...reasons.slice(2)].map((i) => (
              <div key={i.title} className="grid gap-1 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                <dt className="font-display text-lg font-semibold text-ink">{i.title}</dt>
                <dd>{i.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
