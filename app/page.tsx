import type { Metadata } from "next";
import LegacyHomeSections from "@/components/legacy-home-sections";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <LegacyHomeSections />;
}
