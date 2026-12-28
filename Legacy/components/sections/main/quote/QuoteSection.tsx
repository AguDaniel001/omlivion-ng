import { useRef } from "react";
import DaText from "@/components/ui/typography/DaText";
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import { useQuoteAnimation } from "@/hooks/useQuoteAnimation";

export default function QuoteSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const bgFillRef = useRef<HTMLDivElement>(null);

  useQuoteAnimation({
    section: sectionRef,
    bgFill: bgFillRef,
  });

  return (
    <section 
      data-theme="dark"
      ref={sectionRef} 
      className="relative min-h-screen bg-white da-flex-center overflow-hidden"
    >
      {/* Animated Background Fill */}
      <div 
        ref={bgFillRef} 
        className="absolute inset-0 bg-bg-accent z-0" 
      />

      <DaSectionContainer className="relative z-20 w-full max-w-[1100px] flex flex-col ">
        <DaText variant="overline" color="white" className="pb-10">
          Why Omlivion
        </DaText>
        <DaText variant="bodyXl" color="white" className="pl-8 max-md:pl-0">
          Big-agency polish. Down-the-street accessibility. You don’t need a Lagos agency budget to get a website that competes with the best. You need a team that understands your customers, cares about the details and picks up the phone when you call.
        </DaText>
      </DaSectionContainer>
    </section>
  );
}
