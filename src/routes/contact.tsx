import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "./services";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Solids & Models Engineering Pvt.LTD" },
      { name: "description", content: "Request a quote or speak with our engineering team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <div>
      <PageHero eyebrow="Contact" title="Tell us about your project" desc="Send your scope and we'll respond with a technical proposal — typically within 48 hours." />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Form */}
          <div className="lg:col-span-3">
            <div className="relative rounded-2xl overflow-hidden border border-border/60 bg-card/40 p-8 md:p-10">
              <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
              <form
                className="relative space-y-5"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Company" name="company" />
                <Field label="Message" name="message" textarea required />
                <button type="submit" className="inline-flex items-center gap-2 rounded-md bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground glow-cyan hover:shadow-[0_0_60px_-8px_oklch(0.78_0.14_215_/_0.7)] transition-all">
                  Send Message <Send className="h-4 w-4" />
                </button>
                {sent && (
                  <div className="rounded-md border border-primary/40 bg-primary/10 px-4 py-3 text-sm text-primary">
                    Thank you — your message has been received. We'll be in touch shortly.
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <InfoCard icon={Mail} label="Email" value="hr@solidsandmodels.com" />
            <InfoCard icon={Phone} label="Phone" value="+91 422 4618254" />
            <InfoCard icon={MapPin} label="Office" value="3 A&B SAE Gardens, Kamarajar Road, Red-Fields, Coimbatore - 641018, India" />
            <div className="glass-card rounded-2xl p-6 mt-6">
              <div className="font-display text-xs uppercase tracking-[0.25em] text-primary mb-3">Operating Hours</div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex justify-between"><span>Mon – Fri</span><span className="text-foreground">09:00 – 19:00 CT</span></div>
                <div className="flex justify-between"><span>Field Support</span><span className="text-primary">24 / 7</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text", required, textarea }: { label: string; name: string; type?: string; required?: boolean; textarea?: boolean }) {
  const base = "w-full rounded-md border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all";
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">{label}{required && <span className="text-accent ml-1">*</span>}</span>
      {textarea
        ? <textarea name={name} required={required} rows={5} className={base} />
        : <input type={type} name={name} required={required} className={base} />}
    </label>
  );
}

function InfoCard({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-border/60 bg-card/40 p-5 flex gap-4 hover:border-primary/40 transition-colors">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 border border-primary/20">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      <div>
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</div>
        <div className="text-foreground mt-1">{value}</div>
      </div>
    </div>
  );
}
