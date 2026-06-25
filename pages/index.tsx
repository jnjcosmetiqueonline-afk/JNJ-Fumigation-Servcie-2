import Head from "next/head";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Footer from "@/components/Footer";
import Leaves from "@/components/Leaves";

export default function Home() {
  return (
    <>
      <Head>
        <title>JNJ Fumigation Service — Pest Control & Fumigation</title>
        <meta
          name="description"
          content="Professional fumigation and pest control services for a safe, healthy and pest-free environment."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-base font-sans">
        {/* faint repeating brand watermark */}
        <div className="watermark pointer-events-none absolute inset-0 z-0" />
        {/* decorative corner foliage */}
        <Leaves />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <Services />
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
