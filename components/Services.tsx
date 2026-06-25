import { motion } from "framer-motion";
import { SERVICES } from "@/lib/services";
import ServiceCard from "./ServiceCard";
import Benefits from "./Benefits";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/** Decorative arrowhead + line + diamond ornament flanking the title. */
function Ornament({ flip = false }: { flip?: boolean }) {
  return (
    <span
      className={`hidden items-center gap-2 sm:flex ${flip ? "flex-row-reverse" : ""}`}
      aria-hidden
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-neon/70" />
      <span className="h-2 w-2 rotate-45 bg-neon/80 shadow-neon" />
      <svg width="14" height="14" viewBox="0 0 14 14" className="text-neon">
        <path
          d={flip ? "M9 2L4 7l5 5" : "M5 2l5 5-5 5"}
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Services() {
  return (
    <section id="services" className="relative scroll-mt-24 py-16 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-neon/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading with ornaments */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center"
        >
          <div className="flex items-center justify-center gap-4">
            <Ornament />
            <h2 className="display text-3xl uppercase tracking-tight sm:text-4xl">
              <span className="text-fg">Our </span>
              <span className="neon-text">Services</span>
            </h2>
            <Ornament flip />
          </div>
          <p className="mt-3 text-sm text-fg/55 sm:text-base">
            We provide top-notch fumigation and pest control services.
          </p>
        </motion.div>

        {/* Cards grid: 1 / 3 / 6 */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6"
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </motion.div>
      </div>

      {/* Benefits bar — full width with top border */}
      <Benefits />
    </section>
  );
}
