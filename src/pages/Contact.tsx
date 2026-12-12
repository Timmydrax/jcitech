import { Mail, Phone, MapPin } from "lucide-react";
import { Seo } from "@/components/Seo";
import { PageHeading } from "./PageHeading";
import { ContactForm } from "@/components/ContactForm";
import { site } from "@/content/site";

export default function Contact() {
  const { email, phone, address } = site.contact;
  return (
    <>
      <Seo title="Contact" description="Contact JCITech Platform about your next technology project." />
      <PageHeading title="Contact us">Tell us about your project and we'll reply with how we'd approach it.</PageHeading>
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1.3fr_1fr]">
          <ContactForm />
          <ul className="space-y-4 self-start rounded-panel border border-line p-7">
            {email && <li><a className="flex items-center gap-3 hover:text-signal" href={`mailto:${email}`}><Mail className="size-5" />{email}</a></li>}
            {phone && <li><a className="flex items-center gap-3 hover:text-signal" href={`tel:${phone.replace(/\s/g, "")}`}><Phone className="size-5" />{phone}</a></li>}
            {address && <li className="flex items-start gap-3"><MapPin className="mt-0.5 size-5 shrink-0" />{address}</li>}
          </ul>
        </div>
      </section>
    </>
  );
}
