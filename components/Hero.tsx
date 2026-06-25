import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Leaf,
  Target,
  HardHat,
  ArrowRight,
  CalendarCheck,
  MapPin,
} from "lucide-react";

const FEATURES = [
  { icon: ShieldCheck, label: "Safe & Effective" },
  { icon: Leaf, label: "Eco-Friendly Solutions" },
  { icon: Target, label: "Quick & Reliable" },
  { icon: HardHat, label: "Certified Experts" },
];

const fadeUp = {
  hidden: { opacity: 0, x: -40 },
  show: { opacity: 1, x: 0 },
};

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-base">
      {/* ambient glow blobs */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-neon/15 blur-[150px]" />
      <div className="pointer-events-none absolute right-1/3 top-32 h-96 w-96 rounded-full bg-accent-blue/10 blur-[150px]" />

      {/* Full-bleed worker image on the right (desktop).
          Image already has a dark background, so object-contain on a dark
          section blends seamlessly — no split line, no cropped character. */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] lg:block">
        <div className="relative h-full w-full">
          <Image
            src="/images/hero.png"
            alt="Pest control worker in protective suit spraying disinfectant"
            fill
            priority
            sizes="56vw"
            className="object-contain object-right"
          />
          {/* feather the left edge into the background to kill the seam */}
          <div className="absolute inset-0 bg-gradient-to-r from-base via-base/50 to-transparent" />
          <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-base to-transparent" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-2 lg:pb-24 lg:pt-36">
        {/* LEFT */}
        <motion.div
          initial="hidden"
          animate="show"
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          <motion.span
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-neon"
          >
            <MapPin className="h-3.5 w-3.5" />
            Serving Karachi, Pakistan
          </motion.span>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="display mt-5 text-5xl uppercase text-fg sm:text-6xl lg:text-7xl"
          >
            Protect Your Home
            <br />
            <span className="neon-text">Protect Your Health</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mt-6 max-w-md text-base leading-relaxed text-fg/65"
          >
            Professional fumigation and pest control services for a safe,
            healthy and pest-free environment.
          </motion.p>

          {/* feature icons — icon over label, no card */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mt-9 flex flex-wrap gap-x-9 gap-y-6"
          >
            {FEATURES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-start gap-2">
                <Icon
                  className="h-7 w-7 text-neon drop-shadow-[0_0_10px_rgba(141,255,0,0.5)]"
                  strokeWidth={1.75}
                />
                <span className="text-sm font-medium text-fg/85">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link href="/contact" className="btn-neon group">
              <CalendarCheck className="h-4 w-4" />
              Book Inspection
            </Link>
            <Link href="#services" className="btn-outline-neon group">
              Our Services
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* RIGHT — image on mobile/tablet (stacked) */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
          className="relative lg:hidden"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-base ring-1 ring-fg/10">
            <Image
              src="/images/hero.png"
              alt="Pest control worker in protective suit spraying disinfectant"
              fill
              priority
              sizes="100vw"
              className="object-cover object-right"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base via-transparent to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
