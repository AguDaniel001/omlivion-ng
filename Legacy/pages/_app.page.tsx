import type { AppProps } from "next/app";
import Script from "next/script";
import { montserrat, neuePlak } from "@/lib/fonts";
import "@/app/globals.css";
import "@/app/app.css";
import AppShell from "@/app/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${montserrat.variable} ${neuePlak.variable}`}>
      <Script
        async
        src={process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL}
        data-website-id={process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID}
        strategy="lazyOnload"
      />
      <AppShell>
        <Component {...pageProps} />
      </AppShell>
    </div>
  );
}
