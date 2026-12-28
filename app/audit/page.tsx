import type { Metadata } from "next";
import Script from "next/script";
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import AuditTallyEmbed from "@/components/audit-tally-embed";

// Official Tally embed link (Share -> Embed -> Standard embed).
// alignLeft=1, transparentBackground=1, dynamicHeight=1 (Tally form title stays visible).
const TALLY_EMBED_URL =
  "https://tally.so/embed/4ajEZo?alignLeft=1&transparentBackground=1&dynamicHeight=1";

export const metadata: Metadata = {
  title: "Get a Free Online Presence Audit",
  description:
    "Request a free review of your website, Google Business Profile and social profiles from Omlivion.",
  alternates: {
    canonical: "/audit",
  },
};

export default function AuditPage() {
  return (
    <>
      <DaSectionContainer
        dataTheme="light"
        className="w-full flex-col items-center bg-transparent"
      >
        <div className="da-container flex w-full flex-col">
          <AuditTallyEmbed src={TALLY_EMBED_URL} />
        </div>
      </DaSectionContainer>
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
      />
    </>
  );
}
