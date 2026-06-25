import { useState } from "react";
import Head from "next/head";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SERVICES, CONTACT, WHATSAPP_LINK } from "@/lib/services";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: SERVICES[0].title,
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*New Inspection Request*%0A` +
      `Name: ${form.name}%0A` +
      `Phone: ${form.phone}%0A` +
      `Service: ${form.service}%0A` +
      `Message: ${form.message}`;
    window.open(`${WHATSAPP_LINK}?text=${text}`, "_blank");
  };

  const update =
    (key: keyof typeof form) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const INFO = [
    { icon: Phone, label: "Call Us", value: CONTACT.phoneDisplay, href: `tel:${CONTACT.phoneDisplay.replace(/\s/g, "")}` },
    { icon: MessageCircle, label: "WhatsApp", value: CONTACT.phoneDisplay, href: WHATSAPP_LINK },
    { icon: MapPin, label: "Location", value: CONTACT.location, href: "#" },
    { icon: Clock, label: "Working Hours", value: "24/7 Support", href: "#" },
  ];

  return (
    <>
      <Head>
        <title>Contact Us — JNJ Fumigation Service</title>
        <meta
          name="description"
          content="Book a pest control inspection in Karachi. Contact JNJ Fumigation Service by phone or WhatsApp."
        />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-base font-sans">
        <div className="watermark pointer-events-none absolute inset-0 z-0" />
        <Navbar />

        <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon">
              Get In Touch
            </span>
            <h1 className="display mt-3 text-4xl uppercase text-fg sm:text-5xl">
              Contact <span className="neon-text">Us</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-fg/60">
              Book your inspection today. We serve {CONTACT.location} and respond
              quickly via call or WhatsApp.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-8 lg:grid-cols-5">
            {/* Info cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4 lg:col-span-2"
            >
              {INFO.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-3xl glass p-5 shadow-glass transition-colors hover:border-neon/40"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-neon/15 ring-1 ring-neon/30 shadow-neon">
                    <Icon className="h-6 w-6 text-neon" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-fg/50">
                      {label}
                    </span>
                    <span className="block text-base font-semibold text-fg">
                      {value}
                    </span>
                  </span>
                </a>
              ))}
            </motion.div>

            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-4 rounded-3xl glass p-6 shadow-glass sm:p-8 lg:col-span-3"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your Name">
                  <input
                    required
                    value={form.name}
                    onChange={update("name")}
                    placeholder="John Doe"
                    className="input"
                  />
                </Field>
                <Field label="Phone Number">
                  <input
                    required
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="03xx xxxxxxx"
                    className="input"
                  />
                </Field>
              </div>

              <Field label="Service Needed">
                <select
                  value={form.service}
                  onChange={update("service")}
                  className="input"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.title} className="bg-base">
                      {s.title}
                    </option>
                  ))}
                </select>
              </Field>

              <Field label="Message">
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={update("message")}
                  placeholder="Tell us about your pest problem and location in Karachi…"
                  className="input resize-none"
                />
              </Field>

              <button type="submit" className="btn-neon w-full">
                <Send className="h-4 w-4" />
                Send via WhatsApp
              </button>
              <p className="text-center text-xs text-fg/40">
                Your request opens directly in WhatsApp — no email required.
              </p>
            </motion.form>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-fg/75">
        {label}
      </span>
      {children}
    </label>
  );
}
