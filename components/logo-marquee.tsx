import Image from "next/image";
import { brands } from "@/lib/content";

export default function LogoMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section className="trust" data-theme="light" aria-label="Brands we have worked with">
      <div className="container">
        <p className="trust__label">
          Trusted by ambitious brands building across Nigeria &amp; beyond
        </p>
      </div>
      <div className="marquee">
        <div className="marquee__track">
          {loop.map((brand, index) => {
            const isDuplicate = index >= brands.length;
            return (
              <div className="marquee__item" key={`${brand.name}-${index}`}>
                <Image
                  src={brand.logo}
                  alt={isDuplicate ? "" : `${brand.name} logo`}
                  aria-hidden={isDuplicate ? true : undefined}
                  width={brand.width}
                  height={brand.height}
                  sizes="180px"
                  style={{ height: brand.logoHeight, width: "auto" }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
