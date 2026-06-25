import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, ShieldCheck, Clock } from "lucide-react";

const STATS = [
  { value: "15+", label: "Years Experience" },
  { value: "5K+", label: "Happy Clients" },
  { value: "24/7", label: "Support" },
];

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon">
            About Us
          </span>
          <h2 className="display mt-3 text-3xl uppercase text-fg sm:text-4xl">
            Karachi&apos;s Trusted{" "}
            <span className="neon-text">Fumigation Experts</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-fg/65">
            JNJ Fumigation Service is a team of certified, trained professionals
            providing safe and reliable pest control. We use eco-friendly,
            family and pet-safe solutions to protect your home and business from
            every kind of pest.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <div className="flex items-center gap-3 text-sm text-fg/80">
              <MapPin className="h-5 w-5 text-neon" />
              We currently serve <strong className="text-fg">Karachi, Pakistan</strong> only.
            </div>
            <div className="flex items-center gap-3 text-sm text-fg/80">
              <ShieldCheck className="h-5 w-5 text-neon" />
              100% safe for family &amp; pets, eco-friendly products.
            </div>
            <div className="flex items-center gap-3 text-sm text-fg/80">
              <Clock className="h-5 w-5 text-neon" />
              Quick response with 24/7 support.
            </div>
          </div>

          <Link href="/contact" className="btn-neon mt-8">
            Book an Inspection
          </Link>
        </motion.div>

        {/* Stats panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              className="rounded-3xl glass p-6 text-center shadow-glass"
            >
              <div className="display text-3xl neon-text sm:text-4xl">
                {s.value}
              </div>
              <div className="mt-2 text-xs text-fg/60">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
