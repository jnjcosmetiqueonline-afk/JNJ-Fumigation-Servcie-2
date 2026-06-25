import Head from "next/head";
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import Benefits from "@/components/Benefits";

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us — JNJ Fumigation Service</title>
        <meta
          name="description"
          content="JNJ Fumigation Service — certified pest control professionals serving Karachi, Pakistan."
        />
      </Head>

      <div className="relative min-h-screen overflow-hidden bg-base font-sans">
        <div className="watermark pointer-events-none absolute inset-0 z-0" />
        <Navbar />

        <main className="relative z-10 pt-20">
          <About />
          <Benefits />
        </main>

        <Footer />
      </div>
    </>
  );
}
