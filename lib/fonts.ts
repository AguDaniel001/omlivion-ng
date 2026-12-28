import localFont from "next/font/local";

export const neuePlak = localFont({
  src: [
    {
      path: "../public/fonts/neueplak/NeuePlakText-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/neueplak/NeuePlakText-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/neueplak/NeuePlakText-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-neueplak",
  display: "swap",
  preload: true,
});

export const montserrat = localFont({
  src: [
    {
      path: "../public/fonts/montserrat/Montserrat-latin.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});
