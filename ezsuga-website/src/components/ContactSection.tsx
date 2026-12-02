"use client";

import { useState, type FormEvent } from "react";
import { Building2, Mail, MapPin, Phone } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { siteConfig } from "@/data/site";

type SubmitState = "idle" | "sending" | "sent" | "error" | "unconfigured";

const inputClasses =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-soft/60 focus:border-teal focus:ring-2 focus:ring-teal/30 focus:outline-none";

export default function ContactSection() {
  const [state, setState] = useState<SubmitState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Without a configured form service we do not pretend to submit.
    if (!siteConfig.formEndpoint) {
      setState("unconfigured");
      return;
    }
    setState("sending");
    try {
      const response = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(
          Object.fromEntries(new FormData(event.currentTarget).entries()),
        ),
      });
      setState(response.ok ? "sent" : "error");
    } catch {
      setState("error");
    }
  }

  return (
    <section id="contact" className="bg-mist py-20 sm:py-24" aria-label="Contact us">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Us"
          subtitle="Partner with EZSUGA — we would love to hear from you."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          {/* Contact information */}
          <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
            <h3 className="font-display text-xl font-extrabold">
              {siteConfig.legalName}
            </h3>
            <p className="mt-2 text-sm text-white/65">{siteConfig.tagline}</p>

            <ul className="mt-9 space-y-6">
              <li className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal">
                  <MapPin className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold">Registered Office</p>
                  <p className="mt-1 text-sm text-white/70">
                    {siteConfig.contact.address}
                  </p>
                  <p className="mt-1 text-xs text-white/45">
                    {siteConfig.contact.addressNote}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal">
                  <Mail className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold">Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="mt-1 block text-sm text-white/70 transition hover:text-teal"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal">
                  <Phone className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold">Phone</p>
                  <p className="mt-1 text-sm text-white/70">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-teal/15 text-teal">
                  <Building2 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold">Business Hours</p>
                  <p className="mt-1 text-sm text-white/70">
                    Monday – Friday, 9:00 AM – 6:00 PM IST
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Enquiry form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-line bg-white p-8 shadow-card sm:p-10"
            aria-label="Contact enquiry form"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-bold text-navy">
                  Full Name
                </label>
                <input id="name" name="name" required placeholder="Your full name" className={inputClasses} />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-bold text-navy">
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputClasses} />
              </div>
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-bold text-navy">
                  Phone Number
                </label>
                <input id="phone" name="phone" type="tel" placeholder="+91" className={inputClasses} />
              </div>
              <div>
                <label htmlFor="company" className="mb-1.5 block text-sm font-bold text-navy">
                  Company
                </label>
                <input id="company" name="company" placeholder="Your organisation" className={inputClasses} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="subject" className="mb-1.5 block text-sm font-bold text-navy">
                  Subject
                </label>
                <input id="subject" name="subject" required placeholder="How can we help?" className={inputClasses} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-sm font-bold text-navy">
                  Message
                </label>
                <textarea id="message" name="message" required rows={5} placeholder="Tell us about your requirement…" className={inputClasses} />
              </div>
            </div>

            <button
              type="submit"
              disabled={state === "sending"}
              className="mt-7 w-full rounded-full bg-teal px-8 py-3.5 text-sm font-bold text-navy transition hover:bg-teal-600 hover:text-white disabled:opacity-60 sm:w-auto"
            >
              {state === "sending" ? "Sending…" : "Send Enquiry"}
            </button>

            <p aria-live="polite" className="mt-4 text-sm">
              {state === "sent" && (
                <span className="font-semibold text-teal-600">
                  Thank you — your enquiry has been received.
                </span>
              )}
              {state === "error" && (
                <span className="font-semibold text-red-600">
                  Something went wrong. Please email us directly at{" "}
                  {siteConfig.contact.email}.
                </span>
              )}
              {state === "unconfigured" && (
                <span className="font-semibold text-soft">
                  Our online enquiry form is not yet connected. Please contact
                  us directly at{" "}
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-teal-600 underline"
                  >
                    {siteConfig.contact.email}
                  </a>
                  .
                </span>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
