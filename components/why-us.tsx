import { reasons, site, whatsappUrl } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import { WhatsApp } from "./icons";

const stats = [
  { value: "8+", label: "Brands served across Nigeria & beyond" },
  { value: "1", label: "Direct point of contact on every project" },
  { value: "4", label: "Clear steps from first chat to launch" },
  { value: "0", label: "Layers of account managers between you and the work" },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      className="section why"
      data-theme="light"
      aria-labelledby="why-title"
    >
      <div className="container why__grid">
        <div className="why__left">
          <SectionHeading
            eyebrow="Why Omlivion"
            title={
              <span id="why-title">
                Big-agency polish.{" "}
                <em className="serif-accent serif-accent--purple">
                  Down-the-street
                </em>{" "}
                accessibility.
              </span>
            }
            description="You don’t need a Lagos agency budget to get a website that competes with the best. You need a team that understands your customers, cares about the details and picks up the phone when you call."
          />

          <div className="why__stats" aria-label="Omlivion at a glance">
            {stats.map((stat) => (
              <div key={stat.label} className="stat">
                <p className="stat__value">{stat.value}</p>
                <p className="stat__label">{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="why__cta">
            <a
              href={whatsappUrl(
                "Hello Omlivion! I'd like to talk about my business goals and see how you can help."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              <WhatsApp aria-hidden="true" />
              Book a free discovery chat
            </a>
            <span className="why__cta-note">
              No pressure. Just useful clarity on your next step.
            </span>
          </div>
        </div>

        <div className="why__right">
          <div className="reasons">
            {reasons.map((reason, index) => (
              <Reveal key={reason.number} delay={index * 80}>
                <article className="reason">
                  <span className="reason__num" aria-hidden="true">
                    {reason.number}
                  </span>
                  <div className="reason__body">
                    <h3 className="reason__title">{reason.title}</h3>
                    <p className="reason__desc">{reason.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <p className="why__cities">
              <strong>Based in Enugu, working nationwide.</strong> We partner
              with businesses in {site.cities.slice(0, 6).join(", ")} and
              beyond - mostly over WhatsApp, calls and video.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
