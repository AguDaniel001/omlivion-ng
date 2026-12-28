import { services, whatsappUrl } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import {
  ArrowUpRight,
  IconBrand,
  IconContent,
  IconLanding,
  IconSeo,
  IconStore,
  IconWeb,
} from "./icons";

const iconMap = {
  web: IconWeb,
  brand: IconBrand,
  landing: IconLanding,
  store: IconStore,
  seo: IconSeo,
  content: IconContent,
};

export default function Services() {
  return (
    <section
      id="services"
      className="section services"
      data-theme="dark"
      aria-labelledby="services-title"
    >
      <div className="container">
        <div className="services__head">
          <SectionHeading
            light
            eyebrow="What we do"
            title={
              <span id="services-title">
                Everything your business needs to look established — and{" "}
                <em className="serif-accent serif-accent--lime">win online.</em>
              </span>
            }
          />
          <p className="section-head__desc">
            From your first proper website to a full rebrand, we bring
            strategy, design and development together under one roof — so you
            don’t have to manage five different freelancers to get one result.
          </p>
        </div>

        <div className="services__grid">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <Reveal key={service.id} delay={index * 70}>
                <article className="service-card" data-accent={service.accent}>
                  <div className="service-card__top">
                    <span className="service-card__icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="service-card__num" aria-hidden="true">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="service-card__title">{service.title}</h3>
                  <p className="service-card__desc">{service.description}</p>

                  <ul
                    className="service-card__tags"
                    aria-label={`${service.title} includes`}
                  >
                    {service.tags.map((tag) => (
                      <li key={tag} className="service-card__tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="services__foot">
            <p>
              Not sure which of these you need?{" "}
              <strong>Tell us your goal</strong> and we’ll recommend the right
              mix — even if that means starting smaller.
            </p>
            <a
              href={whatsappUrl(
                "Hello Omlivion! I'm not sure what my business needs yet. Can you help me figure out the right next step?"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link text-link--lime"
            >
              Get a recommendation
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
