import { Bug, Rat, type LucideIcon } from "lucide-react";

export type AccentKey =
  | "green"
  | "blue"
  | "yellow"
  | "pink"
  | "cyan"
  | "purple";

export interface Service {
  slug: string;
  title: string;
  description: string;
  details: string;
  includes: string[];
  accent: AccentKey;
  icon: LucideIcon;
  image: string;
}

export const SERVICES: Service[] = [
  {
    slug: "bed-bugs-control",
    title: "Bed Bugs Control",
    description: "Eliminate bed bugs effectively and ensure a peaceful sleep.",
    details:
      "Bed bugs hide in mattresses, cracks and furniture and multiply fast. Our certified team in Karachi uses a combination of heat and safe chemical treatment that targets bugs and their eggs, so your home stays bite-free.",
    includes: [
      "Detailed inspection of beds, sofas & cracks",
      "Heat + targeted chemical treatment",
      "Treatment safe for family & pets",
      "Free follow-up visit",
    ],
    accent: "green",
    icon: Bug,
    image: "/images/bed-bug.png",
  },
  {
    slug: "cockroach-control",
    title: "Cockroach Control",
    description: "Get rid of cockroaches and keep your space hygienic and safe.",
    details:
      "Cockroaches spread bacteria and trigger allergies. We use professional gel baiting and barrier sprays to wipe out colonies at the source and keep kitchens and bathrooms hygienic.",
    includes: [
      "Gel baiting in kitchens & bathrooms",
      "Barrier spray on entry points",
      "Odourless, food-safe products",
      "Long lasting protection",
    ],
    accent: "blue",
    icon: Bug,
    image: "/images/cockroach.png",
  },
  {
    slug: "termite-control",
    title: "Termite Control",
    description:
      "Protect your property from termite damage with our advanced treatments.",
    details:
      "Termites silently destroy wooden structures and furniture. Our anti-termite soil treatment and baiting systems protect both new and existing buildings across Karachi.",
    includes: [
      "Pre & post construction treatment",
      "Soil treatment & baiting systems",
      "Protection for wood & furniture",
      "Long term warranty options",
    ],
    accent: "yellow",
    icon: Bug,
    image: "/images/termite.png",
  },
  {
    slug: "rodent-control",
    title: "Rodent Control",
    description: "Keep rodents away and prevent damage to your home or business.",
    details:
      "Rats and mice damage wiring, contaminate food and carry disease. We use safe trapping, baiting and proofing to remove rodents and stop them from coming back.",
    includes: [
      "Safe trapping & baiting",
      "Entry point proofing",
      "Safe for homes & businesses",
      "Regular monitoring plans",
    ],
    accent: "pink",
    icon: Rat,
    image: "/images/rodent.png",
  },
  {
    slug: "fly-control",
    title: "Fly Control",
    description: "Control flies and maintain a clean and healthy environment.",
    details:
      "Flies contaminate food and spread germs. Our integrated fly management uses traps and safe treatments to keep restaurants, homes and offices clean and hygienic.",
    includes: [
      "Fly traps & light units",
      "Safe space treatment",
      "Ideal for kitchens & restaurants",
      "Scheduled service plans",
    ],
    accent: "cyan",
    icon: Bug,
    image: "/images/fly.png",
  },
  {
    slug: "mosquito-control",
    title: "Mosquito Control",
    description: "Reduce mosquito breeding and enjoy a bite-free environment.",
    details:
      "Mosquitoes spread dengue and malaria. Our larvicide and fogging programs cut breeding sites and reduce the mosquito population around your home or workplace in Karachi.",
    includes: [
      "Larvicide & breeding control",
      "Fogging & misting treatment",
      "Indoor & outdoor coverage",
      "Dengue season programs",
    ],
    accent: "purple",
    icon: Bug,
    image: "/images/mosquito.png",
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Raw hex per accent — used for dynamic glow / border styles. */
export const ACCENT_HEX: Record<AccentKey, string> = {
  green: "#8DFF00",
  blue: "#2E9BFF",
  yellow: "#FFB020",
  pink: "#FF4D7D",
  cyan: "#1FE0D0",
  purple: "#B06BFF",
};

/** Shared contact details. */
export const CONTACT = {
  whatsapp: "923122007498",
  phoneDisplay: "+92 312 2007498",
  location: "Karachi, Pakistan",
};

export const WHATSAPP_LINK = `https://wa.me/${CONTACT.whatsapp}`;
