import DaButton from "@/components/ui/buttons/DaButton";
import DaText from "@/components/ui/typography/DaText";

interface HeroContentProps {
  headlineRef: React.RefObject<HTMLDivElement | null>;
  overlineRef: React.RefObject<HTMLDivElement | null>;
  bodyRef: React.RefObject<HTMLDivElement | null>;
  ctaRef: React.RefObject<HTMLDivElement | null>;
}

export const HeroContent = ({
  headlineRef,
  overlineRef,
  bodyRef,
  ctaRef,
}: HeroContentProps) => {
  const headline = "Make your Business Impossible to Overlook.";
  const headlineWords = headline.split(" ");

  return (
    <div className="w-full max-w-3xl flex-shrink-0">
      <div ref={overlineRef}>
        <DaText variant="overline" className="pb-15 max-md:pb-10">
          We are omlivion
        </DaText>
      </div>

      <div ref={headlineRef}>
        <DaText
          className="pl-8 pb-6 flex flex-wrap max-md:pl-0 max-w-md md:max-w-3xl 2xl:max-w-3xl "
          variant="headlineLg"
        >
          {headlineWords.map((word, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden mr-[0.25em] leading-[1.1] "
            >
              <span className="word-inner inline-block">
                {word}
              </span>
            </span>
          ))}
        </DaText>
      </div>

      <div ref={bodyRef}>
        <DaText
          className="pl-8 pb-16 max-md:pb-8 mt-0 w-full max-md:pl-0 max-w-md lg:max-w-2xl"
          variant="bodyMd"
        >
          We are a creative team of designers, developers, and strategists creating refined digital experiences for brands that value quality and expect meaningful results.
        </DaText>
      </div>

      <div ref={ctaRef} className="pl-8 max-md:pl-0">
        <DaButton variant="circle-plus" href="/#about" >
          Get to know us
        </DaButton>
      </div>
    </div>
  );
};
