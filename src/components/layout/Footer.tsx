import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import { nav, services, site } from "@/content/site";
import { Logo } from "./Header";

export function Footer() {
  const { email, phone, address } = site.contact;
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{site.tagline}. Scalable, secure and intelligent systems for organisations that are growing.</p>
        </div>
        <FooterList title="Company" items={nav.map((n) => ({ label: n.label, to: n.to }))} />
        <FooterList title="Services" items={services.map((s) => ({ label: s.title, to: `/services/${s.slug}` }))} />
        <div>
          <h2 className="font-display text-base font-semibold text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {email && <li><a className="flex items-center gap-2 hover:text-white" href={`mailto:${email}`}><Mail className="size-4" />{email}</a></li>}
            {phone && <li><a className="flex items-center gap-2 hover:text-white" href={`tel:${phone.replace(/\s/g, "")}`}><Phone className="size-4" />{phone}</a></li>}
            {address && <li className="flex items-start gap-2"><MapPin className="mt-0.5 size-4 shrink-0" />{address}</li>}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-page py-5 text-xs">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="font-display text-base font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-2.5 text-sm">
        {items.map((i) => (
          <li key={i.to}><Link className="hover:text-white" to={i.to}>{i.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
