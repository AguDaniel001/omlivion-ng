import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const CtaSectionReusable = dynamic(() => import("@/components/composite/Cta"));
const PageHeroSection = dynamic(() => import("@/components/sections/main/page-hero-section/PageHeroSection"), { ssr: true });
const PageImageSection = dynamic(() => import("@/components/sections/main/about/PageImageSection"));
const CultureSection = dynamic(() => import("@/components/sections/main/culture/CultureSection"));
const TestimonialSection = dynamic(() => import("@/components/sections/main/testimonial/TestimonialSection"));

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <DaMetadata pageKey="about" />
      <PageHeroSection 
        overline="who we are"
        headline="A thoughtful team, grounded in digital."
        description="Building thoughtful digital work from the heart of Africa."
      />
      <PageImageSection 
        imageName="glass-office"
      />
      <CtaSectionReusable
        bgFill="white"
        overline="A DIGITAL AGENCY"
        headline="Creating great websites for ambitious brands."
        buttonText="Our Work"
        buttonHref="/work"
        className=" h-[110vh] "
      />
      <CultureSection />
      <CtaSectionReusable
        bgFill="dark"
        overline="A DIGITAL AGENCY"
        headline="Making Businesses Impossible to Overlook."
        showButton={false}
        sparkVariant="spark1"
        sparkAccentColor="var(--color-primary-red)"
        sparkColor="var(--color-primary-white)"
        sparkWidth="w-28"
        showCircle={false}
        className=" h-[110vh] "
      />
      <TestimonialSection />
      <CtaSectionReusable 
        bgFill="brand"
        overline="We are omlivion"
        headline="Let's build something great together."
        buttonText="Say Hello"
        buttonHref="/contact"
      />
      
    </div>
  );
}
