import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import type { GetStaticPaths, GetStaticProps } from "next";
import { motion } from "framer-motion";
import { Check, ArrowLeft, CalendarCheck, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  SERVICES,
  getService,
  ACCENT_HEX,
  WHATSAPP_LINK,
  CONTACT,
} from "@/lib/services";

export const getStaticPaths: GetStaticPaths = () => ({
  paths: SERVICES.map((s) => ({ params: { slug: s.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { slug: params?.slug as string },
});

export default function ServiceDetail({ slug }: { slug: string }) {
  const router = useRouter();
  const service = getService(slug);

  if (!service) {
    return (
      <div className="grid min-h-screen place-items-center bg-base text-fg">
        Service not found.
      </div>
    );
  }

  const hex = ACCENT_HEX[service.accent];
  const Icon = service.icon;

  return (
    <>
      <Head>
        <title>{service.title} — JNJ Fumigation Service</title>
        <meta name="description" content={service.description} />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-base font-sans">
        <div className="watermark pointer-events-none absolute inset-0 z-0" />
        <Navbar />

        <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8">
          <button
            onClick={() => router.push("/#services")}
            className="mb-8 inline-flex items-center gap-2 text-sm text-fg/60 transition-colors hover:text-neon"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </button>

          <div className="grid items-start gap-10 lg:grid-cols-2">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-square overflow-hidden rounded-[26px] bg-card p-3"
              style={{
                border: `1px solid ${hex}`,
                boxShadow: `0 0 30px ${hex}55`,
              }}
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-[18px]"
                style={{ border: `1px solid ${hex}40` }}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span
                className="grid h-14 w-14 place-items-center rounded-2xl"
                style={{ border: `1.5px solid ${hex}`, boxShadow: `0 0 18px ${hex}55` }}
              >
                <Icon className="h-7 w-7" style={{ color: hex }} />
              </span>

              <h1
                className="display mt-5 text-4xl uppercase sm:text-5xl"
                style={{ color: hex }}
              >
                {service.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-fg/70">
                {service.details}
              </p>

              <h3 className="mt-8 text-sm font-bold uppercase tracking-wider text-fg">
                What&apos;s included
              </h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-fg/75">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: hex }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-sm text-fg/50">
                Available in {CONTACT.location}.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-neon">
                  <CalendarCheck className="h-4 w-4" />
                  Book Inspection
                </Link>
                <a
                  href={`${WHATSAPP_LINK}?text=${encodeURIComponent(
                    `Hi, I'm interested in your ${service.title} service in Karachi.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-neon"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </div>

          {/* Other services */}
          <div className="mt-20">
            <h2 className="display text-2xl uppercase text-fg">
              Other <span className="neon-text">Services</span>
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="rounded-full px-4 py-2 text-sm font-medium transition-colors"
                  style={{
                    border: `1px solid ${ACCENT_HEX[s.accent]}66`,
                    color: ACCENT_HEX[s.accent],
                  }}
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
