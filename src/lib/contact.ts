export type ContactPayload = { name: string; email: string; company: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactPayload, string>>;

export function validate(v: ContactPayload): ContactErrors {
  const e: ContactErrors = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter a valid email address, like name@company.com.";
  if (v.message.trim().length < 20) e.message = "Tell us a little more (at least 20 characters).";
  return e;
}

/**
 * Sends the enquiry to VITE_CONTACT_ENDPOINT (JSON POST).
 * No endpoint is configured by default, so this fails honestly instead of faking success.
 */
export async function sendContact(payload: ContactPayload): Promise<void> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
  if (!endpoint) throw new Error("NOT_CONNECTED");
  const res = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("REQUEST_FAILED");
}
