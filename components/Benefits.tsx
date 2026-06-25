import { motion } from "framer-motion";
import {
  ShieldCheck,
  CircleCheck,
  Award,
  Clock,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";

const BENEFITS: { icon: LucideIcon; line1: string; line2: string }[] = [
  { icon: ShieldCheck, line1: "100% Safe", line2: "For Family & Pets" },
  { icon: CircleCheck, line1: "Eco Friendly", line2: "Solutions" },
  { icon: Award, line1: "Certified & Trained", line2: "Professionals" },
  { icon: Clock, line1: "Quick Response", line2: "24/7 Support" },
  { icon: ThumbsUp, line1: "Satisfaction", line2: "Guaranteed" },
];

export default function Benefits() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      className="mt-16 border-y border-fg/10 bg-fg/[0.02]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-8 sm:grid-cols-3 sm:px-8 lg:grid-cols-5">
        {BENEFITS.map(({ icon: Icon, line1, line2 }) => (
          <div key={line1} className="flex items-center justify-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full ring-1 ring-neon/40 shadow-neon">
              <Icon
                className="h-6 w-6 text-neon drop-shadow-[0_0_8px_rgba(141,255,0,0.5)]"
                strokeWidth={1.75}
              />
            </span>
            <span className="text-sm font-medium leading-snug text-fg/85">
              {line1}
              <br />
              {line2}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
