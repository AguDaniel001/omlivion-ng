"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { LegalConfig } from "./legal.config";
import { legalMdxComponents } from "./legalMdxComponents";
import { MdxRenderer } from "@/components/mdx/mdx-renderer";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { Section, Container, Stack } from "@/components/layout";
import DaText from "@/components/ui/typography/DaText";
import DaIcon from "@/components/ui/icon/DaIcon";

interface LegalDocumentSectionProps {
  config: LegalConfig;
}

export function LegalDocumentSection({ config }: LegalDocumentSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sectionIds = useMemo(() => config.sections.map((s) => s.id), [config]);
  const activeSection = useScrollSpy(sectionIds);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const scrollToTop = () => {
    if (!sectionRef.current) return;
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (!sectionRef.current) return;
      const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      setShowTopButton(window.scrollY > top + 600);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} data-theme="light" className="w-full bg-bg-canvas">
      <Section padding="lg" container="default" className="pt-section-md md:pt-section-lg 2xl:pt-section-xl">
        <Container size="default" className="!px-0">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 2xl:gap-24 items-start">
            {/* Sidebar / Table of Contents */}
            <aside className="w-full lg:w-[240px] 2xl:w-[260px] flex-shrink-0 lg:sticky lg:top-[100px] 2xl:top-[140px]">
              <Stack gap="none" className="w-full">
                <DaText
                  variant="overlineSm"
                  size="sm"
                  tracking="widest"
                  className="pb-6 lg:pb-8"
                >
                  On this page
                </DaText>
                <nav aria-label="Table of contents" className="flex flex-col gap-1">
                  {config.sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollTo(section.id)}
                      className={`text-left py-3 px-4 border-l-2 transition-all duration-300 text-base md:text-[18px] leading-snug ${
                        activeSection === section.id
                          ? "border-primary text-text-primary font-semibold"
                          : "border-transparent text-text-tertiary hover:text-text-primary hover:border-text-muted/40"
                      }`}
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>
              </Stack>
            </aside>

            {/* Document Content */}
            <main className="flex-1 w-full min-w-0 bg-bg-surface rounded-xl smooth-transition py-10 md:py-14 px-5 md:px-12 lg:px-14 2xl:px-16">
              <header className="pb-10 md:pb-12 border-b border-border mb-2">
                <Stack gap="md">
                  <DaText
                    tag="h1"
                    size="4xl"
                    font="montserrat"
                    weight="bold"
                    className="text-text-primary"
                  >
                    {config.title}
                  </DaText>
                  <div className="flex flex-wrap gap-x-8 gap-y-2">
                    <DaText variant="captionSm" color="tertiary">
                      Last Updated: {config.lastUpdated}
                    </DaText>
                    <DaText variant="captionSm" color="tertiary">
                      {config.readTime} read
                    </DaText>
                  </div>
                </Stack>
              </header>

              {config.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 pt-2 first:pt-0"
                >
                  <DaText
                    tag="h2"
                    size="3xl2"
                    font="neueplak"
                    weight="semibold"
                    className="mt-[48px] mb-[24px] text-text-primary"
                  >
                    {section.title}
                  </DaText>
                  <MdxRenderer code={section.code} components={legalMdxComponents} />
                </section>
              ))}
            </main>
          </div>
        </Container>
      </Section>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-6 right-3 2xl:right-12 z-50 w-12 h-12 rounded-full bg-[#111111] hover:bg-bg-accent text-white da-flex-center transition-all duration-300  ${
          showTopButton ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <DaIcon name="arrowUp" size="lg" className="text-white" />
      </button>
    </div>
  );
}

export default LegalDocumentSection;
