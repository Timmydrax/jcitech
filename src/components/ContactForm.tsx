import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { sendContact, validate, type ContactErrors, type ContactPayload } from "@/lib/contact";
import { site } from "@/content/site";

const empty: ContactPayload = { name: "", email: "", company: "", message: "" };
type Status = "idle" | "sending" | "sent" | "error" | "not-connected";

export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof ContactPayload) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Honeypot: bots fill this hidden field.
    if ((new FormData(e.currentTarget).get("website") as string)?.length) return;
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus("sending");
    try {
      await sendContact(values);
      setStatus("sent");
      setValues(empty);
    } catch (err) {
      setStatus(err instanceof Error && err.message === "NOT_CONNECTED" ? "not-connected" : "error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-panel border border-line bg-surface p-8">
        <CheckCircle2 className="size-8 text-mint" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold">Message sent</h2>
        <p className="mt-2">Thanks. We'll reply to your email address shortly.</p>
      </div>
    );
  }

  const field = (id: keyof ContactPayload, label: string, input: React.ReactNode) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {input}
      {errors[id] && <p id={`${id}-error`} className="text-sm text-red-700">{errors[id]}</p>}
    </div>
  );
  const a11y = (id: keyof ContactPayload) => ({
    id, name: id, "aria-invalid": !!errors[id], "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {field("name", "Your name", <Input {...a11y("name")} autoComplete="name" value={values.name} onChange={set("name")} />)}
      {field("email", "Email address", <Input {...a11y("email")} type="email" autoComplete="email" value={values.email} onChange={set("email")} />)}
      {field("company", "Company (optional)", <Input {...a11y("company")} autoComplete="organization" value={values.company} onChange={set("company")} />)}
      {field("message", "How can we help?", <Textarea {...a11y("message")} value={values.message} onChange={set("message")} />)}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <Button type="submit" size="lg" disabled={status === "sending"}>
        {status === "sending" && <Loader2 className="animate-spin" aria-hidden />}
        {status === "sending" ? "Sending" : "Send message"}
      </Button>
      {status === "error" && (
        <p role="alert" className="text-sm text-red-700">We couldn't send your message. Check your connection and try again, or email {site.contact.email}.</p>
      )}
      {status === "not-connected" && (
        <p role="alert" className="text-sm text-red-700">This form isn't connected to an email service yet. Please email {site.contact.email} directly.</p>
      )}
    </form>
  );
}
