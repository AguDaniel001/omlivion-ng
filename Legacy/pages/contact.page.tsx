import dynamic from 'next/dynamic';
import DaMetadata from "@/components/layout/DaMetadata";

const ContactSection = dynamic(() => import("@/components/sections/main/contact/ContactSection"), { ssr: true });
const ContactInfoSection = dynamic(() => import("@/components/sections/main/contact/ContactInfoSection"));

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen  ">
      <DaMetadata pageKey="contact" />
      <ContactSection />
      <ContactInfoSection />
    </div>
  );
}
