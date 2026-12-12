import { Link } from "react-router-dom";
import { ArrowRight, Mail, Phone } from "lucide-react";
import { qualities, reasons, services, site } from "@/content/site";
import { Button } from "@/components/ui/button";

export function Intro() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="text-3xl font-semibold sm:text-4xl">A technology partner for organisations that are growing.</h2>
          <p className="mt-5 max-w-md leading-relaxed">
            JCITech Platform builds the systems behind digital transformation, from the first design decision to day-to-day operation.
          </p>
          <Button asChild variant="outline" className="mt-7"><Link to="/about">About the company</Link></Button>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {qualities.map((q) => (
            <div key={q.title} className="grid gap-1 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
              <dt className="font-display text-xl font-semibold text-ink">{q.title}</dt>
              <dd className="leading-relaxed">{q.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function FeaturedServices() {
  return (
    <section className="bg-surface py-20 md:py-28">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="max-w-xl text-3xl font-semibold sm:text-4xl">What we can build and run for you</h2>
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-medium text-signal hover:text-signal-deep">All services <ArrowRight className="size-4" /></Link>
        </div>
        <ul className="mt-10 divide-y divide-line border-y border-line bg-white">
          {services.map((s) => (
            <li key={s.slug}>
              <Link to={`/services/${s.slug}`} className="group grid gap-2 px-5 py-6 transition-colors hover:bg-surface sm:grid-cols-[18rem_1fr_auto] sm:items-center sm:gap-8 sm:px-7">
                <span className="font-display text-xl font-semibold text-ink">{s.title}</span>
                <span className="leading-relaxed">{s.summary}</span>
                <ArrowRight className="hidden size-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-signal sm:block" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function WhyUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <h2 className="max-w-2xl text-3xl font-semibold sm:text-4xl">Why organisations work with us</h2>
        <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {reasons.map((r) => (
            <div key={r.title} className="border-l-2 border-signal pl-5">
              <h3 className="text-xl font-semibold">{r.title}</h3>
              <p className="mt-2 leading-relaxed">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  const { email, phone } = site.contact;
  return (
    <section className="bg-ink py-20 text-white/80 md:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
        <div>
          <h2 className="text-3xl font-semibold !text-white sm:text-4xl">Tell us what you want to build.</h2>
          <p className="mt-4 max-w-lg leading-relaxed">Describe the problem and we'll reply with how we'd approach it.</p>
          <Button asChild variant="onDark" size="lg" className="mt-8"><Link to="/contact">Contact us <ArrowRight /></Link></Button>
        </div>
        <ul className="space-y-3 text-sm">
          {email && <li><a href={`mailto:${email}`} className="flex items-center gap-3 hover:text-white"><Mail className="size-5" />{email}</a></li>}
          {phone && <li><a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-white"><Phone className="size-5" />{phone}</a></li>}
        </ul>
      </div>
    </section>
  );
}
