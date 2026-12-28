"use client";

import HeroSection from "@/components/sections/main/hero/HeroSection";
import BrandSection from "@/components/sections/main/brands/BrandSection";
import WorkSection from "@/components/sections/main/work/WorkSection";
import QuoteSection from "@/components/sections/main/quote/QuoteSection";
import WhatWeDo from "@/components/sections/main/what-we-do/WhatWeDo";
import AuditOfferSection from "@/components/sections/main/audit-offer/AuditOfferSection";
import SplitScrollSection from "@/components/sections/main/content-step/SplitScrollSection";
import TestimonialSection from "@/components/sections/main/testimonial/TestimonialSection";
import ContactSection from "@/components/sections/main/contact/ContactSection";

export default function LegacyHomeSections() {
  return (
    <>
      <HeroSection />
      <BrandSection />
      <div id="work">
        <WorkSection />
      </div>
      <div id="about">
        <QuoteSection />
      </div>
      <div id="services" className="bg-white">
        <WhatWeDo />
      </div>
      <AuditOfferSection />
      <div id="process">
        <SplitScrollSection />
      </div>
      <div id="testimonials" className="bg-white">
        <TestimonialSection />
      </div>
      <div id="contact">
        <ContactSection />
      </div>
    </>
  );
}
