import { Circle } from "@/components/ui/Circle";
import { Spark } from "@/components/ui/Spark";
import { DaImage } from "@/components/ui/image/DaImage";
import { HeroBackgroundSVG } from "./HeroBackgroundSVG";

interface HeroDecorationsProps {
  circleRef: React.RefObject<SVGCircleElement | null>;
  spark1Ref: React.RefObject<HTMLDivElement | null>;
  spark2Ref: React.RefObject<HTMLDivElement | null>;
  svgWrapperRef: React.RefObject<HTMLDivElement | null>;
  vGradientRef: React.RefObject<SVGLinearGradientElement | null>;
  othersGradientRef: React.RefObject<SVGLinearGradientElement | null>;
  otherPathsRef: React.RefObject<SVGGElement | null>;
  vPathRef: React.RefObject<SVGPathElement | null>;
}

export const HeroDecorations = ({
  circleRef,
  spark1Ref,
  spark2Ref,
  svgWrapperRef,
  vGradientRef,
  othersGradientRef,
  otherPathsRef,
  vPathRef,
}: HeroDecorationsProps) => {
  return (
    <>
      {/* Background decoration circle */}
      <Circle
        ref={circleRef}
        className="absolute bottom-10 -right-10  2xl:right-5 max-md:bottom-20 max-md:left-0 max-md:h-[600px]"
      />

      {/* Logo Text for Mobile - vertical strip along the right edge */}
      <div className="absolute right-14 top-20 z-0 hidden max-md:block -translate-y-1/2 pointer-events-none opacity-3">
        <DaImage
          name="logotext"
          className="-rotate-90 origin-right max-w-none"
          style={{ width: "600px", height: "auto" }}
          priority
        />
      </div>

      {/* Sparks */}
      <div
        ref={spark1Ref}
        className="absolute bottom-60 w-28 h-28 right-1/5 z-20 pointer-events-none text-white max-md:hidden"
      >
        <Spark variant="spark1" className="w-28 h-28 hidden 2xl:block" />
      </div>
      <div
        ref={spark2Ref}
        className="absolute bottom-10 right-1/3 z-20 pointer-events-none text-white max-md:hidden w-28 h-28"
      >
        <Spark variant="spark2" className="w-28 h-28" />
      </div>

      {/* LIVIO Background SVG */}
      <div
        ref={svgWrapperRef}
        className="absolute -top-80 right-[10%] 2xl:right-[22%] 2xl:-top-40  h-[130vh] h-[1300px] pointer-events-none z-0 max-md:hidden"
      >
        <HeroBackgroundSVG
          vGradientRef={vGradientRef}
          othersGradientRef={othersGradientRef}
          otherPathsRef={otherPathsRef}
          vPathRef={vPathRef}
        />
      </div>
    </>
  );
};
