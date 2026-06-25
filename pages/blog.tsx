import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const POSTS = [
  {
    title: "5 Signs Your Home Has a Bed Bug Problem",
    excerpt:
      "Learn the early warning signs of bed bugs and how to act before an infestation spreads in your Karachi home.",
    date: "June 10, 2026",
    image: "/images/bed-bug.png",
    tag: "Bed Bugs",
  },
  {
    title: "How to Keep Cockroaches Out of Your Kitchen",
    excerpt:
      "Simple hygiene habits and professional treatments that keep your kitchen roach-free all year round.",
    date: "May 28, 2026",
    image: "/images/cockroach.png",
    tag: "Cockroach",
  },
  {
    title: "Termites: The Silent Destroyers of Your Property",
    excerpt:
      "Why early termite detection matters and how our soil treatment protects your structure long term.",
    date: "May 15, 2026",
    image: "/images/termite.png",
    tag: "Termite",
  },
  {
    title: "Protecting Your Family From Dengue Mosquitoes",
    excerpt:
      "Practical steps to reduce mosquito breeding around your home during dengue season in Karachi.",
    date: "April 30, 2026",
    image: "/images/mosquito.png",
    tag: "Mosquito",
  },
  {
    title: "Why Rodent Proofing Is Better Than Trapping",
    excerpt:
      "A look at how proofing keeps rats and mice out for good instead of just removing them.",
    date: "April 18, 2026",
    image: "/images/rodent.png",
    tag: "Rodent",
  },
  {
    title: "Keeping Restaurants Fly-Free and Hygienic",
    excerpt:
      "Integrated fly management tips every food business in Karachi should follow.",
    date: "April 2, 2026",
    image: "/images/fly.png",
    tag: "Fly",
  },
];

export default function BlogPage() {
  return (
    <>
      <Head>
        <title>Blog — JNJ Fumigation Service</title>
        <meta
          name="description"
          content="Pest control tips, guides and news from JNJ Fumigation Service in Karachi."
        />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-base font-sans">
        <div className="watermark pointer-events-none absolute inset-0 z-0" />
        <Navbar />

        <main className="relative z-10 mx-auto max-w-7xl px-5 pb-20 pt-32 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-neon">
              Our Blog
            </span>
            <h1 className="display mt-3 text-4xl uppercase text-fg sm:text-5xl">
              Pest Control <span className="neon-text">Tips & News</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-fg/60">
              Expert advice to keep your home and business pest-free in Karachi.
            </p>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {POSTS.map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="group flex flex-col overflow-hidden rounded-3xl glass shadow-glass transition-colors hover:border-neon/40"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-neon px-3 py-1 text-xs font-semibold text-black">
                    {post.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-2 text-xs text-fg/45">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </div>
                  <h2 className="mt-2 text-lg font-bold leading-snug text-fg group-hover:text-neon">
                    {post.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/55">
                    {post.excerpt}
                  </p>
                  <Link
                    href="/blog"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-neon"
                  >
                    Read more
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}
