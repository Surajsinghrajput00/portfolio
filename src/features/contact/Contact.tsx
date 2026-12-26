import { useState, type FormEvent } from "react";
import { Section } from "../../components/ui/Section";
const formEndpoint = "https://formspree.io/f/xqpbwgla";
import { profile } from "../../data/portfolio";


const field = "mt-1 w-full rounded-md border border-border bg-surface px-3 py-2";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!response.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <Section id="contact" title="Contact">
      <p className="mb-6">Email me at <a className="text-accent underline" href={`mailto:${profile.email}`}>{profile.email}</a></p>
      <form onSubmit={send} className="max-w-xl space-y-4">
        <label className="block">Name<input className={field} name="name" required /></label>
        <label className="block">Email<input className={field} name="email" type="email" required /></label>
        <label className="block">Subject<input className={field} name="subject" required /></label>
        <label className="block">Message<textarea className={field} name="message" rows={5} minLength={10} required /></label>
        <input type="text" name="_gotcha" className="hidden" tabIndex={-1} autoComplete="off" />
        <button disabled={!formEndpoint || status === "sending"} className="rounded-md bg-accent px-5 py-3 font-medium text-bg disabled:opacity-50">
          {status === "sending" ? "Sending..." : "Send message"}
        </button>
        <p role="status">
          {!formEndpoint && "The form isn't connected yet. Please use email."}
          {status === "sent" && "Thank you. Your message was sent."}
          {status === "error" && "Your message was not sent. Please use email."}
        </p>
      </form>
    </Section>
  );
}
