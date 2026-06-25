import "@/styles/globals.css";
import type { AppProps } from "next/app";
import WhatsappButton from "@/components/WhatsappButton";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Component {...pageProps} />
      <WhatsappButton />
    </>
  );
}
