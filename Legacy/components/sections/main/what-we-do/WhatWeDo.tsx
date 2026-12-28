import DaSectionContainer from "@/components/layout/DaSectionContainer";
import DaText from "@/components/ui/typography/DaText";
import { DaImage } from "@/components/ui/image/DaImage";
import { services } from "@/lib/content";

export const WhatWeDo = () => {
  return (
    <DaSectionContainer
      dataTheme="light"
      className="w-full flex-col items-center bg-white"
    >
      <div className="da-container flex w-full flex-col gap-12 md:gap-20">
        <header className="max-w-3xl">
          <DaText variant="overline">What we do</DaText>
        </header>

        <div className="flex flex-col gap-14 md:gap-24">
          {services.map((service, index) => {
            const imageOnRight = index % 2 === 1;

            return (
              <article
                key={service.id}
                className="grid grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-12 lg:gap-20"
              >
                <div className={imageOnRight ? "md:order-2" : undefined}>
                  <div className="relative aspect-video overflow-hidden bg-bg-grey">
                    <DaImage
                      name={service.imageName}
                      alt={`${service.title} service`}
                      fill
                      variant="card"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`flex flex-col gap-4 ${imageOnRight ? "md:order-1" : ""}`}
                >
                  <DaText variant="overlineSm">{service.number}</DaText>
                  <DaText variant="headlineSm" tag="h3">
                    {service.title}
                  </DaText>
                  <DaText variant="bodyMd" color="secondary">
                    {service.description}
                  </DaText>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </DaSectionContainer>
  );
};

export default WhatWeDo;
