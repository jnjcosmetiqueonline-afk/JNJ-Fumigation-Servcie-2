import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ACCENT_HEX, type Service } from "@/lib/services";

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ServiceCard({ service }: { service: Service }) {
  const hex = ACCENT_HEX[service.accent];
  const Icon = service.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.04, y: -4 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      style={{
        border: `1px solid ${hex}`,
        boxShadow: `0 0 0 1px ${hex}33, 0 0 22px ${hex}55, inset 0 0 24px ${hex}14`,
      }}
      className="group relative rounded-[22px] bg-card"
    >
      <Link
        href={`/services/${service.slug}`}
        className="flex h-full flex-col rounded-[22px] p-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fg/40"
      >
        {/* Image */}
        <div
          className="relative aspect-square w-full overflow-hidden rounded-[15px]"
          style={{ border: `1px solid ${hex}40` }}
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 33vw, 16vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col px-2 pb-3 pt-3">
          <span
            className="grid h-11 w-11 place-items-center rounded-full"
            style={{ border: `1.5px solid ${hex}`, boxShadow: `0 0 16px ${hex}55` }}
          >
            <Icon className="h-5 w-5" style={{ color: hex }} />
          </span>

          <h3
            className="display mt-3 text-lg uppercase leading-tight"
            style={{ color: hex }}
          >
            {service.title}
          </h3>

          <p className="mt-2 flex-1 text-[13px] leading-relaxed text-fg/55">
            {service.description}
          </p>

          <span
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold"
            style={{ color: hex }}
          >
            Learn more
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
