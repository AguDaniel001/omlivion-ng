import DaButton from "@/components/ui/buttons/DaButton";
import DaSectionContainer from "@/components/layout/DaSectionContainer";
import DaText from "@/components/ui/typography/DaText";

export default function AuditOfferSection() {
  return (
    <DaSectionContainer
      id="audit"
      dataTheme="light"
      className="w-full bg-bg-grey"
    >
      <div className="da-container grid w-full items-center gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
        <div className="flex max-w-3xl flex-col gap-4">
          <DaText variant="overline">A free offer</DaText>
          <DaText variant="headlineSm" tag="h2">
            Get a free online presence audit.
          </DaText>
          <DaText variant="bodyMd" color="secondary">
            We’ll review your website, Google Business Profile and social
            profiles, then share practical ways to improve your visibility and
            build trust online - at no cost.
          </DaText>
        </div>
        <DaButton href="/audit" variant="solid-black">
          Get my free audit
        </DaButton>
      </div>
    </DaSectionContainer>
  );
}
