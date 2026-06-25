import Link from "next/link";
import { Phone, MapPin, Facebook, Instagram, MessageCircle } from "lucide-react";
import { SERVICES, CONTACT, WHATSAPP_LINK } from "@/lib/services";
import Logo from "./Logo";

const COMPANY_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer id="contact-footer" className="relative border-t border-fg/10 bg-base">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-neon/10 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Logo size={44} />
              <span className="text-lg font-extrabold text-fg">
                JNJ Fumigation
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-fg/60">
              Professional fumigation and pest control for a safe, healthy and
              pest-free environment. Proudly serving Karachi, Pakistan.
            </p>
            <div className="mt-5 flex gap-3">
              {[Facebook, Instagram].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-xl glass text-fg/70 transition-colors hover:text-neon"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-10 w-10 place-items-center rounded-xl glass text-fg/70 transition-colors hover:text-neon"
              >
                <MessageCircle className="h-[18px] w-[18px]" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-fg">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              {COMPANY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-fg/60 transition-colors hover:text-neon"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-fg">
              Services
            </h4>
            <ul className="mt-4 space-y-3">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-fg/60 transition-colors hover:text-neon"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-fg">
              Get In Touch
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-fg/60">
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-neon" /> {CONTACT.phoneDisplay}
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="h-4 w-4 text-neon" />
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neon"
                >
                  WhatsApp Us
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-neon" /> {CONTACT.location}
              </li>
            </ul>
            <Link href="/contact" className="btn-outline mt-6">
              Get a Quote
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-fg/10 pt-6 text-sm text-fg/50 sm:flex-row">
          <p>© {new Date().getFullYear()} JNJ Fumigation Service. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neon">Privacy Policy</a>
            <a href="#" className="hover:text-neon">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
